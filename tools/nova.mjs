// Fetches the present brightness of the nova T Coronae Borealis and writes it as a small JSON file:
//   AAVSO_KEY=... node tools/nova.mjs <output file> [input file instead of AAVSO]
// Run by .github/workflows/station.yml. Source: the observations sent to AAVSO, the American Association of Variable Star Observers
// (https://docs.aavso.org/observations). It takes a personal key, stored as the secret AAVSO_KEY of the repository; without one nothing is written.
import fs from 'fs';
import path from 'path';
const [out, input] = process.argv.slice(2), KEY = process.env.AAVSO_KEY;
if (!out) { console.error('usage: AAVSO_KEY=... node tools/nova.mjs <output file> [input file]'); process.exit(2); }
if (!KEY && !input) { console.log('No AAVSO_KEY, so the nova is left out'); process.exit(0); }
// by eye (band 0) and through a green filter (band 2), which comes close to it; in red light the nova's companion star is bright all the time
const URL_ = 'https://apps.aavso.org/v2/api/observations/photometry/?target=000-BBW-825&band=0&band=2', EYE = ['0', '2', 'Vis.', 'Vis', 'V'], DAY = 864e5;
async function get(page) {
  if (input) return JSON.parse(fs.readFileSync(input, 'utf8'));
  const r = await fetch(URL_ + (page ? '&page=' + page : ''), { headers: { authorization: 'Token ' + KEY, 'user-agent': 'NightGlass sky map (T Coronae Borealis, twice a day)' } }), text = await r.text();
  if (r.status !== 200) throw new Error(`AAVSO answered HTTP ${r.status}: ${text.slice(0, 200)}`);
  try { return JSON.parse(text); } catch (e) { throw new Error('not JSON: ' + text.slice(0, 200)); }
}
// the brightness by eye, newest first, without the reports that only say "fainter than"
function read(o) {
  if (!Array.isArray(o.results)) throw new Error('no list of results: ' + JSON.stringify(o).slice(0, 200));
  return o.results.map((r) => ({ at: (Number(r.jd_dbl) - 2440587.5) * DAY, mag: r.magnitude == null || r.magnitude === '' ? NaN : Number(r.magnitude), by: r.obscode, band: String(r.band), less: r.fainterthan === true }))
    .filter((r) => r.at > 0 && r.at < Date.now() + DAY && r.mag > -2 && r.mag < 16 && !r.less && EYE.includes(r.band)).sort((a, b) => b.at - a.at);
}
try {
  const first = await get(), size = Array.isArray(first.results) ? first.results.length : 0; let list = read(first);
  const old = () => !list.length || list[0].at < Date.now() - 10 * DAY;
  if (old() && first.next && size) { // the oldest come first: take the last page. AAVSO asks for at most one request every 10 seconds
    await new Promise((ok) => setTimeout(ok, 11e3)); list = read(await get(Math.ceil(first.count / size)));
  }
  if (old()) throw new Error(`no report of the last 10 days; ${list.length} usable, the newest from ${list.length ? new Date(list[0].at).toISOString() : 'never'}: ${JSON.stringify(first).slice(0, 300)}`);
  const day = list.filter((r) => r.at > list[0].at - DAY), few = day.slice(0, 7).map((r) => r.mag).sort((a, b) => a - b), mag = +few[few.length >> 1].toFixed(1), at = new Date(list[0].at).toISOString().slice(0, 16) + 'Z';
  console.log(`T Coronae Borealis: magnitude ${mag} on ${at}, from ${day.length} reports of that day by ${new Set(day.map((r) => r.by)).size} observers`);
  // one mistyped report isn't news: a flare-up takes two observers
  if (mag < 8 && new Set(day.filter((r) => r.mag < 8).map((r) => r.by)).size < 2) console.log('Only one observer saw it that bright, so it waits for a second one');
  else { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify({ at, mag }) + '\n'); }
} catch (e) { console.error('Nova not updated: ' + e.message); process.exit(1); }
