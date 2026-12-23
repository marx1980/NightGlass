// Sanity checks after a data refresh: node tools/check.mjs   (no dependencies)
import fs from 'fs';
const fail = []; const ok = (c, m) => { if (!c) fail.push(m); };
const S = JSON.parse(fs.readFileSync('data/solar.json', 'utf8'));
ok(/^\d{4}-\d{2}-\d{2}$/.test(S.checked), 'solar.json: "checked" must be a YYYY-MM-DD date');
for (const [n, b] of Object.entries(S.bodies)) {
  ok(b.r > 100 && b.r < 1e6, `${n}: radius km out of range`); ok(b.m > 1e20 && b.m < 1e31, `${n}: mass kg out of range`);
  if ('moons' in b) ok(Number.isInteger(b.moons) && b.moons >= 0 && b.moons < 1000, `${n}: moons must be a whole number`);
  if (b.orb) ok(b.orb > 1 && b.orb < 2e5, `${n}: orbit days out of range`);
}
ok(S.moons.length === 12, 'moons: the 12 drawn moons must stay, in order (4 of Jupiter, then Mimas…Iapetus)');
['Io','Europa','Ganymede','Callisto','Mimas','Enceladus','Tethys','Dione','Rhea','Titan','Hyperion','Iapetus'].forEach((n, i) => ok(S.moons[i] && S.moons[i].n === n, `moons[${i}] must be ${n}`));
for (const m of S.moons) { ok(m.r > 10 && m.r < 3000, `${m.n}: radius`); ok(m.m > 1e15 && m.m < 1e24, `${m.n}: mass`); ok(m.per > 0.1 && m.per < 100, `${m.n}: period days`); }
for (const o of S.minor) {
  ok(o.epochJD > 2440000 && o.epochJD < 2500000, `${o.name}: epochJD`); ok(o.a > 1.5 && o.a < 2000, `${o.name}: a`); ok(o.e >= 0 && o.e < 1, `${o.name}: e`);
  ok(o.i >= 0 && o.i < 180, `${o.name}: i`); for (const k of ['node', 'peri', 'M']) ok(o[k] >= 0 && o[k] < 360, `${o.name}: ${k}`);
  ok(o.H > -3 && o.H < 10, `${o.name}: H`); ok(o.n === null || (o.n > 0 && o.n < 1), `${o.name}: n (deg/day) or null`);
}
const D = JSON.parse(fs.readFileSync('data/dso.json', 'utf8'));
ok(D.dso.length > 2500 && D.dso.length < 6000, 'dso.json: expected a few thousand objects');
ok(D.fields.length >= 4, 'dso.json: deep fields missing');
ok(D.dso.some((o) => o[2] === 'BH'), 'dso.json: Sagittarius A* missing');
const MG = JSON.parse(fs.readFileSync('data/mgal.json', 'utf8'));
ok(Object.keys(MG).length >= 38, 'mgal.json: Messier galaxy shapes missing');
const SI = JSON.parse(fs.readFileSync('data/sinfo.json', 'utf8'));
const wstars = SI.filter((r) => r[11]);
ok(wstars.length >= 60, 'sinfo.json: Wikipedia star values missing (run tools/mkwiki.py)');
for (const r of wstars) { if (r[11] & 1) ok(r[5] > 0.05 && r[5] < 3000, `HIP ${r[0]}: radius out of range`); if (r[11] & 2) ok(r[6] > 0.05 && r[6] < 400, `HIP ${r[0]}: mass out of range`); }
const SKY = new Function(fs.readFileSync('data/stars.js', 'utf8') + '\nreturn SKY;')();
for (const [i, n] of Object.entries(SKY.names)) ok(!/undefined|null|NaN/.test(n.join(' ')), `stars.js: broken name for star ${i}: ${n.join(', ')}`);
ok(SI.length === SKY.stars.length / 4, 'sinfo.json: must have one row per star in stars.js');
const ids = D.dso.map((o) => o[0]);
ok(new Set(ids).size === ids.length, 'dso.json: an object is listed twice');
for (const m of SKY.messier) ok(!ids.includes(m[6]), `dso.json: ${m[6]} is already drawn as ${m[0]}`);
const show = new Function(fs.readFileSync('src/app.js', 'utf8').match(/const SHOW = \{[\s\S]*?\n\};/)[0] + '\nreturn SHOW;')();
for (const id of Object.values(show).flat()) ok(ids.includes(id) || SKY.messier.some((m) => m[0] === id), `Tonight list: ${id} is in no catalogue`);
const html = fs.readFileSync('index.html', 'utf8');
for (const f of ['src/head.html', 'src/body.html', 'src/app.js', 'data/stars.js', 'data/sinfo.json', 'data/dso.json', 'data/solar.json']) ok(html.includes(fs.readFileSync(f, 'utf8').trim()), `index.html is out of date with ${f} (run tools/build.sh)`);
ok(!/<script[^>]+src=|<link[^>]+href="https?:/.test(html), 'index.html: loads something from another site, so it would not work offline');
const sw = fs.readFileSync('sw.js', 'utf8'), kept = new Function(sw.match(/const FILES = \[[\s\S]*?\];/)[0] + '\nreturn FILES;')();
for (const f of kept) ok(fs.existsSync(f), `sw.js: ${f} doesn't exist, so the offline copy would fail`);
for (const f of fs.readdirSync('fonts').filter((f) => /woff2$/.test(f))) ok(kept.includes('fonts/' + f), `sw.js: fonts/${f} isn't kept for offline use`);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
ok(scripts.length >= 3, 'index.html: inline scripts missing');
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { fail.push(`index.html script ${i}: ${e.message}`); } });
if (fail.length) { console.error('CHECK FAILED\n- ' + fail.join('\n- ')); process.exit(1); }
console.log(`check passed: ${Object.keys(S.bodies).length} bodies, ${S.moons.length} moons, ${S.minor.length} minor bodies, ${D.dso.length} deep-sky objects`);
