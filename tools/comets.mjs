// Fetches the orbits of comets bright enough to look for and writes them as a small JSON file:
//   node tools/comets.mjs <output file> [input file instead of COBS]
// Run by .github/workflows/station.yml. Source: the COBS Comet Observation Database (CC BY-NC-SA 4.0), one line per comet in the
// Minor Planet Center's format, with the brightness fitted to what observers reported.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const [out, input] = process.argv.slice(2);
if (!out) { console.error('usage: node tools/comets.mjs <output file> [input file]'); process.exit(2); }
const lib = path.join(path.dirname(fileURLToPath(import.meta.url)), '../lib/astronomy.browser.min.js'), box = { exports: {} };
new Function('module', 'exports', fs.readFileSync(lib, 'utf8'))(box, box.exports);
const A = box.exports;
const URL_ = 'https://cobs.si/api/elements.api?format=mpc&mag=obs&is-observed=true';
const FAINTEST = 13.5, DAYS = 400; // kept when it gets at least this bright within so many days
async function get() {
  if (input) return fs.readFileSync(input, 'utf8');
  const r = await fetch(URL_, { headers: { 'user-agent': 'NightGlass sky map (comet orbits, twice a day)' } });
  if (r.status !== 200) throw new Error(`COBS answered HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.text();
}
const D = Math.PI / 180, K = 0.01720209895;
const jd = (y, m, d) => Date.UTC(y, m - 1, 1) / 864e5 + 2440587.5 + d - 1;
// a line: perihelion time, distance, eccentricity, three angles, epoch, magnitude and slope, name
function parse(l) {
  const f = (a, b) => l.slice(a - 1, b).trim(), n = (a, b) => (f(a, b) === '' ? NaN : Number(f(a, b)));
  const c = { name: f(103, 158), T: jd(n(15, 18), n(20, 21), n(23, 29)), q: n(31, 39), e: n(42, 49), peri: n(52, 59), node: n(62, 69), i: n(72, 79), epoch: jd(n(82, 85), n(86, 87), n(88, 89)), H: n(92, 95), n: n(97, 100) };
  if (!Number.isFinite(c.epoch)) c.epoch = c.T;
  const ok = c.name && c.q > 0 && c.q < 40 && c.e >= 0 && c.e < 12 && [c.T, c.H, c.n].every(Number.isFinite) && [c.peri, c.node].every((x) => x >= 0 && x <= 360) && c.i >= 0 && c.i <= 180;
  return ok ? c : null;
}
// position from the Sun (AU, J2000 ecliptic) some days after perihelion, on an orbit of any shape (universal variables)
function helio(c, dt) {
  const al = (1 - c.e) / c.q, m = K * dt; let x = Math.cbrt(6 * m / Math.max(0.05, c.e)), C, Z;
  for (let k = 0; k < 60; k++) {
    const z = al * x * x;
    if (z > 1e-3) { const s = Math.sqrt(z); C = (1 - Math.cos(s)) / z; Z = (s - Math.sin(s)) / (s * z); } else if (z < -1e-3) { const s = Math.sqrt(-z); C = (Math.cosh(s) - 1) / -z; Z = (Math.sinh(s) - s) / (s * -z); } else { C = 0.5 - z / 24; Z = 1 / 6 - z / 120; }
    const step = (c.e * x * x * x * Z + c.q * x - m) / (c.e * x * x * C + c.q); x -= step; if (Math.abs(step) < 1e-11) break;
  }
  const X = c.q - x * x * C, Y = (dt - x * x * x * Z / K) * K * Math.sqrt((1 + c.e) / c.q);
  const w = c.peri * D, o = c.node * D, i = c.i * D, cw = Math.cos(w), sw = Math.sin(w), co = Math.cos(o), so = Math.sin(o), ci = Math.cos(i), si = Math.sin(i);
  return [(co * cw - so * sw * ci) * X + (-co * sw - so * cw * ci) * Y, (so * cw + co * sw * ci) * X + (-so * sw + co * cw * ci) * Y, sw * si * X + cw * si * Y];
}
const ECL = A.Rotation_EQJ_ECL(), today = Date.now() / 864e5 + 2440587.5, earth = [];
for (let d = 0; d <= DAYS; d += 4) { const v = A.RotateVector(ECL, A.HelioVector('Earth', A.MakeTime(new Date(Date.now() + d * 864e5)))); earth.push([v.x, v.y, v.z]); }
function brightest(c) {
  let best = [99, 0];
  earth.forEach((E, k) => {
    const h = helio(c, today + k * 4 - c.T), r = Math.hypot(...h), d = Math.hypot(h[0] - E[0], h[1] - E[1], h[2] - E[2]);
    let m = c.H + 5 * Math.log10(d) + 2.5 * c.n * Math.log10(r);
    // the slope of a comet that is being observed was fitted to its present distances from the Sun. A steep one would make it far too
    // bright closer in, so from there on the usual 4 is used
    if (k === 0) { c.now = m; c.r0 = m < 17 && c.n > 4 ? r : 0; }
    if (r < c.r0) m += 2.5 * (4 - c.n) * Math.log10(r / c.r0);
    if (m < best[0]) best = [m, k * 4];
  });
  return best;
}
const day = (j) => new Date((j - 2440587.5) * 864e5).toISOString().slice(0, 10), rnd = (x, n) => +x.toFixed(n);
try {
  const lines = (await get()).split(/\r?\n/).filter((l) => l.trim()), all = lines.map(parse).filter(Boolean);
  if (all.length < 5 || all.length < lines.length * 0.7) throw new Error(`only ${all.length} of ${lines.length} lines make sense: ${lines.slice(0, 2).join(' | ').slice(0, 300)}`);
  const kept = [];
  for (const c of all) { if (Math.abs(today - c.epoch) > 500) continue; [c.peak, c.at] = brightest(c); if (c.peak <= FAINTEST) kept.push(c); }
  kept.sort((a, b) => a.peak - b.peak); kept.splice(60);
  if (!kept.length) throw new Error('no comet is bright enough, which is never so');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ updated: day(today), comets: kept.map((c) => [c.name, rnd(c.T, 4), c.q, c.e, c.peri, c.node, c.i, c.H, c.n, rnd(c.r0, 3), rnd(c.epoch, 1)]) }).replace(/\],\[/g, '],\n[') + '\n');
  console.log(`${lines.length} lines, ${all.length} comets, ${kept.length} kept`);
  for (const c of kept) console.log(`${c.name.padEnd(42)} now ${c.now.toFixed(1).padStart(5)}  brightest ${c.peak.toFixed(1).padStart(5)} on ${day(today + c.at)}  perihelion ${day(c.T)}  epoch ${day(c.epoch)}  H ${c.H} n ${c.n}`);
} catch (e) { console.error('Comets not updated: ' + e.message); process.exit(1); }
