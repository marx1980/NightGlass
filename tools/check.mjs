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
// distances from Gaia, from Hipparcos where Gaia is less exact, and from Wikipedia for double stars (tools/mkdist.py): [Hipparcos number, light-years, kind]
ok(SI.filter((r) => !(r[1] > 0)).length < 20, 'sinfo.json: distances are missing (run tools/mkdist.py)');
for (const [h, ly, k] of [[32349, 8.6, 0], [100027, 810, 4], [97804, 886, 4], [56250, 7000, 4], [92946, 134.4, 0], [68756, 303, 2], [23453, 786, 3], [88714, 810, 4], [55203, 28.5, 0], [78727, 90.9, 1], [115126, 72.6, 1], [9347, 293, 2], [60718, 322, 1]]) { const r = SI.find((x) => x[0] === h); ok(Math.abs(r[1] / ly - 1) < 0.02 && r[7] === k, `sinfo.json: HIP ${h} is ${r[1]} light-years away and of kind ${r[7]}, not ${ly} and ${k}`); }
for (const r of SI) if (r[1] > 0) ok(r[1] > 4 && r[1] < 15000 && r[7] >= -1 && r[7] <= 4 && r.every((x) => x === null || typeof x === 'string' || Number.isFinite(x)), `sinfo.json: HIP ${r[0]} is out of range`);
const ids = D.dso.map((o) => o[0]);
ok(new Set(ids).size === ids.length, 'dso.json: an object is listed twice');
for (const m of SKY.messier) ok(!ids.includes(m[6]), `dso.json: ${m[6]} is already drawn as ${m[0]}`);
const show = new Function(fs.readFileSync('src/app.js', 'utf8').match(/const SHOW = \{[\s\S]*?\n\};/)[0] + '\nreturn SHOW;')();
for (const id of Object.values(show).flat()) ok(ids.includes(id) || SKY.messier.some((m) => m[0] === id), `Tonight list: ${id} is in no catalogue`);
// the compass correction against values of the World Magnetic Model 2025 for the start of 2027: [latitude, longitude, degrees east]
const WMM = JSON.parse(fs.readFileSync('data/wmm.json', 'utf8'));
const declination = new Function('WMM', 'const D = Math.PI / 180;' + fs.readFileSync('src/app.js', 'utf8').match(/function magField\([\s\S]*?\n\}\nfunction declination\([\s\S]*?\n\}/)[0] + '\nreturn declination;')(WMM);
if (WMM.epoch === 2025) for (const [la, lo, d] of [[45.8, 16, 5.04], [40.7, -74, -12.46], [-36.9, 174.8, 20.38], [-33.9, 18.4, -26.82], [64.1, -21.9, -10.95]]) ok(Math.abs(declination(la, lo, 2027) - d) < 0.02, `compass correction at ${la}, ${lo}: ${declination(la, lo, 2027).toFixed(2)}° instead of ${d}°`);
// Algol's eclipses against Sky & Telescope's list; when it drifts away by more than ten minutes, fit ALGOL in src/app.js again
const algol = new Function('timeAt', 'A', 'SINFO', 'sEq', fs.readFileSync('src/app.js', 'utf8').match(/const ALGOL = .*/)[0] + '\n' + fs.readFileSync('src/app.js', 'utf8').match(/function algolMid\([\s\S]*?\n\}/)[0] + '\nreturn algolMid;');
const lib = {}; new Function('exports', 'module', 'define', 'window', 'self', fs.readFileSync('lib/astronomy.browser.min.js', 'utf8')).call(lib, undefined, undefined, undefined, lib, lib);
{
  const A = lib.Astronomy, R = Math.PI / 180, unit = SKY.stars.reduce((o, _, k, a) => { if (k % 4 === 0) { const r = a[k] * R, d = a[k + 1] * R; o.push(Math.cos(d) * Math.cos(r), Math.cos(d) * Math.sin(r), Math.sin(d)); } return o; }, []);
  const mid = algol((ms) => A.MakeTime(new Date(ms)), A, SI, unit);
  for (const t of ['2025-12-21T00:17Z', '2026-11-30T02:06Z', '2026-12-20T03:50Z']) { const off = (mid(Date.parse(t)) - Date.parse(t)) / 6e4; ok(Math.abs(off) < 10, `Algol: eclipse of ${t} is off by ${off.toFixed(1)} minutes`); }
}
// names on the Moon: [name, Latin name, kind, longitude, latitude, width km, depth km, best known, brightness of its rays]
const LUNA = JSON.parse(fs.readFileSync('data/moon.json', 'utf8'));
ok(LUNA.length > 300 && LUNA.length < 700, 'moon.json: expected a few hundred names'); ok(new Set(LUNA.map((f) => f[0])).size === LUNA.length, 'moon.json: a name is listed twice');
for (const f of LUNA) ok(f[0] && f[2] && Math.abs(f[3]) < 101 && Math.abs(f[4]) <= 90 && f[5] > 1 && f[5] < 3500 && (f[2] === 'Crater' ? f[6] > 0 && f[6] < 9 : !f[6]), `moon.json: ${f[0]} is out of range`);
for (const [n, lon, lat] of [['Copernicus', -20.1, 9.6], ['Tycho', -11.2, -43.3], ['Plato', -9.4, 51.6], ['Sea of Crises', 59.1, 17]]) ok(LUNA.some((f) => f[0] === n && Math.hypot(f[3] - lon, f[4] - lat) < 1), `moon.json: ${n} is missing or in the wrong place`);
for (const f of ['light', 'east', 'north']) ok(fs.existsSync(`moon/${f}.webp`) && fs.statSync(`moon/${f}.webp`).size < 1e6, `moon/${f}.webp is missing or too large`);
// places on the planets: [planet, name, other name, kind, degrees east, latitude, width km, best known, fact, Wikipedia page]; the rings of Saturn have their inner and outer edge in km, the belts of Jupiter no degrees east
const CL = JSON.parse(fs.readFileSync('data/clusters.json', 'utf8')), known = new Set([...SKY.messier.map((m) => m[0]), ...D.dso.map((o) => o[0])]);
ok(Object.keys(CL).length >= 100, 'clusters.json: clusters are missing');
for (const [id, [main, all, haze, txt]] of Object.entries(CL)) ok(known.has(id) && main > 0 && main < 300 && all > 0 && all < 500 && haze >= 0 && haze < 12 && txt.length % 6 === 0 && /^[\w-]*$/.test(txt), `clusters.json: ${id} is out of range`);
for (const id of ['M44', 'M45', 'M7', 'NGC 869']) ok(CL[id] && CL[id][3].length > 180, `clusters.json: ${id} has too few stars`);
// photos on the map: [file, right ascension, declination, width in arcminutes, pixels across, pixels down, radius of the main object in arcminutes, author, licence, page, what it shows]
const PICS = JSON.parse(fs.readFileSync('data/photos.json', 'utf8')), shown = PICS.flatMap((p) => p[10]), files = fs.readdirSync('photos').filter((f) => /webp$/.test(f)), credits = fs.readFileSync('photos/README.md', 'utf8');
ok(PICS.length >= 400 && files.length === PICS.length, 'photos.json: photos are missing, or a file in photos/ is not listed'); ok(new Set(shown).size === shown.length, 'photos.json: an object has two photos');
for (const [id, m] of Object.entries(JSON.parse(fs.readFileSync('data/minfo.json', 'utf8')))) if (m[1] !== 'Double Star') { const w = Math.max(...m[7].split('×').map(parseFloat)); ok(Math.abs(m[3] / (m[2] * w / 60 * Math.PI / 180) - 1) < 0.05, `minfo.json: the size of ${id} doesn't follow from its distance and width; run tools/mkwiki.py`); }
const spot = new Map([...SKY.messier.map((m) => [m[0], m[4], m[5]]), ...D.dso.map((o) => [o[0], o[3], o[4]])].map(([id, ra, dec]) => [id, [ra, dec]]));
for (const [n, ra, dec, w, px, py, r, by, lic, url, ids] of PICS) {
  ok(files.includes(n + '.webp') && fs.statSync(`photos/${n}.webp`).size < 3e5, `photos/${n}.webp is missing or too large`); ok(credits.includes(`(${n}.webp)`), `photos/README.md: ${n} has no credit`);
  ok(ra >= 0 && ra < 360 && Math.abs(dec) <= 90 && w > 0.2 && w < 800 && px > 40 && px <= 1101 && py > 40 && py <= 1101 && r > 0 && r < 400 && by && lic && (!url || /^https?:/.test(url)), `photos.json: ${n} is out of range`);
  for (const id of ids) { const s = spot.get(id); ok(s, `photos.json: ${id} is in no catalogue`); if (s) ok(Math.abs(((s[0] - ra + 540) % 360) - 180) * Math.cos(dec * Math.PI / 180) * 60 < w / 2 + 1 && Math.abs(s[1] - dec) * 60 < (w * py) / px / 2 + 1, `photos.json: ${id} is not on ${n}`); }
}
const LANDS = JSON.parse(fs.readFileSync('data/planets.json', 'utf8'));
ok(LANDS.length >= 40 && new Set(LANDS.map((f) => f[1])).size === LANDS.length, 'planets.json: names are missing or listed twice');
for (const f of LANDS) ok(S.bodies[f[0]] && f[1] && f[3] && (f[0] === 'Saturn' ? f[4] > 6e4 && f[5] > f[4] && f[5] < 1.5e5 : (f[4] === null || Math.abs(f[4]) <= 180) && Math.abs(f[5]) <= 90 && f[6] >= 0 && f[6] < 1e5), `planets.json: ${f[1]} is out of range`);
for (const [n, lon, lat] of [['Olympus Mons', -134, 18.7], ['Gale', 137.8, -5.4], ['Caloris Basin', 162, 31.7], ['Sputnik Planitia', 178, 25]]) ok(LANDS.some((f) => f[1] === n && Math.abs(f[4] - lon) < 4 && Math.abs(f[5] - lat) < 4), `planets.json: ${n} is missing or in the wrong place`);
for (const f of ['mercury', 'mars', 'jupiter', 'saturn', 'pluto']) ok(fs.existsSync(`planets/${f}.webp`) && fs.statSync(`planets/${f}.webp`).size < 6e5, `planets/${f}.webp is missing or too large`);
const SKIES = JSON.parse(fs.readFileSync('data/skies.json', 'utf8')), hips = new Set(SI.map((r) => r && r[0]).filter(Boolean));
ok(SKIES.peoples.length === 10 && new Set(SKIES.peoples.map((p) => p[0])).size === 10, 'skies.json: expected ten peoples');
for (const [id, name, adj, list] of SKIES.peoples) {
  ok(name && adj && list.length >= 6 && new Set(list.map((c) => c[0])).size === list.length, `skies.json: ${id} has too few constellations, or a key twice`);
  for (const [key, en, , , , , l] of list) ok(key && en && l && l.split(/[ ,]/).every((h) => hips.has(+h) || SKIES.more[h]), `skies.json: ${id} ${key} has no name, or a star without a place`);
}
for (const [h, [ra, dec, mag]] of Object.entries(SKIES.more)) ok(ra >= 0 && ra < 360 && Math.abs(dec) <= 90 && (h < 0 || mag < 9), `skies.json: star ${h} is out of range`);
for (const [id, en, h] of [['chinese', 'Northern Dipper', 54061], ['maori', 'Matariki', 17702], ['norse', "Aurvandil's Toe", 0], ['navajo', 'First Slender One', 27989]]) ok(SKIES.peoples.some((p) => p[0] === id && p[3].some((c) => c[1] === en && (!h || c[6].split(/[ ,]/).includes(String(h))))), `skies.json: ${en} is missing or has other stars`);
// how the stars move, and those that are bright at another time: [east, north (thousandths of an arcsecond a year), away from us (km/s), distance if sinfo.json has none], and [Hipparcos number or name, right ascension, declination, magnitude, colour, distance, the same three, spectral type]
const AGES = JSON.parse(fs.readFileSync('ages/motion.json', 'utf8')), agesSrc = fs.readFileSync('src/app.js', 'utf8');
ok(AGES.own.length === SI.length + 1, 'ages/motion.json: must have one row per star in stars.js and one for T Coronae Borealis (run tools/mkages.py)'); ok(AGES.more.length > 4000 && AGES.more.length < 7000, 'ages/motion.json: expected some 5,000 more stars'); ok(fs.statSync('ages/motion.json').size < 6e5, 'ages/motion.json is too large');
ok(+agesSrc.match(/const AGE = ([\de]+)/)[1] === AGES.span, 'ages/motion.json: was made for another span of time than AGE in src/app.js');
for (const [e, n, v, ly] of AGES.own) ok(Math.hypot(e, n) < 11000 && (v === null || Math.abs(v) < 400) && (ly === undefined || (ly > 3 && ly < 2e5)), `ages/motion.json: a star moves ${e}, ${n}, ${v}`);
for (const [id, ra, dec, mag, , ly, e, n, v] of AGES.more) ok(id && ra >= 0 && ra < 360 && Math.abs(dec) <= 90 && mag > 0 && mag < 21 && ly > 3 && ly < 2e5 && Math.hypot(e, n) < 11000 && Math.abs(v) < 1000, `ages/motion.json: ${id} is out of range`);
{ // when some stars pass us, how near and how bright they are then: [name, years from now, light-years, magnitude]
  const pass = (d, m, [e, n, v]) => { const side = 4.74047e-3 * Math.hypot(e, n) * d / 3.261564 / 299792.458, on = v / 299792.458, w = Math.hypot(side, on), near = d * side / w; return [-d * on / w / w, near, m + 5 * Math.log10(near / d)]; };
  const own = (n) => { const i = +Object.entries(SKY.names).find(([, x]) => x[0] === n)[0], r = AGES.own[i]; return pass(r[3] || SI[i][1], SKY.stars[i * 4 + 2], r); }, more = (n) => { const r = AGES.more.find((x) => x[0] === n); return pass(r[5], r[3], r.slice(6)); };
  for (const [n, y, ly, m, p] of [['Sirius', 66e3, 7.5, -1.7, own], ['Vega', 29e4, 18, -0.7, own], ['Aldebaran', -32e4, 21.5, -1.5, own], ['Rigil Kentaurus', 28e3, 3.1, -0.7, own], ['Gliese 710', 129e4, 0.2, -2.7, more], ['HD 7977', -277e4, 0.5, -4.5, more]]) { const q = p(n); ok(Math.abs(q[0] / y - 1) < 0.06 && Math.abs(q[1] - ly) < 1 && Math.abs(q[2] - m) < 0.5, `ages/motion.json: ${n} passes at ${q.map((x) => x.toFixed(2))}, not ${[y, ly, m]}`); }
  // the pole of the sky: near Thuban when the pyramids were built, nearest to Polaris about the year 2100, 6.5 degrees from Vega in 13,700
  const poleAt = new Function('D', agesSrc.match(/const POLE = \[[\s\S]*?\]\];/)[0] + '\n' + agesSrc.match(/function poleAt\([\s\S]*?\n\}/)[0] + '\nreturn poleAt;')(Math.PI / 180);
  const off = (n, y) => { const i = +Object.entries(SKY.names).find(([, x]) => x[0] === n)[0], R = Math.PI / 180, a = SKY.stars[i * 4] * R, d = SKY.stars[i * 4 + 1] * R, p = poleAt(y); return Math.acos(p[0] * Math.cos(d) * Math.cos(a) + p[1] * Math.cos(d) * Math.sin(a) + p[2] * Math.sin(d)) / R; };
  for (const [n, y, max] of [['Thuban', -4800, 0.3], ['Polaris', 100, 0.6], ['Vega', 11700, 7]]) ok(off(n, y) < max, `the pole is ${off(n, y).toFixed(2)}° from ${n}`);
}
const html = fs.readFileSync('index.html', 'utf8');
for (const f of ['src/head.html', 'src/body.html', 'src/app.js', 'data/stars.js', 'data/sinfo.json', 'data/dso.json', 'data/wmm.json', 'data/moon.json', 'data/planets.json', 'data/photos.json', 'data/skies.json', 'data/solar.json']) ok(html.includes(fs.readFileSync(f, 'utf8').trim()), `index.html is out of date with ${f} (run tools/build.sh)`);
ok(!/<script[^>]+src=|<link[^>]+href="https?:/.test(html), 'index.html: loads something from another site, so it would not work offline');
const sw = fs.readFileSync('sw.js', 'utf8'), kept = new Function(sw.match(/const FILES = \[[\s\S]*?\];/)[0] + '\nreturn FILES;')();
for (const f of kept) ok(fs.existsSync(f), `sw.js: ${f} doesn't exist, so the offline copy would fail`);
for (const f of fs.readdirSync('fonts').filter((f) => /woff2$/.test(f))) ok(kept.includes('fonts/' + f), `sw.js: fonts/${f} isn't kept for offline use`);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
ok(scripts.length >= 3, 'index.html: inline scripts missing');
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { fail.push(`index.html script ${i}: ${e.message}`); } });
if (fail.length) { console.error('CHECK FAILED\n- ' + fail.join('\n- ')); process.exit(1); }
console.log(`check passed: ${Object.keys(S.bodies).length} bodies, ${S.moons.length} moons, ${S.minor.length} minor bodies, ${D.dso.length} deep-sky objects`);
