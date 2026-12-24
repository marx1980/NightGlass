// Fetches the forecast of the Earth's magnetic activity for the next three days and writes it as a small JSON file:
//   node tools/aurora.mjs <output file> [input file instead of NOAA]
// Run by .github/workflows/station.yml. Source: NOAA's Space Weather Prediction Center (public domain). The planetary K index (Kp) is
// given for every three hours, 0 (quiet) to 9 (an extreme storm); the higher, the closer to the equator the aurora comes.
import fs from 'fs';
import path from 'path';
const [out, input] = process.argv.slice(2);
if (!out) { console.error('usage: node tools/aurora.mjs <output file> [input file]'); process.exit(2); }
const URL_ = 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json', HOUR = 36e5;
async function get() {
  if (input) return fs.readFileSync(input, 'utf8');
  const r = await fetch(URL_, { headers: { 'user-agent': 'NightGlass sky map (aurora forecast, twice a day)' } });
  if (r.status !== 200) throw new Error(`NOAA answered HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.text();
}
try {
  const text = await get();
  let rows; try { rows = JSON.parse(text); } catch (e) { throw new Error('not JSON: ' + text.slice(0, 200)); }
  // until March 2026 the first row held the names and the others the values
  if (Array.isArray(rows) && Array.isArray(rows[0])) rows = rows.slice(1).map((r) => Object.fromEntries(rows[0].map((k, i) => [k, r[i]])));
  if (!Array.isArray(rows)) throw new Error('not a list: ' + text.slice(0, 200));
  const now = Date.now(), all = rows.map((r) => [Date.parse(String(r.time_tag).trim().replace(' ', 'T').replace(/Z?$/, 'Z')), r.kp === null || r.kp === '' ? NaN : Number(r.kp)]);
  const good = all.filter(([t, kp]) => Number.isFinite(t) && kp >= 0 && kp <= 9).sort((a, b) => a[0] - b[0]);
  if (good.length < all.length * 0.9) throw new Error(`only ${good.length} of ${all.length} rows make sense: ${text.slice(0, 200)}`);
  // from the evening before, so that a night under way is complete
  const kept = good.filter(([t]) => t > now - 24 * HOUR && t < now + 5 * 24 * HOUR), ahead = kept.filter(([t]) => t > now).length;
  if (ahead < 8) throw new Error(`only ${ahead} three-hour steps ahead; the last is ${good.length ? new Date(good[good.length - 1][0]).toISOString() : 'missing'}`);
  // a step that is missing is stored as null
  const from = kept[0][0], steps = Math.round((kept[kept.length - 1][0] - from) / 3 / HOUR) + 1, kp = Array(steps).fill(null);
  for (const [t, v] of kept) { const i = (t - from) / 3 / HOUR; if (!Number.isInteger(i)) throw new Error('not every three hours: ' + new Date(t).toISOString()); kp[i] = +v.toFixed(1); }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ from: new Date(from).toISOString().slice(0, 16) + 'Z', kp }) + '\n');
  console.log(`Kp from ${new Date(from).toISOString().slice(0, 16)} UTC, every 3 hours: ${kp.map((v) => v ?? '-').join(' ')}`);
} catch (e) { console.error('Aurora forecast not updated: ' + e.message); process.exit(1); }
