// Fetches the Space Station's current orbit from CelesTrak and writes it as a small JSON file:
//   node tools/station.mjs <output file> [input file instead of CelesTrak]
// Run by .github/workflows/station.yml. One request, no retry: CelesTrak blocks programs that keep asking after an error.
import fs from 'fs';
import path from 'path';
const [out, input] = process.argv.slice(2);
if (!out) { console.error('usage: node tools/station.mjs <output file> [input file]'); process.exit(2); }
const URL_ = 'https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=JSON';
async function get() {
  if (input) return fs.readFileSync(input, 'utf8');
  const r = await fetch(URL_, { headers: { 'user-agent': 'NightGlass sky map (Space Station orbit, twice a day)' } });
  if (r.status !== 200) throw new Error(`CelesTrak answered HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.text();
}
// the orbit must look like the Space Station's, or the app would send people out to see nothing
const LIMITS = { MEAN_MOTION: [15, 16.5], ECCENTRICITY: [0, 0.02], INCLINATION: [51, 52.2], RA_OF_ASC_NODE: [0, 360], ARG_OF_PERICENTER: [0, 360], MEAN_ANOMALY: [0, 360], BSTAR: [-0.1, 0.1], MEAN_MOTION_DOT: [-0.1, 0.1], MEAN_MOTION_DDOT: [-0.1, 0.1] };
try {
  const text = await get();
  let rows; try { rows = JSON.parse(text); } catch (e) { throw new Error('not JSON: ' + text.slice(0, 200)); }
  const o = Array.isArray(rows) ? rows[0] : rows;
  if (!o || Number(o.NORAD_CAT_ID) !== 25544) throw new Error('not the Space Station: ' + text.slice(0, 200));
  const epoch = Date.parse(String(o.EPOCH).replace(/Z?$/, 'Z')), age = (Date.now() - epoch) / 864e5;
  if (!(Math.abs(age) < 10)) throw new Error(`epoch ${o.EPOCH} is missing or too old`);
  const sat = { NORAD_CAT_ID: 25544, EPOCH: String(o.EPOCH).replace(/Z$/, '') };
  for (const [k, [lo, hi]] of Object.entries(LIMITS)) {
    const v = Number(o[k]); if (o[k] === undefined || o[k] === '' || !(v >= lo && v <= hi)) throw new Error(`${k} = ${o[k]} is out of range`);
    sat[k] = v;
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(sat) + '\n');
  console.log(`Space Station orbit of ${o.EPOCH} UTC, ${age.toFixed(1)} days old`);
} catch (e) { console.error('Space Station orbit not updated: ' + e.message); process.exit(1); }
