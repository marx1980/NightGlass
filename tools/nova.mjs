// Fetches the present brightness of the nova T Coronae Borealis and writes it as a small JSON file:
//   AAVSO_KEY=... node tools/nova.mjs <output file> [input file instead of AAVSO]
// Run by .github/workflows/nova.yml. Source: the observations sent to AAVSO, the American Association of Variable Star Observers
// (https://docs.aavso.org/observations). It takes a personal key, stored as the secret AAVSO_KEY of the repository; without one nothing is written.
// A quiet nova is written once a day, so that the file's history stays short; a flare-up, and its end, at once.
import fs from 'fs';
import path from 'path';
const [out, input] = process.argv.slice(2), KEY = process.env.AAVSO_KEY;
if (!out) { console.error('usage: AAVSO_KEY=... node tools/nova.mjs <output file> [input file]'); process.exit(2); }
if (!KEY && !input) { console.log('No AAVSO_KEY, so the nova is left out'); process.exit(0); }
// by eye (band 0) and through a green filter (band 2), which comes close to it; in red light the nova's companion star is bright all the time
const EYE = ['0', '2', 'Vis.', 'Vis', 'V'], DAY = 864e5, SINCE = new Date(Date.now() - 12 * DAY).toISOString().slice(0, 10); // the last days only, as the star has very many reports
const URL_ = 'https://apps.aavso.org/v2/api/observations/photometry/?target=000-BBW-825&start_date=' + SINCE + '&band=0';
async function get(more) { // AAVSO asks for at most one request every 10 seconds, and sometimes takes a minute and a half to answer
  if (input) return JSON.parse(fs.readFileSync(input, 'utf8'));
  const t0 = Date.now(), r = await fetch(URL_ + more, { signal: AbortSignal.timeout(24e4), headers: { authorization: 'Token ' + KEY, 'user-agent': 'NightGlass sky map (T Coronae Borealis)' } }), text = await r.text();
  console.log(`AAVSO answered after ${((Date.now() - t0) / 1e3).toFixed(1)} s`);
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
  const wait = () => new Promise((ok) => setTimeout(ok, input ? 0 : 11e3)), first = await get('&band=2'), size = Array.isArray(first.results) ? first.results.length : 0; let list = read(first);
  console.log(`${first.count} reports since ${SINCE}, ${size} on the first page, ${list.length} usable`);
  const old = () => !list.length || list[0].at < Date.now() - 10 * DAY;
  if (old() && first.next && size) { // the oldest come first: take the last page
    await wait(); list = read(await get('&band=2&page=' + Math.ceil(first.count / size)));
  }
  if (old()) throw new Error(`no report of the last 10 days; ${list.length} usable, the newest from ${list.length ? new Date(list[0].at).toISOString() : 'never'}: ${JSON.stringify(first).slice(0, 300)}`);
  const people = (l) => new Set(l.map((r) => r.by)).size, bright = () => people(list.filter((r) => r.mag < 8 && r.at > list[0].at - DAY));
  if (bright() === 1) { // a page holds ten reports, which one automatic telescope fills within minutes: see what people report by eye
    await wait(); const has = new Set(list.map((r) => r.by + r.at)); list = [...list, ...read(await get('')).filter((r) => !has.has(r.by + r.at))].sort((a, b) => b.at - a.at);
  }
  const middle = (l) => { const m = l.slice(0, 7).map((r) => r.mag).sort((a, b) => a - b); return +m[m.length >> 1].toFixed(1); };
  const day = list.filter((r) => r.at > list[0].at - DAY), quiet = day.findIndex((r) => r.mag >= 8), latest = quiet < 0 ? day : day.slice(0, quiet);
  // it brightens within hours, so the reports since the last quiet one count by themselves. One mistyped report isn't news: a flare-up takes two observers
  const mag = people(latest) > 1 ? middle(latest) : middle(day), at = new Date(list[0].at).toISOString().slice(0, 16) + 'Z';
  console.log(`T Coronae Borealis: magnitude ${mag} on ${at}, from ${day.length} reports of that day by ${people(day)} observers`);
  let was = null; try { was = JSON.parse(fs.readFileSync(out, 'utf8')); } catch (e) {}
  if (mag < 8 && bright() < 2) console.log('Only one observer saw it that bright, so it waits for a second one');
  else if (was && mag >= 8 && was.mag >= 8 && Date.parse(was.at) > Date.parse(at) - DAY) console.log('Still quiet, so the stored value stays');
  else { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify({ at, mag }) + '\n'); }
} catch (e) { console.error('Nova not updated: ' + e.message); process.exit(1); }
