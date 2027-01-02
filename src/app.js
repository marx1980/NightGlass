(function () {
"use strict";
const A = window.Astronomy;
const D = Math.PI / 180;
const $ = (s) => document.getElementById(s);
const cv = $("sky"), ctx = cv.getContext("2d");

/* ---------- facts ---------- */
const FACTS = {
  Sirius: "The brightest star in the night sky, 8.6 light-years away. Look for it below and left of Orion's belt in winter.",
  Canopus: "Second-brightest star in the sky, a white supergiant in the far southern sky.",
  Arcturus: "Brightest star north of the celestial equator, an orange giant 37 light-years away. Follow the arc of the Big Dipper's handle to find it.",
  Vega: "One corner of the Summer Triangle, 25 light-years away. Overhead on summer evenings.",
  Capella: "A bright yellow point in Auriga that is really two pairs of stars, 43 light-years away.",
  Rigel: "Blue supergiant marking Orion's foot, several hundred light-years away.",
  Procyon: "The Little Dog's eye, only 11.5 light-years away.",
  Betelgeuse: "Red supergiant on Orion's shoulder. Its brightness varies noticeably over months.",
  Altair: "Summer Triangle corner, 17 light-years away. It spins so fast it is flattened at the poles.",
  Aldebaran: "The orange eye of Taurus the Bull, 65 light-years away. It sits in front of the Hyades cluster, not inside it.",
  Antares: "Red supergiant at the heart of Scorpius. The name means 'rival of Mars' for its colour.",
  Spica: "Brightest star in Virgo, a close pair of hot blue stars.",
  Pollux: "The brighter of the Gemini twins, an orange giant 34 light-years away.",
  Castor: "The other Gemini twin. A telescope splits it, and the whole system holds six stars.",
  Fomalhaut: "The lone bright star low in the south on autumn evenings, 25 light-years away.",
  Deneb: "Tail of Cygnus and a Summer Triangle corner. A supergiant so far away it outshines Vega by thousands of times.",
  Regulus: "Heart of Leo, at the bottom of the backwards question mark that forms the lion's head.",
  Polaris: "The North Star. It stays almost fixed while the rest of the sky turns around it, so it marks north.",
  Algol: "The Demon Star. Every 69 hours a dimmer star passes in front of it and takes two thirds of its light for a while.",
  "T Coronae Borealis": "Flares up about every 80 years, last in 1946, and is due again. For a few days it is then as bright as Alphecca.",
  Mizar: "In the Big Dipper's handle. Good eyes see its fainter neighbour Alcor right beside it.",
  Albireo: "Base of the Northern Cross. A small telescope shows a gold star and a blue one side by side.",
  Mira: "A pulsating giant that swings from easy naked-eye brightness to invisible over about 11 months.",
  Dubhe: "One of the two pointer stars. A line from Merak through Dubhe leads to Polaris.",
  Merak: "One of the two pointer stars. A line from Merak through Dubhe leads to Polaris.",
  Alcyone: "Brightest star of the Pleiades cluster.",
  Bellatrix: "Orion's other shoulder, a hot blue giant.",
  Alnilam: "The middle star of Orion's belt.",
  Alnitak: "The eastern star of Orion's belt. The Flame and Horsehead nebulae sit right beside it.",
  Mintaka: "The western star of Orion's belt, almost exactly on the celestial equator.",
  Alpheratz: "Shared corner of Andromeda and the Great Square of Pegasus.",
  Mirach: "Star-hop from here up two stars to find the Andromeda Galaxy.",
  Shedar: "One of the five stars forming the W of Cassiopeia.",
  Caph: "One of the five stars forming the W of Cassiopeia.",
  Alkaid: "The end of the Big Dipper's handle.",
  Alioth: "The brightest star in the Big Dipper.",
  Kochab: "One of the two guardian stars at the end of the Little Dipper's bowl.",
  Rasalhague: "Head of Ophiuchus, the serpent bearer.",
  Hamal: "Brightest star in Aries.",
  Menkar: "Marks the jaw of Cetus, the sea monster.",
  Diphda: "Brightest star in Cetus, alone in a sparse part of the autumn sky.",
  Enif: "The nose of Pegasus.",
  Markab: "Corner of the Great Square of Pegasus.",
  Scheat: "Corner of the Great Square of Pegasus, a red giant.",
  Algenib: "Corner of the Great Square of Pegasus.",
  Mirfak: "Brightest star in Perseus, inside a loose cluster that looks lovely in binoculars.",
  Denebola: "The tail of Leo the Lion.",
  Achernar: "End of the river Eridanus. It spins so fast it is squashed into an egg shape.",
  Hadar: "One of the two pointer stars that lead to the Southern Cross.",
  Acrux: "Brightest star of the Southern Cross.",
  Shaula: "The stinger of Scorpius, low in the south in summer.",
  Nunki: "Part of the Teapot in Sagittarius.",
  "Kaus Australis": "Brightest star of the Teapot in Sagittarius.",
};
const BODY_FACTS = {
  Sun: "Never look at the Sun directly or through binoculars.",
  Mercury: "Closest planet to the Sun. Only seen low in twilight, shortly after sunset or before sunrise.",
  Venus: "The brightest planet, often called the morning or evening star. Binoculars show its phase.",
  Mars: "The red planet. Its brightness changes a lot as Earth's distance to it changes.",
  Jupiter: "The largest planet. Binoculars held steady show up to four of its moons as tiny dots in a line.",
  Saturn: "The ringed planet. Any small telescope shows the rings.",
  Uranus: "At the edge of naked-eye visibility. Easy in binoculars if you know exactly where to look.",
  Neptune: "Too faint for the naked eye. You need binoculars or a telescope.",
  Pluto: "Counted as the ninth planet until 2006, when it was reclassified as a dwarf planet. You need a telescope of about 20 cm to see it.",
};
const MESSIER_FACTS = {
  M31: "The Andromeda Galaxy, the nearest large galaxy to our own. Under dark skies it shows as a faint smudge to the naked eye.",
  M45: "The Pleiades, or Seven Sisters. A young star cluster that most people see as six or seven stars; beautiful in binoculars.",
  M42: "The Orion Nebula, a star nursery in Orion's sword. Visible as a fuzzy star to the naked eye.",
  M44: "The Beehive Cluster in Cancer. A misty patch to the eye, dozens of stars in binoculars.",
  M13: "The Great Hercules Cluster, several hundred thousand stars packed into a ball. Binoculars show a fuzzy dot.",
  M8: "The Lagoon Nebula, visible in binoculars above the spout of the Sagittarius Teapot.",
  M7: "Ptolemy's Cluster, a bright cluster near the tail of Scorpius, easy in binoculars.",
  M33: "The Triangulum Galaxy. Large but faint; needs a dark sky.",
  M81: "Bode's Galaxy, a bright spiral near the Big Dipper, visible in binoculars from a dark site.",
  M57: "The Ring Nebula, a shell of gas thrown off by a dying star. Needs a telescope.",
  M27: "The Dumbbell Nebula, a dying star's gas shell. Binoculars show a faint patch.",
  M1: "The Crab Nebula, debris from a supernova seen in the year 1054.",
};
const TYPE = { gc: "Globular cluster", oc: "Open cluster", s: "Spiral galaxy", e: "Elliptical galaxy", i: "Irregular galaxy",
  sfr: "Nebula", pn: "Planetary nebula", snr: "Supernova remnant", rn: "Reflection nebula", pos: "Star field" };
const BODIES = [
  { n: "Sun", c: "#ffd36b", r: 9 }, { n: "Moon", c: "#e9e6dc", r: 9 },
  { n: "Mercury", c: "#cdbfae", r: 3.2 }, { n: "Venus", c: "#fff3d2", r: 4.6 }, { n: "Mars", c: "#ff8a5c", r: 3.8 },
  { n: "Jupiter", c: "#f4dcb4", r: 4.4 }, { n: "Saturn", c: "#ead39b", r: 4 },
  { n: "Uranus", c: "#a8e3e8", r: 2.6 }, { n: "Neptune", c: "#86a8ff", r: 2.4 }, { n: "Pluto", c: "#d6c3ae", r: 2 },
];

/* ---------- places & time zones ---------- */
const TZS = CITIES.tz, CROWS = CITIES.c; // rows: name, country, region, lat, lon, tz index, population (sorted by population)
const FOLD = { "ø": "o", "æ": "ae", "œ": "oe", "ß": "ss", "đ": "d", "ł": "l", "ı": "i", "þ": "th", "ð": "d", "’": "", "‘": "", "´": "", "`": "", "'": "" };
const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[øæœßđłıþð’‘´`']/g, (c) => FOLD[c]);
const foldCity = (s) => fold(s).replace(/\./g, "").replace(/-/g, " "); // "st louis" finds St. Louis, "port au prince" finds Port-au-Prince
const CN = CROWS.map((c) => [foldCity(c[0]), foldCity(c[1]), foldCity(c[2] || "")]);
// The app is in English, so a phone set to another language gets English dates and numbers too, but keeps its clock of 12 or 24 hours
const PHONE = new Intl.DateTimeFormat([], { hour: "numeric" }).resolvedOptions(), LANG = /^en\b/i.test(PHONE.locale) && PHONE.numberingSystem === "latn" && PHONE.calendar === "gregory" ? [] : PHONE.hour12 ? "en-US" : "en-GB";
const FMT = {};
function parts(ms, tz) {
  let f = FMT[tz];
  if (!f) f = FMT[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  const o = {}; for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value;
  return o;
}
function validTz(tz) { try { parts(0, tz); return true; } catch (e) { return false; } }
// browsers disagree on zone names: Chrome says Asia/Calcutta for Asia/Kolkata, and older phones don't know Europe/Kyiv
const TZ_OLD = { "Europe/Kyiv": "Europe/Kiev" };
const usableTz = (tz) => [tz, TZ_OLD[tz]].find((z) => z && validTz(z)) || "";
function canonTz(tz) { try { return new Intl.DateTimeFormat("en-US", { timeZone: tz }).resolvedOptions().timeZone; } catch (e) { return ""; } }
function tzOff(ms, tz) {
  const o = parts(ms, tz), h = +o.hour === 24 ? 0 : +o.hour;
  return Date.UTC(+o.year, o.month - 1, +o.day, h, +o.minute, +o.second) - Math.floor(ms / 1000) * 1000;
}
function tzFor(lat, lon) {
  // time zone of the nearest listed city; over open ocean fall back to the nautical zone
  let best = -1, bd = 9;
  const p1 = lat * D, cl = Math.cos(p1), sl = Math.sin(p1);
  for (let i = 0; i < CROWS.length; i++) {
    const p2 = CROWS[i][3] * D;
    const d = Math.acos(Math.max(-1, Math.min(1, sl * Math.sin(p2) + cl * Math.cos(p2) * Math.cos((CROWS[i][4] - lon) * D))));
    if (d < bd) { bd = d; best = i; }
  }
  const tz = best >= 0 && bd * 6371 < 1200 && usableTz(TZS[CROWS[best][5]]);
  if (tz) return tz;
  const n = Math.max(-12, Math.min(12, Math.round(lon / 15)));
  return n === 0 ? "Etc/UTC" : "Etc/GMT" + (n > 0 ? "-" : "+") + Math.abs(n);
}

/* ---------- settings ---------- */
// Safari deletes what a site stores after seven days of use without a visit, but not for an app on the Home Screen. That app starts empty: only
// cookies come along (from iOS 17.2), so in the browser favourites and plans are kept in a cookie as well. It holds no place
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const HOME = navigator.standalone === true || !!(window.matchMedia && matchMedia("(display-mode: standalone)").matches);
const BROWSER = IOS && !HOME && window.top === window; // an iPhone, in the browser itself
function setCookie(text, days) { document.cookie = `nightglass=${text}; path=${location.pathname.replace(/[^/]*$/, "")}; max-age=${days * 86400}; samesite=strict${location.protocol === "https:" ? "; secure" : ""}`; }
function keepCookie() {
  if (!BROWSER || !Array.isArray(S.saved)) return;
  const pack = (n, plans) => encodeURIComponent(JSON.stringify({ saved: S.saved.slice(0, n), plans })), any = S.saved.length || Object.keys(S.plans || {}).length;
  let n = S.saved.length, text = any ? pack(n, S.plans) : ""; while (text.length > 3800 && n > 0) text = pack(n--, {}); // a cookie holds 4 KB
  if (text !== kept) setCookie(kept = text, any ? 7 : 0);
}
let kept = null;
function fromCookie() { // the first start from the Home Screen
  const m = IOS && HOME && /(?:^|; )nightglass=([^;]+)/.exec(document.cookie); if (!m) return {};
  try { const { saved, plans } = JSON.parse(decodeURIComponent(m[1])); setCookie("", 0); return { saved, plans }; } catch (e) { return {}; }
}
const S = Object.assign({ lines: true, labels: true, milky: true, figures: true, photos: true, changing: true, compare: true, dew: true, people: "western", own: false, red: false, camFov: null, sky: "dark" }, load());
function load() { try { const s = localStorage.getItem("nightglass"); return s ? JSON.parse(s) : fromCookie(); } catch (e) { return {}; } }
function save() { try { localStorage.setItem("nightglass", JSON.stringify({ lat: S.lat, lon: S.lon, place: S.place, country: S.country, tz: S.tz, lines: S.lines, labels: S.labels, milky: S.milky, figures: S.figures, photos: S.photos, changing: S.changing, loops: S.loops, shapes: S.shapes, people: S.people, own: S.own, compare: S.compare, dew: S.dew, red: S.red, camFov: S.camFov, cardMode: S.cardMode, sky: S.sky, saved: S.saved, noticed: S.noticed, ask: S.ask, hintOff: S.hintOff, plans: S.plans, gear: S.gear, planFrom: S.planFrom, planTo: S.planTo, sound: S.sound })); } catch (e) {} keepCookie(); }
function setCity(c) { S.lat = c[3]; S.lon = c[4]; S.place = c[0]; S.country = c[1]; S.tz = usableTz(TZS[c[5]]) || tzFor(c[3], c[4]); }
if (!(typeof S.lat === "number" && isFinite(S.lat) && typeof S.lon === "number" && isFinite(S.lon))) {
  // first visit: start in the biggest city of the browser's own time zone
  let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  let c = CROWS.find((r) => TZS[r[5]] === tz);
  if (!c && tz) { const z = canonTz(tz), same = TZS.map((t) => canonTz(t) === z); c = CROWS.find((r) => same[r[5]]); }
  S.ask = true; // until the place and the sky are chosen
  if (c) setCity(c); else Object.assign(S, { lat: 51.478, lon: 0, place: "Greenwich", country: "United Kingdom", tz: "Europe/London" });
}
if (!S.tz || !validTz(S.tz)) S.tz = tzFor(S.lat, S.lon);
let T = null, atMs = 0; // null = live; otherwise the chosen wall-clock time at the location, as a UTC-based ms count, and the real moment
const wallToUtc = (w) => { let u = w - tzOff(w, S.tz); return w - tzOff(u, S.tz); };
const utcToWall = (ms) => ms + tzOff(ms, S.tz);
const skyMs = () => (T === null ? Date.now() : atMs);

/* ---------- data prep ---------- */
function eqv(ra, dec, out, i) {
  const r = ra * D, d = dec * D, c = Math.cos(d);
  out[i] = c * Math.cos(r); out[i + 1] = c * Math.sin(r); out[i + 2] = Math.sin(d);
}
// a nova is too faint for the star catalogue until it flares up, so this one is added at the end
SKY.names[SKY.stars.length / 4] = ["T Coronae Borealis", "T CrB", "CrB"]; SKY.stars.push(239.8757, 25.9202, 10, 1.4); SINFO.push([78322, 2990, "M3III", 3500, 583, 69, 0.93, 2, "T", 10.2, 2]);
const st = SKY.stars, NS = st.length / 4;
let sEq = new Float32Array(NS * 3), sH = new Float32Array(NS * 3); // longer once the visitors of other ages are loaded
const sCol = new Array(NS);
for (let i = 0; i < NS; i++) { eqv(st[i * 4], st[i * 4 + 1], sEq, i * 3); sCol[i] = bvColor(st[i * 4 + 3]); }
const NAMES = SKY.names;
const NL = SKY.lines.length / 2;
const lEq = new Float32Array(NL * 3), lH = new Float32Array(NL * 3);
for (let i = 0; i < NL; i++) eqv(SKY.lines[i * 2], SKY.lines[i * 2 + 1], lEq, i * 3);
const CONS = SKY.cons, cEq = new Float32Array(CONS.length * 3), cH = new Float32Array(CONS.length * 3);
CONS.forEach((c, i) => eqv(c[2], c[3], cEq, i * 3));
const MES = SKY.messier, mEq = new Float32Array(MES.length * 3), mH = new Float32Array(MES.length * 3);
MES.forEach((m, i) => eqv(m[4], m[5], mEq, i * 3));
const bod = BODIES.map((b) => ({ ...b, h: [0, 0, -1], mag: 0, alt: 0, az: 0, px: 0 }));
let rot = null, moonPhase = 0, sunAlt = -30, skyDate = new Date();

function bvColor(bv) {
  const stops = [[-0.3, [155, 180, 255]], [0, [200, 214, 255]], [0.3, [246, 246, 255]], [0.6, [255, 243, 226]], [1.0, [255, 214, 165]], [1.5, [255, 182, 110]], [2.0, [255, 160, 90]]];
  if (bv <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) if (bv <= stops[i][0]) {
    const [a, ca] = stops[i - 1], [b, cb] = stops[i], t = (bv - a) / (b - a);
    return ca.map((v, k) => Math.round(v + (cb[k] - v) * t));
  }
  return stops[stops.length - 1][1];
}

function updateSky() {
  skyDate = new Date(skyMs());
  const t = A.MakeTime(skyDate), obs = new A.Observer(S.lat, S.lon, 0);
  const r = A.Rotation_EQJ_HOR(t, obs).rot;
  rot = r;
  const xf = (src, dst, n) => {
    for (let i = 0; i < n * 3; i += 3) {
      const x = src[i], y = src[i + 1], z = src[i + 2];
      const hx = r[0][0] * x + r[1][0] * y + r[2][0] * z;
      const hy = r[0][1] * x + r[1][1] * y + r[2][1] * z;
      const hz = r[0][2] * x + r[1][2] * y + r[2][2] * z;
      dst[i] = -hy; dst[i + 1] = hx; dst[i + 2] = hz; // east, north, up
    }
  };
  const q = era.on ? era : { s: sEq, l: lEq, c: cEq, g: gEq, p: pEq, w: wEq };
  xf(q.s, sH, sEq.length / 3); xf(q.l, lH, NL); xf(q.c, cH, CONS.length); xf(mEq, mH, MES.length); xf(dEq, dH, NDS); xf(fEq, fH, DF.length); xf(q.g, gH, shapes.length); xf(q.p, pH, pMag.length); xf(q.w, wH, folk.length);
  if (era.on) { keepLock(); dirty = true; return; } // the Sun, the Moon and the planets are left out
  for (const b of bod) {
    try {
      const e = A.Equator(b.n, t, obs, true, true);
      const h = A.Horizon(t, obs, e.ra, e.dec);
      b.alt = h.altitude; b.az = h.azimuth;
      const ca = Math.cos(b.alt * D);
      b.h = [ca * Math.sin(b.az * D), ca * Math.cos(b.az * D), Math.sin(b.alt * D)];
      const l = A.Illumination(b.n, t); b.mag = l.mag; b.lit = l.phase_fraction; b.dist = e.dist;
    } catch (err) { b.h = [0, 0, -1]; }
  }
  moonPhase = A.MoonPhase(t); updateUmbra(t); updateLuna(t);
  sunAlt = bod[0].alt; updateStation(skyDate.getTime());
  updateMoonsMinor(t); updateRadiants(t); algolMag = algolAt(skyDate.getTime()); updateNova(skyDate.getTime()); setNorth();
  keepLock(); dirty = true;
}

/* ---------- stars that change ---------- */
// Algol is two stars that circle each other. Every 69 hours the dimmer one covers most of the brighter for some ten hours. mid: a moment of mid-eclipse as
// seen from the Sun (Julian day); it and the period are fitted to Sky & Telescope's list and drift by minutes over the years (UPDATING.md).
// curve: brightness by hours from mid-eclipse; dim: from when to when it looks clearly fainter, in hours either side
const ALGOL = { i: SINFO.findIndex((r) => r[0] === 14576), mid: 2459582.4986, days: 2.86735046, curve: [[0, 3.39], [0.5, 3.33], [1, 3.16], [1.5, 2.93], [2, 2.71], [3, 2.38], [4, 2.19], [5, 2.12]], dim: 1.6 };
let algolMag = 2.12; // at the displayed moment
// the mid-eclipse nearest to a moment, or `n` later: its light arrives up to 5 minutes earlier here than at the Sun, or later, by the Earth's place on its orbit
function algolMid(ms, n = 0) {
  const jd = ms / 864e5 + 2440587.5, k = ALGOL.i * 3, late = (x) => { const e = A.HelioVector("Earth", timeAt(x)); return (e.x * sEq[k] + e.y * sEq[k + 1] + e.z * sEq[k + 2]) / 173.1446; };
  const mid = (ALGOL.mid + (Math.round((jd + late(ms) - ALGOL.mid) / ALGOL.days) + n) * ALGOL.days - 2440587.5) * 864e5; return mid - late(mid) * 864e5;
}
function algolFact() {
  const ms = skyMs(), at = [0, 1].map((n) => algolMid(ms, n)).find((x) => x + ALGOL.dim * 36e5 > ms), on = at - ALGOL.dim * 36e5 < ms, day = noonBefore(at) !== noonBefore(ms);
  return `${FACTS.Algol} ${on ? "It is dim now, faintest" : "Faintest next"} ${day ? "on " + fmtTime(at, { weekday: "long" }) + " " : ""}at ${hm(at)}.`;
}
function algolAt(ms) {
  const h = Math.abs(ms - algolMid(ms)) / 36e5, c = ALGOL.curve, k = c.findIndex((q) => q[0] > h); if (k < 0) return c[c.length - 1][1];
  const [a, b] = [c[k - 1], c[k]]; return a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0]);
}
// the eclipses in a span of time whose middle can be seen from here: in the dark and high enough to compare it with the stars around
function algolDips(from, to) {
  const out = [], g = { t: "s", i: ALGOL.i }; if (!S.changing) return out;
  for (let n = 0, at; (at = algolMid(from, n)) < to; n++) {
    const start = at - ALGOL.dim * 36e5, end = at + ALGOL.dim * 36e5; if (end <= from) continue;
    const h = altAzAt(g, at); if (h.alt > 15 && altAzAt(SUN, at).alt < -12) out.push({ g, at, start, end, ...h });
  }
  return out;
}
const magNow = (i) => (era.on ? era.mag[i] : i === ALGOL.i && S.changing ? algolMag : st[i * 4 + 2]);

/* ---------- the sky of other ages: where the stars stood, and will stand ---------- */
// ages/motion.json (made by tools/mkages.py) says how each star moves: those of the map, and some 5,000 that are too faint for it today but come close enough at
// another time. A star goes straight on, so its place at any time is at + by × years, in light-years from the Sun. Stars and galaxies are all that is known
// so far from today: the Sun, the Moon, the planets, clusters and nebulae are left out, and so is the ground, because no one can say how the Earth is turned then.
// The map stays turned as it is now, which shows where the stars of tonight's sky go. s, l, c, g, p, w: the places of sEq, lEq, cEq, gEq, pEq and wEq at that time.
// all: how many stars; order: those bright enough to be seen, brightest first; kept: how well each constellation holds together, 0 to 1; play: the time runs on by itself
const AGE = 5e6, LY_S = 299792.458, HIDE = 6.2, era = { on: false, years: 0, all: NS, at: null, by: null, mag: null, far: null, order: [], kept: [], play: false };
const dusk = () => (era.on ? -90 : sunAlt);
// the tape: a thousand years around today take as much room as from one million to three
const agePx = (y) => 80 * Math.asinh(y / 1000), ageAt = (px) => 1000 * Math.sinh(px / 80), AGE_END = agePx(AGE);
function ageTxt(y) {
  const a = Math.round(sig(Math.abs(y), 2)), n = a >= 1e6 ? nf(a / 1e6, 1) + " million" : nf(a, 0); if (a < 50) return "Today";
  return y < 0 ? n + " years ago" : "in " + n + " years";
}
const isGal = (o) => (o.t === "m" ? "sei".includes(MES[o.i][2]) : o.t === "d" && DS[o.i][2] !== "GCl" && DS[o.i][2][0] === "G");
const lasts = (o) => "schw".includes(o.t) || isGal(o); // what there is at other times, too
async function loadAges() {
  let f; if (!era.at) try { f = await (await fetch("ages/motion.json")).json(); } catch (e) { return false; }
  if (era.at) return true;
  const more = f.more, n = era.all = NS + more.length, at = new Float64Array(n * 3), by = new Float64Array(n * 3), m0 = era.m0 = new Float64Array(n), d0 = era.d0 = new Float64Array(n), eq = new Float32Array(n * 3);
  era.rv = new Float64Array(n); era.eq = eq; eq.set(sEq);
  more.forEach(([id, ra, dec, mag, bv, ly, , , , spec], k) => {
    const i = NS + k; st.push(ra, dec, mag, bv); sCol.push(bvColor(bv)); eqv(ra, dec, eq, i * 3); SINFO.push([typeof id === "number" ? id : 0, ly, spec, 0, 0, 0, 0, -1, "", null, null, 0]); if (typeof id === "string") NAMES[i] = [id, "", ""];
  });
  for (let i = 0; i < n; i++) {
    const k = i * 3, [pmE, pmN, rv, ly] = i < NS ? f.own[i] : [...more[i - NS].slice(6, 9), more[i - NS][5]], d = d0[i] = ly || (SINFO[i][1] > 0 ? SINFO[i][1] : 3000), r = st[i * 4] * D, c = st[i * 4 + 1] * D;
    const e = [-Math.sin(r), Math.cos(r), 0], u = [Math.cos(c) * Math.cos(r), Math.cos(c) * Math.sin(r), Math.sin(c)], v = 4.74047e-3 * d / 3.261564; // km/s for each milliarcsecond a year
    const up = [-Math.sin(c) * Math.cos(r), -Math.sin(c) * Math.sin(r), Math.cos(c)]; m0[i] = i === NOVA ? 10 : st[i * 4 + 2]; era.rv[i] = rv == null ? NaN : rv;
    for (let j = 0; j < 3; j++) { at[k + j] = u[j] * d; by[k + j] = (u[j] * (rv || 0) + (e[j] * pmE + up[j] * pmN) * v) / LY_S; }
  }
  sEq = FIXED.s = eq; sH = new Float32Array(n * 3); era.mag = new Float32Array(n); era.far = new Float32Array(n);
  for (const [k, len] of [["s", n * 3], ["l", NL * 3], ["c", CONS.length * 3], ["g", shapes.length * 3], ["p", pMag.length * 3], ["w", folk.length * 3]]) era[k] = new Float32Array(len);
  // the star at each end of a line, and those of each constellation; the stars of other peoples that the map lacks are among the visitors, or stay where they are
  era.ends = Array.from({ length: NL }, (_, j) => { let b = 0, best = -1; for (let i = 0, k = 0; i < n; i++, k += 3) { const c = lEq[j * 3] * eq[k] + lEq[j * 3 + 1] * eq[k + 1] + lEq[j * 3 + 2] * eq[k + 2]; if (c > best) { best = c; b = i; } } return b; });
  era.con = CONS.map((_, c) => [...new Set(era.ends.filter((_, j) => segCon[j >> 1] === c))]); era.gap = era.con.map((l) => middle(l, eq).map((x, j) => x));
  const hip = new Map(SINFO.map((r, i) => [r[0], i])); era.folk = [...pIdx].map(([h, k]) => (pStar[k] >= 0 ? pStar[k] : h > 0 && hip.has(h) ? hip.get(h) : -1));
  era.at = at; era.by = by; FIND = null; updateSky(); return true;
}
const middle = (l, a) => norm(l.reduce((s, i) => [s[0] + a[i * 3], s[1] + a[i * 3 + 1], s[2] + a[i * 3 + 2]], [0, 0, 0]));
const apartNow = (l, was, now) => wideOf(l, now) > wideOf(l, was) + 25; // a pattern that nobody would know any more
const wideOf = (l, a) => { let c = 1; for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) c = Math.min(c, a[l[i] * 3] * a[l[j] * 3] + a[l[i] * 3 + 1] * a[l[j] * 3 + 1] + a[l[i] * 3 + 2] * a[l[j] * 3 + 2]); return Math.acos(Math.max(-1, c)) / D; };
function setAge(years) {
  const y = era.years = Math.max(-AGE, Math.min(AGE, years)), { at, by, s, mag, far, d0, m0, order } = era; order.length = 0;
  for (let i = 0, k = 0; i < era.all; i++, k += 3) {
    const a = at[k] + by[k] * y, b = at[k + 1] + by[k + 1] * y, c = at[k + 2] + by[k + 2] * y, d = far[i] = Math.sqrt(a * a + b * b + c * c);
    s[k] = a / d; s[k + 1] = b / d; s[k + 2] = c / d; mag[i] = m0[i] + 5 * Math.log10(d / d0[i]); if (mag[i] < HIDE) order.push(i);
  }
  order.sort((a, b) => mag[a] - mag[b]);
  const put = (to, k, from, i) => { to[k * 3] = from[i * 3]; to[k * 3 + 1] = from[i * 3 + 1]; to[k * 3 + 2] = from[i * 3 + 2]; };
  era.ends.forEach((i, j) => put(era.l, j, s, i)); era.folk.forEach((i, k) => (i < 0 ? put(era.p, k, pEq, k) : put(era.p, k, s, i)));
  era.con.forEach((l, c) => { const m = middle(l, s); era.c.set(norm(m.map((x, j) => x + cEq[c * 3 + j] - era.gap[c][j])), c * 3); }); // the name moves with the stars
  shapes.forEach((g, i) => era.g.set(middle(g.stars, s), i * 3)); folk.forEach((f, i) => era.w.set(middle(f.stars, era.p), i * 3));
  era.look = F; target = null; updateSky(); fmtClock();
}
// how much of a line is left: it fades as its two stars part, meet or turn around each other, from 8 to 20 degrees, and as both wander off, from 30 to 55
const lineLeft = (a, b, eq, now) => {
  const x = now[a] - eq[a], y = now[a + 1] - eq[a + 1], z = now[a + 2] - eq[a + 2];
  return Math.max(0, Math.min(1, 1.67 - Math.hypot(now[b] - eq[b] - x, now[b + 1] - eq[b + 1] - y, now[b + 2] - eq[b + 2] - z) / D / 12, 2.2 - Math.hypot(x, y, z) / D / 25));
};
async function startAges() {
  if (!(await loadAges())) return toast("The stars' movements need a connection the first time.");
  if (era.on || !timeBar.open) return; if (goal && !lasts(goal)) $("guideStop").click(); endTrail(); endCheck(); if (pinned && !lasts(pinned)) pinned = null;
  era.on = true; setAge(0); showAges();
}
function endAges() { if (!era.on) return; era.on = era.play = false; era.years = 0; timeBar.v = 0; timeBar.to = null; updateSky(); fmtClock(); showAges(); }
function showAges() {
  $("tapeHours").setAttribute("aria-pressed", !era.on); $("tapeAges").setAttribute("aria-pressed", era.on); $("dateBtn").hidden = era.on; $("playBtn").hidden = !era.on; $("alignBtn").hidden = era.on || V.mode !== "point"; showPlay(); lastKey = ""; updateCard(true); dirty = true;
}
function showPlay() { $("playBtn").classList.toggle("on", era.play); $("playBtn").setAttribute("aria-label", era.play ? "Pause" : "Play"); $("playBtn").title = era.play ? "Pause" : "Play"; }
function playAges(on) { era.play = on; timeBar.v = 0; if (on && era.years >= AGE * 0.999) setAge(-AGE); timeBar.last = performance.now(); showPlay(); }
// the pole of the sky at a time, from the long-term precession of Vondrák, Capitaine and Wallace (2011), good to 200,000 years either way: https://doi.org/10.1051/0004-6361/201117274
const POLE = [[256.75, -819.940624, 75004.344875, 81491.287984, 1558.515853], [708.15, -8444.676815, 624.033993, 787.163481, 7774.939698], [274.2, 2600.009459, 1251.136893, 1251.296102, -2219.534038], [241.45, 2755.17563, -1102.212834, -1257.950837, -2523.969396],
  [2309, -167.659835, -2660.66498, -2966.79973, 247.850422], [492.2, 871.855056, 699.291817, 639.744522, -846.485643], [396.1, 44.769698, 153.16722, 131.600209, -1393.124055], [288.9, -512.313065, -950.865637, -445.040117, 368.526116], [231.1, -819.415595, 499.754645, 584.522874, 749.045012],
  [1610, -538.071099, -145.18821, -89.756563, 444.704518], [620, -189.793622, 558.116553, 524.42963, 235.934465], [157.87, -402.922932, -23.923029, -13.549067, 374.049623], [220.3, 179.516345, -165.405086, -210.157124, -171.33018], [1200, -9.814756, 9.344131, -44.919798, -22.899655]];
const POLE_SPAN = 2e5;
function poleAt(years) { // years from 2000
  const t = years / 100, k = D / 3600; let x = 5453.282155 + t * (0.4252841 + t * (-0.00037173 - t * 1.52e-7)), y = -73750.93035 + t * (-0.7675452 + t * (-0.00018725 + t * 2.31e-7));
  for (const [p, a, b, c, d] of POLE) { const w = 2 * Math.PI * t / p; x += Math.cos(w) * a + Math.sin(w) * c; y += Math.cos(w) * b + Math.sin(w) * d; }
  x *= k; y *= k; return [x, y, Math.sqrt(Math.max(0, 1 - x * x - y * y))];
}
function drawPoles() { // where the Earth's axis points, and the circle it goes around in 26,000 years. Returns the two poles for their names
  const out = [], y = era.years; if (Math.abs(y) > POLE_SPAN) return out; ctx.save(); ctx.strokeStyle = "rgba(241,180,92,0.4)"; ctx.lineWidth = 1.2; ctx.setLineDash([2, 5]);
  const at = (v) => { proj(...horOf(v[0], v[1], v[2])); return P.c > 0.05 && { x: P.x, y: P.y }; };
  for (const side of [1, -1]) {
    ctx.beginPath(); let pen = false; for (let k = -36; k <= 36; k++) { const p = at(poleAt(y + k * 358).map((x) => x * side)); if (p && pen) ctx.lineTo(p.x, p.y); else if (p) ctx.moveTo(p.x, p.y); pen = !!p; } ctx.stroke();
    const p = at(poleAt(y).map((x) => x * side)); if (p) out.push({ ...p, txt: side > 0 ? "North Pole" : "South Pole" });
  }
  ctx.setLineDash([]); ctx.strokeStyle = "rgba(241,180,92,0.95)"; ctx.lineWidth = 1.6; ctx.beginPath(); for (const p of out) { ctx.moveTo(p.x - 6, p.y); ctx.lineTo(p.x + 6, p.y); ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x, p.y + 6); } ctx.stroke(); ctx.restore(); return out;
}
function course(i) { // the way of a star: v: the direction in which it flies, u: the one square to it on the side where it passes us, at the distance b; a: how far along it is today, all in light-years
  const X = era.at.subarray(i * 3, i * 3 + 3), V = era.by.subarray(i * 3, i * 3 + 3), w = Math.hypot(V[0], V[1], V[2]) || 1e-12, v = [V[0] / w, V[1] / w, V[2] / w], a = dot(X, v), r = [0, 1, 2].map((k) => X[k] - a * v[k]), b = Math.hypot(...r) || 1e-9;
  return { v, u: r.map((x) => x / b), a, b, w, near: -a / w, angle: (y) => Math.atan2(a + w * y, b), years: (q) => (b * Math.tan(q) - a) / w, to: (q) => [0, 1, 2].map((k) => v[k] * Math.sin(q) + r[k] / b * Math.cos(q)) };
}
function drawWay(i) { // across the sky, from five million years ago to five million from now. Returns the times to write along it
  const c = course(i), from = c.angle(-AGE), to = c.angle(AGE), n = Math.max(2, Math.ceil((to - from) / D / 2)), out = [], at = (q) => { const v = c.to(q); proj(...horOf(v[0], v[1], v[2])); return P.c > (camOn ? 0.12 : 0.05) && { x: P.x, y: P.y }; };
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = `rgb(${sCol[i]})`; ctx.lineCap = "round"; ctx.lineWidth = 1.5; let p = at(from);
  for (let k = 1; k <= n; k++) { const q = from + (to - from) * k / n, r = at(q); ctx.globalAlpha = c.years(q - (to - from) / n / 2) < era.years ? 0.3 : 0.65; if (p && r) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(r.x, r.y); ctx.stroke(); } p = r; }
  for (const y of [0, 1e4, -1e4, 1e5, -1e5, 1e6, -1e6, AGE, -AGE]) { const q = at(c.angle(y)); if (!q || out.some((o) => Math.hypot(o.x - q.x, o.y - q.y) < 9)) continue; ctx.globalAlpha = y < era.years ? 0.5 : 1; ctx.beginPath(); ctx.arc(q.x, q.y, 2.4, 0, Math.PI * 2); ctx.fill(); out.push({ ...q, txt: ageTxt(y) }); }
  ctx.restore(); return out;
}
// how far off the place of a star can be at that time, in degrees. Its speed towards or away from us is known to about 1 km/s (0.3 for the visitors, 20 where nobody
// has measured it), its movement and distance to 0.1 thousandths of an arcsecond (0.4 for bright stars). The pull of the Milky Way, which is left out, bends its way a little
function ageError(i) {
  const y = era.years, k = i * 3, d = era.d0[i], far = era.far[i], c = Math.min(1, era.s[k] * sEq[k] + era.s[k + 1] * sEq[k + 1] + era.s[k + 2] * sEq[k + 2]), side = Math.sqrt(1 - c * c), fine = i >= NS ? 0.05 : era.m0[i] < 3.6 ? 0.4 : 0.1, rv = era.rv[i], t = Math.abs(y) / LY_S, pc = d / 3.261564;
  const err = Math.hypot((isNaN(rv) ? 20 : i >= NS ? 0.3 : 1) * t * side, 4.74047e-3 * fine * pc * t, Math.min(0.5, fine * pc / 1000) * (rv || 0) * t * side); return Math.hypot(Math.atan2(err, far) / D, 0.08 * (y / 1e6) ** 2);
}
function describeThen(o) {
  const y = era.years; if (isGal(o)) return { ...describeNow(o), b: [], pass: "" };
  if (o.t === "s") {
    const i = o.i, n = NAMES[i], inf = SINFO[i] || [], c = course(i), rank = era.order.indexOf(i) + 1, off = ageError(i), k = i * 3, moved = Math.acos(Math.min(1, era.s[k] * sEq[k] + era.s[k + 1] * sEq[k + 1] + era.s[k + 2] * sEq[k + 2])) / D, far = inf[1] > 0 || i >= NS, deg = (x) => nf(x, x < 9.95 ? 1 : 0) + "°";
    let con = n && SKY.full[n[2]]; if (!con) try { con = SKY.full[A.Constellation(st[i * 4] / 15, st[i * 4 + 1]).symbol]; } catch (e) { /* none */ }
    const near = era.m0[i] + 5 * Math.log10(c.b / era.d0[i]), soon = far && Math.abs(c.near) < AGE;
    const small = $("card").classList.contains("name") && [rank === 1 ? "Brightest" : "Star", far && fmtLy(era.far[i]), magTxt(era.mag[i])].filter(Boolean).join(" · "); // with the name alone, what changes with the time
    return { key: "s" + i, kind: small || (rank === 1 ? "Brightest star" : inf[7] >= 0 ? KINDS[inf[7]] : "Star") + (con ? " · " + con : ""), name: starName(i), alias: n && n[0] && n[1] ? n[1] : "",
      a: [["Distance", far ? fmtLy(era.far[i]) : "unknown"], ["Moved", deg(moved)], ["Place", off > 45 ? "Unknown" : "±" + (off < 0.05 ? "0°" : deg(off))]], s1l: "Brightness", s1: magTxt(era.mag[i]), b: [["Today", magTxt(era.m0[i])], ["Rank", rank ? ord(rank) : "—"]],
      pass: soon ? `Closest ${ageTxt(c.near).toLowerCase()}: ${fmtLy(c.b)}, ${magTxt(near)}` : "", fact: y > 1e5 && inf[6] >= 8 && inf[7] >= 2 ? "It may have exploded by then." : "", meta: "" };
  }
  const f = o.t === "w" ? folk[o.i] : null, l = o.t === "c" ? era.con[o.i] : f ? f.stars.map((k) => era.folk[k]).filter((i) => i >= 0) : shapes[o.i].stars, name = goalName(o), key = o.t + o.i;
  if (f && f.one && l.length) return { ...describeThen({ t: "s", i: l[0] }), key, kind: f.adj + " star", name, alias: "" };
  const best = l.reduce((a, i) => (a < 0 || era.mag[i] < era.mag[a] ? i : a), -1), next = l.reduce((a, i) => (a < 0 || era.far[i] < era.far[a] ? i : a), -1), w = (a) => nf(wideOf(l, a), 0) + "°";
  return { key, kind: f ? f.adj + " constellation" : o.t === "c" ? "Constellation" : "Star pattern", name, alias: o.t === "c" ? MEANING[CONS[o.i][0]] || "" : "", a: l.length ? [["Width", w(era.s)], ["Today", w(sEq)], ["Stars", String(l.length)]] : [],
    s1l: "Brightest", s1: best < 0 ? "—" : starName(best), b: best < 0 ? [] : [["Brightness", magTxt(era.mag[best])], ["Nearest", fmtLy(era.far[next])]], pass: "", fact: "", meta: "" };
}

// T Coronae Borealis, the last star of the list. Its brightness is what observers report to AAVSO, stored by .github/workflows/nova.yml.
// While it is bright its place in the list doesn't match its brightness, so what goes through the list by brightness treats it apart
const NOVA = NS - 1, NOVA_URL = "https://raw.githubusercontent.com/marx1980/NightGlass/station-data/nova.json";
let nova = null, novaAsked = 0; // { at, mag }
// how bright it is at a moment: a flare-up fades within days, so a report holds from two days before it to three days after
const novaMag = (ms) => (S.changing && nova && nova.mag < 8 && ms > nova.at - 1728e5 && ms < nova.at + 2592e5 ? nova.mag : 10);
const updateNova = (ms) => { const mag = novaMag(ms); if (mag !== st[NOVA * 4 + 2]) { st[NOVA * 4 + 2] = mag; sCol[NOVA] = bvColor(mag < 8 ? 0.4 : 1.4); } };
function setNova(o) {
  const at = Date.parse(o && o.at), mag = o && o.mag; if (!isFinite(at) || typeof mag !== "number" || !(mag > -2 && mag < 16)) return false; // damaged: treated as missing
  if (nova && nova.at === at && nova.mag === mag) return false; // nothing new
  nova = { at, mag }; eventsKey = noticeKey = ""; return true;
}
async function loadNova() { // every ten minutes, as a flare-up is news; the stored copy serves until then, and offline
  if (!S.changing || Date.now() - novaAsked < 6e5) return; novaAsked = Date.now();
  try {
    const r = await fetch(NOVA_URL, { cache: "no-cache" }); if (!r.ok) return;
    const o = await r.json(); if (!setNova(o)) return;
    try { localStorage.setItem("nightglass-nova", JSON.stringify(o)); } catch (e) {}
    updateSky(); updateCard(true); dirty = true; idle(showNotice); if (!$("tonightScrim").hidden && !$("tonightPane").hidden) fillTonight();
  } catch (e) { novaAsked = Date.now() - 54e4; } // no connection: ask again in a minute
}

/* ---------- camera ---------- */
const V = { mode: "drag", az: 180, alt: 35, fov: 70 };
let F = [0, 1, 0], U = [0, 0, 1], R = [1, 0, 0];
let pF = null, pU = null; // smoothed sensor vectors
let cx = 0, cy = 0, sc = 1, W = 0, H = 0, DPR = 1, dirty = true;

function setDragCam() {
  const a = V.az * D, h = V.alt * D;
  F = [Math.sin(a) * Math.cos(h), Math.cos(a) * Math.cos(h), Math.sin(h)];
  R = [Math.cos(a), -Math.sin(a), 0];
  U = cross(R, F);
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sideways = (a) => { const b = norm(cross(a, Math.abs(a[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])); return [b, cross(a, b)]; }; // two directions square to a and to each other
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

let barEnd = 70; // where the top bar ends
const COVERS = [...document.querySelectorAll(".where button, .bar .seg, .bar .icon, .zoom button, .notice, .guide")]; // what lies on the map
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2.5);
  W = cv.clientWidth; H = cv.clientHeight; barEnd = document.querySelector("header").getBoundingClientRect().bottom;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  dirty = true;
}
function setScale() {
  cx = W / 2; cy = H / 2;
  // camera view uses a flat (gnomonic) projection so the map matches a camera lens
  sc = camOn ? (Math.min(W, H) / 2) / Math.tan(V.fov * D / 2) : (Math.min(W, H) / 2) / (2 * Math.tan(V.fov * D / 4));
}
const P = { x: 0, y: 0, c: 0 };
function proj(x, y, z) {
  const a = x * R[0] + y * R[1] + z * R[2], b = x * U[0] + y * U[1] + z * U[2], c = x * F[0] + y * F[1] + z * F[2];
  const k = camOn ? 1 / Math.max(c, 1e-3) : 2 / Math.max(1 + c, 1e-4);
  P.x = cx + a * k * sc; P.y = cy - b * k * sc; P.c = c;
  return P;
}
const onScreen = (m) => P.c > (camOn ? 0.1 : -0.2) && P.x > -m && P.x < W + m && P.y > -m && P.y < H + m;

/* ---------- familiar shapes: star patterns with a name of their own ---------- */
// [name, other names, a fact, lines]. A line goes from star to star, each by its name or by its letter and constellation. Object type "h"
const SHAPES = [
  ["Big Dipper", ["Plough", "Plow"], "The two stars at the end of the bowl, Merak and Dubhe, point to the North Star.", "Alkaid Mizar Alioth Megrez Dubhe Merak Phecda Megrez"],
  ["Little Dipper", [], "The North Star is the end of its handle. Only the two at the far end of the bowl are bright as well.", "Polaris Yildun ε:UMi ζ:UMi Kochab Pherkad η:UMi ζ:UMi"],
  ["Summer Triangle", [], "In a dark sky the Milky Way runs through it, between Vega and Altair.", "Vega Deneb Altair Vega"],
  ["Winter Triangle", [], "Three of the ten brightest stars in the sky.", "Betelgeuse Sirius Procyon Betelgeuse"],
  ["Winter Hexagon", ["Winter Circle"], "Six bright stars from six constellations around Betelgeuse.", "Rigel Aldebaran Capella Pollux Procyon Sirius Rigel"],
  ["Spring Triangle", [], "Follow the curve of the Big Dipper's handle to Arcturus, then on to Spica.", "Arcturus Spica Regulus Arcturus"],
  ["Great Diamond", ["Diamond of Virgo"], "Its southern half, below the line from Arcturus to Denebola, is an almost even triangle.", "Cor_Caroli Arcturus Spica Denebola Cor_Caroli"],
  ["Great Square of Pegasus", ["Square of Pegasus"], "Count the stars inside it: a dozen or more means a dark sky.", "Alpheratz Scheat Markab Algenib Alpheratz"],
  ["Northern Cross", [], "The Milky Way runs along its long beam, from Deneb to Albireo.", "Deneb Sadr η:Cyg Albireo;Aljanah Sadr δ:Cyg"],
  ["Orion's Belt", ["Belt of Orion", "Three Kings", "Three Sisters"], "It points to Sirius on one side and to Aldebaran on the other.", "Alnitak Alnilam Mintaka"],
  ["Sickle", ["Sickle of Leo"], "The lion's head and mane, like a question mark the wrong way round. Regulus is the dot.", "Regulus η:Leo Algieba ζ:Leo μ:Leo ε:Leo"],
  ["Teapot", [], "The centre of the Milky Way lies just off its spout.", "λ:Sgr φ:Sgr ζ:Sgr ε:Sgr δ:Sgr λ:Sgr;δ:Sgr γ2:Sgr ε:Sgr;φ:Sgr σ:Sgr τ:Sgr ζ:Sgr"],
  ["Keystone", [], "The Great Hercules Cluster is on its western side, a third of the way down from the top.", "π:Her η:Her ζ:Her ε:Her π:Her"],
  ["Circlet", ["Circlet of Pisces"], "A faint ring below the Great Square of Pegasus.", "γ:Psc b:Psc θ:Psc ι:Psc 19:Psc λ:Psc κ:Psc γ:Psc"],
  ["Water Jar", [], "Four stars in a small Y, from which the water of Aquarius flows.", "γ:Aqr ζ1:Aqr η:Aqr;ζ1:Aqr π:Aqr"],
  ["W of Cassiopeia", [], "Opposite the Big Dipper, with the North Star between them.", "Caph Shedar Navi Ruchbah Segin"],
  ["Kite", ["Ice Cream Cone"], "Arcturus is where its tail begins.", "Arcturus ε:Boo δ:Boo β:Boo γ:Boo ρ:Boo Arcturus"],
  ["Fish Hook", ["Maui's Fishhook"], "In Hawaii and New Zealand it is the hook with which Māui pulled islands from the sea.", "Antares τ:Sco ε:Sco μ1:Sco ζ2:Sco η:Sco θ:Sco ι1:Sco κ:Sco λ:Sco υ:Sco"],
  ["Job's Coffin", [], "Small and faint, but easy to spot in a dark sky.", "α:Del β:Del δ:Del γ2:Del α:Del"],
  ["Face of the Bull", ["V of Taurus"], "All but Aldebaran belong to the Hyades, a star cluster 150 light-years away.", "ε:Tau δ:Tau γ:Tau θ2:Tau Aldebaran"],
  ["Dragon's Head", ["Lozenge"], "The faintest of the four is a pair of twin stars in binoculars.", "β:Dra γ:Dra ξ:Dra ν2:Dra β:Dra"],
  ["Leaps of the Gazelle", ["Three Leaps of the Gazelle"], "Three pairs of stars: the tracks of a gazelle, and also the feet of the Great Bear.", "ι:UMa κ:UMa;λ:UMa μ:UMa;ν:UMa ξ:UMa"],
  ["Southern Cross", [], "Its long beam points to the south pole of the sky, four and a half lengths on.", "Acrux Gacrux;Mimosa Imai"],
  ["Southern Pointers", ["The Pointers"], "They point to the Southern Cross.", "Rigil_Kentaurus Hadar"],
  ["False Cross", [], "Larger and fainter than the Southern Cross, and often taken for it.", "Avior Markeb;Aspidiske Alsephina"],
  ["Diamond Cross", [], "Between the Southern Cross and the False Cross.", "Miaplacidus θ:Car;υ:Car ω:Car"],
];
const starBy = new Map(); for (const [i, n] of Object.entries(NAMES)) for (const k of [n[0].replace(/ /g, "_"), n[1].split(" ")[0] + ":" + n[2]]) if (k && !starBy.has(k)) starBy.set(k, +i); // of two with one name the brighter
function extent(stars, eq) { // the middle of a pattern, the angle from there to its farthest star, and the largest between two of its stars
  const at = stars.map((i) => [eq[i * 3], eq[i * 3 + 1], eq[i * 3 + 2]]), far = (m) => at.reduce((a, b) => (dot(b, m) < dot(a, m) ? b : a)), angle = (a, b) => Math.acos(Math.min(1, dot(a, b))) / D;
  let mid = norm(at.reduce((s, v) => s.map((x, k) => x + v[k]), [0, 0, 0])); for (let k = 2; k < 60; k++) { const f = far(mid); mid = norm(mid.map((x, j) => x + (f[j] - x) / k)); }
  return { mid, half: angle(far(mid), mid), wide: Math.max(...at.map((a) => angle(far(a), a))) };
}
const shapes = SHAPES.map(([name, alts, fact, lines]) => {
  const l = lines.split(";").map((x) => x.split(" ").map((k) => starBy.get(k))), stars = [...new Set(l.flat())].sort((a, b) => a - b);
  return { name, alts, fact, lines: l, stars, ...extent(stars, sEq) };
});
const gEq = new Float32Array(shapes.length * 3), gH = new Float32Array(shapes.length * 3); shapes.forEach((s, i) => gEq.set(s.mid, i * 3));
function shapeLines(s, clear, h = sH, all) { // adds its lines to the path being drawn; clear: how far they end from the stars, h: where these are, all: also those whose stars have parted
  for (const l of s.lines) for (let k = 1; k < l.length; k++) {
    const a = l[k - 1] * 3, b = l[k] * 3, min = camOn ? 0.12 : 0.05; if (era.on && !all && lineLeft(a, b, h === sH ? sEq : pEq, h === sH ? era.s : era.p) < 0.3) continue; proj(h[a], h[a + 1], h[a + 2]); if (P.c < min) continue; const x = P.x, y = P.y; proj(h[b], h[b + 1], h[b + 2]); if (P.c < min) continue;
    const dx = P.x - x, dy = P.y - y, L = Math.hypot(dx, dy), g = clear / L; if (L > clear * 2 + 2) { ctx.moveTo(x + dx * g, y + dy * g); ctx.lineTo(P.x - dx * g, P.y - dy * g); }
  }
}
const chosenShape = () => [pinned, goal].filter((o) => o && o.t === "h").map((o) => o.i);
function drawShapes() {
  const own = chosenShape(); if (!S.shapes && !own.length) return;
  ctx.strokeStyle = "rgba(236,160,184,0.7)"; ctx.lineWidth = 1.3; ctx.beginPath(); shapes.forEach((s, i) => { if (S.shapes || own.includes(i)) shapeLines(s, 6, sH, own.includes(i)); }); ctx.stroke();
}
function labelShapes(place) { // in the middle of a wide one, under a small one. The one you are guided to has its name at the top
  const own = chosenShape();
  shapes.forEach((s, i) => {
    if ((!S.shapes && !own.includes(i)) || (goal && goal.t === "h" && goal.i === i) || (era.on && !own.includes(i) && apartNow(s.stars, sEq, era.s))) return; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const k of s.stars) { proj(sH[k * 3], sH[k * 3 + 1], sH[k * 3 + 2]); if (P.c < 0.1) return; x0 = Math.min(x0, P.x); x1 = Math.max(x1, P.x); y0 = Math.min(y0, P.y); y1 = Math.max(y1, P.y); }
    const big = x1 - x0 > 130 && y1 - y0 > 60; proj(gH[i * 3], gH[i * 3 + 1], gH[i * 3 + 2]); const x = big ? P.x : (x0 + x1) / 2, y = big ? P.y : y1 + 18; if (x1 - x0 + y1 - y0 < 24 || x < 0 || x > W || y < 0 || y > H) return;
    const w = place(s.name, x, y, "600 12.5px " + uiFont, "#eca8bc", true); if (w) cands.push({ t: "h", i, x, y: y - 4, w: 8, lx: x, ly: y - 4, lw: w / 2 });
  });
}
function describeShape(o) {
  const s = shapes[o.i], aa = altaz(goalH(o)), cons = [...new Set(s.stars.map((i) => NAMES[i][2]))].map((c) => SKY.full[c] || c), names = s.stars.map((i) => NAMES[i][0]).filter(Boolean);
  return { key: "h" + o.i, kind: "Star pattern" + (cons.length < 3 ? " · " + cons.join(", ") : ""), name: s.name, alias: s.alts.join(" · "), a: [["Stars", String(s.stars.length)], ["Width", nf(s.wide, s.wide < 10 ? 1 : 0) + "°"], ["Faintest", magTxt(st[s.stars[s.stars.length - 1] * 4 + 2])]],
    s1l: "Brightest", s1: starName(s.stars[0]), alt: aa.alt, az: aa.az, fact: s.fact, meta: names.length > 1 ? sentence([listing(names)]) : "" };
}

/* ---------- constellations of other peoples ---------- */
// PEOPLES (data/skies.json, made by tools/mkskies.py): [id, name in Display, adjective, constellations], each constellation as [key, English name, own name,
// how to say it, 1 for a lunar mansion, a fact, lines]. The lines go from star to star by Hipparcos number. Object type "w"
const FOLK = PEOPLES.peoples, pIdx = new Map(), pStar = [], pMag = [], pVec = [], hipStar = new Map(SINFO.map((r, i) => [r && r[0], i]));
function folkStar(hip) { // its place in pEq
  if (pIdx.has(hip)) return pIdx.get(hip); const i = hipStar.has(hip) ? hipStar.get(hip) : -1, m = PEOPLES.more[hip], v = [0, 0, 0]; if (i < 0) eqv(m[0], m[1], v, 0);
  pIdx.set(hip, pMag.length); pStar.push(i); pMag.push(i < 0 ? m[2] : st[i * 4 + 2]); pVec.push(...(i < 0 ? v : sEq.subarray(i * 3, i * 3 + 3))); return pMag.length - 1;
}
const folk = FOLK.flatMap(([id, , adj, list]) => list.map(([key, en, own, say, mansion, fact, lines]) => {
  const l = lines.split(",").map((x) => x.split(" ").map((h) => folkStar(+h))), stars = [...new Set(l.flat())].sort((a, b) => pMag[a] - pMag[b]);
  return { id, adj, key, en, own, say, mansion, fact, lines: l, stars, one: stars.length === 1, ...extent(stars, pVec) };
}));
const pEq = new Float32Array(pVec), pH = new Float32Array(pVec.length), wEq = new Float32Array(folk.length * 3), wH = new Float32Array(folk.length * 3); folk.forEach((f, i) => wEq.set(f.mid, i * 3));
let people = []; // those of the people chosen in Display, the brightest and largest first; empty for the Western ones
const folkOf = new Map(); // which of them a star belongs to
function setPeople(id) {
  S.people = FOLK.some((p) => p[0] === id) ? id : "western"; FIND = null; folkOf.clear();
  people = folk.map((f, i) => i).filter((i) => folk[i].id === S.people).sort((a, b) => pMag[folk[a].stars[0]] - folk[a].wide / 10 - pMag[folk[b].stars[0]] + folk[b].wide / 10);
  for (const i of [...people].sort((a, b) => folk[b].wide - folk[a].wide)) for (const k of folk[i].stars) if (pStar[k] >= 0) folkOf.set(pStar[k], i); // the smallest one wins
}
const folkName = (f) => (S.own && f.own) || f.en, folkNames = (f) => [...new Set([f.en, f.own, f.say])].filter((x) => x && x !== folkName(f));
const chosenFolk = () => [pinned, goal].filter((o) => o && o.t === "w").map((o) => o.i);
function traceFolk(i, r = 8) { // its lines, or a circle around a single star
  const f = folk[i]; if (!f.one) return shapeLines(f, 5, pH, chosenFolk().includes(i)); proj(wH[i * 3], wH[i * 3 + 1], wH[i * 3 + 2]); if (P.c > 0.05) { ctx.moveTo(P.x + r, P.y); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); }
}
function folkAt(h, max = 9) { // the one nearest to a direction, by its stars and the lines between them; −1 when none is within `max` degrees
  let best = -1, top = Math.cos(max * D);
  for (const i of people) for (const l of folk[i].lines) for (let k = 0; k < l.length; k++) {
    const a = l[k] * 3, b = l[Math.min(k + 1, l.length - 1)] * 3;
    for (let q = 0; q < 1; q += 0.25) { const x = pH[a] + (pH[b] - pH[a]) * q, y = pH[a + 1] + (pH[b + 1] - pH[a + 1]) * q, z = pH[a + 2] + (pH[b + 2] - pH[a + 2]) * q, c = (x * h[0] + y * h[1] + z * h[2]) / Math.hypot(x, y, z); if (c > top) { top = c; best = i; } }
  }
  return best;
}
function drawFolk() {
  const own = chosenFolk().filter((i) => !S.lines || !people.includes(i)), all = S.lines ? people : []; if (!all.length && !own.length) return;
  ctx.strokeStyle = "rgba(130,160,225,0.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); for (const i of [...all, ...own]) traceFolk(i); ctx.stroke();
  const aim = all.length && !pinned ? folkAt(F) : -1; if (aim >= 0) { ctx.strokeStyle = "rgba(160,188,245,0.85)"; ctx.lineWidth = 1.5; ctx.beginPath(); traceFolk(aim); ctx.stroke(); }
}
function labelFolk(place) { // under it or above it, or in the middle of a wide one. Small and faint ones get their name closer in
  const own = chosenFolk(), deep = 2.2 + Math.max(0, Math.log2(70 / V.fov)) * 2.4;
  for (const i of [...own, ...(S.lines ? people.filter((k) => !own.includes(k)) : [])]) {
    const f = folk[i]; if ((goal && goal.t === "w" && goal.i === i) || (era.on && !own.includes(i) && apartNow(f.stars, pEq, era.p))) continue; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, behind = false;
    for (const k of f.stars) { proj(pH[k * 3], pH[k * 3 + 1], pH[k * 3 + 2]); if (P.c < 0.1) { behind = true; break; } x0 = Math.min(x0, P.x); x1 = Math.max(x1, P.x); y0 = Math.min(y0, P.y); y1 = Math.max(y1, P.y); }
    if (behind || (!own.includes(i) && pMag[f.stars[0]] > deep && x1 - x0 + y1 - y0 < 90)) continue;
    const mid = (x0 + x1) / 2, gap = f.one ? 22 : 18; proj(wH[i * 3], wH[i * 3 + 1], wH[i * 3 + 2]); const spots = [[mid, y1 + gap], [mid, y0 - gap + 9]]; if (x1 - x0 > 130 && y1 - y0 > 60) spots.unshift([P.x, P.y]);
    for (const [x, y] of spots) {
      if (x < 0 || x > W || y < 0 || y > H) continue;
      const w = place(folkName(f), x, y, "600 12.5px " + uiFont, "rgba(166,190,240,0.95)", true); if (w) { cands.push({ t: "w", i, x, y: y - 4, w: 8, lx: x, ly: y - 4, lw: w / 2 }); break; }
    }
  }
}
function describeFolk(i, hint = "") {
  const f = folk[i], aa = altaz(goalH({ t: "w", i })), known = f.stars.filter((k) => pStar[k] >= 0), real = f.stars.filter((k) => pMag[k] < 99), names = known.map((k) => NAMES[pStar[k]]).filter((n) => n && n[0]).map((n) => n[0]);
  const west = [...new Set(real.map((k) => { try { return A.Constellation(((Math.atan2(pEq[k * 3 + 1], pEq[k * 3]) / D / 15) + 24) % 24, Math.asin(pEq[k * 3 + 2]) / D).symbol; } catch (e) { return ""; } }))].filter(Boolean).map((c) => SKY.full[c] || c);
  const star = f.one && known.length ? pStar[known[0]] : -1, wide = ["Width", nf(f.wide, f.wide < 10 ? 1 : 0) + "°"];
  return { key: "w" + i, kind: f.adj + (f.mansion ? " · Lunar mansion" : f.one ? " star" : " constellation"), name: folkName(f), alias: folkNames(f).join(" · "),
    a: star >= 0 ? [["Star", starName(star)], ["Distance", fmtLy((SINFO[star] || [])[1])], ["Western", west[0] || "—"]] : [["Stars", String(real.length || "None")], wide, real.length ? ["Faintest", magTxt(pMag[real[real.length - 1]])] : ["Needs", "Dark sky"]],
    s1l: star >= 0 ? "Brightness" : real.length ? "Brightest" : "Made of", s1: star >= 0 ? magTxt(magNow(star)) : !real.length ? "Dark clouds" : names.length && pMag[known[0]] === pMag[real[0]] ? starName(pStar[known[0]]) : magTxt(pMag[real[0]]), alt: aa.alt, az: aa.az,
    fact: [hint, f.fact].filter(Boolean).join(" "), meta: star >= 0 || !real.length ? "" : "Western: " + listing(west) + "." };
}

/* ---------- how dark the sky is here ---------- */
// star: faintest star drawn at the normal zoom. The rest is for the lists, as magnitudes: eye and bin (binoculars) for planets and clusters,
// binSoft and telSoft for faint glows in binoculars and a small telescope. milky: how much of the Milky Way shows. meteors: the share of a shower that is left.
const SKIES = {
  city: { star: 3.3, milky: 0, eye: 2.5, bin: 6.5, binSoft: 4.5, telSoft: 7.5, meteors: 0.15 },
  suburb: { star: 4.1, milky: 0, eye: 3.5, bin: 7.5, binSoft: 6, telSoft: 8.5, meteors: 0.3 },
  country: { star: 4.6, milky: 0.55, eye: 4.5, bin: 8.5, binSoft: 7.5, telSoft: 10, meteors: 0.7 },
  dark: { star: 5, milky: 1, eye: 9, bin: 8.5, binSoft: 9, telSoft: 99, meteors: 1 },
};
if (!Object.hasOwn(SKIES, S.sky)) S.sky = "dark";
const skyHere = () => SKIES[S.sky];
// faintest star and deep-sky object on the map; zooming in goes deeper, as binoculars would
const starLimit = () => (check ? Math.min(6.1, check.mag + 0.1) : trail && trail.at && V.fov < 25 && !camOn ? 6.1 : Math.min(camOn ? 4.6 : 6.1, skyHere().star + Math.log2(70 / V.fov) * 0.7)); // on a path as binoculars show them; in the sky check down to the star asked about
// the faintest star shown inside a cluster, which goes deeper still, and how large a star is at least once zoomed in that far
const deepLimit = () => (camOn ? 0 : Math.min(12.5, skyHere().star + Math.log2(70 / V.fov) * 1.35));
const starSize = (mag, deep) => (V.fov < 14 && mag < deep ? 0.68 + 0.32 * Math.pow(deep - mag, 0.9) : 0);
const dsoLimit = () => Math.min(14, 3 + skyHere().star + Math.log2(70 / V.fov) * 1.4);

/* ---------- drawing ---------- */
const BACK_TO_FRONT = [9, 8, 7, 6, 5, 4, 3, 2, 0, 1]; // the Moon last: it covers the Sun in an eclipse
let cands = [];
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
function skyColor(s = sunAlt) {
  const night = [6, 10, 20], astro = [10, 16, 34], civil = [26, 40, 74], day = [38, 62, 108];
  let c;
  if (s < -18) c = night; else if (s < -12) c = mix(night, astro, (s + 18) / 6);
  else if (s < -6) c = mix(astro, civil, (s + 12) / 6); else if (s < 0) c = mix(civil, day, (s + 6) / 6); else c = day;
  return c;
}

/* ---------- the Milky Way ---------- */
// MILKY holds its brightness every degree in galactic coordinates: latitude −32° to 32°, longitude 0° to 359°. Each frame the glow is
// worked out for every 25th pixel on a small canvas and stretched over the map
const GAL = [-0.0548755604, -0.8734370902, -0.4838350155, 0.4941094279, -0.44482963, 0.7469822445, -0.867666149, -0.1980763734, 0.4559837762]; // J2000 to galactic
const MW_B = 32, MW_PX = 5, mw = new Float32Array((2 * MW_B + 2) * 361), mwCv = document.createElement("canvas"), mwCtx = mwCv.getContext("2d");
for (let i = 0; i < MILKY.length; i++) {
  const c = MILKY.charCodeAt(i), v = c === 45 ? 62 : c === 95 ? 63 : c < 58 ? c - 48 : c < 91 ? c - 55 : c - 61, row = Math.floor(i / 360), l = i % 360;
  mw[row * 361 + l] = v / 63; if (!l) mw[row * 361 + 360] = v / 63; // longitude 360° is 0° again
}
// how much of it to show: nothing over a city or suburb, less in daylight and once zoomed in to a small part of it
const milkyLight = () => (S.milky ? skyHere().milky : 0) * (camOn ? 0.7 : 1) * Math.max(0.35, Math.min(1, (-6 - dusk()) / 12)) * Math.max(0, Math.min(1, (V.fov - 6) / 14));
let mwImg = null;
function drawMilky() {
  const light = milkyLight(); if (!light) return;
  const w = Math.ceil(W / MW_PX), h = Math.ceil(H / MW_PX);
  if (!mwImg || mwImg.width !== w || mwImg.height !== h) { mwCv.width = w; mwCv.height = h; mwImg = mwCtx.createImageData(w, h); for (let i = 0; i < w * h; i++) { mwImg.data[i * 4] = 196; mwImg.data[i * 4 + 1] = 208; mwImg.data[i * 4 + 2] = 236; } }
  // right, up and forward of the view in galactic coordinates
  const [r, u, f] = [R, U, F].map((v) => { const e = eqjOf(v); return [0, 3, 6].map((k) => GAL[k] * e[0] + GAL[k + 1] * e[1] + GAL[k + 2] * e[2]); });
  const d = mwImg.data, zMax = Math.sin((MW_B - 0.01) * D);
  for (let j = 0, o = 3; j < h; j++) for (let i = 0; i < w; i++, o += 4) {
    const a = ((i + 0.5) * MW_PX - cx) / sc, b = (cy - (j + 0.5) * MW_PX) / sc, q = a * a + b * b;
    // back from the screen to a direction: the inverse of proj
    const s = camOn ? 1 / Math.sqrt(1 + q) : 4 / (4 + q), c = camOn ? s : (4 - q) / (4 + q), z = (a * r[2] + b * u[2]) * s + f[2] * c;
    if (z > zMax || z < -zMax) { d[o] = 0; continue; }
    const x = (a * r[0] + b * u[0]) * s + f[0] * c, y = (a * r[1] + b * u[1]) * s + f[1] * c;
    const l = (Math.atan2(y, x) / D + 360) % 360, t = Math.asin(z) / D + MW_B, li = l | 0, ti = t | 0, lf = l - li, tf = t - ti, k = ti * 361 + li;
    d[o] = 255 * 0.42 * light * ((mw[k] * (1 - lf) + mw[k + 1] * lf) * (1 - tf) + (mw[k + 361] * (1 - lf) + mw[k + 362] * lf) * tf);
  }
  mwCtx.putImageData(mwImg, 0, 0);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; ctx.drawImage(mwCv, 0, 0, w * MW_PX, h * MW_PX);
}

/* ---------- constellation figures ---------- */
// Each drawing is pinned to three stars, on the flat plane through them, as in Stellarium. WebGL bends them onto the sky:
// a grid of points per figure, projected like proj() does. The pictures are loaded the first time figures are shown
const FIG_GRID = 8, FIG_SHOW = 0.2, FIG_AIM = 0.6; // how strongly a figure shows, and the one in the crosshair
const fig = { cv: null, gl: null, list: null };
function figMesh([, , size, pins]) {
  const p = pins.map(([, , ra, dec]) => { const v = [0, 0, 0]; eqv(ra, dec, v, 0); return v; }), [[x0, y0], [x1, y1], [x2, y2]] = pins;
  const det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0), v = [], n = FIG_GRID;
  const at = (i, j) => {
    const x = i / n * size - x0, y = j / n * size - y0, a = (x * (y2 - y0) - (x2 - x0) * y) / det, b = ((x1 - x0) * y - x * (y1 - y0)) / det;
    v.push(...norm([0, 1, 2].map((k) => p[0][k] + a * (p[1][k] - p[0][k]) + b * (p[2][k] - p[0][k]))), i / n, j / n);
  };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 0], [1, 1], [0, 1]]) at(i + a, j + b);
  return v;
}
function startFigures() {
  const c = fig.cv = document.createElement("canvas"), gl = fig.gl = c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }, pr = gl.createProgram();
  sh(gl.VERTEX_SHADER, "attribute vec3 p; attribute vec2 t; uniform vec3 r, u, f; uniform vec2 s; uniform float flat_; varying vec2 v;" +
    "void main() { float c = dot(p, f); v = t; gl_Position = vec4(dot(p, r) * s.x, dot(p, u) * s.y, 0.0, mix(0.5 + 0.5 * c, c, flat_)); }");
  sh(gl.FRAGMENT_SHADER, "precision mediump float; varying vec2 v; uniform sampler2D m; uniform float a; void main() { float l = texture2D(m, v).r * a; gl_FragColor = vec4(vec3(0.62, 0.74, 1.0) * l, l); }");
  gl.linkProgram(pr); gl.useProgram(pr);
  const data = [], at = {}; for (const k of ["r", "u", "f", "s", "flat_", "a"]) at[k] = gl.getUniformLocation(pr, k);
  fig.at = at; fig.list = FIGURES.map((g) => {
    const m = figMesh(g), c = [0, 0, 0]; for (let i = 0; i < m.length; i += 5) for (let k = 0; k < 3; k++) c[k] += m[i + k];
    const mid = norm(c); let cos = 1; for (let i = 0; i < m.length; i += 5) cos = Math.min(cos, dot(mid, [m[i], m[i + 1], m[i + 2]]));
    data.push(...m); return { con: g[0], url: "figures/" + g[1] + ".webp", mid, rad: Math.acos(cos), tex: null, a: 0 };
  });
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  for (const [name, n, off] of [["p", 3, 0], ["t", 2, 12]]) { const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 20, off); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); fig.gl = null; }); // the phone took the memory back: start again when it allows
  c.addEventListener("webglcontextrestored", () => { startFigures(); dirty = true; });
}
function loadFigure(g) {
  if (g.asked) return; g.asked = true;
  const im = new Image(), gl = fig.gl;
  im.onload = () => {
    if (gl !== fig.gl) return;
    g.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, g.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    dirty = true;
  };
  im.onerror = () => { setTimeout(() => (g.asked = false), 3e4); }; // no connection: ask again later
  im.src = g.url;
}
function drawFigures() {
  const held = era.on ? 1 - Math.abs(era.years) / 3e4 : 1; // they dissolve as the stars that they are drawn on part
  if (!S.figures || people.length || V.fov < 8 || held <= 0) return;
  if (!fig.cv) startFigures();
  const gl = fig.gl; if (!gl) return;
  const q = Math.min(DPR, 2), w = Math.round(W * q), h = Math.round(H * q), c = fig.cv, aim = conSymAt(F), aims = [aim && figOf(aim.symbol), goal && goal.t === "c" && figOf(CONS[goal.i][0])], axes = [R, U, F].map(eqjOf);
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform3fv(fig.at.r, axes[0]); gl.uniform3fv(fig.at.u, axes[1]); gl.uniform3fv(fig.at.f, axes[2]);
  gl.uniform2f(fig.at.s, sc / (W / 2), sc / (H / 2)); gl.uniform1f(fig.at.flat_, camOn ? 1 : 0);
  // half the angle from the middle to a corner of the screen
  const r = Math.hypot(W, H) / 2 / sc, reach = camOn ? Math.atan(r) : 2 * Math.atan(r / 2), fade = held * Math.min(1, (V.fov - 8) / 12) * Math.max(0.4, Math.min(1, -dusk() / 12));
  let any = false;
  fig.list.forEach((g, i) => {
    const off = Math.acos(Math.max(-1, Math.min(1, dot(g.mid, axes[2])))); if (off > reach + g.rad || off + g.rad > 2.6) return;
    if (!g.tex) return loadFigure(g);
    const want = fade * (aims.includes(g.con) ? FIG_AIM : FIG_SHOW); g.a += (want - g.a) * 0.2; if (Math.abs(want - g.a) > 0.01) dirty = true; else g.a = want; // eases in and out
    gl.uniform1f(fig.at.a, g.a); gl.bindTexture(gl.TEXTURE_2D, g.tex); gl.drawArrays(gl.TRIANGLES, i * FIG_GRID * FIG_GRID * 6, FIG_GRID * FIG_GRID * 6); any = true;
  });
  if (any) ctx.drawImage(c, 0, 0, W, H);
}
/* ---------- the Moon up close ---------- */
// The side facing Earth is spread out flat in three grey pictures: how light the ground is, and how it slopes to the east and to the north
// (tools/mkmoon.py makes them from NASA's maps). WebGL wraps them around a ball lit from where the Sun is, so craters have the shadows of that hour
const LUNA_EDGE = 2 * Math.sin(101 / 2 * D), LUNA_PX = 14; // how far from its middle the pictures reach, and the size of the Moon (radius on the screen) from which they are used
const luna = { cv: null, gl: null, ready: false, axes: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], sun: [1, 0, 0] };
// the directions out of its middle (0° north, 0° east), its east and its north, in J2000 coordinates
const lunaAxes = (t) => { const q = A.RotationAxis("Moon", t); return axesOf(q, q.spin); };
function axesOf(q, spin) {
  const n = [q.north.x, q.north.y, q.north.z], a = (q.ra * 15 + 90) * D, w = spin * D, u = [Math.cos(a), Math.sin(a), 0], v = cross(n, u);
  const x = u.map((k, i) => k * Math.cos(w) + v[i] * Math.sin(w)); return [x, cross(n, x), n];
}
// where the Sun stands, as seen from the middle of the Moon, along those three directions
function lunaSun(t, axes = lunaAxes(t)) {
  const s = A.GeoVector("Sun", t, true), m = A.GeoVector("Moon", t, true), d = norm([s.x - m.x, s.y - m.y, s.z - m.z]); return axes.map((a) => dot(a, d));
}
function updateLuna(t) { const e = lunaAxes(t); luna.sun = lunaSun(t, e); luna.axes = e.map((a) => horOf(a[0], a[1], a[2])); }
// a canvas o.cv for a ball: v goes from −1 to 1 across it. o.gl is null without WebGL. at: the names of the shader's settings, maps: those of its pictures
function startBall(o, shader, at, maps, again) {
  const c = o.cv = document.createElement("canvas"), gl = o.gl = c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return;
  const pr = gl.createProgram(), sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); gl.attachShader(pr, x); }; gl.getExtension("OES_standard_derivatives");
  sh(gl.VERTEX_SHADER, "attribute vec2 p; uniform vec4 q; varying vec2 v; void main() { v = q.xy + p * q.zw; gl_Position = vec4(p, 0.0, 1.0); }");
  sh(gl.FRAGMENT_SHADER, `
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;` + shader);
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { o.gl = null; return; }
  gl.useProgram(pr); o.at = {}; for (const k of ["q", ...at]) o.at[k] = gl.getUniformLocation(pr, k);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const l = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  maps.forEach((n, i) => gl.uniform1i(gl.getUniformLocation(pr, n), i)); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); o.gl = null; o.ready = false; });
  c.addEventListener("webglcontextrestored", again);
}
// the part of the screen that a ball at (x, y) covers, reaching r pixels out: made ready for drawing, or null when it is empty. unit: the radius for which v is 1
function ballBox(o, x, y, r, unit) {
  const gl = o.gl, c = o.cv, cw = Math.round(W * DPR), ch = Math.round(H * DPR), x0 = Math.max(0, Math.floor(x - r - 2)), y0 = Math.max(0, Math.floor(y - r - 2)), w = Math.min(W, Math.ceil(x + r + 2)) - x0, h = Math.min(H, Math.ceil(y + r + 2)) - y0;
  if (w <= 0 || h <= 0) return null; if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
  const pw = Math.round(w * DPR), ph = Math.round(h * DPR); gl.viewport(0, 0, pw, ph); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform4f(o.at.q, (x0 + w / 2 - x) / unit, (y - y0 - h / 2) / unit, w / 2 / unit, h / 2 / unit); return [c, 0, ch - ph, pw, ph, x0, y0, w, h];
}
// right and up on the screen and towards us, as directions in the sky at m
function screenAxes(m) {
  const k = dot(R, m), a = norm(R.map((v, i) => v - k * m[i])), b = cross(a, m);
  proj(m[0], m[1], m[2]); const px = P.x, py = P.y; proj(m[0] + a[0] * 1e-3, m[1] + a[1] * 1e-3, m[2] + a[2] * 1e-3); const g = Math.atan2(py - P.y, P.x - px), cos = Math.cos(g), sin = Math.sin(g);
  return [a.map((v, i) => v * cos - b[i] * sin), a.map((v, i) => v * sin + b[i] * cos), m.map((v) => -v)];
}
const startLuna = () => startBall(luna, `
uniform mat3 b; uniform vec3 s; uniform vec4 e; uniform float w; uniform sampler2D light, east, north;
float slope(float k) { k = k * 2.0 - 1.0; return sign(k) * pow(abs(k), 1.0 / 0.6) * 0.6; }
void main() {
  float r = dot(v, v), up = sqrt(max(0.0, 1.0 - r)); if (r > 1.1) discard;
  vec3 p = b * vec3(v, up), u = vec3(1.0 + p.x, p.yz) / (1.0 + p.x);
  vec2 c = 0.5 + p.yz * vec2(0.5, -0.5) * sqrt(2.0 / (1.0 + p.x)) / ${LUNA_EDGE.toFixed(6)};
  float a = texture2D(light, c).r; a *= a;
  vec3 n = normalize(p - slope(texture2D(east, c).r) * (vec3(0.0, 1.0, 0.0) - p.y * u) - slope(texture2D(north, c).r) * (vec3(0.0, 0.0, 1.0) - p.z * u));
  float day = max(dot(n, s), 0.0) * smoothstep(-0.04, 0.02, dot(p, s)), f = 2.0 * day / (day + max(up, 0.1)), l = a * 1.25 * f / (1.0 + 0.25 * f);
  vec3 col = vec3(1.0, 0.975, 0.93) * pow(l * 1.5, 0.8) + vec3(0.11, 0.12, 0.145) * (0.35 + a);
  if (e.w > 0.0) {
    float d = distance(v, e.xy); col *= mix(0.5, 1.0, smoothstep(e.z, e.z + 1.7, d));
    col = mix(vec3(0.80, 0.30, 0.15) * (0.12 + pow(l, 0.8)), col, smoothstep(e.z - 0.05, e.z + 0.05, d));
  }
  gl_FragColor = vec4(min(col, 1.0), 1.0) * (1.0 - smoothstep(1.0 - w, 1.0 + w, sqrt(r)));
}`, ["b", "s", "e", "w"], LUNA_FILES, () => { startLuna(); loadLuna(); });
const LUNA_FILES = ["light", "east", "north"], lunaUrl = (n) => "moon/" + n + ".webp";
async function loadLuna() {
  if (luna.asked || luna.ready) return; luna.asked = true; const gl = luna.gl;
  try {
    const ims = await Promise.all(LUNA_FILES.map(async (n) => { const im = new Image(); im.src = lunaUrl(n); await im.decode(); return im; }));
    if (gl && gl === luna.gl) {
      ims.forEach((im, i) => {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      });
      luna.ready = true; dirty = true;
    }
    luna.asked = false;
  } catch (e) { setTimeout(() => { luna.asked = false; dirty = true; }, 3e4); } // no connection: ask again later
}
// the Moon at (x, y) with radius r, both in pixels. False as long as there are no pictures
function drawLuna(x, y, r, shadow) {
  if (r < LUNA_PX) return false; if (!luna.cv) startLuna(); if (!luna.gl) return false; if (!luna.ready) { loadLuna(); return false; }
  const gl = luna.gl, box = ballBox(luna, x, y, r, r); if (!box) return true;
  gl.uniform3fv(luna.at.s, luna.sun); gl.uniform1f(luna.at.w, 0.7 / (r * DPR)); gl.uniform4fv(luna.at.e, shadow || [0, 0, 0, 0]);
  gl.uniformMatrix3fv(luna.at.b, false, screenAxes(bod[1].h).flatMap((v) => luna.axes.map((e) => dot(e, v))));
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); ctx.save();
  if (!camOn) { ctx.fillStyle = `rgb(${skyColor()})`; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = "lighter"; } // the air in front of it is as bright as beside it: by day its dark side is blue
  if (S.red) ctx.globalAlpha = 0.6; ctx.drawImage(...box); ctx.restore(); return true;
}
// LUNA: seas, craters and mountains as [name, Latin name, kind, longitude, latitude, width in km, depth in km, 1 for the best known, how bright its rays are]
const lunaAt = LUNA.map((f) => { const l = f[3] * D, b = f[4] * D; return [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)]; }), FLAT = ["Sea", "Lake", "Marsh", "Bright patch"];
const lunaOut = (i) => [0, 1, 2].map((k) => lunaAt[i][0] * luna.axes[0][k] + lunaAt[i][1] * luna.axes[1][k] + lunaAt[i][2] * luna.axes[2][k]); // straight up there, in the local sky
function lunaH(i) { const m = bod[1], k = WIKI.Moon.r / (m.dist * AU_KM), u = lunaOut(i); return norm(m.h.map((v, j) => v + k * u[j])); }
const lunaR = (i) => LUNA[i][5] / 2 / WIKI.Moon.r * bod[1].px; // half its width on the screen
const sunOver = (i, sun = luna.sun) => Math.asin(Math.max(-1, Math.min(1, dot(lunaAt[i], sun)))) / D; // how high the Sun is there
// what stands out, best first: craters and mountains where the Sun has just risen or is about to set, because their shadows are long.
// Around full Moon there are no shadows, and the craters with bright rays stand out
const fullLit = (sun) => sun[0] > 0.97;
function standouts(sun) {
  const out = []; LUNA.forEach((f, i) => {
    const x = lunaAt[i][0], a = sunOver(i, sun); if (x < 0.34) return; // near the edge everything is squeezed
    const v = fullLit(sun) ? (f[8] > 5 ? f[8] : 0) : a > 0.5 && a < 16 && !FLAT.includes(f[2]) && (f[7] || f[5] > 80) ? (f[7] ? 2.2 : 1) * Math.min(1, a / 3) * Math.min(1, (16 - a) / 7) * Math.pow(f[5], 0.25) * Math.sqrt(x) : 0;
    if (v) out.push([v, i]);
  });
  return out.sort((a, b) => b[0] - a[0]).slice(0, 3).map((e) => e[1]);
}
const listing = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
function standTxt(sun, n = 3) {
  const l = umbra && sun === luna.sun ? [] : standouts(sun).slice(0, n).map((i) => LUNA[i][0]); if (!l.length) return "";
  return fullLit(sun) ? `The rays of ${listing(l)} stand out` : listing(l) + (l.length > 1 || /s$/.test(LUNA[standouts(sun)[0]][2]) ? " stand out" : " stands out");
}
// names on the Moon, once it is large: first what someone looks for, then what stands out, then the largest
function labelLuna(place) {
  const size = bod[1].px; if (size < 75) return; const m = bod[1].h, own = [goal, pinned].filter((o) => o && o.t === "l").map((o) => o.i), hot = umbra ? [] : standouts(luna.sun);
  proj(m[0], m[1], m[2]); if (P.c < 0) return;
  for (const i of new Set([...own, ...hot, ...LUNA.keys()])) {
    const f = LUNA[i], crater = f[2] === "Crater", r = lunaR(i), mine = own.includes(i), lit = hot.includes(i); if (!mine && !lit && 2 * r < (crater ? (f[7] ? 12 : 24) : f[7] ? 34 : 70)) continue;
    if (-dot(lunaOut(i), m) < (mine ? 0.02 : 0.2) || (!mine && sunOver(i) < -1)) continue; // on the far side, right at the edge, or in the dark
    const h = lunaH(i); proj(h[0], h[1], h[2]); if (!onScreen(0)) continue;
    const x = P.x, y = P.y, ly = crater ? y + Math.max(5, r) + 14 : y + 4; if (ly < barEnd + 8 && !mine) continue;
    const w = place(f[0], x, ly, (FLAT.includes(f[2]) || f[2] === "Bay" ? "italic 400 15px " + dispFont : (lit || mine ? "600" : "500") + " 12.5px " + uiFont), lit ? "#ffc873" : "#f4f6fb", true, true);
    if (w) cands.push({ t: "l", i, x, y, w: 42, r: crater ? r : 0, ly: ly - 4, lw: w / 2 });
  }
}
/* ---------- the planets up close ---------- */
// Each is a ball in the colours of its map (tools/mkplanets.py makes the maps), turned and lit as it is at that moment. flat: how far the poles are pressed in,
// limb: how fast it darkens towards the edge, tone: its colours from north to south, used where there is no map (clouds without marks) or until it is loaded
const ORBS = {
  Mercury: { flat: 0, limb: 0.6, map: 1, tone: ["#8d877e"] },
  Venus: { flat: 0, limb: 0.8, tone: ["#ddd0b0", "#f1e7cb", "#f8f0d9", "#f3e9ce", "#f8f0d9", "#f1e7cb", "#ddd0b0"] },
  Mars: { flat: 0.0059, limb: 0.65, map: 1, tone: ["#eee6dc", "#a9764f", "#c98f60", "#b77f55", "#8a5d41", "#b0794f", "#e4d3c2"] },
  Jupiter: { flat: 0.0649, limb: 0.8, map: 1, tone: ["#9c9b90", "#a7937c", "#b7a48c", "#d5d1c8", "#bd8a5c", "#e0dcd0", "#dcd8ce", "#bb8c62", "#d2cfc6", "#b9ab98", "#a69785", "#9fa096"] },
  Saturn: { flat: 0.098, limb: 0.8, map: 1, tone: ["#8f9a90", "#b3a780", "#cfb88b", "#dcc193", "#f4dcb8", "#fbe6c9", "#e3cd95", "#e6d5a6", "#cdbfae", "#b9b3ad"] },
  Uranus: { flat: 0.0229, limb: 0.75, tone: ["#d2f0ee", "#cdeeed", "#b9e4e7", "#a9dade", "#a5d5dc", "#a3d2da", "#a0ced8"] },
  Neptune: { flat: 0.0171, limb: 0.75, tone: ["#7fa6dc", "#7397d6", "#86aee4", "#82aae2", "#789fdb", "#86aee4", "#6f93d2"] },
  Pluto: { flat: 0, limb: 0.6, map: 1, tone: ["#cdb59a", "#c7ad90", "#9f7f63", "#6d503d", "#b79a7e", "#c0a283"] },
};
// Saturn's rings from the inside out: thousands of km from its middle, how bright, how much they cover. The edges and gaps are the measured ones
const RINGS = [[74.5, 0, 0], [74.66, 84, 0.13], [76.2, 86, 0.12], [76.3, 112, 0.3], [76.5, 112, 0.3], [76.6, 88, 0.13], [77.1, 90, 0.13], [77.2, 118, 0.32], [77.3, 90, 0.13], [77.8, 90, 0.13], [77.85, 0, 0], [78, 92, 0.14],
  [79.2, 94, 0.14], [79.25, 120, 0.35], [79.45, 120, 0.35], [79.5, 96, 0.15], [81.9, 98, 0.15], [82, 122, 0.33], [82.1, 98, 0.15], [84.7, 100, 0.16], [84.75, 130, 0.4], [84.95, 130, 0.4], [85, 102, 0.16], [85.65, 102, 0.17], [85.7, 132, 0.4],
  [85.9, 132, 0.4], [85.95, 104, 0.17], [87.45, 106, 0.18], [87.5, 0, 0], [87.75, 0, 0], [87.8, 108, 0.2], [88.3, 108, 0.2], [88.35, 136, 0.45], [88.6, 136, 0.45], [88.65, 112, 0.22], [89.1, 112, 0.22], [89.2, 138, 0.48], [89.3, 114, 0.24],
  [89.75, 114, 0.25], [89.8, 140, 0.5], [89.95, 116, 0.26], [90.4, 118, 0.27], [90.45, 142, 0.5], [90.6, 120, 0.28], [91.9, 126, 0.32], [92, 178, 0.75], [93.5, 186, 0.82], [94.4, 176, 0.78], [95.3, 190, 0.85], [96.3, 180, 0.8], [97.5, 192, 0.88],
  [98.9, 184, 0.83], [99.2, 204, 0.95], [100.6, 210, 0.97], [101.6, 198, 0.92], [102.5, 212, 0.97], [103.6, 202, 0.94], [104.5, 222, 1], [107, 228, 1], [109.8, 232, 1], [110.2, 222, 0.98], [112, 230, 1], [113.4, 220, 0.97], [115, 228, 1],
  [117.5, 226, 1], [117.58, 30, 0], [117.9, 30, 0.02], [118, 104, 0.14], [118.9, 108, 0.14], [118.93, 40, 0.02], [119, 108, 0.15], [120, 116, 0.2], [120.3, 110, 0.15], [121.2, 124, 0.22], [122, 140, 0.3], [122.17, 198, 0.85], [123.5, 196, 0.8],
  [125.5, 190, 0.7], [128, 184, 0.62], [131, 182, 0.6], [133.3, 184, 0.62], [133.42, 0, 0], [133.74, 0, 0], [133.8, 186, 0.66], [136.4, 184, 0.64], [136.49, 0, 0], [136.52, 0, 0], [136.55, 182, 0.62], [136.78, 176, 0.55], [136.85, 0, 0]];
const RING_IN = 1.2, RING_OUT = 2.3, orbs = { cv: null, gl: null, maps: {} }, orbUrl = (n) => "planets/" + n.toLowerCase() + ".webp", ORB_FILES = Object.keys(ORBS).filter((n) => ORBS[n].map).map(orbUrl);
// The Great Red Spot drifts along Jupiter: its longitude in System II (degrees west) on 1 June 2026 and its drift in a day, from Sky & Telescope
const spotLon = (t) => 91 + 1.75 / 30.44 * (t.tt - 9647.5);
// A planet at a moment: the directions out of its 0° north 0° east, its east and its north (J2000), and along those three where the Sun is and where we are.
// We see it as it was when its light left. Jupiter's 0° is where the Great Red Spot is: its clouds turn with the spot, not with the planet's magnetic field
function orbAt(n, t) {
  const g = A.GeoVector(n, t, true), u = t.AddDays(-Math.hypot(g.x, g.y, g.z) / 173.1446), q = A.RotationAxis(n, u), h = A.HelioVector(n, u), axes = axesOf(q, n === "Jupiter" ? 43.3 + 870.27 * u.tt - spotLon(u) : q.spin);
  const from = (v) => { const d = norm([-v.x, -v.y, -v.z]); return axes.map((a) => dot(a, d)); }; return { axes, sun: from(h), us: from(g) };
}
const orbKept = {};
function orbNow(n) { // now, with the directions in the local sky as well
  const k = skyDate.getTime() + "," + S.lat + "," + S.lon, o = orbKept[n]; if (o && o.k === k) return o;
  const e = orbAt(n, A.MakeTime(skyDate)); return (orbKept[n] = Object.assign(e, { k, sky: e.axes.map((a) => horOf(a[0], a[1], a[2])) }));
}
function startOrbs() {
  orbs.maps = {}; startBall(orbs, `
uniform mat3 b; uniform vec3 s, sky; uniform float w, flat_, limb, ringed, soft; uniform vec4 moons[4]; uniform sampler2D map, rings;
vec4 ringAt(float r) { return texture2D(rings, vec2((r - ${RING_IN.toFixed(2)}) / ${(RING_OUT - RING_IN).toFixed(2)}, 0.5)) * step(${RING_IN.toFixed(2)}, r) * step(r, ${RING_OUT.toFixed(2)}); }
void main() {
  // everything in radii of the planet, along its own axes; q stretches it into a round ball
  vec3 us = b[2], o = b * vec3(v, 0.0), q = vec3(1.0, 1.0, 1.0 / (1.0 - flat_)), oq = o * q, uq = us * q;
  float a = dot(uq, uq), c = dot(oq, uq), r = dot(oq, oq) - c * c / a, k = (sqrt(max(0.0, 1.0 - r) * a) - c) / a;
  vec3 p = o + k * us, n = normalize(p * q * q);
  float light = min(1.15, pow(max(dot(n, s), 0.0), limb) * pow(max(dot(n, us), 0.06), limb - 1.0));
  for (int i = 0; i < 4; i++) { // the shadows of the moons
    vec3 m = moons[i].xyz - p; float far = dot(m, s); if (moons[i].w > 0.0 && far > 0.0) light *= 0.04 + 0.96 * smoothstep(moons[i].w - soft, moons[i].w + soft, length(m - far * s));
  }
  if (ringed > 0.0 && p.z * s.z < 0.0) light *= 1.0 - 0.8 * ringAt(length((p - p.z / s.z * s).xy)).a; // and of the rings
  float l0 = fract(atan(p.y, p.x) / 6.2831853 + 0.5), l1 = fract(l0 + 0.5) - 0.5;
#ifdef GL_OES_standard_derivatives
  if (fwidth(l1) < fwidth(l0)) l0 = l1; // no seam where the map begins again
#endif
  vec3 col = texture2D(map, vec2(l0, acos(clamp(p.z / length(p), -1.0, 1.0)) / 3.14159265)).rgb;
  float disc = 1.0 - smoothstep(1.0 - w, 1.0 + w, sqrt(max(r, 0.0)));
  vec4 sum = vec4(1.0 - (1.0 - min(col * (pow(light, 0.65) + 0.015), 1.0)) * (1.0 - sky), 1.0) * disc;
  if (ringed > 0.0 && abs(us.z) > 0.0005) {
    float kr = -o.z / us.z; vec3 g = o + kr * us, gq = g * q, sq = s * q; vec4 t = ringAt(length(g.xy)); float back = -dot(gq, sq) / dot(sq, sq);
    float lit = s.z * us.z > 0.0 ? 1.0 : 0.75 * (1.0 - t.a); if (back > 0.0) lit *= 0.03 + 0.97 * smoothstep(0.985, 1.005, length(gq + back * sq)); // its night side, and the shadow of the planet
    vec4 ring = vec4(1.0 - (1.0 - t.rgb * lit) * (1.0 - sky), 1.0) * t.a; sum = kr > k || r > 1.0 ? ring + sum * (1.0 - ring.a) : sum + ring * (1.0 - sum.a);
  }
  gl_FragColor = sum;
}`, ["b", "s", "sky", "w", "flat_", "limb", "ringed", "soft", "moons"], ["map", "rings"], () => { startOrbs(); dirty = true; });
  const gl = orbs.gl; if (!gl) return;
  const px = new Uint8Array(4096); for (let i = 0, j = 0; i < 1024; i++) {
    const r = (RING_IN + (i + 0.5) / 1024 * (RING_OUT - RING_IN)) * WIKI.Saturn.r / 1000; while (j < RINGS.length - 2 && RINGS[j + 1][0] < r) j++;
    const [a, b] = [RINGS[j], RINGS[j + 1]], f = Math.max(0, Math.min(1, (r - a[0]) / (b[0] - a[0]))), v = a[1] + (b[1] - a[1]) * f, warm = Math.min(1, v / 230); px.set([v, v * (1 - 0.07 * warm), v * (1 - 0.2 * warm), 255 * (r < 74.5 || r > 136.85 ? 0 : a[2] + (b[2] - a[2]) * f)], i * 4);
  }
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); orbs.rings = orbTex(px, 1024, 1);
}
function orbTex(px, w, h) { // from a picture, or from numbers
  const gl = orbs.gl, t = gl.createTexture(), T2 = gl.TEXTURE_2D; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(T2, t);
  if (w) gl.texImage2D(T2, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); else gl.texImage2D(T2, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, px); gl.generateMipmap(T2);
  gl.texParameteri(T2, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(T2, gl.TEXTURE_WRAP_S, w > 1 ? gl.CLAMP_TO_EDGE : gl.REPEAT); gl.texParameteri(T2, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
}
// the colours of a planet: its tones at once, its map as soon as it is there. The two last used stay in memory
function orbMap(n) {
  const o = ORBS[n], gl = orbs.gl, m = orbs.maps[n] || (orbs.maps[n] = {}); m.used = performance.now();
  if (!m.tex) {
    const px = new Uint8Array(64 * 4), c = o.tone.map((x) => [1, 3, 5].map((k) => parseInt(x.slice(k, k + 2), 16)));
    for (let i = 0; i < 64; i++) { const f = i / 63 * (c.length - 1), j = Math.min(Math.floor(f), c.length - 2), a = c[Math.max(0, j)], b = c[Math.max(0, j) + 1] || a; px.set([0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * (f - j)).concat(255), i * 4); }
    m.tex = orbTex(px, 1, 64);
  }
  if (o.map && !m.asked && !m.full) { m.asked = true; loadOrb(n, m, gl); }
  return m.tex;
}
async function loadOrb(n, m, gl) {
  try {
    let im = new Image(); im.src = orbUrl(n); await im.decode(); if (gl !== orbs.gl || orbs.maps[n] !== m) return;
    const most = gl.getParameter(gl.MAX_TEXTURE_SIZE); if (im.width > most) { const c = document.createElement("canvas"); c.width = most; c.height = most / 2; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); im = c; }
    gl.deleteTexture(m.tex); m.tex = orbTex(im); m.full = true; dirty = true;
    const old = Object.keys(orbs.maps).filter((k) => orbs.maps[k].full).sort((a, b) => orbs.maps[b].used - orbs.maps[a].used).slice(2); for (const k of old) { gl.deleteTexture(orbs.maps[k].tex); delete orbs.maps[k]; }
  } catch (e) { setTimeout(() => { m.asked = false; dirty = true; }, 3e4); } // no connection: ask again later
}
// planet k with its middle at (x, y) and radius r in pixels. False without WebGL
function drawOrb(k, x, y, r) {
  const b = bod[k], o = ORBS[b.n]; if (!o) return false; if (!orbs.cv) startOrbs(); const gl = orbs.gl; if (!gl) return false;
  const ringed = b.n === "Saturn", e = orbNow(b.n), tex = orbMap(b.n), box = ballBox(orbs, x, y, ringed ? r * RING_OUT : r, r); if (!box) return true;
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, orbs.rings);
  gl.uniformMatrix3fv(orbs.at.b, false, screenAxes(b.h).flatMap((v) => e.sky.map((a) => dot(a, v)))); gl.uniform3fv(orbs.at.s, e.sun); gl.uniform3fv(orbs.at.sky, camOn ? [0, 0, 0] : skyColor().map((c) => c / 255));
  gl.uniform1f(orbs.at.w, 0.7 / (r * DPR)); gl.uniform1f(orbs.at.flat_, o.flat); gl.uniform1f(orbs.at.limb, o.limb); gl.uniform1f(orbs.at.ringed, ringed ? 1 : 0);
  const u = AU_KM / WIKI[b.n].r, own = MOONS.filter((m) => m.p === b.n && m.v && dot(m.v, e.toSun || (e.toSun = [0, 1, 2].map((i) => e.sun[0] * e.axes[0][i] + e.sun[1] * e.axes[1][i] + e.sun[2] * e.axes[2][i]))) > 0).sort((a, c) => c.r - a.r).slice(0, 4);
  gl.uniform1f(orbs.at.soft, own.length ? own[0].a / WIKI[b.n].r * WIKI.Sun.r / (WIKI[b.n].au || 7.8e8) : 0.01); gl.uniform4fv(orbs.at.moons, [0, 1, 2, 3].flatMap((i) => (own[i] ? [...e.axes.map((a) => dot(a, own[i].v) * u), own[i].r / WIKI[b.n].r] : [0, 0, 0, 0])));
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); ctx.save(); if (S.red) ctx.globalAlpha = 0.8; ctx.drawImage(...box); ctx.restore(); return true;
}
// Names on the planets: [planet, name, other name, kind, degrees east, degrees north, width in km, 1 for the best known, what it is, Wikipedia page].
// The rings have their inner and outer edge in km instead of a place; the belts of Jupiter go all the way round and have no degrees east
const lands = LANDS.map(([p, name, other, kind, lon, lat, wide, known, fact, page]) => ({ k: BODIES.findIndex((b) => b.n === p), p, name, other: other || "", kind, lon, lat, wide, known, fact: fact || "", page: page || name, ring: p === "Saturn", belt: lon === null }));
const landHost = (i) => ({ t: "b", i: lands[i].k }), landSpot = (f) => !f.ring && !f.belt && /Crater|Volcano|Storm|Basin|cap/.test(f.kind);
// where it is on its planet, in radii along the planet's axes, and how squarely it faces us there (1: right in the middle, below 0: on the far side)
function landAt(i, e = orbNow(lands[i].p)) {
  const f = lands[i], q = ORBS[f.p].flat;
  if (f.ring) { const s = norm([e.us[1], -e.us[0], 0]), r = (f.lon + f.lat) / 2 / WIKI.Saturn.r * (/^[AC]/.test(f.name) ? -1 : 1); return { at: s.map((x) => x * r), face: 1 }; }
  const b = f.lat * D, l = f.belt ? Math.atan2(e.us[1], e.us[0]) + Math.sign(f.lat) * 0.6 : f.lon * D, up = [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)], r = (1 - q) / Math.sqrt((1 - q) ** 2 * (1 - up[2] ** 2) + up[2] ** 2);
  return { at: up.map((x) => x * r), face: dot(up, e.us), sun: dot(up, e.sun) };
}
function landH(i) { const f = lands[i], e = orbNow(f.p), b = bod[f.k], k = WIKI[f.p].r / (b.dist * AU_KM), a = landAt(i, e).at; return norm(b.h.map((v, j) => v + k * (a[0] * e.sky[0][j] + a[1] * e.sky[1][j] + a[2] * e.sky[2][j]))); }
const landR = (i) => lands[i].wide / 2 / WIKI[lands[i].p].r * bod[lands[i].k].disc; // half its width on the screen
const landAway = (o) => !!o && o.t === "o" && landAt(o.i).face < 0.05;
function labelLands(place) {
  const own = [goal, pinned].filter((o) => o && o.t === "o").map((o) => o.i);
  for (const i of new Set([...own, ...lands.keys()])) {
    const f = lands[i], b = bod[f.k], mine = own.includes(i), on = b.disc >= 45 && findCand({ t: "b", i: f.k }); if (!on) continue;
    const r = landR(i), size = f.ring ? (f.lat - f.lon) / WIKI.Saturn.r * b.disc : f.belt ? b.disc / 9 : 2 * r, w = landAt(i); if (!mine && size < (f.ring ? 9 : f.belt ? 10 : f.known ? 7 : 24)) continue;
    if (!f.ring && (w.face < (mine ? 0.05 : 0.25) || (!mine && w.sun < 0.03))) continue; // on the far side, at the edge, or in the dark
    const h = landH(i); proj(h[0], h[1], h[2]); if (!onScreen(0)) continue; const x = P.x, y = P.y, spot = landSpot(f), ly = spot ? y + Math.max(5, r * (f.kind === "Storm" ? 0.6 : 1)) + 14 : y + 4; if (ly < barEnd + 8 && !mine) continue;
    const font = /plain|zone|belt/i.test(f.kind) ? "italic 400 15px " + dispFont : (mine ? "600" : "500") + " 12.5px " + uiFont; ctx.font = font;
    const free = Math.sqrt(Math.max(0, b.disc ** 2 - (ly - 4 - on.y) ** 2)) - ctx.measureText(f.name).width / 2 - 4, off = f.ring || free < 0 ? 0 : Math.max(-free, Math.min(free, x - on.x)) - (x - on.x), lx = x + Math.max(-40, Math.min(40, off)); if (free < 0 && !f.ring && !mine) continue; // keep the name on the planet
    const t = place(f.name, lx, ly, font, "#f4f6fb", true, true);
    if (t) cands.push({ t: "o", i, x, y, lx, w: 42, r: spot ? r : 0, ly: ly - 4, lw: t / 2 });
  }
}
const figOf = (con) => ({ Pup: "Car", Vel: "Car", Ser: "Oph" })[con] || con;

function draw() {
  if (V.mode === "drag" || !gotOri) setDragCam();
  setScale();
  cands = [];
  const sky = skyColor(dusk()), then = era.on;
  if (camOn) { ctx.clearRect(0, 0, W, H); ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.fillRect(0, 0, W, H); }
  else { ctx.fillStyle = `rgb(${sky})`; ctx.fillRect(0, 0, W, H); }
  const zf = Math.min(1.9, Math.max(1, Math.pow(70 / V.fov, 0.35)));
  const limMag = starLimit(), dsoLim = dsoLimit(), deep = deepLimit();

  drawMilky();
  drawPhotos();
  drawFigures();

  // constellation lines
  if (S.lines && !people.length) {
    ctx.strokeStyle = "rgba(130,160,225,0.34)"; ctx.lineWidth = 1;
    if (then) era.kept.length = 0;
    ctx.beginPath();
    for (let i = 0; i < NL; i += 2) {
      const j = i * 3;
      if (then) { const left = lineLeft(j, j + 3, lEq, era.l), q = era.kept[segCon[i >> 1]] = era.kept[segCon[i >> 1]] || [0, 0]; q[0] += left; q[1]++; if (left < 0.05) continue; ctx.stroke(); ctx.beginPath(); ctx.strokeStyle = `rgba(130,160,225,${0.42 * left})`; }
      proj(lH[j], lH[j + 1], lH[j + 2]); if (P.c < (camOn ? 0.12 : 0.05)) continue;
      const x1 = P.x, y1 = P.y;
      proj(lH[j + 3], lH[j + 4], lH[j + 5]); if (P.c < (camOn ? 0.12 : 0.05)) continue;
      // shorten ends so lines don't touch stars
      const dx = P.x - x1, dy = P.y - y1, L = Math.hypot(dx, dy);
      if (L < 14) continue;
      const g = 5 / L;
      ctx.moveTo(x1 + dx * g, y1 + dy * g); ctx.lineTo(P.x - dx * g, P.y - dy * g);
    }
    ctx.stroke();
  }

  drawFolk(); drawShapes();
  const hours = then ? (pinned && pinned.t === "s" ? drawWay(pinned.i) : []) : timeBar.open && pinned ? drawPath(pinned) : [], turns = drawLoop(), poles = then ? drawPoles() : [];

  if (!then) drawClusters(deep);

  // deep-sky objects
  ctx.lineWidth = 1;
  for (let i = 0; i < MES.length; i++) {
    const m = MES[i], q = SWARMS.get("m" + i), big = photoPx("m" + i); if ((m[3] > dsoLim && !big) || (q && q.px && !then) || (then && !isGal({ t: "m", i }))) continue;
    proj(mH[i * 3], mH[i * 3 + 1], mH[i * 3 + 2]); if (!onScreen(Math.max(20, big))) continue;
    const x = P.x, y = P.y;
    if (big || pictured("m" + i)) { /* a photo shows it */ } else if (m[2] === "s" || m[2] === "e" || m[2] === "i") {
      const g = MGAL[m[0]], rM = g ? g[1] * sc * D / 120 : 0;
      drawGalaxy(x, y, g ? g[0] : m[2], Math.max(rM, galR(m[3])), g && g[3] >= 0 ? paAngle(m[4], m[5], g[3], x, y) : -0.5, g && g[1] ? g[2] / g[1] : 0.6);
    } else {
      ctx.strokeStyle = "rgba(175,195,235,0.55)";
      ctx.beginPath();
      if (m[2] === "gc" || m[2] === "oc") { ctx.setLineDash([2, 2]); ctx.arc(x, y, 4.5, 0, Math.PI * 2); }
      else ctx.rect(x - 4, y - 4, 8, 8);
      ctx.stroke(); ctx.setLineDash([]);
    }
    cands.push({ t: "m", i, x, y, w: 6 - Math.min(m[3], 9) * 0.5 });
  }

  drawDSO();

  // stars
  const drawStar = (i, chosen) => {
    const mag = magNow(i), j = i * 3; if (mag > limMag && !chosen) return;
    proj(sH[j], sH[j + 1], sH[j + 2]);
    if (!onScreen(6)) return;
    const r = Math.max(starSize(mag, deep), Math.max(0.7, 0.74 * Math.pow(Math.max(0.2, 5.8 - mag), 0.92)) * zf);
    const col = sCol[i];
    const al = mag > 4.5 && V.fov > 5 ? 0.55 + Math.max(0, limMag - mag) * 0.25 : 1;
    if (mag < 1.6) {
      const g = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, r * 4);
      g.addColorStop(0, `rgba(${col},0.45)`); g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, r * 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = `rgba(${col},${Math.min(1, al)})`;
    if (r < 1.1) ctx.fillRect(P.x - r, P.y - r, r * 2, r * 2);
    else { ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.fill(); }
    if (mag < 4.8 || NAMES[i]) cands.push({ t: "s", i, x: P.x, y: P.y, w: (6 - mag) * 4 });
  };
  if (then) { for (const i of era.order) { if (era.mag[i] > limMag) break; drawStar(i); } }
  else {
    let some = 0; for (; some < NS && st[some * 4 + 2] <= limMag; some++) drawStar(some); // sorted by magnitude
    if (some < NS && st[NOVA * 4 + 2] <= limMag) drawStar(NOVA);
  }
  for (const o of [pinned, goal, ...(trail ? trail.stops : [])]) if (o && o.t === "s" && (then ? era.mag[o.i] : st[o.i * 4 + 2]) > limMag) drawStar(o.i, true); // a star someone searched for always shows, and those of a path

  // sun, moon, planets (true size once zoomed in far enough)
  if (!then) for (const k of BACK_TO_FRONT) {
    const b = bod[k];
    const w = WIKI[b.n], rTrue = w && b.dist ? (w.r / (b.dist * AU_KM)) * sc : 0;
    const r0 = b.r * Math.min(2.2, zf * (b.n === "Sun" || b.n === "Moon" ? 70 / V.fov : 1)), r = Math.max(r0, rTrue), big = rTrue > r0;
    b.px = b.n === "Moon" ? Math.max(7, r) : b.n === "Saturn" && big ? r * 2.3 : r; b.disc = b.n === "Moon" ? b.px : r; b.big = big;
    proj(b.h[0], b.h[1], b.h[2]); if (!onScreen(Math.max(30, rTrue * 2.4))) continue; // the middle of a disc can be off the screen
    const x = P.x, y = P.y;
    if (b.n === "Saturn" || b.n === "Jupiter") drawMoons(b.n, true);
    if (b.n === "Moon") drawMoon(x, y, b.px);
    else if (!big || !drawOrb(k, x, y, r)) {
      if (b.n === "Saturn" && big) drawRings(b, false);
      if (!big) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
        g.addColorStop(0, b.c + "88"); g.addColorStop(1, b.c + "00");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = b.c; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      if (b.n === "Saturn") {
        if (big) drawRings(b, true);
        else { ctx.strokeStyle = b.c; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, r * 2.1, r * 0.7, -0.35, 0, Math.PI * 2); ctx.stroke(); }
      }
    }
    if (b.disc > DISC) cands = cands.filter((c) => Math.hypot(c.x - x, c.y - y) > b.disc); // what it hides
    cands.push({ t: "b", i: k, x, y, w: 40 });
  }
  if (!then) { drawMoons("Jupiter"); drawMoons("Saturn"); }
  // dwarf planets and large asteroids
  ctx.strokeStyle = "rgba(196,178,240,0.9)"; ctx.lineWidth = 1.2;
  if (!then) for (let i = 0; i < minors.length; i++) {
    const m = minors[i]; if (!m.h || (m.el.comet && !cometShown(m))) continue;
    proj(m.h[0], m.h[1], m.h[2]); if (!onScreen(10)) continue;
    if (m.el.comet) { drawComet(m); cands.push({ t: "k", i, x: P.x, y: P.y, w: 18 - m.mag * 0.5 }); continue; }
    const q = 3.2;
    ctx.beginPath(); ctx.moveTo(P.x, P.y - q); ctx.lineTo(P.x + q, P.y); ctx.lineTo(P.x, P.y + q); ctx.lineTo(P.x - q, P.y); ctx.closePath(); ctx.stroke();
    cands.push({ t: "k", i, x: P.x, y: P.y, w: 14 - m.mag * 0.5 });
  }

  if (!then) { drawAurora(); drawStation(); drawRadiants(); }

  document.body.classList.toggle("moonlit", cands.some((c) => c.t === "b" && c.i && bod[c.i].disc > DISC && c.y - bod[c.i].disc < barEnd)); // a darker top bar, so that it can be read on the Moon or a planet
  // labels
  const boxes = [];
  let hidden = []; // discs that cover what is behind them
  const named = new Set(); // names that stand along a path already
  const place = (txt, x, y, font, color, center, halo) => {
    if (named.has(txt) || hidden.some((d) => Math.hypot(x - d[0], y - 4 - d[1]) < d[2])) return 0; ctx.font = font;
    const w = ctx.measureText(txt).width, h = 14;
    const bx = center ? x - w / 2 : x, by = y - h + 3;
    for (const q of boxes) if (bx < q[0] + q[2] && bx + w > q[0] && by < q[1] + q[3] && by + h > q[1]) return 0;
    boxes.push([bx - 2, by - 2, w + 4, h + 4]);
    if (halo) { ctx.strokeStyle = "rgba(8,11,18,0.72)"; ctx.lineWidth = 3.2; ctx.lineJoin = "round"; ctx.strokeText(txt, bx, y); }
    ctx.fillStyle = color; ctx.fillText(txt, bx, y); return w;
  };
  const mark = trail ? trail.stops[trail.at] : goal, beside = (t, i, d) => (mark && mark.t === t && mark.i === i ? Math.max(d, ringR(mark, 22) + 6) : d); // clear of the rings around the object you are guided to
  if (camOn) { ctx.shadowColor = "rgba(0,0,0,0.95)"; ctx.shadowBlur = 4; }
  if (S.labels) {
    ctx.textBaseline = "alphabetic"; for (const e of trail || then || bod.some((b, k) => k && b.disc >= 45) ? [...COVERS, $("card")] : COVERS) { const q = e.getBoundingClientRect(); if (q.width) boxes.push([q.x, q.y, q.width, q.height]); } // no names behind the buttons
    if (trail) labelTrail(place, boxes, named);
    if (!then) { labelLuna(place); labelLands(place); }
    for (const p of poles) place(p.txt, p.x + 10, p.y + 4, "500 12px " + uiFont, "rgba(241,180,92,0.95)");
    hidden = cands.filter((c) => c.t === "b" && bod[c.i].disc > DISC).map((c) => [c.x, c.y, bod[c.i].disc, c.i]);
    for (const h of hours) place(h.txt, h.x + 7, h.y - 6, "500 12px " + uiFont, "rgba(233,237,246,0.85)");
    const iss = cands.find((c) => c.t === "z"); if (iss) place("Space Station", iss.x + beside("z", iss.i, 20), iss.y + 5, "600 13px " + uiFont, "#ffffff");
    for (const c of cands) if (c.t === "r") place(SHOWERS[c.i][0], c.x + beside("r", c.i, 13), c.y + 4, "500 12px " + uiFont, "rgba(190,206,245,0.95)");
    if (!then) for (let k = 0; k < bod.length; k++) {
      const b = bod[k]; proj(b.h[0], b.h[1], b.h[2]); if (!onScreen(0) || (k && b.px >= 75)) continue; // it carries the names of its seas and craters then
      place(b.n, P.x + beside("b", k, Math.max(10, b.px + 5)), P.y + 4, "600 13px " + uiFont, b.n === "Pluto" ? "rgba(214,195,174,0.9)" : "#f3c98a");
    }
    if (turns) labelLoop(place, turns);
    const discs = hidden; if (V.fov < 4 && !then) for (const m of MOONS) {
      if (!m.h || (m.mag > 12 && V.fov > 2)) continue; hidden = m.far ? discs : discs.filter((d) => bod[d[3]].n !== m.p);
      proj(m.h[0], m.h[1], m.h[2]); if (!onScreen(0)) continue;
      place(m.n, P.x + beside("n", MOONS.indexOf(m), 6), P.y - 5, "500 11.5px " + uiFont, "rgba(236,230,214,0.88)", false, bod[bodyI(m.p)].disc > DISC);
    }
    hidden = discs;
    if (!then) for (const m of minors) {
      const c = !!m.el.comet; if (!m.h || !(m.mag < (c ? 11 : 9) || V.fov < 30) || (c && !cometShown(m))) continue;
      proj(m.h[0], m.h[1], m.h[2]); if (!onScreen(0)) continue;
      place(m.el[0], P.x + beside("k", minors.indexOf(m), 7), P.y + (c ? 14 : 4), "500 12px " + uiFont, c ? "rgba(168,238,220,0.92)" : "rgba(204,188,244,0.9)");
    }
    const starLim = 1.9 + Math.max(0, Math.log2(70 / V.fov)) * 1.3;
    const nameStar = (i, name) => {
      proj(sH[i * 3], sH[i * 3 + 1], sH[i * 3 + 2]); if (!name || !onScreen(0)) return;
      place(name, P.x + beside("s", i, 7), P.y - 5, "500 12.5px " + uiFont, "rgba(225,232,245,0.82)");
    };
    if (!then && st[NOVA * 4 + 2] <= Math.min(8, limMag)) nameStar(NOVA, NAMES[NOVA][0]);
    for (let k = 0; k < (then ? era.order.length : NS); k++) {
      const i = then ? era.order[k] : k, mag = then ? era.mag[i] : st[i * 4 + 2]; if (mag > starLim || mag > limMag) break;
      const n = NAMES[i]; nameStar(i, (n && n[0]) || (then && mag < starLim - 0.5 && starName(i)));
    }
    for (let i = 0; i < MES.length; i++) {
      const m = MES[i]; if (nearPx({ t: "m", i }) || (then && !isGal({ t: "m", i }))) continue; if (m[3] > dsoLim || (m[3] > 6.5 && V.fov > 40)) continue;
      proj(mH[i * 3], mH[i * 3 + 1], mH[i * 3 + 2]); if (!onScreen(0)) continue;
      place(m[1] || m[0], P.x + beside("m", i, 8), P.y + 12, "italic 400 14px " + dispFont, "rgba(175,195,235,0.8)");
    }
    labelFolk(place); labelShapes(place); labelDSO(place, beside); if (!then) labelClusters(place); labelPhotos(place);
    if (S.lines && !people.length) for (let i = 0; i < CONS.length; i++) {
      if (then && era.kept[i] && era.kept[i][0] < era.kept[i][1] * 0.45) continue; // it has come apart
      proj(cH[i * 3], cH[i * 3 + 1], cH[i * 3 + 2]); if (!onScreen(0) || P.c < 0.2) continue;
      place(CONS[i][1].toUpperCase(), P.x, P.y, "500 11px " + uiFont, "rgba(150,172,222,0.62)", true);
    }
  }

  ctx.shadowBlur = 0;
  if (!then) drawGround(sky);
  drawGuide();
  drawReticle();
  if (timeBar.open) drawTape();
}

// the moons of a planet, once zoomed in far enough to tell them apart: those behind it before it, the others after it
const MOON_COLORS = { Io: "#eadb92", Europa: "#e9e0cf", Ganymede: "#bdb1a0", Callisto: "#94897c", Titan: "#e0b060" };
function drawMoons(p, behind) {
  if (V.fov >= 8) return; const b = bod[bodyI(p)];
  for (let i = 0; i < MOONS.length; i++) {
    const m = MOONS[i]; if (m.p !== p || !m.h || (m.mag > 12 && V.fov > 2) || (b.big && !!m.far) !== !!behind) continue;
    proj(m.h[0], m.h[1], m.h[2]); if (!onScreen(10)) continue;
    const rr = Math.max(1.8, (m.r / (m.dist * AU_KM)) * sc);
    if (m.dark && b.big) ctx.globalAlpha = 0.18; // in the planet's shadow
    ctx.fillStyle = MOON_COLORS[m.n] || "#ece6d6"; ctx.beginPath(); ctx.arc(P.x, P.y, rr, 0, Math.PI * 2); ctx.fill();
    if (b.big && b.disc > DISC) { ctx.strokeStyle = "rgba(20,16,10,0.45)"; ctx.lineWidth = 0.8; ctx.stroke(); } ctx.globalAlpha = 1;
    cands.push({ t: "n", i, x: P.x, y: P.y, w: 22 - m.mag });
  }
}
// a comet: its glow, and the tail that always points away from the Sun
const cometShown = (m) => m.mag < 13 || V.fov < 30;
function drawComet(m) {
  const x = P.x, y = P.y, c = P.c, s = Math.max(0, Math.min(1, (13 - m.mag) / 10)); proj(m.tail[0], m.tail[1], m.tail[2]);
  const a = Math.atan2(P.y - y, P.x - x), len = 12 + 20 * s, r = 3 + 3 * s; P.x = x; P.y = y; P.c = c;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, "rgba(168,238,220,0.75)"); g.addColorStop(1, "rgba(168,238,220,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -r * 0.7); ctx.lineTo(len, -r * 1.25); ctx.lineTo(len, r * 1.25); ctx.lineTo(0, r * 0.7); ctx.fill();
  ctx.fillStyle = "rgba(168,238,220,0.45)"; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e6fff8"; ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

const uiFont = '"Barlow Semi Condensed", "Arial Narrow", sans-serif';
const dispFont = '"Instrument Serif", Georgia, serif';

// Earth's shadow where the Moon is, during a lunar eclipse: { moon, mid } from Earth's centre in AU, and the widths of both as seen from there
let umbra = null;
function updateUmbra(t) {
  umbra = null; if (Math.abs(moonPhase - 180) > 3) return;
  const m = A.GeoVector("Moon", t, true), s = A.GeoVector("Sun", t, true), dm = Math.hypot(m.x, m.y, m.z), ds = Math.hypot(s.x, s.y, s.z);
  const rad = (EARTH_R * 1.01 - dm / ds * (WIKI.Sun.r - EARTH_R)) / AU_KM; // the air makes the shadow a little larger
  const mid = [-s.x / ds * dm, -s.y / ds * dm, -s.z / ds * dm]; if (Math.hypot(m.x - mid[0], m.y - mid[1], m.z - mid[2]) < rad + WIKI.Moon.r / AU_KM) umbra = { moon: m, mid, r: rad / dm, moonR: WIKI.Moon.r / AU_KM / dm };
}
function drawMoon(x, y, r) {
  const u = umbra && offsetDir(bod[1], umbra.moon, umbra.mid), e = u && (() => { proj(u[0], u[1], u[2]); const k = 1 / (umbra.moonR * sc); return [(P.x - x) * k, (y - P.y) * k, umbra.r / umbra.moonR, 1]; })();
  if (drawLuna(x, y, r, e)) return;
  // without its pictures: a plain disc. The bright limb faces the Sun along the great circle, so step a little way that direction from the Moon itself
  const m = bod[1].h, s = bod[0].h, d = dot(m, s), v = norm([s[0] - d * m[0], s[1] - d * m[1], s[2] - d * m[2]]);
  proj(m[0], m[1], m[2]); const x0 = P.x, y0 = P.y;
  proj(m[0] + v[0] * 1e-3, m[1] + v[1] * 1e-3, m[2] + v[2] * 1e-3);
  const ang = Math.atan2(P.y - y0, P.x - x0);
  const ph = moonPhase * D; // 0 new, 180 full
  const k = Math.cos(ph); // 1 new .. -1 full
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = "rgba(60,64,72,0.9)"; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ece8dc"; ctx.beginPath();
  ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false); // lit half toward +x (sun side)
  ctx.ellipse(0, 0, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0); // terminator
  ctx.fill();
  ctx.restore();
  if (!e) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "rgba(92,28,14,0.86)"; ctx.beginPath(); ctx.arc(x + e[0] * r, y - e[1] * r, e[2] * r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

function drawGround(sky) {
  const steps = 120, bands = [0, -6, -16, -32, -55, -90];
  ctx.beginPath();
  const pt = (az, alt) => {
    const a = az * D, h = alt * D, c = Math.cos(h);
    proj(c * Math.sin(a), c * Math.cos(a), Math.sin(h));
    return [Math.max(-2e4, Math.min(2e4, P.x)), Math.max(-2e4, Math.min(2e4, P.y)), P.c];
  };
  for (let b = 0; b < bands.length - 1; b++) {
    for (let s = 0; s < steps; s++) {
      const a0 = s * 360 / steps, a1 = (s + 1) * 360 / steps;
      const p = [pt(a0, bands[b]), pt(a1, bands[b]), pt(a1, bands[b + 1]), pt(a0, bands[b + 1])];
      if (p.some((q) => q[2] < -0.35)) continue;
      ctx.moveTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]); ctx.lineTo(p[2][0], p[2][1]); ctx.lineTo(p[3][0], p[3][1]); ctx.closePath();
    }
  }
  ctx.fillStyle = `rgba(12,17,14,${(loopSeen() ? 0.4 : hasNear(pinned || goal) && isNear(pinned || goal) ? 0.25 : 0.8) * Math.max(0, Math.min(1, (V.fov - 1) / 3))})`; // clear in a close-up, so that what is below the horizon can be seen too; thin over a planet's path
  if (!camOn) ctx.fill("nonzero"); // in camera view the real ground is visible
  // horizon line
  ctx.beginPath(); let pen = false;
  for (let s = 0; s <= steps; s++) {
    const q = pt(s * 360 / steps, 0);
    if (q[2] < (camOn ? 0.12 : -0.2)) { pen = false; continue; }
    if (pen) ctx.lineTo(q[0], q[1]); else { ctx.moveTo(q[0], q[1]); pen = true; }
  }
  ctx.strokeStyle = "rgba(241,180,92,0.55)"; ctx.lineWidth = 1.2; ctx.stroke();
  // direction markers on the horizon line: ticks every 15°, names for the 8 main points,
  // and the in-between names (NNE, ENE...) once zoomed in
  const inView = (q) => q[2] >= 0.1 && q[0] > -20 && q[0] < W + 20 && q[1] > -20 && q[1] < H + 20;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 4;
  ctx.strokeStyle = "rgba(241,180,92,0.85)"; ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let az = 0; az < 360; az += 15) {
    const q = pt(az, 0); if (!inView(q)) continue;
    const len = az % 45 === 0 ? 8 : 4;
    ctx.moveTo(q[0], q[1] - len); ctx.lineTo(q[0], q[1] + len);
  }
  ctx.stroke();
  ctx.textAlign = "center";
  for (let k = 0; k < 16; k++) {
    const c = COMPASS[k], minor = k % 2 === 1;
    if (minor && V.fov >= 70) continue;
    const q = pt(k * 22.5, 0); if (!inView(q)) continue;
    ctx.font = (c.length === 1 ? "600 16px " : minor ? "500 11px " : "500 12px ") + uiFont;
    ctx.fillStyle = c === "N" ? "#ff8a6b" : minor ? "rgba(241,180,92,0.7)" : "rgba(241,180,92,0.95)";
    ctx.fillText(c, q[0], q[1] + (minor ? 20 : 24));
  }
  ctx.restore();
  ctx.textAlign = "left";
}

let target = null, pinned = null;
const DISC = 30; // a disc of more than this many pixels is no longer a point
const swarm = (o) => (o && SWARMS.has(o.t + o.i) ? SWARMS.get(o.t + o.i) : null), nearPx = (o) => { const q = swarm(o); return Math.max(q ? q.px : 0, photoPx(o.t + o.i)); }; // the radius of a cluster or a photo on the screen, 0 as long as it is only a sign
const ringR = (o, r) => (o.t === "b" ? Math.max(r, bod[o.i].px + 6) : o.t === "l" ? Math.max(5, lunaR(o.i)) + 3 : o.t === "o" ? Math.max(5, landR(o.i)) + 3 : Math.max(r, nearPx(o) ? nearPx(o) + 5 : 0));
function ring(o, x, y, r) { // around the object, or around the name of a sea; not over the stars of a cluster or a photo
  if (landAway(o) || nearPx(o) > 45 || (nearPx(o) && isNear(o))) return; const c = (o.t === "l" ? LUNA[o.i][2] !== "Crater" : o.t === "o" && !landSpot(lands[o.i])) && findCand(o); ctx.beginPath();
  if (o.t === "o" && !c) { const b = bod[lands[o.i].k]; proj(b.h[0], b.h[1], b.h[2]); const q = ringR(o, r); ctx.ellipse(x, y, Math.max(8, q * Math.min(1, landAt(o.i).face * 1.15)), q, Math.atan2(y - P.y, x - P.x), 0, Math.PI * 2); } // it looks narrow near the edge
  else if (c) { const mid = c.lx || c.x; ctx.arc(mid - c.lw, c.ly - 1, 12, Math.PI / 2, Math.PI * 1.5); ctx.arc(mid + c.lw, c.ly - 1, 12, -Math.PI / 2, Math.PI / 2); ctx.closePath(); } else ctx.arc(x, y, ringR(o, r), 0, Math.PI * 2);
  ctx.stroke();
}
// how far a point on the screen is from an object: a large disc counts everywhere, but what is on it comes first; on the Moon a name counts like what it names
function awayFrom(c, x, y) {
  const d = Math.hypot(c.x - x, c.y - y), r = c.t === "b" ? bod[c.i].px : c.t === "m" || c.t === "d" ? Math.min(nearPx(c), Math.min(W, H) * 0.5) : 0; if (r > DISC) return 18 + Math.max(0, d - r);
  return c.t === "l" || c.t === "o" ? Math.min(Math.max(0, d - c.r * 0.7) + c.r * 0.02, 0.5 + Math.hypot(Math.max(0, Math.abs((c.lx || c.x) - x) - c.lw), Math.max(0, Math.abs(c.ly - y) - 7))) : d;
}
const bodyAt = (b, r) => { proj(b.h[0], b.h[1], b.h[2]); return P.c > 0 && Math.hypot(P.x - cx, P.y - cy) < r; };
function drawReticle() {
  // pick object nearest the crosshair
  let best = null, bs = 1e9;
  const rad = Math.max(34, Math.min(W, H) * 0.07);
  for (const c of cands) {
    const d = awayFrom(c, cx, cy); if (d > rad) continue;
    const s = d - c.w; if (s < bs) { bs = s; best = c; }
  }
  target = era.on && dot(F, era.look) > 0.99999 ? null : best; // as the time goes by, the card stays with the brightest star until the map is turned
  if (trail && byHand()) return; // the circle on the map is the view of the binoculars, not of the phone
  const show = pinned && (pinned.t === "w" || pinned.t === "h") ? pinned : pinned ? findCand(pinned) : target; // a pattern is marked even where its name finds no room
  ctx.strokeStyle = target && !pinned ? "rgba(241,180,92,0.95)" : "rgba(233,237,246,0.55)";
  ctx.lineWidth = 1.4;
  const g = 22;
  const near = pinned || goal;
  if ((era.on || !bod.some((b) => b.px > g && bodyAt(b, b.px))) && !(near && nearPx(near) && isNear(near) && !camOn)) { // not across the face of a planet or the Moon, a cluster or a photo
    for (let q = 0; q < 4; q++) {
      const a = q * Math.PI / 2 + Math.PI / 4;
      ctx.beginPath(); ctx.arc(cx, cy, g, a - 0.45, a + 0.45); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, Math.PI * 2); ctx.fillStyle = ctx.strokeStyle; ctx.fill();
  }
  if (show && !(goal && goal.t === show.t && goal.i === show.i)) {
    ctx.strokeStyle = "#f1b45c"; ctx.lineWidth = 1.6;
    if (show.t === "h") { ctx.lineWidth = 2; ctx.beginPath(); shapeLines(shapes[show.i], 6, sH, true); ctx.stroke(); } else if (show.t === "w") { ctx.lineWidth = 2; ctx.beginPath(); traceFolk(show.i, 13); ctx.stroke(); } else ring(show, show.x, show.y, 13);
  }
}
function findCand(p) { return cands.find((c) => c.t === p.t && c.i === p.i) || null; }

/* ---------- card ---------- */
const COMPASS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
const dirTxt = (az) => `${Math.round(az) % 360}° ${COMPASS[Math.round(az / 22.5) % 16]}`;
const altTxt = (alt) => { const a = Math.round(alt); return (a < 0 ? "−" : "") + Math.abs(a) + "°"; };
const magTxt = (m) => { const r = Math.abs(m).toFixed(1); return "mag " + (m < 0 && +r ? "−" : "") + r; };
const altaz = (h) => ({ alt: Math.asin(Math.max(-1, Math.min(1, h[2]))) / D, az: (Math.atan2(h[0], h[1]) / D + 360) % 360 });
function conAt(h) { const c = conSymAt(h); return c && (SKY.full[c.symbol] || c.name); }
function phaseName(p) {
  if (p < 10 || p > 350) return "New moon"; if (p < 80) return "Waxing crescent"; if (p < 100) return "First quarter";
  if (p < 170) return "Waxing gibbous"; if (p < 190) return "Full moon"; if (p < 260) return "Waning gibbous";
  if (p < 280) return "Last quarter"; return "Waning crescent";
}
/* ---------- object facts ---------- */
const MEANING = { And: "The chained princess", Ant: "The air pump", Aps: "The bird of paradise", Aqr: "The water bearer", Aql: "The eagle", Ara: "The altar",
  Ari: "The ram", Aur: "The charioteer", Boo: "The herdsman", Cae: "The chisel", Cam: "The giraffe", Cnc: "The crab", CVn: "The hunting dogs",
  CMa: "The great dog", CMi: "The little dog", Cap: "The sea goat", Car: "The keel of the ship Argo", Cas: "The queen", Cen: "The centaur", Cep: "The king",
  Cet: "The sea monster", Cha: "The chameleon", Cir: "The drawing compass", Col: "The dove", Com: "Berenice's hair", CrA: "The southern crown",
  CrB: "The northern crown", Crv: "The crow", Crt: "The cup", Cru: "The Southern Cross", Cyg: "The swan", Del: "The dolphin", Dor: "The dolphinfish",
  Dra: "The dragon", Equ: "The little horse", Eri: "The river", For: "The furnace", Gem: "The twins", Gru: "The crane", Her: "The hero Hercules",
  Hor: "The pendulum clock", Hya: "The water snake", Hyi: "The lesser water snake", Ind: "The Indian", Lac: "The lizard", Leo: "The lion",
  LMi: "The little lion", Lep: "The hare", Lib: "The scales", Lup: "The wolf", Lyn: "The lynx", Lyr: "The lyre", Men: "Table Mountain",
  Mic: "The microscope", Mon: "The unicorn", Mus: "The fly", Nor: "The carpenter's square", Oct: "The octant", Oph: "The serpent bearer",
  Ori: "The hunter", Pav: "The peacock", Peg: "The winged horse", Per: "The hero Perseus", Phe: "The phoenix", Pic: "The painter's easel",
  Psc: "The fishes", PsA: "The southern fish", Pup: "The stern of the ship Argo", Pyx: "The ship's compass", Ret: "The net", Sge: "The arrow",
  Sgr: "The archer", Sco: "The scorpion", Scl: "The sculptor", Sct: "The shield", Ser: "The serpent", Sex: "The sextant", Tau: "The bull",
  Tel: "The telescope", Tri: "The triangle", TrA: "The southern triangle", Tuc: "The toucan", UMa: "The great bear", UMi: "The little bear",
  Vel: "The sails of the ship Argo", Vir: "The maiden", Vol: "The flying fish", Vul: "The little fox" };
const ZODIAC = new Set(["Ari", "Tau", "Gem", "Cnc", "Leo", "Vir", "Lib", "Sco", "Sgr", "Cap", "Aqr", "Psc"]);
const R_SUN = 695700, M_SUN = 1.989e30, R_E = 109.2, M_E = 332946; // Earths per Sun
const KINDS = ["Main-sequence star", "Subgiant", "Giant star", "Bright giant", "Supergiant"];
const nf = (x, d) => Number(x).toLocaleString(LANG, { maximumFractionDigits: d });
const spans = (arcmin) => (arcmin < 35 ? "It looks about as wide as the full Moon" : `It spans ${nf(sig(arcmin / 31, 2), 1)} times the width of the full Moon`);
function sig(x, n) { if (!x) return 0; const p = Math.pow(10, n - 1 - Math.floor(Math.log10(Math.abs(x)))); return Math.round(x * p) / p; }
function fmtNum(x) { const v = sig(x, x >= 100 ? 3 : 2); return nf(v, v > 0 && v < 1 ? 1 - Math.floor(Math.log10(v)) : v < 10 ? 1 : 0); }
function fmtLy(ly) {
  if (!(ly > 0)) return "unknown";
  if (ly >= 1e9) return nf(sig(ly / 1e9, 2), 1) + " billion ly";
  if (ly >= 1e6) return nf(sig(ly / 1e6, 2), 1) + " million ly";
  return fmtNum(ly) + " ly";
}
function fmtYears(y) {
  if (y >= 1e9) return nf(sig(y / 1e9, 2), 1) + " billion years";
  if (y >= 1e6) return nf(sig(y / 1e6, 2), 1) + " million years";
  return fmtNum(y) + " years";
}
// the user's rule: in Suns, switching to Earths below 0.01 Suns
function fmtSunsEarths(suns, perSun) {
  if (!(suns > 0)) return "—";
  if (suns < 0.01) { const e = suns * perSun; return fmtNum(e) + (e > 0.95 && e < 1.05 ? " Earth" : " Earths"); }
  return fmtNum(suns) + (suns > 0.95 && suns < 1.05 ? " Sun" : " Suns");
}
const fmtSize = (r) => fmtSunsEarths(r, R_E), fmtMass = (m) => fmtSunsEarths(m, M_E);
function fmtLight(au) {
  const s = au * 499.005;
  if (s < 60) return nf(sig(s, 2), 1) + " light-s";
  if (s < 3600) return nf(sig(s / 60, 2), 1) + " light-min";
  return nf(sig(s / 3600, 2), 1) + " light-h";
}
function fmtKm(au) {
  const km = au * 1.495979e8;
  if (km >= 1e9) return nf(sig(km / 1e9, 3), 2) + " billion km";
  if (km >= 1e6) return nf(sig(km / 1e6, 3), 1) + " million km";
  return nf(Math.round(km / 100) * 100, 0) + " km";
}
function lightLeft(ly) {
  if (!(ly >= 1)) return "";
  if (ly >= 10000) return `The light you see left it ${fmtYears(ly)} ago`;
  const step = ly > 1000 ? 100 : ly > 100 ? 10 : 1;
  const yr = Math.round((skyDate.getUTCFullYear() - ly) / step) * step;
  return yr > 0 ? `The light you see left it around ${yr}` : `The light you see left it around ${Math.max(1, -yr)} BC`;
}
function colorWord(T) { return T > 25000 ? "blue" : T > 10000 ? "blue-white" : T > 7500 ? "white" : T > 6000 ? "yellow-white" : T > 5200 ? "yellow" : T > 3950 ? "orange" : T > 3500 ? "orange-red" : "red"; }
function powerTxt(L) {
  if (L >= 1.5) return `gives off ${fmtNum(L)} times the Sun's energy`;
  if (L >= 0.67) return "gives off about as much energy as the Sun";
  return `gives off ${Math.round(L * 100)}% of the Sun's energy`;
}
const MY_PLACE = "My location";
const here = () => (S.place && S.place !== MY_PLACE ? S.place : "here");
function conVis(min, max) {
  const lat = S.lat, lo = lat >= 0 ? lat - 90 : -90, hi = lat >= 0 ? 90 : lat + 90;
  if (max < lo || min > hi) return `It never rises from ${here()}.`;
  if (min >= lo && max <= hi) {
    const circ = lat >= 0 ? min > 90 - lat : max < -90 - lat;
    return circ ? `It never sets from ${here()}.` : `All of it rises above the horizon from ${here()}.`;
  }
  return `Only part of it rises above the horizon from ${here()}.`;
}
function bestMonth(ra) {
  // on the meridian around 9 pm when the Sun sits about 135° of right ascension behind it
  const day = 79 + ((ra - 135 + 720) % 360) / 0.9856;
  return new Date(Date.UTC(2001, 0, 1) + (day % 365) * 864e5).toLocaleString(LANG, { month: "long", timeZone: "UTC" });
}
const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
const sentence = (parts) => { const p = parts.filter(Boolean); return p.length ? p.join(". ") + "." : ""; };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// from a direction in the local sky (east, north, up) back to J2000 equatorial; the inverse of horOf
function eqjOf(h) {
  const hx = h[1], hy = -h[0], hz = h[2];
  return [0, 1, 2].map((i) => rot[i][0] * hx + rot[i][1] * hy + rot[i][2] * hz);
}
function conSymAt(h) {
  if (!rot) return null;
  const [x, y, z] = eqjOf(h);
  try { return A.Constellation(((Math.atan2(y, x) / D / 15) + 24) % 24, Math.asin(Math.max(-1, Math.min(1, z))) / D); } catch (e) { return null; }
}
function seasonHere(s) { if (S.lat >= 0) return s.toLowerCase(); return ({ Winter: "summer", Summer: "winter", Spring: "autumn", Autumn: "spring" }[s] || s.toLowerCase()); }
const stopName = (o) => (o.t === "s" && !NAMES[o.i] ? "Star, mag " + nf(st[o.i * 4 + 2], 1) : goalName(o));
function starName(i) { const n = NAMES[i], inf = SINFO[i]; return (n && (n[0] || n[1])) || (inf && inf[0] ? "HIP " + inf[0] : "Unnamed star"); }

// Dwarf planets and large asteroids: Wikipedia orbital elements (ecliptic J2000), two-body Kepler orbits

function minorHelio(el, jdTT) {
  // heliocentric position, equatorial J2000 (EQJ), AU
  const d2r = Math.PI / 180, [, , ep, a, e, i, O, w, M0, nn] = el;
  const n = nn || 0.9856076686 / Math.pow(a, 1.5);
  let M = ((M0 + n * (jdTT - ep)) % 360) * d2r, E = M;
  for (let k = 0; k < 30; k++) { const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= dE; if (Math.abs(dE) < 1e-12) break; }
  const xv = a * (Math.cos(E) - e), yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cO = Math.cos(O * d2r), sO = Math.sin(O * d2r), cw = Math.cos(w * d2r), sw = Math.sin(w * d2r), ci = Math.cos(i * d2r), si = Math.sin(i * d2r);
  const x = (cO * cw - sO * sw * ci) * xv + (-cO * sw - sO * cw * ci) * yv;
  const y = (sO * cw + cO * sw * ci) * xv + (-sO * sw + cO * cw * ci) * yv;
  const z = (sw * si) * xv + (cw * si) * yv;
  const eps = 23.4392911 * d2r, ce = Math.cos(eps), se = Math.sin(eps);
  return [x, y * ce - z * se, y * se + z * ce];
}
function minorGeo(el, t, E = A.HelioVector("Earth", t)) { // [position from the Sun, position from Earth], AU
  const jd = t.tt + 2451545, at = (x) => { const h = el.comet ? cometHelio(el.comet, x) : minorHelio(el, x); return [h, [h[0] - E.x, h[1] - E.y, h[2] - E.z]]; };
  const p = at(jd); return el.comet ? at(jd - Math.hypot(...p[1]) / 173.1446) : p; // a comet is seen where it was when its light left
}
// the same for a comet, on an orbit of any shape (universal variables, counted from the closest point to the Sun)
function cometHelio(c, jdTT) {
  const K = 0.01720209895, dt = jdTT - c.T, al = (1 - c.e) / c.q, m = K * dt; let x = Math.cbrt(6 * m / Math.max(0.05, c.e)), C, Z;
  for (let k = 0; k < 60; k++) {
    const z = al * x * x, s = Math.sqrt(Math.abs(z));
    if (z > 1e-3) { C = (1 - Math.cos(s)) / z; Z = (s - Math.sin(s)) / (s * z); } else if (z < -1e-3) { C = (1 - Math.cosh(s)) / z; Z = (s - Math.sinh(s)) / (s * z); } else { C = 0.5 - z / 24; Z = 1 / 6 - z / 120; }
    const step = (c.e * x * x * x * Z + c.q * x - m) / (c.e * x * x * C + c.q); x -= step; if (Math.abs(step) < 1e-11) break;
  }
  const X = c.q - x * x * C, Y = (m - x * x * x * Z) * Math.sqrt((1 + c.e) / c.q);
  return c.P.map((p, k) => p * X + c.Q[k] * Y);
}
// brightness: the slope fitted to the distances where it is being observed (down to r0) is too steep closer to the Sun
const cometMag = (c, r, d) => c.H + 5 * Math.log10(d) + 2.5 * c.n * Math.log10(r) + (r < c.r0 ? 2.5 * (4 - c.n) * Math.log10(r / c.r0) : 0);
function minorMag(H, r, delta, phaseRad) {
  const G = 0.15, t = Math.tan(phaseRad / 2);
  const p1 = Math.exp(-3.33 * Math.pow(t, 0.63)), p2 = Math.exp(-1.87 * Math.pow(t, 1.22));
  return H + 5 * Math.log10(r * delta) - 2.5 * Math.log10((1 - G) * p1 + G * p2);
}

/* ---------- Solar System: values from Wikipedia (data/solar.json, refreshed quarterly) ---------- */
const WIKI = SOLAR.bodies, MOONS = SOLAR.moons;
const MINOR = SOLAR.minor.map((o) => [o.name, o.kind, o.epochJD, o.a, o.e, o.i, o.node, o.peri, o.M, o.n, o.H, o.radiusKm, o.massKg, o.discovered, o.moons, o.periodYr]);
const MINOR_FACTS = Object.fromEntries(SOLAR.minor.map((o) => [o.name, o.fact]));
// "List of gravitationally rounded objects of the Solar System": radius km, mass kg, surface gravity m/s², rotation days,
// orbit days, mean distance from the Sun km, known moons (moon pages, 2026), discovery

const EARTH_R = 6378.1366, EARTH_M = 5.972e24, AU_KM = 1.495978707e8;
// moons drawn on the map: radius km, mass kg, orbit days, distance from planet km, discovered, typical magnitude (List of natural satellites)


const minors = MINOR.map((el) => ({ el, h: null, mag: 99, dist: 0, rsun: 0 })); // comets are added behind these when their orbits are loaded
// Comets: bright ones of the coming year, fetched twice a day by .github/workflows/station.yml from the COBS database, kept on the phone
const COMETS_URL = "https://raw.githubusercontent.com/marx1980/NightGlass/station-data/comets.json", COMET_DAYS = 400;
function setComets(o) {
  let ok = false;
  try {
    for (const [name, T, q, e, peri, node, i, H, n, r0, epoch] of o.comets) {
      if (typeof name !== "string" || ![T, q, e, peri, node, i, H, n, r0, epoch].every(Number.isFinite) || q <= 0) continue;
      const w = peri * D, u = node * D, v = i * D, eps = 23.4392911 * D, turn = (x, y, z) => [x, y * Math.cos(eps) - z * Math.sin(eps), y * Math.sin(eps) + z * Math.cos(eps)];
      const axis = (a) => turn(Math.cos(u) * Math.cos(a) - Math.sin(u) * Math.sin(a) * Math.cos(v), Math.sin(u) * Math.cos(a) + Math.cos(u) * Math.sin(a) * Math.cos(v), Math.sin(a) * Math.sin(v));
      const comet = { T, q, e, H, n, r0, epoch, P: axis(w), Q: axis(w + Math.PI / 2) }, old = minors.find((m) => m.el.comet && m.el[0] === name);
      if (old) old.el.comet = comet; else minors.push({ el: Object.assign([name, "Comet"], { comet }), h: null, mag: 99, dist: 0, rsun: 0 });
      ok = true;
    }
  } catch (e) { /* damaged: treated as missing */ }
  if (ok) { FIND = null; KEYS = null; eventsKey = ""; }
  return ok;
}
let cometsAsked = 0;
async function loadComets() {
  if (Date.now() - cometsAsked < 6 * 36e5) return; cometsAsked = Date.now();
  try {
    const r = await fetch(COMETS_URL, { cache: "no-cache" }); if (!r.ok) return;
    const o = await r.json(); if (!setComets(o)) return;
    try { localStorage.setItem("nightglass-comets", JSON.stringify(o)); } catch (e) {}
    updateSky(); dirty = true; if (!$("tonightScrim").hidden && !$("tonightPane").hidden) fillTonight();
  } catch (e) { cometsAsked = 0; } // no connection: ask again next time
}
let ringGeo = null;
const ECL = A.Rotation_EQJ_ECL();
function horOf(x, y, z) {
  const r = rot;
  return [-(r[0][1] * x + r[1][1] * y + r[2][1] * z), r[0][0] * x + r[1][0] * y + r[2][0] * z, r[0][2] * x + r[1][2] * y + r[2][2] * z];
}
function helioEcl2000(name, jde) {
  const v = A.RotateVector(ECL, A.HelioVector(name, A.AstroTime.FromTerrestrialTime(jde - 2451545.0)));
  return { lon: Math.atan2(v.y, v.x), lat: Math.atan2(v.z, Math.hypot(v.x, v.y)), range: Math.hypot(v.x, v.y, v.z) };
}
// direction of a moon or ring point: the parent's topocentric direction plus the geocentric offset
function offsetDir(parent, g0, g) {
  const a = horOf(g0.x, g0.y, g0.z), b = horOf(g[0], g[1], g[2]), la = Math.hypot(a[0], a[1], a[2]), lb = Math.hypot(b[0], b[1], b[2]);
  const v = [parent.h[0] + b[0] / lb - a[0] / la, parent.h[1] + b[1] / lb - a[1] / la, parent.h[2] + b[2] / lb - a[2] / la], l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}
// a moon's place in space, from the middle of its planet (J2000, AU). far: on the far side of the planet, dark: in its shadow
function moonIn(m, v, away, t) {
  const s = A.HelioVector(m.p, t), d = norm([s.x, s.y, s.z]), k = dot(v, d); m.v = v; m.far = dot(v, away) > 0;
  m.dark = k > 0 && Math.hypot(v[0] - k * d[0], v[1] - k * d[1], v[2] - k * d[2]) < WIKI[m.p].r * (1 - ORBS[m.p].flat / 2) / AU_KM;
}
function updateMoonsMinor(t) {
  const jup = bod.find((b) => b.n === "Jupiter"), sat = bod.find((b) => b.n === "Saturn");
  try {
    const jv = A.GeoVector("Jupiter", t, true), jd = Math.hypot(jv.x, jv.y, jv.z);
    const mo = A.JupiterMoons(t.AddDays(-jd / 173.1446));
    ["io", "europa", "ganymede", "callisto"].forEach((k, i) => {
      const v = mo[k], g = [jv.x + v.x, jv.y + v.y, jv.z + v.z];
      MOONS[i].h = offsetDir(jup, jv, g); MOONS[i].dist = Math.hypot(g[0], g[1], g[2]); moonIn(MOONS[i], [v.x, v.y, v.z], [jv.x / jd, jv.y / jd, jv.z / jd], t);
    });
  } catch (e) { for (let i = 0; i < 4; i++) MOONS[i].h = null; }
  try {
    // Meeus ch. 46 via astronomia; X toward Saturn's west, Y along its pole, rotated onto the sky by the pole's position angle
    const sv = A.GeoVector("Saturn", t, true), sd = Math.hypot(sv.x, sv.y, sv.z);
    const ra = Math.atan2(sv.y, sv.x), dec = Math.asin(sv.z / sd), T = t.tt / 36525;
    const a0 = (40.589 - 0.036 * T) * D, d0 = (83.537 - 0.004 * T) * D;
    const P = Math.atan2(Math.cos(d0) * Math.sin(a0 - ra), Math.sin(d0) * Math.cos(dec) - Math.cos(d0) * Math.sin(dec) * Math.cos(a0 - ra));
    const ev = [-Math.sin(ra), Math.cos(ra), 0], nv = [-Math.sin(dec) * Math.cos(ra), -Math.sin(dec) * Math.sin(ra), Math.cos(dec)];
    const RS = WIKI.Saturn.r / AU_KM, pos = SatMoons.saturnMoons(t.tt + 2451545.0, helioEcl2000), next = SatMoons.saturnMoons(t.tt + 2451545.02, helioEcl2000);
    pos.forEach((p, i) => { // a moon that is moving west is on our side of Saturn
      const E = (-p.x * Math.cos(P) + p.y * Math.sin(P)) * RS, N = (p.x * Math.sin(P) + p.y * Math.cos(P)) * RS;
      const g = [sv.x + E * ev[0] + N * nv[0], sv.y + E * ev[1] + N * nv[1], sv.z + E * ev[2] + N * nv[2]];
      MOONS[4 + i].h = offsetDir(sat, sv, g); MOONS[4 + i].dist = sd;
      const z = Math.sqrt(Math.max(0, (MOONS[4 + i].a / WIKI.Saturn.r) ** 2 - p.x ** 2 - p.y ** 2)) * RS * (next[i].x > p.x ? -1 : 1), away = [sv.x / sd, sv.y / sd, sv.z / sd]; moonIn(MOONS[4 + i], [0, 1, 2].map((k) => E * ev[k] + N * nv[k] + z * away[k]), away, t);
    });
    ringGeo = { sv, sd, pole: [Math.cos(d0) * Math.cos(a0), Math.cos(d0) * Math.sin(a0), Math.sin(d0)] };
  } catch (e) { for (let i = 4; i < 12; i++) MOONS[i].h = null; ringGeo = null; }
  const yr = skyDate.getUTCFullYear();
  let E = null; try { E = A.HelioVector("Earth", t); } catch (e) {}
  for (const m of minors) {
    // two-body orbits drift away from reality over decades, so only show them near the elements' epoch
    const c = m.el.comet, far = m.el[3] > 30, ok = E && (c ? Math.abs(t.tt + 2451545 - c.epoch) < COMET_DAYS : far ? yr >= 1900 && yr <= 2150 : yr >= 1990 && yr <= 2060);
    if (!ok) { m.h = null; continue; }
    const [hh, g] = minorGeo(m.el, t, E);
    const d = Math.hypot(g[0], g[1], g[2]), rr = Math.hypot(hh[0], hh[1], hh[2]);
    const ph = Math.acos(Math.max(-1, Math.min(1, (hh[0] * g[0] + hh[1] * g[1] + hh[2] * g[2]) / (rr * d))));
    const hv = horOf(g[0], g[1], g[2]);
    m.h = [hv[0] / d, hv[1] / d, hv[2] / d]; m.dist = d; m.rsun = rr; m.mag = c ? cometMag(c, rr, d) : minorMag(m.el[10], rr, d, ph);
    if (c) { const a = horOf(g[0] + hh[0] / rr * d * 0.05, g[1] + hh[1] / rr * d * 0.05, g[2] + hh[2] / rr * d * 0.05), l = Math.hypot(...a); m.tail = a.map((x) => x / l); } // a point away from the Sun
  }
}
function drawRings(sat, front) {
  if (!ringGeo) return;
  const { sv, sd, pole } = ringGeo, s = [sv.x / sd, sv.y / sd, sv.z / sd];
  const u0 = cross(pole, [0, 0, 1]), lu = Math.hypot(u0[0], u0[1], u0[2]), u = [u0[0] / lu, u0[1] / lu, u0[2] / lu], v = cross(pole, u);
  const fFront = Math.atan2(-dot(v, s), -dot(u, s)); // ring azimuth nearest to us
  const arc = (Rkm, f0, f1) => {
    const R = Rkm / AU_KM, pts = [];
    for (let k = 0; k <= 48; k++) {
      const f = f0 + (f1 - f0) * k / 48, c = Math.cos(f) * R, sn = Math.sin(f) * R;
      const h = offsetDir(sat, sv, [sv.x + c * u[0] + sn * v[0], sv.y + c * u[1] + sn * v[1], sv.z + c * u[2] + sn * v[2]]);
      proj(h[0], h[1], h[2]); pts.push([P.x, P.y]);
    }
    return pts;
  };
  const f0 = front ? fFront - Math.PI / 2 : 0, f1 = front ? fFront + Math.PI / 2 : 2 * Math.PI;
  const outer = arc(136775, f0, f1), inner = arc(92000, f0, f1).reverse();
  ctx.beginPath();
  outer.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (front) inner.forEach(([x, y]) => ctx.lineTo(x, y));
  else { ctx.closePath(); inner.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
  ctx.fillStyle = "rgba(226,204,150,0.55)"; ctx.fill("evenodd");
}
// formatting in Earths for anything in the Solar System except the Sun
function fmtTiny(x) {
  if (!(x > 0)) return "—";
  if (x >= 0.001) return fmtNum(x);
  const ex = Math.floor(Math.log10(x)), mant = sig(x / Math.pow(10, ex), 2);
  const sup = String(ex).replace(/-/g, "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
  return nf(mant, 1) + "×10" + sup;
}
const earths = (x) => fmtTiny(x) + (x > 0.95 && x < 1.05 ? " Earth" : " Earths");
const sizeE = (km) => earths(km / EARTH_R), massE = (kg) => (kg ? earths(kg / EARTH_M) : "—");
function fmtDur(days) {
  if (days >= 730) return nf(sig(days / 365.25, 3), 2) + " Earth years";
  if (days >= 2) return nf(sig(days, 3), 1) + " days";
  const h = days * 24, hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  return mm === 60 ? `${hh + 1} h` : `${hh} h ${mm} min`;
}
const fmtKmPlain = (km) => (km >= 1e9 ? nf(sig(km / 1e9, 3), 2) + " billion km" : km >= 1e6 ? nf(sig(km / 1e6, 3), 1) + " million km" : nf(Math.round(km), 0) + " km");
const lightPhrase = (au) => fmtLight(au).replace("light-", "").replace("min", "minutes").replace(/ s$/, " seconds").replace(/ h$/, " hours");
function seeTxt(mag) {
  return mag < 5.5 ? "Visible to the naked eye from a dark site" : mag < 9.5 ? "Visible in binoculars" : mag < 13.5 ? "Needs a small telescope"
    : mag < 16 ? "Needs a large amateur telescope" : "Far too faint to see; only long-exposure photos through big telescopes show it";
}
function describeBody(o) {
  const b = bod[o.i], w = WIKI[b.n], con = conAt(b.h) || "";
  const kind = b.n === "Sun" ? "Star · G2 V" : b.n === "Moon" ? "Moon · " + con : b.n === "Pluto" ? "Dwarf planet · " + con : "Planet · " + con;
  let s1l = "Brightness", s1 = magTxt(b.mag), fact = BODY_FACTS[b.n] || "";
  if (b.n === "Moon") { s1l = "Phase"; s1 = phaseName(moonPhase); fact = `${Math.round((1 - Math.cos(moonPhase * D)) / 2 * 100)}% lit.`; let l = standTxt(luna.sun); if (l.length > 46) l = standTxt(luna.sun, 2); if (l) fact += ` ${l}.`;
    if (umbra) { const [x, y, z] = umbra.mid, d = Math.hypot(umbra.moon.x - x, umbra.moon.y - y, umbra.moon.z - z) / Math.hypot(x, y, z); fact = (d + umbra.moonR < umbra.r ? "Wholly" : "Partly") + " in Earth's shadow."; } }
  const sun = b.n === "Sun";
  const parts = [];
  if (sun) parts.push("It's about 4.6 billion years old and holds 99.8% of all the mass in the Solar System", `It spins once every ${fmtDur(w.rot)} at its equator`);
  else if (b.n === "Moon") parts.push(`It orbits Earth every ${fmtDur(w.orb)} at an average ${fmtKmPlain(w.dpar)}, always keeping the same side towards us`);
  else {
    parts.push(`A year there lasts ${fmtDur(w.orb)}, and it spins once every ${fmtDur(w.rot)}${w.retro ? ", backwards" : ""}`);
    parts.push(w.moons ? `${nf(w.moons, 0)} known moon${w.moons > 1 ? "s" : ""}${w.asOf ? " as of " + w.asOf : ""}${w.big ? ": " + w.big : ""}` : "It has no moons");
    if (w.disc) parts.push(`Discovered in ${w.disc}`);
    parts.push(`Average distance from the Sun ${fmtKmPlain(w.au)}`);
  }
  if (!sun) parts.push(`Gravity ${w.gas ? "at the cloud tops " : "at the surface "}is ${nf(sig(w.g / 9.80665, 2), 2)} times Earth's`);
  parts.push(`Now ${fmtKm(b.dist)} away; its light takes ${lightPhrase(b.dist)} to reach you`);
  if (!sun && o.i > 1) {
    const wide = 2 * Math.asin(w.r / (b.dist * AU_KM)) / D * 3600; parts.push(`It looks ${nf(wide, wide < 10 ? 1 : 0)}″ across`);
    if (/Mercury|Venus|Mars/.test(b.n)) fact = `${Math.round(b.lit * 100)}% lit. ` + fact;
    if (b.n === "Jupiter") fact = `The Great Red Spot ${spotTxt()}. ` + fact;
    if (b.n === "Saturn") { const tilt = Math.abs(Math.asin(orbNow("Saturn").us[2]) / D); fact = `The rings are tilted ${nf(tilt, tilt < 10 ? 1 : 0)}° towards us. ` + fact; }
    if (b.n === "Jupiter" || b.n === "Saturn") parts.push("Zoom out a little to see its moons");
  }
  return { key: "b" + o.i, kind, name: b.n, alias: sun ? "Our own star" : "",
    a: [["Distance", fmtLight(b.dist)], ["Size", sun ? "1 Sun" : sizeE(w.r)], ["Mass", sun ? "1 Sun" : massE(w.m)]],
    s1l, s1, alt: b.alt, az: b.az, fact, meta: sentence(parts) };
}
// when the Sun next rises and sets there, both as the moment it stands 5° high: that is when a crater stands out most
let lowKey = "", lowVal = null;
function lowSuns(i) {
  const t0 = skyDate.getTime(), key = i + ":" + Math.floor(t0 / 36e5); if (key === lowKey) return lowVal; lowKey = key; lowVal = [];
  const alt = (x) => sunOver(i, lunaSun(A.MakeTime(new Date(x)))) - 5, step = 12 * 36e5;
  for (let x = t0, a = alt(x); x < t0 + 31 * 864e5 && lowVal.length < 2; x += step) { const b = alt(x + step); if (a * b < 0) lowVal.push(x + step * a / (a - b)); a = b; }
  return lowVal;
}
function describeLuna(o) {
  const f = LUNA[o.i], aa = altaz(lunaH(o.i)), a = sunOver(o.i), flat = FLAT.includes(f[2]), low = lowSuns(o.i).map((x) => fmtTime(x, { day: "numeric", month: "long" })), sun = ["Sun there", a > 0 ? Math.round(a) + "° up" : "Not up"], at = `${Math.abs(Math.round(f[4]))}°${f[4] < 0 ? "S" : "N"} ${Math.abs(Math.round(f[3]))}°${f[3] < 0 ? "W" : "E"}`;
  const rays = f[8] > 5 && a > 45, now = !flat && a > 0.5 && a < 16, long = /^(Mountains|Valley|Cliff|Rille)$/.test(f[2]), edge = lunaAt[o.i][0], gone = -dot(lunaOut(o.i), bod[1].h) < 0.02;
  return { key: "l" + o.i, kind: f[2] + " · Moon", name: f[0], alias: f[1], a: [[long ? "Length" : "Width", nf(f[5], f[5] < 20 ? 1 : 0) + " km"], f[6] ? ["Depth", nf(f[6], 1) + " km"] : ["Position", at], sun],
    s1l: "Phase", s1: phaseName(moonPhase), alt: aa.alt, az: aa.az,
    fact: gone ? "Turned away from us now." : a <= 0.5 && flat ? low.length ? `In the dark until ${low[0]}.` : "" : now ? (f[2] === "Mountains" ? "They stand out now, because their shadows are long." : "It stands out now, because its shadows are long.") : rays ? "Its bright rays stand out now." : flat || !low.length ? "" : `${f[2] === "Mountains" ? "They stand" : "Stands"} out most on ${listing(low)}.`,
    meta: sentence([f[2] === "Sea" && f[5] > 300 && edge > 0.3 ? "Visible to the naked eye" : f[5] >= 45 && !/^(Valley|Cliff|Rille)$/.test(f[2]) ? "Visible in binoculars" : "Needs a small telescope", edge < 0.16 ? "It lies at the edge, so it isn't always in view" : f[6] && `It lies at ${at} on the Moon`]) };
}
// how fast the side of a planet that we see changes, in degrees east a day
const turns = {}, facedLon = (n, ms) => { const u = orbAt(n, A.MakeTime(new Date(ms))).us; return Math.atan2(u[1], u[0]) / D; };
const turnOf = (n) => turns[n] || (turns[n] = wrap180(facedLon(n, Date.UTC(2027, 0, 1) + 864e3) - facedLon(n, Date.UTC(2027, 0, 1))) / 0.01);
// when a place on a planet next comes past the middle of that side (ms), from a moment on
function facingAt(i, ms) {
  const f = lands[i], v = turnOf(f.p); let x = ms;
  for (let k = 0; k < 4; k++) { const d = wrap180(f.lon - facedLon(f.p, x)); x += (k ? d / v : (d * Math.sign(v) + 360) % 360 / Math.abs(v)) * 864e5; }
  return x;
}
const SPOT = LANDS.findIndex((f) => f[1] === "Great Red Spot"), spotAt = (x, i) => (i === SPOT ? "about " + hm(Math.round(x / 3e5) * 3e5) : hm(x)); // the spot drifts, so its time can be a quarter of an hour off
const comesRound = (f) => !f.ring && !f.belt && Math.abs(f.lat) < 75 && f.p !== "Mercury"; // Mercury takes months
let faceKey = "", faceVal = 0;
function facing(i) { // the next time, or the last one while it is still less than 25° past the middle
  const f = lands[i], ms = skyDate.getTime(), v = turnOf(f.p), key = i + ":" + Math.floor(ms / 6e4); if (key !== faceKey) { faceKey = key; faceVal = facingAt(i, ms - 25 / Math.abs(v) * 864e5); } return faceVal;
}
const facesTxt = (x, i) => { const d = x - skyDate.getTime(); return Math.abs(d) < 3e5 ? "now" : d < 20 * 36e5 ? spotAt(x, i) : fmtTime(x, d < 6 * 864e5 ? { weekday: "short", hour: HOUR, minute: "2-digit" } : { day: "numeric", month: "short", ...(d > 300 * 864e5 ? { year: "numeric" } : {}) }); };
// the next time that it faces us while its planet is up in a dark sky here
let seenKey = "", seenVal = null;
function bestSeen(i) {
  const ms = skyDate.getTime(), key = [i, Math.floor(ms / 6e5), S.lat, S.lon].join(); if (key === seenKey && (seenVal === null || seenVal >= ms)) return seenVal; seenKey = key; seenVal = null;
  const g = landHost(i), v = Math.abs(turnOf(lands[i].p));
  if (v > 100) for (let x = facingAt(i, ms), n = 0; n < 90 && x < ms + 45 * 864e5; x = facingAt(i, x + 180 / v * 864e5), n++) if (altAzAt(SUN, x).alt < -6 && altAzAt(g, x).alt > 10) { seenVal = x; break; }
  return seenVal;
}
function spotTxt() { const x = facing(SPOT), t = facesTxt(x, SPOT); return t === "now" ? "faces us now" : (x < skyDate.getTime() ? "faced us at " : "faces us at ") + t; }
function describeLand(o) {
  const f = lands[o.i], aa = altaz(landH(o.i)), b = bod[f.k], km = (x) => nf(x, 0) + " km", at = f.ring || f.belt ? "" : `${Math.abs(Math.round(f.lat))}°${f.lat < 0 ? "S" : "N"} ${Math.abs(Math.round(f.lon))}°${f.lon < 0 ? "W" : "E"}`;
  const spot = f.kind === "Storm", round = comesRound(f), best = round ? bestSeen(o.i) : null, gone = landAway(o), sun = landAt(o.i).sun;
  const a = f.ring ? [["Width", km(f.lat - f.lon)], ["From", km(f.lon)], ["To", km(f.lat)]] : f.belt ? [] : [[f.kind === "Canyon" ? "Length" : "Width", f.wide ? km(f.wide) : "—"], ["Position", spot ? "20°S" : at],
    round ? [facing(o.i) < skyDate.getTime() - 3e5 ? "Faced us" : "Faces us", cap(facesTxt(facing(o.i), o.i))] : ["Sun there", sun > 0 ? Math.round(Math.asin(sun) / D) + "° up" : "Not up"]];
  return { key: "o" + o.i, kind: f.kind + " · " + f.p, name: f.name, alias: f.other, a, s1l: "Brightness", s1: magTxt(b.mag), alt: aa.alt, az: aa.az, fact: (gone ? "Turned away from us now. " : "") + f.fact,
    meta: sentence([best && `It next faces us in a dark sky here on ${fmtTime(best, { weekday: "long", day: "numeric", month: "long" })} at ${spotAt(best, o.i)}`, f.p === "Jupiter" && !spot && !/small telescope/.test(f.fact) ? "Needs a small telescope" : f.p === "Pluto" || f.p === "Mercury" ? "Only seen by spacecraft" : ""]) };
}
function describeMoon(o) {
  const m = MOONS[o.i], aa = m.h ? altaz(m.h) : { alt: null, az: null };
  return { key: "n" + o.i, kind: "Moon of " + m.p, name: m.n, alias: m.p === "Jupiter" ? "Galilean moon" : "",
    a: [["Distance", fmtLight(m.dist)], ["Size", sizeE(m.r)], ["Mass", massE(m.m)]],
    s1l: "Brightness", s1: "mag " + m.mag, alt: aa.alt, az: aa.az, fact: m.f,
    meta: sentence([`It orbits ${m.p} every ${fmtDur(m.per)}, ${fmtKmPlain(m.a)} out`, `Discovered in ${m.disc}`,
      m.mag < 6 ? "Visible in steady binoculars as a dot beside Jupiter" : m.mag < 9 ? "Needs a small telescope" : m.mag < 12 ? "Needs a telescope of about 15 cm or more" : "Needs a large amateur telescope"]) };
}
const cometDay = (jd) => new Date((jd - 2440587.5) * 864e5).toLocaleDateString(LANG, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
function describeComet(o) {
  const m = minors[o.i], c = m.el.comet, con = m.h ? conAt(m.h) : "", aa = m.h ? altaz(m.h) : { alt: null, az: null }, years = c.e < 1 ? Math.pow(c.q / (1 - c.e), 1.5) : Infinity;
  return { key: "k" + o.i, kind: "Comet" + (con ? " · " + con : ""), name: m.el[0], alias: "",
    a: [["Distance", m.h ? fmtLight(m.dist) : "—"], ["Closest to Sun", cometDay(c.T)], ["Orbit", years < 1000 ? nf(sig(years, 2), 1) + " years" : "Thousands of years"]],
    s1l: "Brightness", s1: m.h ? magTxt(m.mag) : "—", alt: aa.alt, az: aa.az, fact: m.h ? "A lump of ice and dust a few kilometres wide. Near the Sun it wraps itself in a glowing cloud and grows a tail." : "",
    meta: m.h ? sentence([`Now ${fmtKm(m.dist)} away, ${nf(sig(m.rsun, 3), 2)} times Earth's distance from the Sun`, `At its closest to the Sun it is ${nf(sig(c.q, 3), 2)} times that distance away`, seeTxt(m.mag + 1), "Its brightness is an estimate from recent observations and can change"]) : "Its position isn't known well enough on this date." };
}
function describeMinor(o) {
  const mn = minors[o.i], el = mn.el; if (el.comet) return describeComet(o);
  if (!mn.h) return { key: "k" + o.i, kind: el[1], name: el[0], alias: "", a: [["Distance", "—"], ["Size", sizeE(el[11])], ["Mass", el[12] ? massE(el[12]) : "unknown"]],
    s1l: "Brightness", s1: "—", alt: null, az: null, fact: MINOR_FACTS[el[0]] || "", meta: "Its position isn't known well enough on this date." };
  const aa = altaz(mn.h), con = conAt(mn.h) || "";
  const period = el[15] || Math.pow(el[3], 1.5);
  return { key: "k" + o.i, kind: el[1] + (con ? " · " + con : ""), name: el[0], alias: el[1] === "Asteroid" ? "Asteroid belt" : el[3] > 30 ? "Beyond Neptune" : "Asteroid belt",
    a: [["Distance", fmtLight(mn.dist)], ["Size", sizeE(el[11])], ["Mass", el[12] ? massE(el[12]) : "unknown"]],
    s1l: "Brightness", s1: magTxt(mn.mag), alt: aa.alt, az: aa.az, fact: MINOR_FACTS[el[0]] || "",
    meta: sentence([`It orbits the Sun every ${fmtDur(period * 365.25)}`, `Discovered in ${el[13]}`, el[14] ? `${el[14]} known moon${el[14] > 1 ? "s" : ""}` : "",
      `Now ${fmtKm(mn.dist)} away, ${nf(sig(mn.rsun, 3), 1)} times Earth's distance from the Sun`, seeTxt(mn.mag),
      el[3] < 30 && "Position from a simple orbit, good to about a degree"]) };
}

/* ---------- NGC / IC deep-sky objects (OpenNGC + Wikipedia distances) and deep fields ---------- */
const DTYPE = { G: "Galaxy", GGroup: "Galaxy group", GPair: "Galaxy pair", GTrpl: "Galaxy triplet", OCl: "Open cluster", GCl: "Globular cluster",
  "Cl+N": "Cluster with nebula", PN: "Planetary nebula", HII: "Emission nebula", EmN: "Emission nebula", Neb: "Nebula", RfN: "Reflection nebula",
  SNR: "Supernova remnant", DrkN: "Dark nebula", "*Ass": "Star association", BH: "Supermassive black hole" };
const DFACT = { "Open cluster": "A loose group of young stars born together from the same cloud.", "Globular cluster": "A dense ball of very old stars orbiting our galaxy.",
  "Planetary nebula": "A glowing shell of gas thrown off by a dying Sun-like star.", "Emission nebula": "A cloud of hydrogen glowing as hot young stars nearby energise it.",
  "Reflection nebula": "Dust reflecting the light of nearby stars, which makes it look blue in photos.", "Supernova remnant": "The expanding debris of an exploded star.",
  "Dark nebula": "A cloud of dust thick enough to block the light behind it.", "Nebula": "A cloud of gas and dust in our galaxy.",
  "Cluster with nebula": "Young stars still surrounded by the gas cloud they formed from.", "Star association": "A loose, scattered group of young stars moving together.",
  "Elliptical galaxy": "A smooth, ball-shaped galaxy of mostly old stars.", "Spiral galaxy": "A disc galaxy with spiral arms, like our own Milky Way.",
  "Barred spiral galaxy": "A spiral galaxy with a bar of stars across its centre, like our own Milky Way.",
  "Weakly barred spiral galaxy": "A spiral galaxy with a short bar of stars across its centre.", "Lenticular galaxy": "A disc galaxy without spiral arms.",
  "Irregular galaxy": "A galaxy without a regular shape.", "Galaxy": "A separate galaxy, far beyond the Milky Way.",
  "Galaxy pair": "Galaxies close together in space, held by gravity.", "Galaxy triplet": "Galaxies close together in space, held by gravity.", "Galaxy group": "Galaxies close together in space, held by gravity." };
function galaxyWord(h) {
  if (!h) return "Galaxy";
  if (/^(S0|SA0|SB0|SAB0)/.test(h)) return "Lenticular galaxy";
  if (/^E/.test(h)) return "Elliptical galaxy";
  if (/^SB/.test(h)) return "Barred spiral galaxy";
  if (/^SAB/.test(h)) return "Weakly barred spiral galaxy";
  if (/^S/.test(h)) return "Spiral galaxy";
  if (/^I/.test(h)) return "Irregular galaxy";
  return "Galaxy";
}
const DS = DSO.dso, NDS = DS.length, dEq = new Float32Array(NDS * 3), dH = new Float32Array(NDS * 3);
DS.forEach((o, i) => eqv(o[3], o[4], dEq, i * 3));
const DF = DSO.fields, fEq = new Float32Array(DF.length * 3), fH = new Float32Array(DF.length * 3);
DF.forEach((o, i) => eqv(o.ra, o.dec, fEq, i * 3));
const dMag = (o) => (o[8] == null ? (o[1] ? 10 : 12) : o[8]);
function fmtArc(am) {
  if (am >= 60) return nf(sig(am / 60, 2), 1) + "°";
  if (am >= 1) return nf(sig(am, 2), 1) + "′";
  return nf(Math.round(am * 60), 0) + "″";
}
function viewTxt(m) { return m == null ? "Dark site" : m <= 8.5 ? "Binoculars" : m <= 10.5 ? "Small scope" : m <= 12.5 ? "15–20 cm scope" : "Large scope"; }
// screen direction of a position angle (from north through east) at an equatorial position
function paAngle(raDeg, decDeg, pa, x, y) {
  const a = raDeg * D, d = decDeg * D, c = Math.cos(d), p = [c * Math.cos(a), c * Math.sin(a), Math.sin(d)], e = 0.002;
  const n = [-Math.sin(d) * Math.cos(a), -Math.sin(d) * Math.sin(a), Math.cos(d)], ea = [-Math.sin(a), Math.cos(a), 0];
  const pt = (v) => { const h = horOf(p[0] + v[0] * e, p[1] + v[1] * e, p[2] + v[2] * e), l = Math.hypot(h[0], h[1], h[2]); proj(h[0] / l, h[1] / l, h[2] / l); return [P.x - x, P.y - y]; };
  const N = pt(n), E = pt(ea), q = pa * D;
  return Math.atan2(N[1] * Math.cos(q) + E[1] * Math.sin(q), N[0] * Math.cos(q) + E[0] * Math.sin(q));
}
/* ---------- galaxy icons: one shape per galaxy type, turned to the real position angle and squashed by the real axis ratio ---------- */
// s spiral, w weakly barred spiral, b barred spiral, l lenticular, e elliptical, i irregular, g unknown, p pair, t triplet or group
const GAL_COL = { s: ["150,205,255", "255,242,210"], e: ["255,208,140", "255,246,226"], l: ["200,226,244", "255,246,226"], i: ["220,168,255", "255,236,255"], g: ["165,195,245", "255,244,220"] };
GAL_COL.b = GAL_COL.w = GAL_COL.s; GAL_COL.p = GAL_COL.t = GAL_COL.g;
const galR = (m) => Math.max(6, Math.min(12.5, 6 + (13.5 - m) * 0.6));
function galKind(h) {
  if (!h) return "g";
  if (/^(S0|SA0|SB0|SAB0)/.test(h)) return "l";
  if (/^E/.test(h)) return "e";
  if (/^SB/.test(h)) return "b";
  if (/^SAB/.test(h)) return "w";
  if (/^S/.test(h)) return "s";
  if (/^I/.test(h)) return "i";
  return "g";
}
function drawGalaxy(x, y, kind, R, ang, ratio) {
  if (kind === "p" || kind === "t") {
    const n = kind === "p" ? 2 : 3;
    for (let k = 0; k < n; k++) { const a = ang + (n === 2 ? k * Math.PI : k * 2 * Math.PI / 3), d = R * 0.55; drawGalaxy(x + Math.cos(a) * d, y + Math.sin(a) * d, "g", R * 0.55, a, 0.6); }
    return;
  }
  let q = Math.max(0.28, Math.min(1, ratio || 0.7));
  if (kind === "l") q = Math.min(q, 0.5); else if (kind === "i") q = Math.max(q, 0.6);
  const [c1, c2] = GAL_COL[kind] || GAL_COL.g, ca = Math.cos(ang), sa = Math.sin(ang);
  const T = (u, v) => [x + (u * ca - v * q * sa) * R, y + (u * sa + v * q * ca) * R];
  const ell = (rx, ry) => ctx.ellipse(x, y, rx, ry, ang, 0, Math.PI * 2);
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  const halo = (w) => { const ss = ctx.strokeStyle, lw = ctx.lineWidth; ctx.strokeStyle = `rgba(${c1},0.2)`; ctx.lineWidth = lw + w; ctx.stroke(); ctx.strokeStyle = ss; ctx.lineWidth = lw; }; // cheap glow
  ctx.strokeStyle = `rgba(${c1},0.95)`; ctx.fillStyle = `rgba(${c2},0.95)`; ctx.lineWidth = 1.7;
  if (kind === "s" || kind === "b" || kind === "w") {
    const bar = kind === "b" ? 0.5 : kind === "w" ? 0.3 : 0, r0 = bar || 0.16;
    for (let arm = 0; arm < 2; arm++) {
      ctx.beginPath();
      for (let k = 0; k <= 16; k++) { const t = k / 16, r = r0 + (1 - r0) * t, th = arm * Math.PI + 3.3 * t, p = T(r * Math.cos(th), r * Math.sin(th)); if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
      halo(4); ctx.stroke();
    }
    if (bar) { const a = T(-bar, 0), b = T(bar, 0); ctx.lineWidth = 2.8; ctx.strokeStyle = `rgba(${c2},0.95)`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const rc = Math.max(1.8, R * 0.2); ctx.beginPath(); ell(rc, Math.max(1.3, rc * q)); ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = `rgba(${c1},0.4)`; ctx.beginPath(); ell(R, R * q); ctx.stroke();
  } else if (kind === "e") {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(1, q);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, `rgba(${c2},1)`); g.addColorStop(0.4, `rgba(${c1},0.75)`); g.addColorStop(1, `rgba(${c1},0.12)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.lineWidth = 1.3; ctx.beginPath(); ell(R, R * q); halo(3); ctx.stroke();
  } else if (kind === "l") {
    ctx.beginPath(); ell(R, R * q); halo(3); ctx.stroke();
    const a = T(-1.4, 0), b = T(1.4, 0); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.beginPath(); ell(R * 0.4, R * 0.4 * Math.min(1, q * 1.6)); ctx.fill();
  } else if (kind === "i") {
    const B = [[-0.55, 0.15, 0.34], [0.05, -0.5, 0.3], [0.5, 0.25, 0.38], [-0.05, 0.5, 0.24], [0.02, 0.02, 0.42], [0.65, -0.4, 0.16], [-0.72, -0.5, 0.15]];
    ctx.fillStyle = `rgba(${c1},0.7)`;
    for (const [u, v, r] of B) { const p = T(u, v); ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1.2, R * r * 0.6), 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = `rgba(${c2},0.95)`; const c = T(0.02, 0.02); ctx.beginPath(); ctx.arc(c[0], c[1], Math.max(1.5, R * 0.14), 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ell(R, R * q); halo(3); ctx.stroke();
    const rc = Math.max(1.6, R * 0.22); ctx.beginPath(); ell(rc, Math.max(1.2, rc * q)); ctx.fill();
  }
  ctx.restore();
}
// the Milky Way's central black hole: dark disc, glowing ring, faint halo
function drawBH(x, y, R) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, R * 3);
  g.addColorStop(0, "rgba(255,170,80,0.55)"); g.addColorStop(1, "rgba(255,170,80,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R * 3, 0, Math.PI * 2); ctx.fill();
  ctx.setLineDash([2, 3]); ctx.strokeStyle = "rgba(255,196,130,0.65)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, R * 1.35, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.shadowColor = "rgba(255,150,60,0.95)"; ctx.shadowBlur = 10; ctx.strokeStyle = "#ffb15a"; ctx.lineWidth = 2.8;
  ctx.fillStyle = "#02030a"; ctx.beginPath(); ctx.arc(x, y, R * 0.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}
/* ---------- clusters up close: their stars, and a glow for all that are too faint ---------- */
// CLUSTERS (data/clusters.json) holds the stars, six characters each: how far east and north of the middle, magnitude and colour. The balls of
// globular clusters are only a glow. main: the radius of the main part in arcminutes, haze: the magnitude of the glow, px: the radius on the
// screen, 0 while it is too small there to be more than a sign
const SWARMS = new Map();
{
  const put = (t, i, id, type, ra, dec, size, mag) => {
    const c = CLUSTERS[id], ball = type === "gc" || type === "GCl"; if (!c && !(ball && size > 1)) return;
    const r = ra * D, d = dec * D, q = { t, i, id, ball, hollow: ["sfr", "HII"].includes(type), main: ball ? size / 2 : c[0], haze: ball ? mag : c[2], px: 0, stars: null };
    q.at = [Math.cos(d) * Math.cos(r), Math.cos(d) * Math.sin(r), Math.sin(d)]; q.east = [-Math.sin(r), Math.cos(r), 0]; q.north = [-Math.sin(d) * Math.cos(r), -Math.sin(d) * Math.sin(r), Math.cos(d)];
    SWARMS.set(t + i, q);
  };
  MES.forEach((m, i) => put("m", i, m[0], m[2], m[4], m[5], parseFloat((MINFO[m[0]] || [])[7]), m[3])); DS.forEach((o, i) => put("d", i, o[0], o[2], o[3], o[4], o[5], o[8]));
}
function swarmStars(q) { // [x, y, z, magnitude, colour], unpacked the first time it is seen
  const c = CLUSTERS[q.id]; if (q.stars || !c) return q.stars || (q.stars = []);
  const n = (k) => { const x = c[3].charCodeAt(k); return x === 45 ? 62 : x === 95 ? 63 : x < 58 ? x + 4 : x < 91 ? x - 65 : x - 71; }, R = c[1] / 60 * D; q.stars = [];
  for (let k = 0; k < c[3].length; k += 6) {
    const a = ((n(k) * 64 + n(k + 1)) / 2047.5 - 1) * R, b = ((n(k + 2) * 64 + n(k + 3)) / 2047.5 - 1) * R;
    q.stars.push([...norm([0, 1, 2].map((j) => q.at[j] + q.east[j] * a + q.north[j] * b)), 2.5 + n(k + 4) * 0.16, bvColor(n(k + 5) * 0.04 - 0.4)]);
  }
  const mid = (j) => q.stars.map((s) => s[j]).sort((a, b) => a - b)[q.stars.length >> 1]; if (q.stars.length > 9) q.at = norm([mid(0), mid(1), mid(2)]); // the catalogue's middle can be a little off
  return q.stars;
}
function drawClusters(deep) {
  const [r, u, f] = [R, U, F].map(eqjOf), dim = 0.45 + 0.55 * (skyHere().star - 3.3) / 1.7; // the view in the coordinates of the catalogue
  for (const q of SWARMS.values()) {
    q.px = 0; const R1 = q.main / 60 * D * sc; if (R1 < 9 || camOn) continue;
    if (dot(q.at, f) < 0.2) continue; const stars0 = swarmStars(q), c = dot(q.at, f), k = 2 / Math.max(1 + c, 1e-4), x = cx + dot(q.at, r) * k * sc, y = cy - dot(q.at, u) * k * sc, room = R1 * 2.5; if (x < -room || y < -room || x > W + room || y > H + room) continue;
    const stars = stars0.length && stars0[0][3] < deep ? stars0 : [], come = Math.min(1, (R1 - 9) / 14); if (!stars.length && !q.ball) continue;
    if (!q.hollow) { q.px = R1; q.x = x; q.y = y; cands.push({ t: q.t, i: q.i, x, y, w: 5 }); }
    const shot = photoFade(q.t + q.i); // its photo takes the place of the glow
    if (q.haze && shot < 1) { // its light per square arcminute says how much of a glow there is
      const faint = q.haze + 2.5 * Math.log10(Math.PI * q.main * q.main), a = (1 - shot) * come * dim * (q.ball ? Math.max(0.35, Math.min(1, (16 - faint) / 4)) : Math.max(0, Math.min(0.3, (14.5 - faint) / 8)));
      const g = ctx.createRadialGradient(x, y, 0, x, y, R1), glow = q.ball ? "255,240,216" : "206,216,240";
      for (const [at, v] of q.ball ? [[0, 0.95], [0.05, 0.8], [0.12, 0.5], [0.25, 0.24], [0.45, 0.1], [0.7, 0.03], [1, 0]] : [[0, 1], [0.3, 0.72], [0.65, 0.25], [1, 0]]) g.addColorStop(at, `rgba(${glow},${(v * a).toFixed(3)})`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R1, 0, Math.PI * 2); ctx.fill();
    }
    for (const s of stars) {
      if (s[3] > deep) break; const c1 = dot(s, f), k1 = 2 / (1 + c1) * sc, x1 = cx + dot(s, r) * k1, y1 = cy - dot(s, u) * k1; if (x1 < -4 || y1 < -4 || x1 > W + 4 || y1 > H + 4) continue;
      const z = Math.max(0.7, starSize(s[3], deep)); ctx.fillStyle = `rgba(${s[4]},${Math.min(1, 0.45 + (deep - s[3]) * 0.28)})`;
      if (z < 1.1) ctx.fillRect(x1 - z, y1 - z, z * 2, z * 2); else { ctx.beginPath(); ctx.arc(x1, y1, z, 0, Math.PI * 2); ctx.fill(); }
    }
  }
}
function labelClusters(place) { // the card has the name of the one chosen
  const shown = goal || pinned;
  for (const q of SWARMS.values()) {
    if (!q.px || (shown && shown.t === q.t && shown.i === q.i)) continue; const m = q.t === "m" ? MES[q.i] : DS[q.i], low = q.y + q.px + 16;
    place(m[1] || m[0], q.x, low > H - 40 || q.px > H / 3 ? q.y + 30 : low, "italic 400 14px " + dispFont, "rgba(175,195,235,0.85)", true);
  }
}
/* ---------- real photos ---------- */
// PICS (data/photos.json): [name, right ascension and declination of its middle, width in arcminutes, width and height in pixels, radius of the main object in
// arcminutes, author, licence, page, what it shows]. They lie north up on black, which 'lighten' leaves out. fade: how much of it shows now, 0 to 1
const PHOTO_KEEP = 40, photoOf = new Map(), photoUrl = (p) => "photos/" + p.name + ".webp";
const photos = PICS.map(([name, ra, dec, w, pw, ph, r, by, lic, page, ids]) => {
  const a = ra * D, d = dec * D;
  return { name, w, h: w * ph / pw, grain: w / pw, r, by, lic, page, ids, best: ids.some((id) => /^M\d+$/.test(id)), im: null, asked: false, since: 0, seen: 0, fade: 0, mid: false,
    at: [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)], east: [-Math.sin(a), Math.cos(a), 0], north: [-Math.sin(d) * Math.cos(a), -Math.sin(d) * Math.sin(a), Math.cos(d)] };
}).sort((a, b) => b.w - a.w);
{
  const size = (id, m) => (m ? parseFloat((MINFO[id] || [])[7]) : 0) / 2, key = new Map();
  MES.forEach((m, i) => key.set(m[0], ["m" + i, size(m[0], true)])); DS.forEach((o, i) => key.set(o[0], ["d" + i, (o[5] || 0) / 2]));
  for (const p of photos) p.ids.forEach((id, k) => { const q = key.get(id); if (q) { p.gal = isGal({ t: q[0][0], i: +q[0].slice(1) }); photoOf.set(q[0], { p, r: k ? q[1] || p.w / 16 : p.r }); } }); // r: the radius of this object in arcminutes
  const on = (p, q) => { const f = dot(p.at, q.at); return q.w > p.w && f > 0.5 && Math.abs(dot(p.at, q.east)) < q.w / 120 * D * f && Math.abs(dot(p.at, q.north)) < q.h / 120 * D * f; };
  for (const p of photos) p.wider = photos.filter((q) => on(p, q)); // the photos that show the same spot too, such as Andromeda's for its companion M32
}
const pictured = (key) => { const q = photoOf.get(key); return !!q && (q.p.fade > 0.5 || q.p.wider.some((p) => p.fade > 0.5)); }; // it can be seen on a photo that shows now, its own or a wider one
const photoFade = (key) => { const q = photoOf.get(key); return q ? q.p.fade : 0; };
function photoPx(key) { // the radius of an object on the screen, 0 as long as its photo doesn't show or it is only a dot on it
  const q = photoOf.get(key), r = q && q.p.fade > 0.5 ? q.r / 60 * D * sc : 0; return r < 7 ? 0 : r;
}
function loadPhoto(p) {
  if (p.im || p.asked) return; p.asked = true; const im = new Image(); im.src = photoUrl(p);
  im.decode().then(() => {
    p.im = im; p.since = performance.now(); p.asked = false; dirty = true;
    const have = photos.filter((q) => q.im); if (have.length > PHOTO_KEEP) have.sort((a, b) => a.seen - b.seen).slice(0, have.length - PHOTO_KEEP).forEach((q) => { if (!q.fade) q.im = null; });
  }).catch(() => setTimeout(() => { p.asked = false; dirty = true; }, 3e4)); // no connection: ask again later
}
function drawPhotos() {
  const now = performance.now(), [r, u, f] = [R, U, F].map(eqjOf), px = D / 60 * sc, sel = goal || pinned, own = sel && photoOf.get(sel.t + sel.i); // px: pixels per arcminute
  const pt = (v) => { const k = 2 / Math.max(1 + dot(v, f), 1e-4) * sc; return [cx + dot(v, r) * k, cy - dot(v, u) * k]; };
  for (const p of photos) {
    const was = p.fade; p.fade = 0; p.mid = false; if (!S.photos || camOn || (era.on && !p.gal) || dot(p.at, f) < 0.2) continue;
    const size = Math.max(p.r, Math.max(p.w, p.h) * 0.15) * px; if (size < 8) continue; // too small to be more than a dot
    const [x, y] = pt(p.at), room = Math.hypot(p.w, p.h) / 2 * px * 1.1; if (x < -room || y < -room || x > W + room || y > H + room) continue;
    if (!p.im) { loadPhoto(p); continue; }
    const come = still.matches ? 1 : Math.min(1, (now - p.since) / 300); if (come < 1) dirty = true;
    p.seen = now; p.mid = !!own && own.p === p || Math.acos(Math.min(1, dot(p.at, f))) / D * 60 < Math.min(p.w, p.h) * 0.35;
    const finer = photos.reduce((m, q) => (q.mid && q.grain < p.grain / 2 ? Math.max(m, q.fade) : m), 0); // photos are drawn from large to small, so this is from the last time
    p.fade = come * Math.min(1, (size - 8) / 14) * (1 - finer * Math.max(0, Math.min(1, (p.grain * px - 1) / 1.5))); // a blurred one gives way to a sharp one that is chosen or in the middle of the screen
    if (p.fade !== was) dirty = true; if (!p.fade) continue;
    const a = p.w / 120 * D, b = p.h / 120 * D, step = (e, k) => pt(norm([0, 1, 2].map((j) => p.at[j] + e[j] * k))), [e1, e2, n1, n2] = [step(p.east, a), step(p.east, -a), step(p.north, b), step(p.north, -b)];
    ctx.save(); ctx.globalCompositeOperation = "lighten"; ctx.globalAlpha = p.fade * (S.red ? 0.7 : 1); ctx.imageSmoothingQuality = p.w * px * DPR < p.im.naturalWidth * 0.6 ? "high" : "low";
    ctx.transform((e2[0] - e1[0]) / 2, (e2[1] - e1[1]) / 2, (n2[0] - n1[0]) / 2, (n2[1] - n1[1]) / 2, (e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2);
    ctx.drawImage(p.im, -1, -1, 2, 2); ctx.restore();
  }
}
function labelPhotos(place) { // below what they show, like the clusters
  const shown = goal || pinned;
  for (const c of cands) {
    if ((c.t !== "m" && c.t !== "d") || (swarm(c) && swarm(c).px) || (shown && shown.t === c.t && shown.i === c.i)) continue; const px = photoPx(c.t + c.i); if (!px) continue;
    const m = c.t === "m" ? MES[c.i] : DS[c.i], low = c.y + px + 16; place(m[1] || m[0], c.x, low > H - 40 || px > H / 3 ? c.y + 30 : low, "italic 400 14px " + dispFont, "rgba(175,195,235,0.85)", true);
  }
}
function drawDSO() {
  const lim = dsoLimit(), pxArc = sc * D / 60;
  ctx.lineWidth = 1;
  for (let i = 0; i < NDS; i++) {
    const o = DS[i], m = dMag(o), bh = o[2] === "BH", q = SWARMS.get("d" + i), big = photoPx("d" + i); if ((m > lim && !bh && !big) || (q && q.px) || (era.on && !isGal({ t: "d", i }))) continue;
    proj(dH[i * 3], dH[i * 3 + 1], dH[i * 3 + 2]); if (!onScreen(Math.max(30, big))) continue;
    const x = P.x, y = P.y, gal = o[2] !== "GCl" && o[2][0] === "G";
    const rMaj = o[5] * pxArc / 2, rMin = (o[6] || o[5]) * pxArc / 2;
    if (bh) { drawBH(x, y, 8); cands.push({ t: "d", i, x, y, w: 12 }); continue; }
    if (big || pictured("d" + i)) { cands.push({ t: "d", i, x, y, w: gal ? 6 : Math.max(0, 5 - m * 0.4) }); continue; }
    if (gal) {
      const kind = o[2] === "GPair" ? "p" : o[2] === "GGroup" || o[2] === "GTrpl" ? "t" : galKind(o[12]);
      const ang = o[7] >= 0 ? paAngle(o[3], o[4], o[7], x, y) : -0.5;
      drawGalaxy(x, y, kind, Math.max(rMaj, galR(m)), ang, rMaj > 0 ? rMin / rMaj : 0.6);
      cands.push({ t: "d", i, x, y, w: 6 });
      continue;
    }
    ctx.strokeStyle = "rgba(160,182,228,0.5)";
    ctx.beginPath();
    if (rMaj > 7) {
      const ang = o[7] >= 0 ? paAngle(o[3], o[4], o[7], x, y) : 0;
      if (o[2] === "OCl" || o[2] === "GCl") ctx.setLineDash([3, 3]);
      ctx.ellipse(x, y, rMaj, Math.max(2, rMin), ang, 0, Math.PI * 2);
    }
    else if (o[2] === "OCl" || o[2] === "GCl" || o[2] === "*Ass") { ctx.setLineDash([2, 2]); ctx.arc(x, y, 3.5, 0, Math.PI * 2); }
    else if (o[2] === "PN") { ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.moveTo(x + 5, y); ctx.lineTo(x + 3, y); ctx.moveTo(x - 5, y); ctx.lineTo(x - 3, y); }
    else ctx.rect(x - 3.5, y - 3.5, 7, 7);
    ctx.stroke(); ctx.setLineDash([]);
    cands.push({ t: "d", i, x, y, w: Math.max(0, 5 - m * 0.4) });
  }
  ctx.strokeStyle = "rgba(118,214,204,0.9)"; ctx.lineWidth = 1.2;
  if (!era.on) for (let i = 0; i < DF.length; i++) {
    proj(fH[i * 3], fH[i * 3 + 1], fH[i * 3 + 2]); if (!onScreen(10)) continue;
    ctx.strokeRect(P.x - 4, P.y - 4, 8, 8);
    cands.push({ t: "f", i, x: P.x, y: P.y, w: 3 });
  }
}
function labelDSO(place, beside) {
  const lim = dsoLimit();
  for (let i = 0; i < NDS; i++) {
    const o = DS[i], m = dMag(o), bh = o[2] === "BH";
    if (nearPx({ t: "d", i }) || (era.on && !isGal({ t: "d", i }))) continue; if (bh ? V.fov > 60 : (m > lim || !(o[1] ? m <= lim - 1.5 || V.fov < 15 : V.fov < 5))) continue;
    proj(dH[i * 3], dH[i * 3 + 1], dH[i * 3 + 2]); if (!onScreen(0)) continue;
    place(o[1] || o[0], P.x + beside("d", i, 8), P.y + 12, "italic 400 13px " + dispFont, bh ? "rgba(255,196,130,0.95)" : "rgba(160,182,228,0.75)");
  }
  if (!era.on) for (let i = 0; i < DF.length; i++) {
    proj(fH[i * 3], fH[i * 3 + 1], fH[i * 3 + 2]); if (!onScreen(0)) continue;
    place(DF[i].name, P.x + beside("f", i, 8), P.y + 4, "500 12px " + uiFont, "rgba(118,214,204,0.9)");
  }
}
function describeDSO(o) {
  const d = DS[o.i], h = [dH[o.i * 3], dH[o.i * 3 + 1], dH[o.i * 3 + 2]], aa = altaz(h), con = SKY.full[d[9]] || conAt(h) || "";
  if (d[2] === "BH") return { key: "d" + o.i, kind: "Black hole" + (con ? " · " + con : ""), name: d[1], alias: "The centre of the Milky Way",
    a: [["Distance", "≈ 26,700 ly"], ["Mass in Suns", "4.3 million"], ["Width, km", "25 million"]], s1l: "Brightness", s1: "Invisible", alt: aa.alt, az: aa.az,
    fact: "The Milky Way's central black hole. Dust hides it from visible light, so it is found through radio waves and the stars racing around it.",
    meta: sentence(["Its event horizon would fit well inside Mercury's orbit", "The Event Horizon Telescope imaged it in 2022"]) };
  const gal = d[2] !== "GCl" && d[2][0] === "G", type = d[2] === "G" ? galaxyWord(d[12]) : DTYPE[d[2]] || "Deep-sky object";
  const dist = d[10], est = d[11] === 2, mag = d[8], sizeLy = dist && d[5] ? dist * d[5] / 60 * D : 0;
  const ang = d[5] ? fmtArc(d[5]) + (d[6] && d[6] !== d[5] ? " × " + fmtArc(d[6]) : "") : "";
  return { key: "d" + o.i, kind: type + (con ? " · " + con : ""), name: d[1] || d[0], alias: [d[1] ? d[0] : "", d[14] ? "Caldwell " + d[14] : ""].filter(Boolean).join(" · "),
    a: [["Distance", dist ? (est ? "≈" : "") + (d[15] ? fmtLy(dist) + " to " + fmtLy(d[15]) : fmtLy(dist)) : "unknown"], ["Size", sizeLy >= 1 ? (est ? "≈" : "") + fmtNum(sizeLy) + " ly" : ang ? fmtArc(d[5]) + " wide" : "—"], ["Viewing", viewTxt(mag)]],
    s1l: "Brightness", s1: mag != null ? magTxt(mag) : "—", alt: aa.alt, az: aa.az, fact: DFACT[type] || "",
    meta: sentence([ang && (d[5] >= 25 ? spans(d[5]) : `It looks ${ang} across`),
      d[13] ? `It is moving ${d[13] > 0 ? "away from" : "towards"} us at ${nf(Math.abs(d[13]), 0)} km/s` : "", est && "Its distance is estimated from that speed, so treat it as rough",
      gal && d[12] && `Hubble type ${d[12]}`]) };
}
function describeField(o) {
  const f = DF[o.i], h = [fH[o.i * 3], fH[o.i * 3 + 1], fH[o.i * 3 + 2]], aa = altaz(h), yrs = (f.taken.match(/\d{4}/g) || []);
  const when = yrs.length ? (yrs[0] === yrs[yrs.length - 1] ? yrs[0] : yrs[0] + "–" + yrs[yrs.length - 1].slice(2)) : "—";
  return { key: "f" + o.i, kind: "Deep field · " + (SKY.full[f.con] || ""), name: f.name, alias: "",
    a: [["Width", f.width.replace(/^about /, "≈")], ["Galaxies", f.galaxies ? f.galaxies.replace(/^About /, "≈") : "—"], ["Taken", when]],
    s1l: "Brightness", s1: "Very faint", alt: aa.alt, az: aa.az, fact: f.fact,
    meta: sentence([f.dist && `The cluster at its centre is about ${fmtLy(f.dist)} away`, (/^Released/.test(f.taken) ? f.taken.replace(/^Released/, "Released on") : `Observed ${f.taken}`),
      "There is nothing to see here without a large telescope and long exposures"]) };
}

/* ---------- rise, highest point and set ---------- */
const SIDEREAL = 1.00273790935; // turns of the sky per day
const wrapH = (h) => ((h % 24) + 36) % 24 - 12; // hours, −12 to 12
const observer = () => new A.Observer(S.lat, S.lon, 0);
const FIXED = { s: sEq, m: mEq, d: dEq, f: fEq, c: cEq, h: gEq, w: wEq };
const hostOf = (g) => (g.t === "l" ? MOON : g.t === "o" ? landHost(g.i) : g); // a crater rises with its Moon or planet
// where an object is at a moment, seen from here: right ascension (hours) and declination (degrees) of that date
function eqAt(g, ms) {
  const t = A.MakeTime(new Date(ms));
  if (g.t === "n") g = { t: "b", i: bod.findIndex((b) => b.n === MOONS[g.i].p) }; // a moon rises with its planet
  g = hostOf(g);
  if (g.t === "b") { const e = A.Equator(bod[g.i].n, t, observer(), true, true); return { t, ra: e.ra, dec: e.dec, dist: e.dist }; }
  const a = FIXED[g.t], v = g.t === "k" ? minorGeo(minors[g.i].el, t)[1] : g.t === "r" ? radiantAt(g.i, t) : [a[g.i * 3], a[g.i * 3 + 1], a[g.i * 3 + 2]];
  const e = A.EquatorFromVector(A.RotateVector(A.Rotation_EQJ_EQD(t), new A.Vector(v[0], v[1], v[2], t)));
  return { t, ra: e.ra, dec: e.dec };
}
function altAzAt(g, ms) { const e = eqAt(g, ms), h = A.Horizon(e.t, observer(), e.ra, e.dec); return { alt: h.altitude, az: h.azimuth }; }
// the pass over the horizon that is under way at a moment, or the next one: { up, rise, top, topAlt, set } in ms.
// rise and set are null for an object that stays up (always) or down (never)
function passOf(g, ms) {
  g = hostOf(g);
  const lat = S.lat * D, name = g.t === "b" ? bod[g.i].n : "";
  const at = (x) => {
    const e = eqAt(g, x), dec = e.dec * D;
    // refraction lifts everything by 34′ at the horizon; the Sun and Moon rise with their upper edge
    const h0 = -34 / 60 - (name === "Sun" || name === "Moon" ? Math.asin(WIKI[name].r / (e.dist * AU_KM)) / D : 0);
    const c = (Math.sin(h0 * D) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec));
    return { ha: wrapH(A.SiderealTime(e.t) + S.lon / 15 - e.ra), half: c >= 1 ? 0 : c <= -1 ? 12 : Math.acos(c) / D / 15, dec: e.dec };
  };
  const H = 36e5 / SIDEREAL, e0 = at(ms), up = Math.abs(e0.ha) < e0.half;
  if (!e0.half) return { never: true, up: false, rise: null, top: null, set: null };
  let top = ms - (up || e0.ha < 0 ? e0.ha : e0.ha - 24) * H, e = e0;
  for (let k = 0; k < 3; k++) { e = at(top); top -= e.ha * H; }
  const edge = (sign) => { // sign −1 rise, +1 set
    let x = top + sign * e.half * H;
    for (let k = 0; k < 4; k++) { const q = at(x); if (!q.half || q.half === 12) return null; x -= wrapH(q.ha - sign * q.half) * H; }
    return x;
  };
  const always = e0.half === 12;
  return { up, always, top, topAlt: 90 - Math.abs(S.lat - e.dec), rise: always ? null : edge(-1), set: always ? null : edge(1) };
}
let passKey = "", passVal = "";
function passTxt(g) {
  if (!g || g.t === "c" || g.t === "z" || g.t === "a" || (g.t === "k" && !minors[g.i].h)) return "";
  const ms = skyDate.getTime(), key = [g.t, g.i, Math.floor(ms / 6e4), S.lat, S.lon, S.tz, S.place].join();
  if (key === passKey) return passVal;
  passKey = key; passVal = "";
  try {
    const p = passOf(g, ms), fixed = !!FIXED[g.t] || g.t === "r";
    if (p.never) return (passVal = fixed ? `Never rises from ${here()}` : "Doesn't rise today");
    const high = `highest ${hm(p.top)} (${altTxt(p.topAlt)})`;
    passVal = p.always ? `${fixed ? "Never sets" : "Up all day"} · ${high}`
      : [p.rise != null && (p.up ? "Rose " : "Rises ") + hm(p.rise), high, p.set != null && "sets " + hm(p.set)].filter(Boolean).join(" · ");
  } catch (e) { /* outside the library's range: no line */ }
  return passVal;
}

const mesName = (m) => m[1] || m[0];
function mesAliases(m, mname, alts) {
  const name = fold(mesName(m)), words = name.split(" ").filter((w) => w.length > 3);
  // skip Wikipedia's name when it only varies the one shown ("Whirlpool Galaxy" for Whirlpool)
  const other = words.some((w) => fold(mname).includes(w)) ? "" : mname;
  return [m[0], other, m[6], ...(alts || [])].filter((x, i, a) => x && fold(x) !== name && a.indexOf(x) === i);
}
let lastKey = "", lastObj = "", cardDirty = true;
const describe = (o) => (era.on && o ? describeThen(o) : describeNow(o));
// what the card is about: the chosen object, or the one in the crosshair. At other times it is the brightest star when there is none, or while the stars move
const cardObj = () => pinned || target || (era.on && era.order.length ? { t: "s", i: era.order[0] } : null);
function describeNow(o) {
  if (!o || o.t === "c") {
    const cv3 = o && [cH[o.i * 3], cH[o.i * 3 + 1], cH[o.i * 3 + 2]];
    const aa = altaz(o ? cv3 : F), c = o ? { symbol: CONS[o.i][0], name: CONS[o.i][1] } : conSymAt(F), ci = c && CINFO[c.symbol];
    if (!o && c) c.name = SKY.full[c.symbol] || c.name;
    const f = o ? -1 : folkAt(F);
    const hint = aa.alt < 0 ? (o ? "Its centre is below the horizon." : "The crosshair is below the horizon.") : sunAlt > -0.8 ? "The Sun is up, so stars aren't visible right now. Tap the clock and slide to the night." : sunAlt > -6 ? "It's twilight, so only the brightest stars are visible." : "";
    if (f >= 0) return describeFolk(f, hint);
    if (!ci) return { key: "c?", kind: "Sky", name: "—", alias: "", a: [], s1l: "Brightness", s1: "—", alt: aa.alt, az: aa.az, fact: hint, meta: "" };
    const [area, raC, dmin, dmax, count, bi, rank] = ci, bn = bi >= 0 ? starName(bi) : "—";
    return { key: "c" + c.symbol, kind: (people.length ? "Western constellation" : "Constellation") + (ZODIAC.has(c.symbol) ? " · Zodiac" : ""), name: c.name, alias: MEANING[c.symbol] || "",
      a: [["Area", nf(area, 0) + " sq°"], ["Size rank", ord(rank) + " of 88"], ["Visible stars", nf(count, 0)]],
      s1l: "Brightest", s1: bn, alt: aa.alt, az: aa.az,
      fact: (hint ? hint + " " : "") + `Best seen in the evening in ${bestMonth(raC)}. ` + conVis(dmin, dmax),
      meta: sentence([bi >= 0 && `Its brightest star is ${bn}, magnitude ${st[bi * 4 + 2].toFixed(1)}`,
        `It covers ${nf(sig(area / 412.53, 2), 1)}% of the whole sky`,
        c.symbol === "Oph" && "The Sun passes through it every December, although it isn't one of the traditional zodiac signs"]) };
  }
  if (o.t === "h") return describeShape(o);
  if (o.t === "w") return describeFolk(o.i);
  if (o.t === "b") return describeBody(o);
  if (o.t === "n") return describeMoon(o);
  if (o.t === "l") return describeLuna(o);
  if (o.t === "o") return describeLand(o);
  if (o.t === "k") return describeMinor(o);
  if (o.t === "d") return describeDSO(o);
  if (o.t === "f") return describeField(o);
  if (o.t === "z") return describeStation();
  if (o.t === "r") return describeShower(o);
  if (o.t === "a") return describeAurora();
  if (o.t === "s") {
    const i = o.i, n = NAMES[i], h = [sH[i * 3], sH[i * 3 + 1], sH[i * 3 + 2]], aa = altaz(h), inf = SINFO[i] || [];
    const [hip, ly, sp, T, L, R, M, kc, vname, vmin, vmax, wf = 0] = inf;
    const con = (folkOf.has(i) && folkName(folk[folkOf.get(i)])) || (n && SKY.full[n[2]]) || conAt(h) || "", name = starName(i);
    const desig = n && n[0] && n[1] ? n[1] : "";
    const spec = sp ? sp.replace(/\+?\.{2,}$/, "").replace(/([0-9.])(Iab|Ia|Ib|III|II|IV|V|I)/, "$1 $2") : "";
    const far = ly > 1500, est = (s) => (s === "—" ? s : "≈" + s);
    return { key: "s" + i, kind: (kc >= 0 ? KINDS[kc] : "Star") + (con ? " · " + con : ""), name, alias: [desig, spec].filter(Boolean).join(" · "),
      a: [["Distance", (far ? "≈" : "") + fmtLy(ly)], ["Size", R ? (wf & 1 ? fmtSize(R) : est(fmtSize(R))) : "—"], ["Mass", M ? (wf & 2 ? fmtMass(M) : est(fmtMass(M))) : "—"]],
      s1l: "Brightness", s1: magTxt(magNow(i)), alt: aa.alt, az: aa.az,
      fact: (i === ALGOL.i && S.changing ? algolFact() : i === NOVA && st[i * 4 + 2] < 8 ? `This nova has flared up, as it does about every 80 years, and fades from sight within about a week. Observers reported this brightness on ${fmtTime(nova.at, { weekday: "long" })}.` : n && FACTS[n[0]]) || (st[i * 4 + 2] < 2 ? "One of the brightest stars in the sky." : ""),
      meta: sentence([T && `Its surface is about ${nf(sig(T - 273, 2), 0)} °C, which looks ${colorWord(T)}`, L && cap(powerTxt(L)),
        vname && vmin != null && vmin - vmax > 0.1 && "Its brightness varies",
        far && "Distance, size and mass are rough this far out"]) };
  }
  const m = MES[o.i], h = [mH[o.i * 3], mH[o.i * 3 + 1], mH[o.i * 3 + 2]], aa = altaz(h), mi = MINFO[m[0]], con = conAt(h) || "";
  if (!mi) return { key: "m" + o.i, kind: TYPE[m[2]] || "Deep-sky object", name: mesName(m), alias: m[0], a: [], s1l: "Brightness", s1: "mag " + m[3], alt: aa.alt, az: aa.az, fact: "", meta: "" };
  const [mname, mtype, mdist, msize, season, diff, alts, ang] = mi;
  const amax = Math.max(...String(ang).split("×").map((x) => parseFloat(x))), pair = mtype === "Double Star"; // the angle is the one between the two then
  return { key: "m" + o.i, kind: mtype + (con ? " · " + con : ""), name: mesName(m), alias: mesAliases(m, mname, alts).join(" · "),
    a: [["Distance", fmtLy(mdist)], pair ? ["Apart", ang] : ["Size", msize >= 1 ? fmtNum(msize) + " ly" : "—"], ["Viewing", diff]],
    s1l: "Brightness", s1: "mag " + m[3], alt: aa.alt, az: aa.az,
    fact: MESSIER_FACTS[m[0]] || (m[3] <= 6 ? "Visible in binoculars from a dark site." : "Needs binoculars or a telescope and a dark sky."),
    meta: sentence([pair ? "" : amax >= 25 ? spans(amax) : `It looks ${ang.replace(/'/g, "′")} across`,
      `Best seen in ${seasonHere(season)}`]) };
}
let cardT = -1e9;
function updateCard(force) {
  // throttled; cardDirty stays set until the card really matches the view, so the last frame of a drag is never lost
  const now = performance.now(); if (!force && now - cardT < 180) return; cardT = now; cardDirty = false;
  const o = cardObj(), d = describe(o), guided = !!(o && goal && goal.t === o.t && goal.i === o.i), fav = isSaved(o), pass = d.pass != null ? d.pass : passTxt(o), [s2, s3] = d.b || [["Altitude", d.alt == null ? "—" : altTxt(d.alt)], ["Direction", d.az == null ? "—" : dirTxt(d.az)]];
  const up = !!o && (hasNear(o) || ((o.t === "b" || o.t === "o") && hostOf(o).i > 0)), near = up && isNear(o), shot = o && photoPx(o.t + o.i) ? photoOf.get(o.t + o.i).p : null, zoom = near || (up && (guided || byHand() || !!findCand(hasNear(o) ? o : hostOf(o))));
  const k = JSON.stringify([d.key, d.kind, d.name, d.alias, d.a, d.s1l, d.s1, s2, s3, pass, d.fact, d.meta, guided, fav, !o, near, zoom, S.loops && !trail, shot && shot.name]);
  if (k === lastKey) return; lastKey = k;
  $("kind").textContent = d.kind; $("name").textContent = d.name;
  $("alias").textContent = d.alias; $("alias").hidden = !d.alias;
  $("statsA").hidden = !d.a.length;
  d.a.forEach(([l, v], j) => { $("a" + (j + 1) + "l").textContent = l; $("a" + (j + 1)).textContent = v; $("a" + (j + 1)).title = v; });
  $("s1l").textContent = d.s1l; $("s1").textContent = d.s1; $("s1").title = d.s1;
  for (const [id, q] of [["s2", s2], ["s3", s3]]) { $(id).parentNode.hidden = !q; if (q) { $(id + "l").textContent = q[0]; $(id).textContent = $(id).title = q[1]; } }
  $("pass").textContent = pass; $("pass").hidden = !pass;
  $("fact").textContent = d.fact; $("fact").hidden = !d.fact;
  $("meta").textContent = d.meta; $("meta").hidden = !d.meta;
  $("credit").hidden = !shot; if (shot) creditPhoto(shot);
  $("goBtn").hidden = !o || guided || zoom;
  $("nearBtn").hidden = !zoom; $("nearBtn").classList.toggle("in", near); $("nearBtn").title = near ? "Back to the sky" : "Close-up"; $("nearBtn").setAttribute("aria-label", $("nearBtn").title);
  $("favBtn").hidden = !o || (o.t === "s" && o.i >= NS) || o.t === "l" || o.t === "o" || o.t === "r" || o.t === "a"; $("favBtn").setAttribute("aria-pressed", fav);
  $("photoBtn").hidden = !photoTitles(o); $("loopBtn").hidden = !moves(o); $("loopBtn").setAttribute("aria-pressed", !!S.loops && !near && !trail);
  if (d.key !== lastObj) { lastObj = d.key; $("cardText").scrollTop = 0; }
}

function creditPhoto(p) {
  const link = (txt, href) => { const a = document.createElement("a"); a.textContent = txt; a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; };
  const deed = /^CC0/.test(p.lic) ? "publicdomain/zero/1.0/" : /^CC BY/.test(p.lic) ? "licenses/" + p.lic.slice(3).toLowerCase().replace(/ (\d)/, "/$1").replace(" ", "/") + "/" : "";
  $("credit").replaceChildren("Photo: ", p.page ? link(p.by, p.page) : p.by, ", ", deed ? link(p.lic, "https://creativecommons.org/" + deed) : p.lic);
}

/* ---------- clock & place ---------- */
const pad = (n) => String(n).padStart(2, "0");
const fmtTime = (ms, o) => new Date(ms).toLocaleString(LANG, Object.assign({ timeZone: S.tz }, o));
const HOUR = PHONE.hour12 ? "numeric" : "2-digit"; // 6:05 PM, 06:05
const hm = (ms) => (ms == null ? "—" : fmtTime(ms, { hour: HOUR, minute: "2-digit" }));
function fmtCoord() {
  return `${Math.abs(S.lat).toFixed(2)}° ${S.lat >= 0 ? "N" : "S"}, ${Math.abs(S.lon).toFixed(2)}° ${S.lon >= 0 ? "E" : "W"}`;
}
function tzLabel(ms) {
  const m = Math.round(tzOff(ms, S.tz) / 60000), a = Math.abs(m);
  return "UTC" + (m ? (m < 0 ? "−" : "+") + Math.floor(a / 60) + (a % 60 ? ":" + pad(a % 60) : "") : "");
}
function fmtClock() {
  const ms = skyDate.getTime(), other = parts(ms, S.tz).year !== parts(Date.now(), S.tz).year;
  const s = era.on ? ageTxt(era.years) : fmtTime(ms, other ? { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }
    : { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  $("clock").textContent = s; const far = era.on && s.match(/^(.*[0-9](?: million)?) (.+)$/); $("placeBtn").hidden = !!far; // the time takes the line of the place as well
  if (far) { const b = document.createElement("b"); b.textContent = far[1]; $("clock").replaceChildren(b, " " + far[2]); }
  $("timeBtn").setAttribute("aria-label", (T === null && !era.on ? "Live time " : "Chosen time ") + s + ". Change the time");
  $("clock").className = T === null && !era.on ? "" : "shift"; $("nowBtn").hidden = T === null && !era.on;
  $("placeName").textContent = S.place || fmtCoord();
}
const placeLine = () => {
  const off = tzLabel(skyDate.getTime()), zone = /^Etc\//.test(S.tz) ? off : S.tz.replace(/_/g, " ") + " (" + off + ")"; // "Etc/GMT-5" means UTC+5, so show only the offset
  return [S.place && S.place + (S.country ? ", " + S.country : ""), fmtCoord(), zone].filter(Boolean).join(" · ");
};

/* ---------- interaction: drag, pinch, tap ---------- */
const ptrs = new Map();
let pinch0 = 0, fov0 = 0, downX = 0, downY = 0, moved = false;
cv.addEventListener("pointerdown", (e) => {
  cv.setPointerCapture(e.pointerId); fly = null;
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 1) { downX = e.clientX; downY = e.clientY; moved = false; cv.classList.add("grabbing"); }
  if (ptrs.size > 1) { startPinch(); moved = true; }
});
function startPinch() { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); fov0 = V.fov; }
cv.addEventListener("pointermove", (e) => {
  const p = ptrs.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch0 > 0) setFov(fov0 * pinch0 / d);
    return;
  }
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) moved = true;
  if ((V.mode === "drag" || !gotOri) && moved) {
    lock = null;
    const dpp = 1 / (sc * D); // degrees per pixel at the crosshair, so the sky stays under the finger
    V.az = (V.az - dx * dpp / Math.max(0.15, Math.cos(V.alt * D)) + 720) % 360;
    V.alt = Math.max(-89, Math.min(89, V.alt + dy * dpp));
    dirty = true;
  }
});
const up = (e) => {
  const wasTap = ptrs.size === 1 && !moved;
  ptrs.delete(e.pointerId);
  if (ptrs.size < 2) pinch0 = 0; else startPinch();
  if (!ptrs.size) cv.classList.remove("grabbing");
  if (wasTap && e.type === "pointerup") tap(e.clientX, e.clientY);
};
cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
cv.addEventListener("wheel", (e) => { e.preventDefault(); setFov(V.fov * Math.exp(e.deltaY * 0.0012)); }, { passive: false });
// how far in it goes: until a planet in view is a little larger than the screen
const closest = () => cands.reduce((f, c) => (c.t === "b" && c.i > 1 && WIKI[bod[c.i].n] ? Math.min(f, WIKI[bod[c.i].n].r / (bod[c.i].dist * AU_KM) / D / 1.2) : f), 0.04);
function setFov(f) {
  const was = V.fov, o = pinned || target, c = o && o.t !== "c" && byHand() && !lock && findCand(o); V.fov = Math.max(closest(), Math.min(camOn ? 100 : 120, f)); fly = zoomed = null; keepLock(); dirty = true;
  if (c && c.x > 0 && c.x < W && c.y > 0 && c.y < H && V.fov < was) { // the chosen object, or the one in the crosshair, stays where it is on the screen
    const a = altaz(goalH(o)), k = 1 - V.fov / was; V.az = (V.az + wrap180(a.az - V.az) * k + 360) % 360; V.alt = Math.max(-89, Math.min(89, V.alt + (a.alt - V.alt) * k));
  }
  if (camOn) { S.camFov = V.fov; save(); }
}
// a tap is one step; held down, it goes on and gets faster
let held = null;
for (const [id, way] of [["zin", -1], ["zout", 1]]) {
  const b = $(id), stop = () => { if (held && held.way === way) held = held.on ? { way: 0 } : null; };
  b.onpointerdown = () => (held = { way, at: performance.now() }); b.onpointerup = b.onpointercancel = b.onpointerleave = stop; b.oncontextmenu = (e) => e.preventDefault();
  b.onclick = () => { const done = held && !held.way; held = null; if (!done) setFov(V.fov * Math.pow(1.35, way)); };
}
function stepZoom(now) {
  if (!held || !held.way || now - held.at < 350) return; const dt = held.on ? Math.min(60, now - held.on) : 16; held.on = now;
  setFov(V.fov * Math.exp(held.way * dt / 1000 * Math.min(4, 1.2 + (now - held.at) / 700)));
}

function tap(x, y) {
  let best = null, bd = 30;
  for (const c of cands) { const d = awayFrom(c, x, y) - Math.min(c.w, 20) * 0.3; if (d < bd) { bd = d; best = c; } }
  pinned = best ? { t: best.t, i: best.i } : null;
  dirty = true; updateCard(true);
}
const cardHead = document.querySelector(".card-head");
// object card: full, name only, or off (older saved settings map onto these)
if (!["full", "name", "off"].includes(S.cardMode)) S.cardMode = S.cardHidden ? "off" : S.cardMin ? "name" : "full";
function setCardMode(m) { S.cardMode = m; save(); showCard(); }
function showCard() { // the time bar or a path needs the room, so the card is a label while one is open
  const m = S.cardMode, small = m === "name" || (m === "full" && (timeBar.open || (!!trail && !trail.open)));
  $("card").classList.toggle("name", small);
  $("card").hidden = m === "off" || checking(); $("showCard").hidden = m !== "off" || checking();
  const b = $("sizeCard"); b.classList.toggle("up", small);
  b.setAttribute("aria-label", small ? "Show details" : "Show name only");
  document.querySelectorAll("#cardModeSeg button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.mode === m));
  lastKey = ""; updateCard(true);
}
function sizeCard() { const small = $("card").classList.contains("name"); if (small && timeBar.open) openTimeBar(false); if (trail) trail.open = small; setCardMode(small ? "full" : trail ? S.cardMode : "name"); }
document.querySelector(".card-btns").addEventListener("click", (e) => e.stopPropagation());
$("sizeCard").onclick = sizeCard;
cardHead.onclick = (e) => { if (!e.target.closest("button")) sizeCard(); };
$("hideCard").onclick = () => setCardMode("off");
$("showCard").onclick = () => setCardMode("full");
document.querySelectorAll("#cardModeSeg button").forEach((x) => (x.onclick = () => setCardMode(x.dataset.mode)));

/* ---------- point mode: device orientation ---------- */
let oriListening = false, gotOri = false, oriTimer = null, wakeLock = null;
// The phone's own gyro-based stream gives the smooth pose. The compass only corrects its heading, slowly and only while the phone is
// roughly level (the compass is unreliable and the Euler angles are ill-defined when pointing high), so the view doesn't wander.
let spikeF = null, spikeN = 0, lastOriT = 0, tgtF = null, tgtU = null, yawOff = null, asIs = false, bigAt = 0, relAt = 0, absAz = null, absAt = 0, yawAt = 0, lastFrameT = 0, lastTh = 0;
const wrap180 = (d) => ((d + 540) % 360) - 180;
const azOf = (v) => Math.atan2(v[0], v[1]) / D;
function screenAngle() { return (screen.orientation && screen.orientation.angle) || window.orientation || 0; }
function oriPose(e) {
  const al = e.alpha * D, be = e.beta * D, ga = (e.gamma || 0) * D;
  const cA = Math.cos(al), sA = Math.sin(al), cB = Math.cos(be), sB = Math.sin(be), cG = Math.cos(ga), sG = Math.sin(ga);
  const X = [cA * cG - sA * sB * sG, cG * sA + cA * sB * sG, -cB * sG];
  const Y = [-cB * sA, cA * cB, sB];
  const Z = [cG * sA * sB + cA * sG, sA * sG - cA * cG * sB, cB * cG];
  const th = screenAngle() * D, ct = Math.cos(th), st2 = Math.sin(th);
  return { fw: [-Z[0], -Z[1], -Z[2]], up: [ct * Y[0] + st2 * X[0], ct * Y[1] + st2 * X[1], ct * Y[2] + st2 * X[2]] };
}
// How far the compass needle points east of true north, in degrees, from the World Magnetic Model: phones report magnetic north
// the field at a distance r from the Earth's centre (km), where s and c are the sine and cosine of the angle from the pole: [north, east, down] in nT
function magField(s, c, lon, r, year) {
  const t = Math.max(0, Math.min(10, year - WMM.epoch)), p = [[1]], q = [[0]]; s = Math.max(1e-6, s); // Legendre functions of the angle from the pole, and their slopes
  let north = 0, east = 0, down = 0;
  for (let n = 1, k = 0; n <= 12; n++) {
    p[n] = []; q[n] = [];
    const w = Math.pow(6371.2 / r, n + 2);
    for (let m = 0; m <= n; m++, k++) {
      if (m === n) { const f = n > 1 ? Math.sqrt(1 - 1 / (2 * n)) : 1; p[n][n] = f * s * p[n - 1][n - 1]; q[n][n] = f * (s * q[n - 1][n - 1] + c * p[n - 1][n - 1]); }
      else {
        const f = Math.sqrt(n * n - m * m), g = m < n - 1 ? Math.sqrt((n - 1) * (n - 1) - m * m) : 0;
        p[n][m] = ((2 * n - 1) * c * p[n - 1][m] - (g && g * p[n - 2][m])) / f;
        q[n][m] = ((2 * n - 1) * (c * q[n - 1][m] - s * p[n - 1][m]) - (g && g * q[n - 2][m])) / f;
      }
      const [g0, h0, dg, dh] = WMM.c[k], g = g0 + dg * t, h = h0 + dh * t, cm = Math.cos(m * lon * D), sm = Math.sin(m * lon * D);
      north += w * (g * cm + h * sm) * q[n][m]; east += w * m * (g * sm - h * cm) * p[n][m] / s; down -= w * (n + 1) * (g * cm + h * sm) * p[n][m];
    }
  }
  return [north, east, down];
}
function declination(lat, lon, year) {
  const la = Math.max(-89.9, Math.min(89.9, lat)) * D, a = 6378.137, b = 6356.7523142; // the poles have no north to point to
  const n0 = a * a / Math.hypot(a * Math.cos(la), b * Math.sin(la)), x = n0 * Math.cos(la), z = n0 * Math.sin(la) * b * b / (a * a), r = Math.hypot(x, z);
  const [north, east, down] = magField(x / r, z / r, lon, r, year);
  const tilt = Math.atan2(z, x) - la; // from the Earth's round shape to its true one
  return Math.atan2(east, north * Math.cos(tilt) - down * Math.sin(tilt)) / D;
}
let north = 0, northAt = "";
function setNorth() { // the needle here and now, whatever date the map shows
  const at = S.lat + " " + S.lon; if (at === northAt) return;
  northAt = at; north = declination(S.lat, S.lon, 1970 + Date.now() / 31556952e3); dirty = true;
}
function onOri(e) {
  if (e.alpha == null || e.beta == null) return;
  const now = performance.now(), abs = e.type === "deviceorientationabsolute" || e.absolute === true, p = oriPose(e);
  if (abs) { absAz = azOf(p.fw); absAt = now; }
  else relAt = now;
  if (abs && now - relAt < 1500) return; // a gyro stream is running: the absolute one only supplies the compass heading
  // Spike filter: a pose that jumps far faster than a hand can turn is a sensor glitch. Ignore it
  // unless the new pose holds for several events in a row (then it is real, e.g. a quick flick).
  if (tgtF) {
    const dtS = Math.max(0.005, (now - lastOriT) / 1000), jump = Math.acos(Math.max(-1, Math.min(1, dot(tgtF, p.fw)))) / D;
    if (jump > 12 + 500 * dtS) {
      if (spikeF && Math.acos(Math.max(-1, Math.min(1, dot(spikeF, p.fw)))) / D < 8) { if (++spikeN >= 4) { spikeF = null; spikeN = 0; } else return; }
      else { spikeF = p.fw; spikeN = 1; return; }
    } else { spikeF = null; spikeN = 0; }
  }
  lastOriT = now;
  const first = !gotOri; gotOri = true; if (first && trail) pointZoom(); tgtF = p.fw; tgtU = p.up;
  if (!pF) { pF = p.fw; pU = p.up; }
  if (abs) { yawOff = 0; asIs = true; return; } // absolute-only phone: use its heading as is
  if (asIs) { asIs = false; yawOff = now - absAt < 400 ? wrap180(absAz - azOf(p.fw)) : null; yawAt = now; } // the gyro stream started second: carry on from the same heading
  let ref = null;
  if (typeof e.webkitCompassHeading === "number" && !isNaN(e.webkitCompassHeading) && !(e.webkitCompassHeadingAccuracy < 0 || e.webkitCompassHeadingAccuracy > 35)) ref = e.webkitCompassHeading;
  else if (absAz !== null && now - absAt < 400) ref = absAz;
  if (ref === null) return;
  const lvl = Math.abs(p.fw[2]), raw = wrap180(ref - azOf(p.fw));
  if (yawOff === null) { if (lvl < 0.9) { yawOff = raw; yawAt = now; } return; }
  if (lvl >= 0.57) { yawAt = now; return; }
  // follow the compass slowly (a short magnetic disturbance barely moves the view); a big, lasting disagreement is trusted after a few seconds
  const dt = Math.min(0.1, Math.max(0.001, (now - yawAt) / 1000)), err = wrap180(raw - yawOff);
  if (Math.abs(err) > 30) { if (!bigAt) bigAt = now; } else bigAt = 0;
  const rate = bigAt && now - bigAt > 4000 ? 25 : 1.5; // degrees per second at most
  yawOff = wrap180(yawOff + Math.max(-rate * dt, Math.min(rate * dt, err * (1 - Math.exp(-dt / 3))))); yawAt = now;
}
// once per frame: ease the view toward the sensor pose, stiffly while turning (no lag) and softly when still (no shake)
function stepOri(now) {
  if (V.mode !== "point" || !tgtF || !pF) { lastFrameT = now; return; }
  const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameT) / 1000)); lastFrameT = now;
  const ang = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) / D;
  const err = Math.max(ang(pF, tgtF), ang(norm(pU), norm(tgtU))); // where it points, and how it is rolled
  let k = 1 - Math.exp(-dt / (0.02 + 0.16 * Math.exp(-err)));
  const maxStep = 300 * dt; // never swing faster than 300°/s, so a late burst of events can't make the view lurch
  if (err * k > maxStep) k = maxStep / err;
  pF = norm(pF.map((v, i) => v + (tgtF[i] - v) * k)); pU = norm(pU.map((v, i) => v + (tgtU[i] - v) * k));
  const th = (calYaw + (yawOff === null ? 0 : yawOff + north)) * D;
  F = rotz(pF, th); R = norm(cross(F, rotz(pU, th))); U = cross(R, F);
  if (err > 0.01 || Math.abs(th - lastTh) > 1e-6) dirty = true;
  lastTh = th;
}
// Motion permission is asked at most once per visit. iOS needs a tap for it; other phones grant it silently.
let motionOK = null, motionAsk = null;
const MOTION_NEEDS_TAP = !!(window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function");
async function askMotion() {
  if (motionOK !== null) return motionOK;
  if (!MOTION_NEEDS_TAP) return (motionOK = !!window.DeviceOrientationEvent);
  // one tap can get here twice (the first-tap listener and the button under it), so both share one request
  if (!motionAsk) motionAsk = DeviceOrientationEvent.requestPermission().then((r) => (motionOK = r === "granted"), () => false).finally(() => (motionAsk = null));
  return motionAsk;
}
// keep the screen on in Point mode; the browser drops the lock whenever the page is hidden, so it is taken again on return
let wakeBusy = false;
async function keepAwake() {
  if (V.mode !== "point" || wakeLock || wakeBusy || document.hidden || !navigator.wakeLock) return;
  wakeBusy = true;
  try {
    const l = await navigator.wakeLock.request("screen");
    if (V.mode !== "point") l.release();
    else { wakeLock = l; l.addEventListener("release", () => { if (wakeLock === l) wakeLock = null; }); }
  } catch (e) {}
  wakeBusy = false;
}
async function enterPoint(explicit = true) {
  const ok = await askMotion();
  if (!ok) return explicit ? failPoint("Motion access was refused, so Point mode can't follow your phone. Drag mode still works. To allow it, close this tab, open the site again and choose Allow.") : setMode("drag");
  if (!oriListening) {
    window.addEventListener("deviceorientation", onOri);
    if ("ondeviceorientationabsolute" in window) window.addEventListener("deviceorientationabsolute", onOri);
    oriListening = true;
  }
  setMode("point");
  clearTimeout(oriTimer);
  oriTimer = setTimeout(() => {
    if (gotOri) return;
    if (explicit) failPoint("No compass or tilt data reached the app here. Point mode needs a phone and the app opened directly in its browser over https.");
    else setMode("drag");
  }, 2500);
  keepAwake();
}
function failPoint(msg) {
  setMode("drag"); toast(msg);
}
function setMode(m) {
  V.mode = m; lock = null; fromPoint = false; if (zoomed) { V.fov = zoomed; zoomed = null; }
  $("modeDrag").setAttribute("aria-pressed", m === "drag"); $("modePoint").setAttribute("aria-pressed", m === "point");
  $("alignBtn").hidden = m !== "point" || era.on;
  if (m === "drag") clearTimeout(oriTimer);
  if (m === "drag" && camOn) stopCam();
  if (m === "drag" && F) { // keep looking where the phone pointed
    const aa = altaz(F); V.az = aa.az; V.alt = Math.max(-89, Math.min(89, aa.alt)); if (trail) { if (trail.was) V.fov = trail.was; trail.was = 0; trailTo(trail.at); }
    if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
  }
  if (m === "point" && trail) pointZoom();
  dirty = true;
}
$("modeDrag").onclick = () => setMode("drag");
$("modePoint").onclick = () => enterPoint();

/* ---------- camera view ---------- */
let camOn = false, camStream = null, fovBeforeCam = 70, calYaw = 0;
const rotz = (v, t) => { const c = Math.cos(t), s = Math.sin(t); return [v[0] * c + v[1] * s, -v[0] * s + v[1] * c, v[2]]; };
const CAM_MSG = "The camera isn't available here. The Claude viewer blocks it, so open the standalone file in your phone's browser from an https address.";
function autoCamFov() {
  // estimate what the screen shows of a typical 26 mm-equivalent phone camera (about 69° along the long side)
  const v = $("cam"), long = Math.max(v.videoWidth || 4, v.videoHeight || 3), short = Math.min(v.videoWidth || 4, v.videoHeight || 3);
  const portrait = H >= W, tl = Math.tan(34.5 * D), ts = tl * short / long;
  const dw = portrait ? short : long, dh = portrait ? long : short, tw = portrait ? ts : tl, th = portrait ? tl : ts;
  const s = Math.max(W / dw, H / dh);
  const visW = tw * W / (s * dw), visH = th * H / (s * dh);
  return 2 * Math.atan(W <= H ? visW : visH) / D;
}
let camRelease = null;
const camLive = () => camStream && camStream.getVideoTracks().some((t) => t.readyState === "live");
function releaseCam() {
  clearTimeout(camRelease); camRelease = null;
  if (camStream) camStream.getTracks().forEach((t) => t.stop());
  camStream = null;
  if (!camOn) $("cam").srcObject = null;
}
let camBusy = false;
async function startCam() {
  if (camBusy) return; // a second tap while the camera is still opening would open it twice
  camBusy = true;
  try { await openCam(); } finally { camBusy = false; }
}
function camError(e) {
  const n = e && e.name;
  return n === "NotAllowedError" ? "Camera access was refused. Allow the camera for this site in your browser settings, then tap the camera button again."
    : n === "NotReadableError" ? "The camera is in use by another app. Close that app, then tap the camera button again."
    : n === "NotFoundError" ? "No camera was found on this device." : CAM_MSG;
}
async function openCam() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast(CAM_MSG);
  await enterPoint(); // asks for motion access while the tap still counts (only the first time)
  if (V.mode !== "point") return;
  clearTimeout(camRelease); camRelease = null;
  const first = !camLive();
  if (first) {
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
    } catch (e) {
      return toast(camError(e));
    }
    camStream.getVideoTracks().forEach((t) => (t.onended = () => { if (camOn && !document.hidden) stopCam(); })); // taken away by the system: back to the drawn sky
  }
  if (V.mode !== "point") { releaseCam(); return; }
  const v = $("cam");
  v.onloadedmetadata = () => { if (camOn && S.camFov == null) { V.fov = autoCamFov(); dirty = true; } };
  if (v.srcObject !== camStream) v.srcObject = camStream;
  v.hidden = false;
  try { await v.play(); } catch (e) {}
  if (V.mode !== "point") { v.hidden = true; releaseCam(); return; } // Drag was chosen while the camera was opening
  camOn = true; fovBeforeCam = V.fov; V.fov = S.camFov || 40;
  if (S.camFov == null && v.videoWidth) V.fov = autoCamFov();
  $("camBtn").setAttribute("aria-pressed", true);
  if (first) toast("Hold the phone up to the sky. If the labels sit beside the real stars, put a bright one you can see in the crosshair and tap Align. Pinch to match the map's scale to the camera.");
  dirty = true;
}
function stopCam() {
  const v = $("cam"); v.hidden = true; try { v.pause(); } catch (e) {}
  if (camOn) V.fov = fovBeforeCam;
  camOn = false; $("camBtn").setAttribute("aria-pressed", false); dirty = true;
  clearTimeout(camRelease); camRelease = setTimeout(releaseCam, 120000);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { if (!camOn) releaseCam(); return; }
  keepAwake();
  if (!camOn) return;
  if (camLive()) $("cam").play().catch(() => {}); // phones pause the picture while the page is in the background
  else { stopCam(); startCam(); }
});
$("camBtn").onclick = () => (camOn ? stopCam() : startCam());
$("alignBtn").onclick = () => {
  // the user has a real bright object in the crosshair: snap the compass so the map agrees
  if (!gotOri) return toast("Point mode isn't following your phone yet.");
  const aim = altaz(F);
  let best = null, bs = 1e9;
  const chosen = (t, i) => [pinned, goal].some((g) => g && g.t === t && g.i === i); // an object the user picked wins over a brighter neighbour
  const consider = (h, mag, name, t, i) => {
    const d = Math.acos(Math.max(-1, Math.min(1, dot(h, F)))) / D;
    // only the heading gets corrected, so the object must already be at about the right height
    if (d > 25 || Math.abs(altaz(h).alt - aim.alt) > 12) return;
    const s = chosen(t, i) ? -1e6 : d + 4 * mag;
    if (s < bs) { bs = s; best = { h, name }; }
  };
  bod.forEach((b, i) => { if (b.n !== "Sun" && b.alt > -2 && b.mag < 6) consider(b.h, b.n === "Moon" ? -12 : b.mag, b.n === "Moon" ? "the Moon" : b.n, "b", i); });
  for (let i = 0; i < NS && st[i * 4 + 2] < 2.6; i++) {
    if (sH[i * 3 + 2] < -0.03) continue;
    const n = NAMES[i];
    consider([sH[i * 3], sH[i * 3 + 1], sH[i * 3 + 2]], st[i * 4 + 2], (n && (n[0] || n[1])) || "a bright star", "s", i);
  }
  if (!best) return toast("There's no bright star or planet within 25° of the crosshair. Aim at the brightest thing you can see and try again.");
  const ta = altaz(best.h);
  calYaw = ((calYaw + ta.az - aim.az) % 360 + 540) % 360 - 180;
  dirty = true;
  toast(`Aligned on ${best.name}. Compass corrected by ${Math.abs(Math.round(calYaw))}°. If that isn't what you aimed at, center it again and tap Align.`);
};
$("resetCam").onclick = () => {
  calYaw = 0; S.camFov = null; save();
  if (camOn) V.fov = autoCamFov();
  dirty = true; toast("Compass correction and camera scale are back to their defaults.");
};

/* ---------- red light ---------- */
function applyRed() { document.documentElement.classList.toggle("red", !!S.red); dirty = true; $("redlight").hidden = !S.red; $("redBtn").setAttribute("aria-pressed", S.red); }
$("redBtn").onclick = () => { S.red = !S.red; applyRed(); save(); };

/* ---------- sheets ---------- */
const openS = (id) => { hideToast(); document.querySelectorAll(".scrim").forEach((s) => (s.hidden = s.id !== id)); };
const closeS = (id) => { $(id).hidden = true; if (id === "firstScrim") { S.ask = false; save(); } };
document.querySelectorAll(".scrim").forEach((s) => {
  // close on click, not on pointerdown: otherwise the same tap also presses the button behind the sheet
  let down = null; s.addEventListener("pointerdown", (e) => (down = e.target));
  s.addEventListener("click", (e) => { if (e.target === s && down === s) closeS(s.id); });
});
document.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => closeS(b.closest(".scrim").id)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".scrim:not([hidden])").forEach((s) => closeS(s.id)); });
document.querySelectorAll(".sheet").forEach((f) => f.addEventListener("submit", (e) => e.preventDefault()));
const fine = window.matchMedia && matchMedia("(pointer: fine)").matches;


/* ---------- find an object and guide the user to it ---------- */
const guideCol = () => (S.red ? "#ff5a3c" : "#9dffb0"), guideGlow = () => (S.red ? "rgba(255,90,60,0.8)" : "rgba(157,255,176,0.7)");
let eventsKey = ""; // what the list of events was last worked out for
let goal = null; // { t, i } like pinned; t "c" is a constellation
const segCon = new Int16Array(NL / 2).fill(-1);
(function () {
  const idx = {}; CONS.forEach((c, i) => (idx[c[0]] = idx[c[0]] || []).push(i)); // Serpens has two entries, Caput and Cauda
  for (let k = 0; k < NL / 2; k++) {
    const a = k * 6, x = lEq[a] + lEq[a + 3], y = lEq[a + 1] + lEq[a + 4], z = lEq[a + 2] + lEq[a + 5];
    try {
      const c = A.Constellation(((Math.atan2(y, x) / D / 15) + 24) % 24, Math.atan2(z, Math.hypot(x, y)) / D);
      const near = (i) => x * cEq[i * 3] + y * cEq[i * 3 + 1] + z * cEq[i * 3 + 2];
      if (c && idx[c.symbol]) segCon[k] = idx[c.symbol].reduce((a, b) => (near(b) > near(a) ? b : a));
    } catch (e) { /* leave unassigned */ }
  }
})();
function goalH(g) {
  const v = (a, i) => [a[i * 3], a[i * 3 + 1], a[i * 3 + 2]];
  switch (g.t) {
    case "c": return v(cH, g.i);
    case "h": return v(gH, g.i);
    case "w": return v(wH, g.i);
    case "s": return v(sH, g.i);
    case "m": return v(mH, g.i);
    case "d": return v(dH, g.i);
    case "f": return v(fH, g.i);
    case "b": return bod[g.i].h;
    case "n": return MOONS[g.i].h;
    case "l": return lunaH(g.i);
    case "o": return landH(g.i);
    case "k": return minors[g.i].h;
    case "r": return radiants[g.i].h;
    case "a": return dirOf(auroraAlt(auroraTonight()), magHere().az);
    case "p": return trail ? trailH() : check ? checkH() : loopH();
    case "z": { const p = goalPass(); return p && !passOn(p) ? dirOf(p.start.alt, p.start.az) : station.h; }
  }
  return null;
}
function goalName(g) {
  switch (g.t) {
    case "c": return CONS[g.i][1];
    case "h": return shapes[g.i].name;
    case "w": return folkName(folk[g.i]);
    case "s": return starName(g.i);
    case "m": return mesName(MES[g.i]);
    case "d": return DS[g.i][1] || DS[g.i][0];
    case "f": return DF[g.i].name;
    case "b": return bod[g.i].n;
    case "n": return MOONS[g.i].n;
    case "l": return LUNA[g.i][0];
    case "o": return lands[g.i].name;
    case "k": return minors[g.i].el[0];
    case "r": return SHOWERS[g.i][0];
    case "a": return "Aurora";
    case "z": return "Space Station";
  }
  return "";
}
function drawGuide() {
  const gl = $("guide");
  if (!goal) { if (!gl.hidden) gl.hidden = true; return; }
  if (trail) keepTrail();
  const now = trail ? trail.stops[trail.at] : goal, h = goalH(now);
  gl.classList.toggle("steps", !!trail); $("guideBack").hidden = !trail || !trail.at; $("guidePath").hidden = !!trail || !!check || !pathFor(goal); $("guideEar").hidden = byHand(); $("guideEar").setAttribute("aria-pressed", !!S.sound);
  if (!h) { $("guideTxt").textContent = goalName(goal) + " isn't shown right now"; gl.hidden = false; return; }
  const aa = altaz(h), name = trail ? `${trail.at + 1}/${trail.stops.length} · ${stopName(now)}` : check ? "From " + starName(check.from) : goalName(goal);
  const sep = Math.acos(Math.max(-1, Math.min(1, dot(norm(h), F)))) / D;
  const zp = goalPass(), wait = zp && !passOn(zp) ? hm(zp.start.t) : landAway(goal) && comesRound(lands[goal.i]) ? facesTxt(facing(goal.i), goal.i) : "";
  proj(h[0], h[1], h[2]); const far = V.mode === "point" && gotOri || !(onScreen(0) && P.c > 0);
  const txt = [name, wait, far && `${sep < 1 ? sep.toFixed(1) : Math.round(sep)}°`, aa.alt < 0 && !era.on && "below horizon"].filter(Boolean).join(" · ");
  if (gl.hidden || $("guideTxt").textContent !== txt) { $("guideTxt").textContent = txt; dirty = true; } // once more, without the names behind it
  $("guideNext").hidden = !(trail && trail.at < trail.stops.length - 1) && !nextStop();
  gl.hidden = false;
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const GREEN = guideCol(), glow = guideGlow(); // it stands still: a pulse would redraw the whole map sixty times a second
  if (trail) drawTrail(GREEN); else if (check) drawHop(GREEN);
  if (goal.t === "c") {
    ctx.strokeStyle = GREEN; ctx.lineWidth = S.red ? 4.2 : 3.4; ctx.shadowColor = glow; ctx.shadowBlur = 6;
    ctx.beginPath();
    for (let k = 0; k < NL / 2; k++) {
      if (segCon[k] !== goal.i) continue;
      const j = k * 6;
      proj(lH[j], lH[j + 1], lH[j + 2]); if (P.c < (camOn ? 0.12 : 0.05)) continue;
      const x1 = P.x, y1 = P.y;
      proj(lH[j + 3], lH[j + 4], lH[j + 5]); if (P.c < (camOn ? 0.12 : 0.05)) continue;
      ctx.moveTo(x1, y1); ctx.lineTo(P.x, P.y);
    }
    ctx.stroke();
  }
  if (goal.t === "h") { ctx.strokeStyle = GREEN; ctx.lineWidth = S.red ? 4.2 : 3; ctx.shadowColor = glow; ctx.shadowBlur = 6; ctx.beginPath(); shapeLines(shapes[goal.i], 6, sH, true); ctx.stroke(); }
  if (goal.t === "w") { ctx.strokeStyle = GREEN; ctx.lineWidth = S.red ? 4.2 : 3; ctx.shadowColor = glow; ctx.shadowBlur = 6; ctx.beginPath(); traceFolk(goal.i, S.red ? 19 : 17); ctx.stroke(); }
  proj(h[0], h[1], h[2]);
  if (onScreen(0) && P.c > 0) {
    if (goal.t !== "c" && goal.t !== "h" && goal.t !== "w") {
      ctx.strokeStyle = GREEN; ctx.lineWidth = S.red ? 3.2 : 2.4; ctx.shadowColor = glow; ctx.shadowBlur = 6;
      ring(now, P.x, P.y, S.red ? 19 : 17);
    }
  } else {
    // arrow toward the object, relative to the way the phone is facing
    const a = h[0] * R[0] + h[1] * R[1] + h[2] * R[2], b = h[0] * U[0] + h[1] * U[1] + h[2] * U[2];
    const ang = Math.atan2(-b, a), rad = Math.max(40, Math.min(W, H) * 0.32);
    const ax = cx + Math.cos(ang) * rad, ay = cy + Math.sin(ang) * rad;
    ctx.translate(ax, ay); ctx.rotate(ang);
    ctx.fillStyle = GREEN; ctx.strokeStyle = "rgba(6,10,20,0.8)"; ctx.lineWidth = S.red ? 3 : 2; ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 5;
    ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-4, -17); ctx.lineTo(-4, -6); ctx.lineTo(-24, -6); ctx.lineTo(-24, 6); ctx.lineTo(-4, 6); ctx.lineTo(-4, 17); ctx.closePath();
    ctx.stroke(); ctx.fill();
  }
  ctx.restore();
}
function setGoal(g, near) { endCheck(); if (g && !lasts(g)) endAges(); goal = g; walk = back = null; endTrail(); if (g) { $("notice").hidden = true; pinned = { t: g.t, i: g.i }; } dirty = true; updateCard(true); if (g) turnTo(g, near); }
// In Drag mode the map turns to an object chosen in a list. fly: the turn under way. zoomed: the zoom from before the map zoomed in by itself.
// lock: the object that stays in the middle while time moves, as long as the map is zoomed in on it
let fly = null, zoomed = null, lock = null;
const byHand = () => V.mode === "drag" || !gotOri;
const still = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: true };
// near: the zoom to use, for a close-up. Otherwise the zoom stays about as it is, unless the object only shows closer in
// The whole Moon goes between the label at the top and the card, as large as fits. lift: how far above the crosshair that is
let lift = 0;
function moonRoom() {
  const box = (id) => { const e = $(id); return e.hidden ? null : e.getBoundingClientRect(); }, a = barEnd + 56, c = Math.min(...["card", "checkBox", "timeBar"].map((id) => (box(id) || { top: H - 20 }).top));
  lift = cy - (a + c) / 2 + 3; return Math.max(60, Math.min((c - a) / 2 - 11, W / 2 - 68));
}
// the zoom at which the Moon or a planet, with its rings, fills that room
const nearFov = (i) => { const n = bod[i].n; return Math.min(W, H) * WIKI[n].r * (n === "Saturn" ? RING_OUT : 1) / (bod[i].dist * AU_KM) / D / moonRoom(); };
// a cluster: its main part fills the room, but not closer in than its stars bear
const swarmFov = (q) => Math.min(20, Math.max(q.ball ? 0.45 : 0.6, Math.min(W, H) * (/^NGC 8[68][94]$/.test(q.id) ? 38 : q.main) / 60 / moonRoom())); // both halves of the Double Cluster
// a constellation, as far as its lines reach. Its name can stand off the middle of them, so the map turns to that middle
const conSpan = (i) => { const eq = era.on ? era.l : lEq, ends = [...segCon.keys()].filter((k) => segCon[k] === i).flatMap((k) => [2 * k, 2 * k + 1]); return ends.length ? extent(ends, eq) : null; };
const conFov = (i) => { const s = conSpan(i); return s && Math.max(30, Math.min(110, 4 * Math.atan(Math.min(W, H) / 2 * Math.tan((s.half + 1) * D / 2) / moonRoom()) / D)); };
const shapeFov = (s) => Math.max(s.one ? 40 : 12, Math.min(90, Math.min(W, H) * (s.half + 1) / moonRoom()));
// what has a photo: the object fills the room, but not closer in than the photo is sharp
const photoFov = (q) => Math.min(40, Math.max(0.04, Math.min(W, H) * Math.max(q.r * 1.08 / moonRoom(), q.p.grain / 2) / 60));
const hasNear = (o) => !!o && ((S.photos && photoOf.has(o.t + o.i)) || (!!swarm(o) && !swarm(o).hollow)), objFov = (o) => (S.photos && photoOf.has(o.t + o.i) ? photoFov(photoOf.get(o.t + o.i)) : swarmFov(swarm(o)));
const isNear = (o) => hasNear(o) ? !trail && V.fov < 2.2 * objFov(o) && !!findCand(o) : !!o && (o.t === "b" || o.t === "o") && hostOf(o).i > 0 && bod[hostOf(o).i].disc > DISC && !!findCand(hostOf(o));
function aim(o, fov) { const s = o.t === "c" && conSpan(o.i), a = altaz(s ? horOf(...s.mid) : goalH(o)); return { az: a.az, alt: Math.max(-89, Math.min(89, a.alt - (o.t === "p" && trail ? trail.lift : lift) * fov / Math.min(W, H))) }; }
function turnTo(g, near) {
  const h = goalH(g); if (!h || !byHand()) return;
  if (g.t === "o") { // a place on a planet: the whole planet, or closer in when it is small
    const f = lands[g.i], i = f.k, small = !landAway(g) && !f.ring && !f.belt && f.wide && f.wide / WIKI[f.p].r < 0.1; near = nearFov(i); if (small) near /= 3; else g = landHost(g.i); if (small) lift = 0;
  } else if (g.t === "p") near = trail ? trailFov() : check ? checkFov() : loopFov();
  else { lift = 0; if (!near) near = g.t === "b" && g.i ? nearFov(g.i) : hasNear(g) ? objFov(g) : g.t === "a" ? 75 : g.t === "h" ? shapeFov(shapes[g.i]) : g.t === "w" ? shapeFov(folk[g.i]) : g.t === "c" ? conFov(g.i) : 0; }
  const was = Math.max(g.t === "c" ? 55 : 30, Math.min(75, zoomed || V.fov)), mag = g.t === "m" ? MES[g.i][3] : g.t === "d" && DS[g.i][2] !== "BH" ? dMag(DS[g.i]) : 0;
  const shows = g.t === "c" ? 110 : g.t === "n" ? 0.5 : g.t === "l" ? (LUNA[g.i][5] > 250 ? 0.6 : 0.3) : g.t === "o" ? near : g.t === "k" && !cometShown(minors[g.i]) ? 25 : mag ? 66 / Math.pow(2, (mag - 3 - skyHere().star) / 1.4) : 90; // see dsoLimit
  const fov = Math.max(near ? 0 : 0.3, Math.min(near || was, shows)), to = aim(g, fov);
  zoomed = fov < was ? was : null; lock = { t: g.t, i: g.i };
  fly = { t0: 0, az: V.az, alt: V.alt, fov: V.fov, dAz: wrap180(to.az - V.az), dAlt: to.alt - V.alt, z: Math.log(fov / V.fov) }; fly.deep = Math.abs(fly.z) > 5;
  if (still.matches) stepFly(Infinity);
}
function stepFly(now) { // once a frame. The map arrives before the zoom does, so the object doesn't slip out of view
  if (!fly) return; if (!byHand()) { fly = null; return; }
  if (!fly.t0) fly.t0 = now; const x = still.matches ? 1 : Math.min(1, (now - fly.t0) / (fly.deep ? 1600 : 700)), ease = (p) => 1 - Math.pow(1 - Math.min(1, p), 3), turn = ease(x * (fly.deep ? 2 : 1.4)), y = fly.deep && fly.z < 0 ? Math.max(0, (x - 0.2) / 0.8) : x;
  V.az = (fly.az + fly.dAz * turn + 720) % 360; V.alt = fly.alt + fly.dAlt * turn; V.fov = fly.fov * Math.exp(fly.z * y * y * (3 - 2 * y));
  dirty = true; if (x === 1) { fly = null; keepLock(); } // the sky may have moved on the way
}
function keepLock() { // after the sky has moved
  if (!lock || fly || !byHand() || V.fov >= 20 || !goalH(lock)) return;
  const to = aim(lock, V.fov); V.az = to.az; V.alt = to.alt;
}
$("guideStop").onclick = () => { endCheck(); goal = walk = null; endTrail(); dirty = true; updateCard(true); };
// the button on the card: up close, and back to the sky. From Point mode it goes to Drag mode for the close-up and back again
let fromPoint = false;
$("nearBtn").onclick = () => {
  const o = cardObj(); if (!o) return; const b = hasNear(o) ? { t: o.t, i: o.i } : hostOf(o);
  if (isNear(o)) { if (fromPoint) { const cam = fromPoint === "cam"; return enterPoint().then(() => { if (cam && V.mode === "point") startCam(); }); } pinned = b; turnTo(b, 60); }
  else { const p = !byHand() && (camOn ? "cam" : true); if (p) setMode("drag"); fromPoint = p; setGoal({ t: o.t, i: o.i }); }
  dirty = true; updateCard(true);
};
$("goBtn").onclick = () => { const o = cardObj(); if (o) setGoal({ t: o.t, i: o.i }); };

/* ---------- find it by ear ---------- */
// In Point mode beeps lead to the object, for eyes that stay on the sky: the closer the phone points to it, the faster and higher they are. On it, two
// rising notes and then silence, until the phone turns away again. With headphones they come from the side on which it is
const ear = { ctx: null, next: 0, on: false, idle: 0 }, EAR_HIT = 2.5; // on: the phone points at it, within this many degrees
const listens = () => !!S.sound && !!goal && !byHand() && !document.hidden;
function wakeEar() { // browsers let a page make sound only after a tap; "playback" is heard on an iPhone set to silent, too
  const C = window.AudioContext || window.webkitAudioContext; if (!S.sound || !C) return;
  try { if (!ear.ctx) ear.ctx = new C(); earSession("playback"); if (ear.ctx.state !== "running") ear.ctx.resume().catch(() => {}); } catch (e) { /* no sound on this phone */ }
}
function earSession(type) { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) { /* older than iOS 17: the silent switch counts */ } }
function beep(freq, at, long, side) {
  const c = ear.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at, pan = c.createStereoPanner && c.createStereoPanner();
  o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.35, t + 0.008); g.gain.setValueAtTime(0.35, t + long - 0.03); g.gain.linearRampToValueAtTime(0, t + long);
  o.connect(g); if (pan) { pan.pan.value = side; g.connect(pan).connect(c.destination); } else g.connect(c.destination);
  o.start(t); o.stop(t + long + 0.01);
}
function stepEar(now) { // once a frame
  const c = ear.ctx; if (!c) return;
  const h = listens() && goalH(trail ? trail.stops[trail.at] : goal);
  if (!h) { ear.on = false; ear.next = 0; if (!ear.idle) ear.idle = now; else if (now - ear.idle > 3000 && c.state === "running") { c.suspend(); earSession("auto"); } return; } // music may play on
  ear.idle = 0; if (c.state !== "running") { wakeEar(); return; }
  const v = norm(h), off = apart(v, F), hit = EAR_HIT * (trail ? 0.6 : 1);
  if (ear.on ? off < hit * 1.5 : off < hit) { if (!ear.on) { ear.on = true; beep(880, 0, 0.12, 0); beep(1320, 0.13, 0.3, 0); } return; }
  if (ear.on) { ear.on = false; ear.next = 0; } if (now < ear.next) return;
  const far = Math.pow(Math.min(1, (off - hit) / 70), 0.7); ear.next = now + 130 + 1000 * far;
  beep(880 * Math.pow(0.5, far), 0, 0.07, Math.max(-1, Math.min(1, 1.5 * dot(v, R))));
}
function setSound(on) { S.sound = on; save(); if (on) wakeEar(); ear.on = false; dirty = true; }
$("guideEar").onclick = () => setSound(!S.sound);
document.addEventListener("click", () => { if (S.sound && (!ear.ctx || ear.ctx.state !== "running") && !byHand()) wakeEar(); }, true);

/* ---------- paths: from a star that is easy to find to a faint object, in steps that fit in the view of binoculars ---------- */
const FIELD = 6.5; // how wide 10×50 binoculars see, in degrees
const apart = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) / D;
const starH = (i) => [sH[i * 3], sH[i * 3 + 1], sH[i * 3 + 2]];
let trail = null, trailFor = null; // trail: { stops, at, open, lift }, the path under way. stops: { t, i, d }, the last one is the object; d: degrees from the stop before. open: the card is shown in full. lift: like the one above
function pathTo(o) {
  const h = goalH(o); if (!h) return null;
  const to = norm(h), up = (v, alt) => to[2] < 0.03 || v[2] > Math.sin(alt * D), eye = skyHere().star, near = [];
  for (let i = 0; i < NS && st[i * 4 + 2] <= 5.6; i++) { const v = starH(i), d = apart(v, to); if (d < 32 && up(v, 1) && !(o.t === "s" && o.i === i)) near.push({ i, v, d, mag: st[i * 4 + 2], c: Infinity, from: null, done: false }); }
  for (const s of near) { // a step to a faint star costs more, and so does one with others like it around, or without a name
    let like = 0; for (const q of near) { if (q.mag > s.mag + 0.6) break; const d = q === s ? 0 : apart(q.v, s.v); if (d > 0.12 && d < 1.3) like++; }
    s.cost = 1 + 0.45 * Math.max(0, s.mag - 2.2) + 0.5 * Math.min(3, like) + (NAMES[s.i] ? 0 : 0.6);
    if (s.mag < Math.min(4, eye - 0.1) && up(s.v, 6)) s.c = 1.3 * Math.max(0, s.mag - 1.5) + 4 * Math.max(0, s.mag - Math.min(3.5, eye - 0.8)); // the first star has to stand out to the eye
  }
  for (const reach of [5.2, FIELD - 0.4]) {
    const open = near.map((s) => ({ ...s })); let best = null;
    for (;;) { // the cheapest way, star by star
      const q = open.reduce((a, s) => (!s.done && s.c < (a ? a.c : Infinity) ? s : a), null); if (!q || (best && q.c >= best.c)) break; q.done = true;
      if (q.d <= reach) { const c = q.c + (q.d / 2.2) ** 2; if (!best || c < best.c) best = { c, q }; }
      for (const s of open) { if (s.done) continue; const d = apart(s.v, q.v), c = q.c + s.cost + 0.05 * d * d; if (d <= reach && c < s.c) { s.c = c; s.from = q; } }
    }
    if (!best) continue; if (!best.q.from && best.q.d < 0.3) return null; // the star is in the object
    const stops = [{ t: o.t, i: o.i, d: best.q.d }]; for (let q = best.q; q; q = q.from) stops.unshift({ t: "s", i: q.i, d: q.from ? apart(q.v, q.from.v) : 0 });
    return stops;
  }
  return null;
}
// a path is offered for what binoculars or a telescope show and the eye doesn't, or only as a smudge
function pathFor(g) {
  if (!g || era.on || !"mdbks".includes(g.t) || (g.t === "d" && DS[g.i][2] === "BH")) return null;
  const mag = magOf(g); if (mag > 12.5 || !(gearFor(g) || (mag >= 3 && "md".includes(g.t)))) return null;
  const h = goalH(g); if (!h || h[2] < 0) return null;
  const key = [g.t, g.i, S.sky, S.lat, S.lon, Math.floor(skyMs() / 9e5)].join(); if (!trailFor || trailFor.key !== key) trailFor = { key, stops: pathTo(g) };
  return trailFor.stops;
}
const legFrom = () => (trail.at ? goalH(trail.stops[trail.at - 1]) : null);
function trailH() { // what the map turns to: the start and the object, later the middle of the step
  const n = trail.stops.length, a = trail.at ? legFrom() : goalH(trail.stops[n - 1]), b = goalH(trail.stops[trail.at]); return a && b && norm([0, 1, 2].map((k) => norm(a)[k] + norm(b)[k]));
}
function trailRoom() { // half of the free space: between the buttons at the sides, or below them where that is larger
  const r = moonRoom() * 0.85, y = Math.max(...[...document.querySelectorAll(".zoom")].map((e) => e.getBoundingClientRect().bottom)), c = Math.min(...["card", "timeBar"].filter((id) => !$(id).hidden).map((id) => $(id).getBoundingClientRect().top), H - 16);
  const below = Math.min((c - y) / 2 - 8, W / 2 - 24, 200), fits = below >= r * 0.85; trail.lift = fits ? cy - (y + c) / 2 : lift; return fits ? below : r;
}
function trailFov() {
  const room = trailRoom(); if (trail.at) return Math.min(W, H) * FIELD / 2 / room;
  return Math.max(35, Math.min(75, apart(norm(goalH(trail.stops[0])), norm(goalH(goal))) * 0.7 * Math.min(W, H) / room));
}
function labelTrail(place, boxes, named) { // the names stand where they cover neither the line nor each other
  const pts = trail.stops.map((o) => { const h = norm(goalH(o) || [0, 0, -1]); proj(h[0], h[1], h[2]); return P.c > 0 && { x: P.x, y: P.y, on: onScreen(0) }; }), line = [];
  for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k]; if (a && b) for (let f = 0; f <= 1; f += 0.05) line.push([a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f]); }
  for (const c of cands) if (c.t === "b" && bod[c.i].px > 6) { const r = bod[c.i].px; boxes.push([c.x - r, c.y - r, r * 2, r * 2]); }
  ctx.font = "600 13px " + uiFont;
  for (const k of new Set([trail.at, pts.length - 1, ...pts.keys()])) {
    const o = trail.stops[k], q = pts[k], txt = o.t === "s" ? (NAMES[o.i] || []).find(Boolean) : goalName(o); if (!q || !q.on || !txt) continue;
    const w = ctx.measureText(txt).width, r = k === trail.at ? ringR(o, 17) + 9 : 11, at = [[r, 4], [-r - w, 4], [-w / 2, -r - 1], [-w / 2, r + 10], [r - 3, -r + 3], [r - 3, r + 6], [3 - r - w, -r + 3], [3 - r - w, r + 6]].map(([dx, dy]) => [q.x + dx, q.y + dy]).filter(([x]) => x > 8 && x + w < W - 8);
    const covers = ([x, y]) => line.filter((p) => p[0] > x - 4 && p[0] < x + w + 4 && p[1] > y - 14 && p[1] < y + 5).length + pts.filter((p, m) => { const e = m === trail.at ? 20 : 8; return p && m !== k && p.x > x - e && p.x < x + w + e && p.y > y - 11 - e && p.y < y + 2 + e; }).length * 4;
    for (const [c, x, y] of at.map((a) => [covers(a), ...a]).sort((a, b) => a[0] - b[0])) if ((c < 4 || k === trail.at) && place(txt, x, y, "600 13px " + uiFont, "#e6fbe9")) { named.add(txt); break; }
  }
  for (const q of pts) if (q) boxes.push([q.x - 7, q.y - 7, 14, 14]);
}
function trailTo(at) { trail.at = at; trail.open = false; pinned = { t: goal.t, i: goal.i }; showCard(); pointZoom(); dirty = true; turnTo({ t: "p", i: at }); }
function pointZoom() { // in Point mode the steps are looked at closer in; was: the zoom from before
  if (byHand() || camOn) return;
  if (trail.at && !trail.was) { trail.was = V.fov; V.fov = Math.min(V.fov, 26); } else if (!trail.at && trail.was) { V.fov = trail.was; trail.was = 0; }
}
function endTrail() {
  if (!trail) return; const { was } = trail; trail = null; showCard();
  if (was && camOn) fovBeforeCam = was; else if (was && !byHand()) V.fov = was;
}
function keepTrail() { // a comet or a planet moves on when the date changes
  const n = trail.stops.length; if (n < 2 || !"bk".includes(goal.t)) return; const h = goalH(goal); if (!h || Math.abs(apart(norm(h), starH(trail.stops[n - 2].i)) - trail.stops[n - 1].d) < 0.7) return;
  const stops = pathTo(goal); if (!stops) return endTrail(); trail.stops = stops; trail.at = Math.min(trail.at, stops.length - 1);
}
function drawTrail(col) {
  const R1 = FIELD / 2 * D, min = camOn ? 0.12 : 0.05, at = (h) => { proj(h[0], h[1], h[2]); return P.c > min ? { x: P.x, y: P.y } : null; }, pts = trail.stops.map((s) => { const h = goalH(s); return h && at(norm(h)); });
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineCap = "round";
  for (let k = 1; k < pts.length; k++) {
    const a = pts[k - 1], b = pts[k], now = k === trail.at; if (!a || !b) continue;
    const L = Math.hypot(b.x - a.x, b.y - a.y), ga = k - 1 === trail.at ? 22 : 8, gb = now ? 22 : 8; if (L < ga + gb + 3) continue;
    const ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
    ctx.globalAlpha = now ? 0.95 : 0.6; ctx.lineWidth = now ? 2.4 : 1.6; ctx.setLineDash(now ? [] : [2, 6]);
    ctx.beginPath(); ctx.moveTo(a.x + ux * ga, a.y + uy * ga); ctx.lineTo(b.x - ux * gb, b.y - uy * gb); ctx.stroke();
  }
  ctx.setLineDash([]); ctx.globalAlpha = 0.7; ctx.lineWidth = 1.4;
  pts.forEach((p, k) => { if (p && k !== trail.at) { ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); ctx.stroke(); } });
  // the view of the binoculars
  if (R1 * sc < 24) return ctx.restore(); // too far out to tell it from the ring
  const c = trail.at ? trailH() : norm(goalH(trail.stops[0])), [u, v] = sideways(c); let on = false; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let k = 0; k <= 60; k++) { const w = k / 30 * Math.PI, p = at([0, 1, 2].map((j) => c[j] * Math.cos(R1) + (u[j] * Math.cos(w) + v[j] * Math.sin(w)) * Math.sin(R1))); if (p && on) ctx.lineTo(p.x, p.y); else if (p) ctx.moveTo(p.x, p.y); on = !!p; }
  ctx.stroke(); ctx.restore();
}
$("guidePath").onclick = () => { const stops = goal && pathFor(goal); if (!stops) return; trail = { stops, at: 0, open: false, lift: 0 }; trailTo(0); };
$("guideBack").onclick = () => { if (trail && trail.at) trailTo(trail.at - 1); };

/* ---------- check my sky: which stars someone sees says how dark it is there ---------- */
// One question for each step between two kinds of sky, about a star of that brightness. A practised eye reaches almost a magnitude deeper than
// what most people notice; these are for the latter. Whoever doesn't see a star is asked about a second one before the answer counts
const CHECK = [[4.2, "city"], [5.2, "suburb"], [5.8, "country"]];
let check = null; // { step, i: the star, from: the bright star to start from, mag: its brightness, tried, missed, was }
const checking = () => !$("checkBox").hidden;
const glareAt = () => bod.filter((b, k) => k && b.h[2] > 0 && b.mag < 1).map((b) => norm(b.h));
function checkStar(mag, tried, from) {
  const glare = glareAt(), thin = (v) => 0.2 * (1 / v[2] - 1); // the air dims what stands low
  for (const [low, far] of [[45, 9], [30, 12], [20, 16]]) {
    const near = [], bright = []; let best = null;
    for (let i = 0; i < NS && st[i * 4 + 2] <= mag + 0.8; i++) { const v = starH(i); if (v[2] > Math.sin((low - 10) * D)) { near.push({ i, v, mag: magNow(i) }); if (st[i * 4 + 2] < 2.8 && NAMES[i] && NAMES[i][0]) bright.push({ i, v, mag: st[i * 4 + 2] }); } }
    for (const s of near) {
      const off = Math.abs(s.mag + thin(s.v) - mag), [, , , , , , , , , lo, hi] = SINFO[s.i] || []; if (off > 0.2 || s.v[2] < Math.sin(low * D) || tried.includes(s.i) || lo - hi > 0.3) continue;
      const start = bright.map((b) => ({ b, d: apart(b.v, s.v) })).filter((q) => q.d > 3 && q.d < far).sort((a, b) => a.d + a.b.mag * 2 - b.d - b.b.mag * 2)[0]; if (!start) continue;
      const c = off * 4 + start.d * 0.35 + start.b.mag * 0.5 + thin(s.v) * 12 + (from != null && start.b.i !== from ? 1.2 : 0); if (best && c >= best.c) continue;
      // nothing beside it to mix it up with: no star like it, no crowd of stars, no cluster, no planet
      if (near.some((q) => q !== s && q.mag < s.mag + 0.6 && dot(q.v, s.v) > Math.cos(0.9 * D)) || near.filter((q) => q.mag < s.mag + 0.4 && dot(q.v, s.v) > Math.cos(2.5 * D)).length > 5 || MES.some((m, k) => m[3] < 7 && dot([mH[k * 3], mH[k * 3 + 1], mH[k * 3 + 2]], s.v) > Math.cos(1.6 * D)) || glare.some((g) => dot(g, s.v) > Math.cos(8 * D))) continue;
      best = { c, i: s.i, from: start.b.i };
    }
    if (best) return best;
  }
  return null;
}
// the next moment dark enough for it: deep twilight over and no bright Moon up. Null if there is none within a month
function checkFrom() {
  const now = Date.now();
  for (let d = 0, t0 = noonBefore(now); d < 31; d++, t0 = noonBefore(t0 + 1.5 * 864e5)) {
    const sky = nightSky(t0), r = sky.pick((k) => sky.t(k) >= now - STEP && sky.sun[k] < -14 && !(sky.lit > 0.3 && sky.moon[k] > 0), () => 0); if (r) return sky.t(r.first);
  }
  return null;
}
function startCheck() {
  endAges();
  const at = checkFrom(), now = Date.now(); if (at === null) return toast("The nights are too light now.");
  if (at > now) return toast(`Too bright now. Try it from ${noonBefore(at) === noonBefore(now) ? "" : fmtTime(at, { weekday: "short", day: "numeric", month: "short" }) + ", "}${hm(at)}.`);
  if (T !== null) { T = null; updateSky(); fmtClock(); }
  openTimeBar(false); endCheck(); endTrail(); closeS("viewScrim"); check = { step: -1, tried: [], missed: false, was: byHand() || camOn ? 0 : V.fov }; if (check.was) V.fov = Math.min(V.fov, 32);
  askStar(true);
}
function askStar(on) { // on: to the next kind of sky; else another star like the last one
  if (on) { check.step++; check.missed = false; } if (check.step === CHECK.length) return endCheck("dark");
  const s = checkStar(CHECK[check.step][0], check.tried, check.from); if (!s) return check.missed ? endCheck(CHECK[check.step][1]) : askStar(true);
  Object.assign(check, { i: s.i, from: s.from, mag: Math.max(st[s.i * 4 + 2], st[s.from * 4 + 2]) }); check.tried.push(s.i);
  goal = { t: "s", i: s.i }; pinned = { ...goal }; walk = back = null; $("notice").hidden = true;
  $("checkTxt").textContent = "Do you see this star?"; $("checkNo").hidden = false; $("checkYes").textContent = "Yes"; $("checkBox").hidden = false; showCard(); dirty = true; turnTo({ t: "p", i: check.step });
}
function endCheck(sky) { // sky: what came out; without it the check was left, and nothing changes
  if (check) { if (check.was && !byHand() && !camOn) V.fov = check.was; check = null; goal = pinned = null; dirty = true; } else if (sky || !checking()) return;
  if (sky) { setSky(sky); $("checkTxt").textContent = "Your sky: " + cap(sky); $("checkNo").hidden = true; $("checkYes").textContent = "Done"; } else { $("checkBox").hidden = true; showCard(); }
}
$("checkBtn").onclick = startCheck;
$("checkYes").onclick = () => (check ? askStar(true) : endCheck());
$("checkNo").onclick = () => { if (check.missed) return endCheck(CHECK[check.step][1]); check.missed = true; askStar(false); };
const checkH = () => norm([0, 1, 2].map((k) => starH(check.i)[k] + starH(check.from)[k]));
const checkFov = () => Math.max(20, Math.min(W, H) * (apart(starH(check.i), starH(check.from)) / 2 + 1) / moonRoom());
function drawHop(col) { // the way from the bright star to the one asked about
  const at = (h) => { proj(h[0], h[1], h[2]); return P.c > (camOn ? 0.12 : 0.05) && { x: P.x, y: P.y }; }, a = at(starH(check.from)), b = at(starH(check.i)); if (!a || !b) return;
  const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L; if (L < 40) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.7; ctx.setLineDash([2, 6]); ctx.beginPath(); ctx.moveTo(a.x + ux * 9, a.y + uy * 9); ctx.lineTo(b.x - ux * 22, b.y - uy * 22); ctx.stroke(); ctx.restore();
}

/* ---------- a planet's loop: its way among the stars over months. Around the time when Earth overtakes it, it turns back for a while ---------- */
// from how many days before the displayed one to how many after, and the days from point to point
const LOOP = { Mercury: [-20, 100, 1], Venus: [-30, 150, 2], Mars: [-60, 300, 2], comet: [-60, 120, 1], far: [-90, 400, 3] };
const moves = (o) => !!o && ((o.t === "b" && o.i > 1) || (o.t === "k" && !!minors[o.i].h));
const loopOf = () => { const o = pinned || goal; return S.loops && !trail && !check && !era.on && moves(o) ? o : null; }, loopSeen = () => { const o = loopOf(); return o && !(o.t === "b" && WIKI[bod[o.i].n].r / (bod[o.i].dist * AU_KM) * sc > DISC) ? o : null; }; // not in a close-up
let loopNow = { key: "" };
function loopPath(o) { // { pts: [{ v, at, back }], months, turns, mid, wide }: directions among the stars (equatorial, J2000)
  const day = Math.floor(skyMs() / 864e5), key = [o.t, o.i, day].join(); if (loopNow.key === key) return loopNow;
  const DAY = 864e5, el = o.t === "k" && minors[o.i].el, [a, b, step] = LOOP[el ? el.comet && "comet" : bod[o.i].n] || LOOP.far, t0 = (day + 0.5) * DAY, e = 23.4393 * D;
  const at = (ms) => { const t = timeAt(ms); if (el) return norm(minorGeo(el, t)[1]); const v = A.GeoVector(bod[o.i].n, t, true); return norm([v.x, v.y, v.z]); };
  const lon = (v) => Math.atan2(v[1] * Math.cos(e) + v[2] * Math.sin(e), v[0]) / D, goes = (ms) => wrap180(lon(at(ms + DAY / 4)) - lon(at(ms - DAY / 4))), pts = [], turns = [], months = [];
  for (let d = a; d <= b; d += step) pts.push({ v: at(t0 + d * DAY), at: t0 + d * DAY });
  pts.forEach((p, k) => { const [q, r] = [pts[Math.max(0, k - 1)], pts[Math.min(pts.length - 1, k + 1)]]; p.back = wrap180(lon(r.v) - lon(q.v)) < 0; });
  if (!(el && el.comet)) for (let k = 2; k < pts.length - 1; k++) if (pts[k].back !== pts[k - 1].back) {
    let x = pts[k - 2].at, y = pts[k + 1].at; const from = goes(x) < 0; if (from === goes(y) < 0) continue; while (y - x > DAY / 20) { const m = (x + y) / 2; if (goes(m) < 0 === from) x = m; else y = m; } turns.push({ v: at(x), at: x });
  }
  for (let w = new Date(utcToWall(pts[0].at)), y = w.getUTCFullYear(), m = w.getUTCMonth() + 1; ; m++) {
    const wall = Date.UTC(y, m, 1), ms = wallToUtc(wall); if (ms > pts[pts.length - 1].at) break;
    months.push({ v: at(ms), at: ms, txt: new Date(wall).toLocaleDateString(LANG, { timeZone: "UTC", month: "short", ...(new Date(wall).getUTCMonth() ? {} : { year: "numeric" }) }) });
  }
  // what the map zooms to: the displayed day and the next turning back, with six weeks on either side. The smallest circle around that:
  // from the middle towards the farthest point, in ever smaller steps
  const now = skyMs(), wk = 42 * DAY, i = pts.findIndex((p) => p.back && p.at > now), end = i < 0 ? 0 : (pts.find((p, k) => k > i && !p.back) || pts[pts.length - 1]).at, begin = i < 0 ? 0 : (pts.slice(0, i).reverse().find((p) => !p.back) || pts[0]).at;
  const seen = pts.filter((p) => Math.abs(p.at - now) < (i < 0 ? wk : 2 * DAY * step) || (i >= 0 && p.at > begin - wk && p.at < end + wk));
  let mid = norm(seen.reduce((s, p) => s.map((x, i) => x + p.v[i]), [0, 0, 0])), wide = 0;
  for (let k = 2; k < 60; k++) { const f = seen.reduce((q, p) => (dot(p.v, mid) < dot(q.v, mid) ? p : q)); mid = norm(mid.map((x, i) => x + (f.v[i] - x) / k)); }
  for (const p of seen) wide = Math.max(wide, apart(p.v, mid)); if (wide > 50) mid = at(skyMs()); // too long for one view: around the planet
  return (loopNow = { key, pts, turns, months, mid, wide });
}
const loopH = () => { const o = loopOf(); return o && horOf(...loopPath(o).mid); };
const loopFov = () => Math.max(3, Math.min(100, Math.min(W, H) * loopPath(loopOf()).wide / moonRoom()));
function drawLoop() {
  const o = loopSeen(); if (!o) return null;
  const q = loopPath(o), now = skyMs(), min = camOn ? 0.12 : 0.05, at = (v) => { const h = horOf(v[0], v[1], v[2]); proj(h[0], h[1], h[2]); return P.c > min ? { x: P.x, y: P.y } : null; }, line = q.pts.map((p) => at(p.v)), col = o.t === "b" ? bod[o.i].c : minors[o.i].el.comet ? "#a8eedc" : "#c4b2f0";
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineCap = "round";
  for (let k = 1; k < line.length; k++) { // past days faint, the way back heavier
    const a = line[k - 1], b = line[k], p = q.pts[k]; if (!a || !b) continue;
    ctx.globalAlpha = p.at <= now ? 0.35 : p.back ? 0.95 : 0.65; ctx.lineWidth = p.back ? 2.6 : 1.5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  const spots = [...q.turns.map((t) => ({ ...t, turn: true })), ...q.months].map((m) => ({ ...m, p: at(m.v) })).filter((m) => m.p);
  for (const m of spots) { ctx.globalAlpha = m.at < now ? 0.5 : 1; ctx.beginPath(); ctx.arc(m.p.x, m.p.y, m.turn ? 4 : 2.2, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); return { line: line.filter(Boolean), spots };
}
function labelLoop(place, { line, spots }) { // the dates stand where they don't cover the path; months only as many as fit
  const done = [], ring = goal && goalH(goal); let own = null; if (ring) { proj(ring[0], ring[1], ring[2]); own = { x: P.x, y: P.y }; }
  for (const { p, turn, at, txt } of spots) {
    if (p.x < 0 || p.x > W || p.y < 0 || p.y > H || (!turn && done.some((d) => Math.hypot(d.x - p.x, d.y - p.y) < 30))) continue;
    const s = turn ? "Turns " + fmtTime(at, { day: "numeric", month: "short" }) : txt; ctx.font = (turn ? "600 13px " : "500 12px ") + uiFont;
    const w = ctx.measureText(s).width, spot = [[9, 4], [-9 - w, 4], [-w / 2, -9], [-w / 2, 19], [7, -8], [7, 16], [-7 - w, -8], [-7 - w, 16], ...(turn ? [[24, 4], [-24 - w, 4], [-w / 2, -26], [-w / 2, 36]] : [])].map(([x, y]) => [p.x + x, p.y + y]).filter(([x]) => x > 6 && x + w < W - 6);
    const covers = ([x, y]) => line.filter((q) => q.x > x - 3 && q.x < x + w + 3 && q.y > y - 12 && q.y < y + 4).length + (own && own.x > x - 24 && own.x < x + w + 24 && own.y > y - 34 && own.y < y + 27 ? 40 : 0);
    for (const [c, x, y] of spot.map((q) => [covers(q), ...q]).sort((a, b) => a[0] - b[0])) if ((!c || turn) && place(s, x, y, ctx.font, turn ? "#ffffff" : "rgba(233,237,246,0.85)")) { done.push(p); break; }
  }
}
$("loopBtn").onclick = () => { const o = pinned || target; if (!moves(o)) return; const on = !loopSeen(); endTrail(); S.loops = on; save(); pinned = { t: o.t, i: o.i }; dirty = true; updateCard(true); if (loopOf()) turnTo({ t: "p", i: -1 }); };

/* ---------- photo: fetched from Wikipedia when the photo button is tapped ---------- */
const MINOR_WIKI = { Ceres: "Ceres (dwarf planet)", Vesta: "4 Vesta", Pallas: "2 Pallas", Juno: "3 Juno", Hygiea: "10 Hygiea", Eris: "Eris (dwarf planet)",
  Orcus: "Orcus (dwarf planet)", Gonggong: "Gonggong (dwarf planet)", Sedna: "Sedna (dwarf planet)" };
function photoTitles(o) {
  if (!o) return null;
  const uniq = (a) => a.filter((x, i) => x && a.indexOf(x) === i);
  switch (o.t) {
    case "b": { const n = bod[o.i].n; return [n === "Mercury" ? "Mercury (planet)" : n]; }
    case "n": { const n = MOONS[o.i].n; return [n + " (moon)", n]; }
    case "o": return [lands[o.i].page];
    case "l": { const f = LUNA[o.i]; return f[2] === "Crater" ? [f[0] + " (lunar crater)", f[0] + " (crater)"] : [f[1] || f[0]]; }
    case "k": { const n = minors[o.i].el[0]; return minors[o.i].el.comet ? uniq([n.replace(/-/g, "–"), n, /^\d+P\//.test(n) ? "Comet " + n.replace(/^\d+P\//, "").replace(/-/g, "–") : n.replace(/ \(.*/, "")]) : [MINOR_WIKI[n] || n]; }
    case "m": { const m = MES[o.i]; return uniq(["Messier " + m[0].slice(1), m[1]]); }
    // catalogue number first: names like "Eyes" or "Guitar" lead to unrelated articles
    case "d": { const d = DS[o.i], num = /^(NGC|IC) /.test(d[0]) ? d[0] : ""; return uniq([num, d[14] ? "Caldwell " + d[14] : "", d[1], d[0]]); }
    case "f": return [DF[o.i].name];
    case "z": return ["International Space Station"];
    case "a": return ["Aurora"];
  }
  return null; // stars and constellations have no photo button
}
const PHOTOS = new Map(); // titles -> { src, big, title, page } | false (no photo)
async function fetchPhoto(titles) {
  for (const t of titles) {
    let j;
    try {
      const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(t.replace(/ /g, "_")));
      if (r.status === 404) continue;
      if (!r.ok) return "net";
      j = await r.json();
    } catch (e) { return "net"; }
    if (!j || j.type === "disambiguation" || /^Lists? of /.test(j.title)) continue; // minor NGC numbers redirect to a list with someone else's picture
    const th = j.thumbnail || j.originalimage; if (!th) continue;
    const big = j.originalimage && j.originalimage.width >= 500 && /\/\d+px-/.test(th.source) ? th.source.replace(/\/\d+px-/, "/500px-") : th.source;
    return { src: th.source, big, title: j.title || t, page: (j.content_urls && j.content_urls.desktop && j.content_urls.desktop.page) || "https://en.wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_")) };
  }
  return false;
}
let photoSeq = 0;
$("photoBtn").onclick = async () => {
  const o = pinned || target, c = photoTitles(o); if (!c) return;
  const seq = ++photoSeq, key = c.join("|"), img = $("photoImg"), msg = $("photoMsg"), cr = $("photoCredit");
  $("photoName").textContent = describe(o).name;
  img.hidden = true; img.removeAttribute("src"); cr.hidden = true; msg.hidden = false; msg.textContent = "Loading photo…";
  openS("photoScrim");
  let r = PHOTOS.get(key);
  if (r === undefined) { r = await fetchPhoto(c); if (r !== "net") PHOTOS.set(key, r); }
  if (seq !== photoSeq || $("photoScrim").hidden) return;
  if (r === "net") { msg.textContent = "Couldn't load the photo. Check your connection and try again."; return; }
  if (!r) { msg.textContent = "Wikipedia has no photo for this object."; return; }
  img.onload = () => { msg.hidden = true; img.hidden = false; };
  img.onerror = () => { if (img.src !== r.src) img.src = r.src; else { img.hidden = true; msg.hidden = false; msg.textContent = "Couldn't load the photo. Check your connection and try again."; } };
  img.alt = r.title; img.src = r.big;
  cr.textContent = "";
  const a = document.createElement("a"); a.href = r.page; a.target = "_blank"; a.rel = "noopener"; a.textContent = r.title + " on Wikipedia";
  cr.append("Photo from ", a, ". Author and licence are listed there."); cr.hidden = false;
};

/* find: search the sky by name */
let FIND = null;
const GREEK = { α: "alpha", β: "beta", γ: "gamma", δ: "delta", ε: "epsilon", ζ: "zeta", η: "eta", θ: "theta", ι: "iota", κ: "kappa", λ: "lambda", μ: "mu", ν: "nu", ξ: "xi", ο: "omicron", π: "pi", ρ: "rho", σ: "sigma", τ: "tau", υ: "upsilon", φ: "phi", χ: "chi", ψ: "psi", ω: "omega" };
const spellGreek = (d) => { const m = /^([α-ω])\d* (.+)$/.exec(d || ""); return m && GREEK[m[1]] ? GREEK[m[1]] + " " + m[2] : ""; }; // "α1 Centauri" -> "alpha Centauri"
// "Messier 31", "M 31", "NGC7000" and "C 14" the way the catalogues write them
const catQuery = (q) => q.replace(/^(?:messier|m)\s*(\d+)$/, "m$1").replace(/^(ngc|ic)\s*(\d+)/, "$1 $2").replace(/^(?:caldwell|c)\s*(\d+)$/, "caldwell $1");
// everyday names, by what they lead to: a constellation, a star, a planet or a catalogue number; the best known first
const EVERYDAY = {
  UMa: ["Big Bear"], Sco: ["Scorpio"], Ori: ["Saucepan"],
  Polaris: ["North Star", "Pole Star", "Polar Star", "Northern Star"], Sirius: ["Dog Star", "Brightest Star"],
  Betelgeuse: ["Beetlejuice"], Aldebaran: ["Eye of the Bull"], Antares: ["Heart of the Scorpion"], Algol: ["Demon Star"], "T Coronae Borealis": ["Blaze Star"], Mizar: ["Horse and Rider"], Dubhe: ["Pointers"],
  Venus: ["Evening Star", "Morning Star"], Mars: ["Red Planet"], Saturn: ["Ringed Planet"], Sun: ["Sol"], Moon: ["Luna"],
  M42: ["Orion's Sword", "Sword of Orion", "Great Orion Nebula"], M45: ["Seven Sisters"], M31: ["Great Andromeda Nebula"], M16: ["Pillars of Creation"], "ESO056-115": ["LMC", "Magellanic Clouds"], "NGC 292": ["SMC"], Cl399: ["Coathanger"], SgrA: ["Milky Way", "Centre of the Milky Way", "Center of the Milky Way"],
};
function buildFind() {
  // ids: other names that count as an exact match ("M1", "NGC 1952", "Alpha Centauri")
  const out = [], add = (name, sub, t, i, ids = [], after = 0, last = 0) => {
    if (!name) return;
    const f = ids.filter(Boolean).map(fold); out.push({ name, sub, t, i, last, n: fold(name), ids: f, k: [fold(name), ...f].join(" "), w: fold(sub), len: name.length + after });
  }, everyday = (key, t, i, name) => (EVERYDAY[key] || []).forEach((x, nth) => add(x, name, t, i, [], nth * 20));
  CONS.forEach((c, i) => { add(c[1], "Constellation · " + MEANING[c[0]], "c", i, [c[0], SKY.full[c[0]], MEANING[c[0]].replace(/^The /, "")]); everyday(c[0], "c", i, c[1]); });
  shapes.forEach((s, i) => add(s.name, "Star pattern", "h", i, s.alts));
  bod.forEach((b, i) => everyday(b.n, "b", i, b.n));
  bod.forEach((b, i) => add(b.n, b.n === "Sun" || b.n === "Moon" ? "Sky" : b.n === "Pluto" ? "Dwarf planet" : "Planet", "b", i));
  minors.forEach((m, i) => (m.el.comet ? add(m.el[0], "Comet", "k", i, [m.el[0].replace(/^[^/]*\/|.*\(|\)$/g, ""), "Comet " + m.el[0].replace(/^[^/]*\/|.*\(|\)$/g, "")]) : add(m.el[0], "Dwarf planet or asteroid", "k", i)));
  SHOWERS.forEach((x, i) => add(x[0], "Meteor shower", "r", i, [x[0].slice(0, -1) + " meteors", "Shooting stars"]));
  add("Aurora", "Northern and southern lights", "a", 0, ["Northern lights", "Southern lights", "Polar lights", "Aurora borealis", "Aurora australis"]);
  add("Space Station", "Satellite", "z", 0, ["ISS", "International Space Station"]);
  MOONS.forEach((m, i) => add(m.n, "Moon of " + m.p, "n", i));
  const moonside = (known) => LUNA.forEach((f, i) => { if (!f[7] === !known) add(f[0], f[2] + " on the Moon", "l", i, [f[1]], known ? 0 : 12); });
  moonside(true);
  lands.forEach((f, i) => add(f.name, f.ring ? f.kind + (f.kind === "Ring" ? " of " : " in the rings of ") + f.p : f.kind + " on " + f.p, "o", i, [f.other, f.p === "Mars" && f.name === "Solis Lacus" && "Eye of Mars"], f.known ? 0 : 12));
  for (let i = 0; i < era.all; i++) { const n = NAMES[i]; if (n && (n[0] || n[1])) add(n[0] || n[1], "Star" + (n[0] && n[1] ? " · " + n[1] : ""), "s", i, [n[1], spellGreek(n[1])]); if (n && n[0]) everyday(n[0], "s", i, n[0]); }
  MES.forEach((m, i) => { const mi = MINFO[m[0]] || []; everyday(m[0], "m", i, mesName(m)); add(mesName(m), "Messier " + m[0], "m", i, [m[0], m[6], mi[0], ...(mi[6] || [])]); });
  DS.forEach((o, i) => everyday(o[2] === "BH" ? "SgrA" : o[0], "d", i, o[1] || o[0]));
  DS.forEach((o, i) => add(o[1] || o[0], "Deep-sky · " + (DTYPE[o[2]] || o[2]), "d", i, [o[0], o[14] && "Caldwell " + o[14], o[2] === "BH" && "black hole galactic centre center milky way supermassive"]));
  DF.forEach((o, i) => add(o.name, "Deep field", "f", i));
  moonside(false); // many small craters share their names with stars
  folk.forEach((f, i) => add(folkName(f), f.adj + (f.mansion ? " lunar mansion" : f.one ? " star" : " constellation"), "w", i, [...folkNames(f), folkName(f).replace(/^The /, ""), f.en.replace(/^The /, "")], 0, f.id === S.people ? 0 : 2.6)); // those of the other peoples come after what the map shows
  return out;
}
// typing mistakes between q and the beginning of s: letters missing, added, wrong or swapped. Returns [mistakes, letters of s left over]
function typos(q, s) {
  let a = [], b = Array.from({ length: s.length + 1 }, (_, j) => j), c;
  for (let i = 1; i <= q.length; i++) {
    c = [i];
    for (let j = 1; j <= s.length; j++) {
      c[j] = Math.min(b[j] + 1, c[j - 1] + 1, b[j - 1] + (q[i - 1] === s[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && q[i - 1] === s[j - 2] && q[i - 2] === s[j - 1]) c[j] = Math.min(c[j], a[j - 2] + 1);
    }
    a = b; b = c;
  }
  let at = s.length; for (let j = s.length; j >= 0; j--) if (b[j] < b[at]) at = j;
  return [b[at], s.length - at];
}
function findMatches(q) {
  if (!FIND) FIND = buildFind();
  const qn = catQuery(fold(q).trim().replace(/\s+/g, " ").replace(/^the (?=.)/, "")); if (qn.length < 1) return [];
  const words = qn.split(" "), hits = [];
  // rank: 0 the name, 1 its beginning, 1.5 a word in it, 2 the beginning of one, 3 all the words in any order, 4 letters within a word. Names with typing mistakes come between
  for (const e of FIND) {
    const s = e.n === qn || e.ids.includes(qn) ? 0 : e.n.startsWith(qn) ? 1 : (" " + e.k + " ").includes(" " + qn + " ") ? 1.5 : (" " + e.k).includes(" " + qn) ? 2 : words.every((w) => (" " + e.k + " " + e.w).includes(" " + w)) ? 3 : e.k.includes(qn) ? 4 : -1;
    if (s >= 0) hits.push([s + e.last, s && s !== 3 ? e.len : 0, e]);
  }
  if (qn.length > 2 && !/\d/.test(qn) && !hits.some((h) => h[0] - h[2].last < 3)) {
    let most = qn.length < 6 ? 1 : qn.length < 10 ? 2 : 3; const near = [];
    for (const e of FIND) for (const id of [e.n, ...e.ids]) for (let k = 0; k >= 0; k = id.indexOf(" ", k) + 1 || -1) {
      const s = id.slice(k, k + qn.length + most); if (/\d/.test(s) || s.length < qn.length - most) continue;
      const [d, rest] = typos(qn, s); if (d <= most) { most = d; near.push([d, rest + id.length - k - s.length, e]); }
    }
    for (const [d, rest, e] of near) if (d === most) hits.push([(d === 1 && !rest ? 2.5 : 3.5) + e.last, rest, e]);
  }
  hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]); // otherwise in list order, stars brightest first
  const seen = new Set(); return hits.filter(([, , e]) => !seen.has(e.t + e.i) && seen.add(e.t + e.i)).slice(0, 10).map((h) => h[2]);
}
function renderFind() {
  const q = $("findInput").value, ul = $("findResults"), r = findMatches(q);
  ul.textContent = "";
  $("noFind").hidden = !(q.trim().length >= 2 && !r.length);
  for (const e of r) {
    const li = document.createElement("li"), b = document.createElement("button"), nb = document.createElement("b"), sp = document.createElement("span");
    b.type = "button"; b.className = "res"; nb.textContent = e.name; sp.textContent = e.sub;
    b.append(nb, sp);
    b.onclick = () => { closeS("findScrim"); setGoal({ t: e.t, i: e.i }); };
    li.append(b); ul.append(li);
  }
}
$("findInput").oninput = renderFind;
$("findInput").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const b = $("findResults").querySelector("button"); if (b) b.click(); } });
$("findBtn").onclick = () => { openS("findScrim"); $("findInput").value = ""; renderFind(); if (fine) setTimeout(() => $("findInput").focus(), 30); };

/* location */
function openLoc() {
  $("fSearch").value = ""; renderResults();
  $("fLat").value = +S.lat.toFixed(4); $("fLon").value = +S.lon.toFixed(4);
  $("curPlace").textContent = "Showing " + placeLine();
  openS("locScrim");
  if (fine) setTimeout(() => $("fSearch").focus(), 30);
}
function applyPlace() { endCheck(); save(); passes = {}; idle(showNotice); if (T !== null) atMs = wallToUtc(T); updateSky(); fmtClock(); closeS("locScrim"); }
function search(q) {
  const parts2 = foldCity(q).split(",").map((s) => s.trim()), qn = parts2[0], qc = parts2[1] || "";
  if (qn.length < 2) return [];
  const out = [];
  for (let i = 0; i < CROWS.length; i++) {
    const [n, country, region] = CN[i];
    const s = n === qn ? 0 : n.startsWith(qn) ? 1 : (" " + n).includes(" " + qn) ? 2 : n.includes(qn) ? 3 : country.startsWith(qn) ? 4 : -1;
    if (s < 0 || (qc && !country.startsWith(qc) && !region.startsWith(qc))) continue;
    out.push([s, i]);
  }
  out.sort((a, b) => a[0] - b[0] || a[1] - b[1]); // rows are already in population order
  return out.slice(0, 8).map((x) => x[1]);
}
function cityList(q, ul, none, pick) {
  const r = search(q);
  ul.textContent = "";
  none.hidden = !(q.trim().length >= 2 && !r.length);
  for (const i of r) {
    const c = CROWS[i], li = document.createElement("li"), b = document.createElement("button");
    const nb = document.createElement("b"), sp = document.createElement("span");
    b.type = "button"; b.className = "res";
    nb.textContent = c[0];
    const region = c[2] && !CN[i][2].includes(CN[i][0]) ? c[2] : "";
    sp.textContent = [region, c[1]].filter(Boolean).join(", ");
    b.append(nb, sp); b.onclick = () => { setCity(c); pick(); };
    li.append(b); ul.append(li);
  }
}
const renderResults = () => cityList($("fSearch").value, $("results"), $("noRes"), applyPlace);
$("fSearch").oninput = renderResults;
for (const [box, list] of [["fSearch", "results"], ["firstSearch", "firstResults"]]) $(box).addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const b = $(list).querySelector("button"); if (b) b.click(); } });
["fLat", "fLon"].forEach((id) => $(id).addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("coordBtn").click(); } }));
$("coordBtn").onclick = () => {
  const la = parseFloat($("fLat").value), lo = parseFloat($("fLon").value);
  if (!(isFinite(la) && la >= -90 && la <= 90)) return toast("Latitude must be a number from −90 to 90.");
  if (!(isFinite(lo) && lo >= -180 && lo <= 180)) return toast("Longitude must be a number from −180 to 180.");
  S.lat = la; S.lon = lo; S.place = ""; S.country = ""; S.tz = tzFor(la, lo);
  applyPlace();
};
function locate(btn, done) {
  const fail = () => { btn.textContent = "Use my location"; toast("Your browser didn't share a location. Search for a city instead."); };
  if (!navigator.geolocation) return fail();
  btn.textContent = "Finding you…";
  try {
    navigator.geolocation.getCurrentPosition((p) => {
      btn.textContent = "Use my location";
      let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
      S.lat = +p.coords.latitude.toFixed(4); S.lon = +p.coords.longitude.toFixed(4);
      S.place = MY_PLACE; S.country = ""; S.tz = tz && validTz(tz) ? tz : tzFor(S.lat, S.lon);
      done();
    }, fail, { timeout: 8000, maximumAge: 600000 });
  } catch (e) { fail(); }
}
$("geoBtn").onclick = () => locate($("geoBtn"), applyPlace);
$("placeBtn").onclick = openLoc;

/* first visit: place and sky, each with a guess to start from */
// how much the lights of the towns around brighten the natural sky overhead, as a multiple of it (Walker's law)
function guessSky(lat, lon) {
  let glow = 0;
  for (const c of CROWS) {
    const y = (c[3] - lat) * 111.2, x = (((c[4] - lon + 540) % 360) - 180) * 111.2 * Math.cos(lat * D), d = Math.hypot(x, y);
    if (d < 250) glow += 0.01 * c[6] * Math.pow(Math.max(d, 5, 0.08 * Math.pow(c[6], 0.35)), -2.5); // inside a town: as at its edge
  }
  return glow > 10 ? "city" : glow > 1.5 ? "suburb" : glow > 0.25 ? "country" : "dark";
}
let skyChosen = false;
function firstPlace() {
  applyPlace(); if (!skyChosen) setSky(guessSky(S.lat, S.lon));
  $("firstPlace").textContent = [S.place, S.country].filter(Boolean).join(", "); $("firstSearch").value = ""; firstResults();
}
const firstResults = () => cityList($("firstSearch").value, $("firstResults"), $("firstNone"), firstPlace);
$("firstSearch").oninput = firstResults;
$("firstGeo").onclick = () => locate($("firstGeo"), firstPlace);
$("firstForm").addEventListener("click", (e) => { if (e.target.dataset.sky) skyChosen = true; });
$("firstGo").onclick = () => closeS("firstScrim");

/* time */
const timeBar = { open: false, id: null, x: 0, v: 0, to: null, last: 0 }; // v: speed in pixels a millisecond; to: the moment to show next
const curWall = () => (T === null ? utcToWall(Date.now()) : T);
// the night that contains the chosen moment, or the coming one once the Sun is up (afterDawn: once it stops being fully dark)
function night(afterDawn) {
  const w = curWall(), day = Math.floor(w / 864e5) * 864e5, noon = day + 12 * 36e5;
  if (w >= noon) return nightFrom(noon);
  const n = nightFrom(noon - 864e5), end = (afterDawn && n.dawn) || n.rise;
  return (end != null ? wallToUtc(w) >= end : w - day >= 6 * 36e5) ? nightFrom(noon) : n;
}
function nightFrom(noon) { // search forward from a local noon
  const obs = new A.Observer(S.lat, S.lon, 0), t0 = A.MakeTime(new Date(wallToUtc(noon)));
  const ms = (x) => (x ? x.date.getTime() : null), at = (m) => A.MakeTime(new Date(m));
  const q = (f) => { try { return ms(f()); } catch (e) { return null; } };
  const set = q(() => A.SearchRiseSet("Sun", obs, -1, t0, 1));
  const dark = q(() => A.SearchAltitude("Sun", obs, -1, t0, 1, -18));
  const naut = q(() => A.SearchAltitude("Sun", obs, -1, t0, 1, -12));
  const dawn = dark ? q(() => A.SearchAltitude("Sun", obs, +1, at(dark), 1, -18)) : null;
  const rise = q(() => A.SearchRiseSet("Sun", obs, +1, set ? at(set) : t0, 1));
  let noonAlt = 0;
  try { const e = A.Equator("Sun", t0, obs, true, true); noonAlt = A.Horizon(t0, obs, e.ra, e.dec).altitude; } catch (e) {}
  return { set, dark, naut, dawn, rise, noonAlt, noon };
}
function fillTime() {
  const w = new Date(curWall());
  $("fDate").value = `${String(w.getUTCFullYear()).padStart(4, "0")}-${pad(w.getUTCMonth() + 1)}-${pad(w.getUTCDate())}`;
  $("fTime").value = `${pad(w.getUTCHours())}:${pad(w.getUTCMinutes())}`;
  $("tzNote").textContent = `Local time ${S.place === MY_PLACE ? "here" : "in " + (S.place || fmtCoord())}, ${tzLabel(skyDate.getTime())}.` + (T === null ? " Following the clock live." : "");
  $("liveBtn").setAttribute("aria-pressed", T === null);
  const n = night();
  if (!n.set && !n.rise) {
    $("nightA").textContent = n.noonAlt > 0 ? "The Sun stays up all night on this date." : "The Sun stays below the horizon all day on this date.";
    $("nightB").textContent = n.dark ? `Fully dark from ${hm(n.dark)} to ${hm(n.dawn)}.` : "";
  } else {
    $("nightA").textContent = `Sunset ${hm(n.set)}, sunrise ${hm(n.rise)}.`;
    $("nightB").textContent = n.dark ? `Fully dark from ${hm(n.dark)} to ${hm(n.dawn)}.` : "The sky never gets fully dark this night, because the Sun stays less than 18° below the horizon.";
  }
}
function setWall(w) {
  const y = new Date(w).getUTCFullYear();
  if (y < 1000 || y > 2999) return toast("Pick a date between the years 1000 and 2999.");
  endCheck(); endAges(); T = w; atMs = wallToUtc(w); updateSky(); fmtClock(); fillTime();
}
function readInputs() {
  const d = $("fDate").value.split("-").map(Number), t = ($("fTime").value || "00:00").split(":").map(Number);
  if (d.length !== 3 || d.some((x) => !isFinite(x))) return;
  if (d[0] < 1000 && document.activeElement === $("fDate")) return; // still typing the year: 1, 19, 198, 1987
  const w = new Date(0); w.setUTCFullYear(d[0], d[1] - 1, d[2]); w.setUTCHours(t[0] || 0, t[1] || 0, 0, 0);
  setWall(w.getTime());
}
$("fDate").onchange = readInputs; $("fTime").onchange = readInputs;
$("fDate").onblur = () => { const y = parseInt($("fDate").value, 10); if (!(y >= 1000 && y <= 2999)) { if (y) toast("Pick a date between the years 1000 and 2999."); fillTime(); } };
document.querySelectorAll("[data-step]").forEach((b) => (b.onclick = () => setWall(curWall() + +b.dataset.step * 60000)));
$("liveBtn").onclick = $("nowBtn").onclick = () => { endAges(); T = null; updateSky(); fmtClock(); fillTime(); if (zoomed && goal) turnTo(goal); };
$("duskBtn").onclick = () => {
  const n = night(true), t = n.dark || n.naut || (n.set != null ? n.set + 36e5 : null);
  setWall(t != null ? Math.ceil(utcToWall(t) / 3e5) * 3e5 : n.noon + 10 * 36e5);
};
$("dateBtn").onclick = () => { fillTime(); openS("timeScrim"); };

/* time bar: a tape of hours under a fixed needle. Pull it to turn the sky; the selected object's path is drawn on the map */
const HOUR_PX = 36, tape = $("tape");
const hourTxt = (h) => (HOUR === "numeric" ? (h % 12 || 12) + (h < 12 ? " AM" : " PM") : pad(h));
function setMoment(ms) { // like setWall, but light enough to follow a finger
  const w = utcToWall(ms), y = new Date(w).getUTCFullYear(); if (y < 1000 || y > 2999) return false;
  endAges(); T = w; atMs = ms; updateSky(); fmtClock(); return true;
}
function openTimeBar(on) {
  if (on) endCheck(); else { playAges(false); if (Math.abs(era.years) < 50) endAges(); }
  timeBar.open = on; timeBar.v = 0; $("timeBar").hidden = !on; document.body.classList.toggle("timing", on);
  $("timeBtn").setAttribute("aria-expanded", on); showCard(); dirty = true;
  if (lock && lock.t === "p") turnTo(lock); // a path or a loop fits into the room that is left
}
$("timeBtn").onclick = () => openTimeBar(!timeBar.open);
$("timeClose").onclick = () => openTimeBar(false);
const pull = (px) => { timeBar.to = era.on ? (timeBar.to == null ? agePx(era.years) : timeBar.to) - px : (timeBar.to == null ? skyMs() : timeBar.to) - px / HOUR_PX * 36e5; }; // applied once a frame
$("tapeHours").onclick = endAges; $("tapeAges").onclick = startAges; $("playBtn").onclick = () => playAges(!era.play);
tape.addEventListener("pointerdown", (e) => { if (timeBar.id != null) return; if (era.play) playAges(false); tape.setPointerCapture(e.pointerId); Object.assign(timeBar, { id: e.pointerId, x: e.clientX, x0: e.clientX, v: 0, at: e.timeStamp, moved: false }); });
tape.addEventListener("pointermove", (e) => {
  if (e.pointerId !== timeBar.id) return;
  if (!timeBar.moved && Math.abs(e.clientX - timeBar.x0) < 4) return;
  const dx = e.clientX - timeBar.x, dt = Math.max(1, e.timeStamp - timeBar.at); timeBar.moved = true;
  timeBar.v = Math.max(-3, Math.min(3, timeBar.v + (dx / dt - timeBar.v) * Math.min(1, dt / 40))); timeBar.x = e.clientX; timeBar.at = e.timeStamp; pull(dx);
});
const letGo = (e) => {
  if (e.pointerId !== timeBar.id) return; timeBar.id = null;
  if (e.type === "pointerup" && !timeBar.moved) { const r = tape.getBoundingClientRect(); pull(r.left + r.width / 2 - e.clientX); } // a tap goes to that hour
  if (e.type !== "pointerup" || !timeBar.moved || e.timeStamp - timeBar.at > 80 || matchMedia("(prefers-reduced-motion: reduce)").matches) timeBar.v = 0;
};
tape.addEventListener("pointerup", letGo); tape.addEventListener("pointercancel", letGo);
tape.addEventListener("wheel", (e) => { e.preventDefault(); timeBar.v = 0; pull(-(e.deltaX || e.deltaY) * 0.5); }, { passive: false });
tape.addEventListener("keydown", (e) => {
  const m = { ArrowLeft: -10, ArrowDown: -10, ArrowRight: 10, ArrowUp: 10, PageDown: -60, PageUp: 60 }[e.key]; if (!m) return;
  e.preventDefault(); timeBar.v = 0; pull(-m / 60 * HOUR_PX);
});
function stepTime(now) { // once a frame: the finger's pull, then the tape runs out
  const dt = Math.min(50, now - timeBar.last); timeBar.last = now;
  if (timeBar.id == null && timeBar.v) { pull(timeBar.v * dt); timeBar.v *= Math.exp(-dt / 325); if (Math.abs(timeBar.v) < 0.02) timeBar.v = 0; }
  if (era.play) { pull(-dt * 0.045); if (era.years >= AGE) playAges(false); }
  if (timeBar.to != null && era.on) { if (Math.abs(timeBar.to) >= AGE_END) timeBar.v = 0; setAge(ageAt(timeBar.to)); timeBar.to = null; }
  if (timeBar.to != null) { if (!setMoment(timeBar.to)) timeBar.v = 0; timeBar.to = null; }
}
function drawTape() {
  const w = tape.clientWidth, h = tape.clientHeight, c = tape.getContext("2d"), ms = skyMs(), at = (t) => w / 2 + (t - ms) / 36e5 * HOUR_PX;
  if (tape.width !== Math.round(w * DPR) || tape.height !== Math.round(h * DPR)) { tape.width = Math.round(w * DPR); tape.height = Math.round(h * DPR); }
  c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, w, h);
  if (era.on) drawAges(c, w, h); else drawHoursOn(c, w, h, ms, at);
  c.fillStyle = "#f1b45c"; c.fillRect(w / 2 - 1, 0, 2, h);
  tape.setAttribute("aria-valuenow", Math.round(era.on ? era.years : ms / 6e4)); tape.setAttribute("aria-valuetext", $("clock").textContent);
}
function drawAges(c, w, h) { // the farther from today, the darker
  const mid = agePx(era.years), at = (y) => w / 2 + agePx(y) - mid, g = c.createLinearGradient(at(-AGE), 0, at(AGE), 0); g.addColorStop(0, "#0a1020"); g.addColorStop(0.5, "#2c4272"); g.addColorStop(1, "#0a1020"); c.fillStyle = g; c.fillRect(at(-AGE), 0, at(AGE) - at(-AGE), h);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  for (const side of [-1, 1]) for (let ten = 1000; ten <= AGE; ten *= 10) for (let k = 1; k < 10 && k * ten <= AGE; k++) {
    const y = k * ten, x = at(side * y), big = k === 1 || k === 2 || k === 5; c.fillStyle = "rgba(233,237,246,0.45)"; c.fillRect(x - 0.5, h - (big ? 9 : 5), 1, big ? 9 : 5); if (!big) continue;
    const txt = y < 1e6 ? nf(y, 0) : k + " million"; c.font = "500 12.5px " + uiFont; c.fillStyle = "rgba(233,237,246,0.85)"; const half = c.measureText(txt).width / 2 + 3; if (x > half && x < w - half) c.fillText(txt, x, h - 15);
  }
  c.fillStyle = "#f1b45c"; c.fillRect(at(0) - 0.5, h - 9, 1, 9); c.font = "600 12.5px " + uiFont; const half = c.measureText("Today").width / 2 + 3; if (at(0) > half && at(0) < w - half) c.fillText("Today", at(0), h - 15);
}
function drawHoursOn(c, w, h, ms, at) {
  // the colour of the sky at each hour
  const half = w / 2 / HOUR_PX * 36e5, t0 = ms - half, sky = turning(t0), sun = sky.track(SUN), g = c.createLinearGradient(0, 0, w, 0), n = 48;
  for (let i = 0; i <= n; i++) { const k = 2 * half * i / n / STEP; g.addColorStop(i / n, `rgb(${skyColor(sky.alt(sun(k), k)).map((v) => Math.round(v * 1.35))})`); }
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  const off = tzOff(ms, S.tz);
  for (let t = Math.floor((t0 + off) / 36e5) * 36e5 - off; t < ms + half + 36e5; t += 36e5) {
    const wall = new Date(utcToWall(t)), hr = wall.getUTCHours(), x = at(t);
    c.fillStyle = "rgba(233,237,246,0.45)"; c.fillRect(x - 0.5, h - 9, 1, 9); c.fillRect(x + HOUR_PX / 2 - 0.5, h - 5, 1, 5);
    c.font = (hr ? "500 12.5px " : "600 12.5px ") + uiFont; c.fillStyle = hr ? "rgba(233,237,246,0.85)" : "#f1b45c";
    const txt = hr ? hourTxt(hr) : wall.toLocaleDateString(LANG, { weekday: "short", timeZone: "UTC" }) + " " + wall.getUTCDate(), side = c.measureText(txt).width / 2 + 3;
    if (x > side && x < w - side) c.fillText(txt, x, h - 15);
  }
}
// the way an object goes across the sky in the 24 hours around the displayed moment. Returns the hours to write along it
let path = { key: "" };
function drawPath(g) {
  if (g.t === "z" || g.t === "a" || (g.t === "k" && !minors[g.i].h)) return [];
  const ms = skyMs(), off = tzOff(ms, S.tz), t0 = Math.floor((ms + off) / 36e5) * 36e5 - off - 432e5, key = [g.t, g.i, t0, S.lat, S.lon].join();
  if (path.key !== key) {
    const sky = turning(t0), at = sky.track(g, 3), sun = sky.track(SUN);
    path = { key, pts: Array.from({ length: 145 }, (_, k) => ({ h: sky.dir(at(k), k), day: sky.alt(sun(k), k) > -6 && !(g.t === "b" && g.i < 2), hour: k % 6 ? null : new Date(utcToWall(sky.t(k))).getUTCHours() })) };
  }
  const out = [], near = camOn ? 0.12 : 0.05;
  ctx.lineWidth = 1.5; ctx.strokeStyle = ctx.fillStyle = "#e9edf6";
  let p = null;
  for (const q of path.pts) {
    proj(q.h[0], q.h[1], q.h[2]); const now = q.h[2] > 0 && P.c > near ? { x: P.x, y: P.y } : null;
    ctx.globalAlpha = q.day ? 0.2 : 0.55;
    if (p && now) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(now.x, now.y); ctx.stroke(); }
    if (now && q.hour != null) {
      ctx.beginPath(); ctx.arc(now.x, now.y, 2.2, 0, Math.PI * 2); ctx.fill();
      if (!q.day && onScreen(0) && out.every((o) => Math.hypot(o.x - now.x, o.y - now.y) > 46)) out.push({ ...now, txt: hourTxt(q.hour) + (HOUR === "numeric" ? "" : ":00") });
    }
    p = now;
  }
  ctx.globalAlpha = 1;
  return out;
}

/* ---------- tonight: what is worth looking at, and when ---------- */
// showpieces, best first within each group; the group says what it takes to see them from a dark site
const SHOW = {
  eye: ["M45", "M42", "M31", "ESO056-115", "NGC 5139", "NGC 3372", "M44", "NGC 292", "NGC 104", "M7", "NGC 869", "IC 2602", "M24", "NGC 3532", "M6", "NGC 6231"],
  bin: ["M13", "M22", "M8", "M11", "M35", "NGC 4755", "M37", "NGC 2516", "M81", "M33", "M5", "M3", "NGC 253", "M4", "M15", "M41", "M47", "M34", "Cl399", "NGC 6752", "NGC 5128", "M27", "M2", "M25",
    "M46", "M36", "M38", "M39", "NGC 6397", "M23", "M92", "M67", "M48", "NGC 752", "M93", "M50", "M10", "M12"],
  tel: ["M57", "M51", "M82", "M104", "M1", "M64", "M17", "M20", "M16", "M66", "M83", "M101", "NGC 457", "NGC 7662", "NGC 2392", "NGC 3242", "M87", "NGC 6826", "NGC 6543", "NGC 7009", "M97", "M94", "M106",
    "M63", "NGC 891", "NGC 4565", "NGC 6960", "NGC 7789", "NGC 2903", "M77", "M78", "M65", "M32", "NGC 7293", "M103", "M76"],
};
// moonlight washes out galaxies, nebulae and anything faint
const DIFFUSE = new Set(["s", "e", "i", "sfr", "snr", "rn", "pos", "G", "HII", "Neb", "SNR"]);
const isSoft = (type, mag, id) => (DIFFUSE.has(type) && mag > 4) || mag > 9.5 || id === "NGC 7293";
const SPREAD = { "ESO056-115": 4, "NGC 292": 4.4 }; // the Magellanic Clouds are bright only in total: judged by these magnitudes instead
const SHOWN = Object.entries(SHOW).flatMap(([group, ids]) => ids.map((id, rank) => {
  const m = MES.findIndex((x) => x[0] === id), i = m >= 0 ? m : DS.findIndex((o) => o[0] === id), mag = m >= 0 ? MES[i][3] : dMag(DS[i]);
  return { t: m >= 0 ? "m" : "d", i, group, rank, mag: SPREAD[id] || mag, soft: isSoft(m >= 0 ? MES[i][2] : DS[i][2], mag, id) };
}));
// what a showpiece takes under the chosen sky: at least the group it is listed in, more where the sky is brighter, or nothing small enough
function groupHere(o) {
  const q = skyHere();
  if (o.group === "eye" && o.mag <= q.eye) return "eye";
  if (o.group !== "tel" && o.mag <= (o.soft ? q.binSoft : q.bin)) return "bin";
  return !o.soft || o.mag <= q.telSoft ? "tel" : null;
}
const SUN = { t: "b", i: 0 }, MOON = { t: "b", i: 1 }, STEP = 6e5; // the night is looked at every 10 minutes
const timeAt = (ms) => A.MakeTime(new Date(ms));
const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, Math.sin(a.dec * D) * Math.sin(b.dec * D) + Math.cos(a.dec * D) * Math.cos(b.dec * D) * Math.cos((a.ra - b.ra) * 15 * D)))) / D;
// one night, from a local noon to the next
function turning(t0) {
  const sl = Math.sin(S.lat * D), cl = Math.cos(S.lat * D), lst0 = A.SiderealTime(timeAt(t0)) + S.lon / 15;
  const ha = (e, k) => (lst0 + k * STEP / 36e5 * SIDEREAL - e.ra) * 15 * D;
  return {
    t0, t: (k) => t0 + k * STEP,
    // where an object is at each step: computed every few hours, in between on a straight line
    track(g, hours = 24) {
      const n = 24 / hours, q = Array.from({ length: n + 1 }, (_, i) => eqAt(g, t0 + i * hours * 36e5));
      return (k) => { const x = k * STEP / 36e5 / hours, i = Math.min(n - 1, Math.floor(x)), f = x - i, a = q[i], b = q[i + 1]; return { ra: a.ra + wrapH(b.ra - a.ra) * f, dec: a.dec + (b.dec - a.dec) * f }; };
    },
    alt: (e, k) => Math.asin(sl * Math.sin(e.dec * D) + cl * Math.cos(e.dec * D) * Math.cos(ha(e, k))) / D,
    // direction: east, north, up
    dir(e, k) { const h = ha(e, k), sd = Math.sin(e.dec * D), cd = Math.cos(e.dec * D), c = Math.cos(h); return [-cd * Math.sin(h), sd * cl - cd * c * sl, sl * sd + cl * cd * c]; },
  };
}
function nightSky(t0) {
  const N = 145, steps = (f) => Array.from({ length: N }, (_, k) => f(k));
  const sky = {
    ...turning(t0),
    // the step with the greatest value among those that pass, and the first and last that pass
    pick(ok, value) {
      let r = null;
      for (let k = 0; k < N; k++) { if (!ok(k)) continue; const v = value(k); if (!r) r = { k, v, first: k }; else if (v > r.v) { r.k = k; r.v = v; } r.last = k; }
      return r;
    },
  };
  const s = sky.track(SUN); sky.moonAt = sky.track(MOON, 3);
  sky.sun = steps((k) => sky.alt(s(k), k)); sky.moon = steps((k) => sky.alt(sky.moonAt(k), k));
  sky.lit = A.Illumination("Moon", timeAt(t0 + 432e5)).phase_fraction;
  return sky;
}
// the night from local noon t0, and the best moment left in it for an object: { best, alt, az, first, when, now }, or null; first: from when it can be seen.
// The object is at its highest then while the Sun is below `sunMax`; a faint glow (soft) also waits until no bright Moon is up
function lookout(t0) {
  const sky = nightSky(t0), now = skyMs(), from = Math.max(now, t0), mid = t0 + 432e5;
  // fully dark where there are at least two hours of it, else as dark as it gets
  const dark = sky.sun.filter((a) => a < -18).length >= 12 ? -18 : -12;
  const best = (g, sunMax, minAlt) => {
    const moon = g.t === "b" && g.i === 1, e = moon ? null : eqAt(g, mid), at = moon ? sky.moonAt : () => e;
    if (g.group && sky.lit > 0.35 && angle(e, sky.moonAt(72)) < 12) return null; // lost in the Moon's glare
    const seen = (k) => sky.t(k) >= from - STEP && sky.sun[k] < sunMax && !(g.soft && sky.lit > 0.35 && sky.moon[k] > 0), r = sky.pick(seen, (k) => sky.alt(at(k), k));
    if (!r || r.v < minAlt) return null;
    let best = Math.max(from, sky.t(r.k)), k = r.first; while (k < r.k && !(seen(k) && sky.alt(at(k), k) >= minAlt)) k++;
    const p = passOf(g, best), start = Math.max(from, sky.t(r.first)), end = sky.t(r.last);
    if (p.top > start && p.top < end && Math.abs(p.top - best) < STEP) best = p.top;
    const when = [p.rise != null && p.rise > start && "rises " + hm(p.rise), p.set != null && p.set < end && "sets " + hm(p.set)].filter(Boolean).join(", ") || "up all night";
    return { best, ...altAzAt(g, best), first: Math.max(from, sky.t(k)), when, now: T === null && best - now < 3e5 };
  };
  return { sky, dark, mid, from, best };
}
function tonight() {
  const n = night(true), { sky, dark, mid, from, best } = lookout(wallToUtc(n.noon)), out = { n, from, eye: [], bin: [], tel: [] };
  const add = (g, group, sunMax, minAlt, extra) => { const r = best(g, sunMax, minAlt); if (r) out[group].push({ ...g, ...extra, ...r }); };
  bod.forEach((b, i) => {
    if (b.n === "Sun" || b.n === "Pluto") return;
    if (b.n === "Moon") { if (sky.lit > 0.01) add({ t: "b", i }, "eye", 0, 3, { order: -99, lead: phaseName(A.MoonPhase(timeAt(mid))) }); return; }
    const mag = A.Illumination(b.n, timeAt(mid)).mag;
    if (mag < 5) add({ t: "b", i }, "eye", -6, 5, { order: mag - 50 }); else add({ t: "b", i }, mag <= skyHere().bin ? "bin" : "tel", dark, 15, { order: mag - 50 });
  });
  minors.forEach((m, i) => {
    if (!m.h || !m.el.comet) return; // a comet's light is spread out: it takes more than a star of the same brightness
    const q = skyHere(), mag = m.mag + 1, to = mag <= Math.min(5.5, q.eye) ? "eye" : mag <= q.binSoft ? "bin" : mag <= Math.min(11.5, q.telSoft) ? "tel" : "";
    if (to) add({ t: "k", i, soft: m.mag > 4 }, to, m.mag < 8 ? -12 : dark, 10, { order: m.mag - 60, lead: "Comet" });
  });
  minors.forEach((m, i) => { if (m.h && !m.el.comet && m.mag <= skyHere().bin) add({ t: "k", i }, "bin", dark, 15, { order: m.mag - 50 }); });
  for (const g of SHOWN) { const to = groupHere(g); if (to) add(g, to, dark, to === "eye" ? 10 : 20); }
  for (const q of algolDips(from, sky.t(144))) out.eye.push({ ...q.g, order: -98, lead: "Dims to a third", when: `${hm(q.start)} to ${hm(q.end)}`, best: q.at, alt: q.alt, az: q.az, first: Math.max(from, q.start), now: T === null && Math.abs(q.at - skyMs()) < 6e5 });
  if (novaMag(mid) < 8 && gearFor({ t: "s", i: NOVA }) < 2) add({ t: "s", i: NOVA }, gearFor({ t: "s", i: NOVA }) ? "bin" : "eye", -12, 5, { order: -97, lead: "Nova, " + magTxt(novaMag(mid)) });
  // a famous object low in the haze ranks below a lesser one high up
  const rank = (o) => (o.order != null ? o.order : o.rank * (o.group === "eye" ? 0.3 : 1) + Math.max(0, 50 - o.alt) * 0.3);
  // the best of them, in the order in which they can be seen: first what is up now
  for (const k of ["eye", "bin", "tel"]) out[k] = out[k].sort((a, b) => rank(a) - rank(b)).slice(0, k === "eye" ? 12 : 8).sort((a, b) => a.first - b.first);
  return out;
}

/* ---------- the Space Station ---------- */
// Its orbit is stored twice a day by .github/workflows/station.yml and kept on the phone. Drag and engine burns shift the real orbit,
// so passes are only worked out within a week of the stored one. Object type "z"; positions come from satellite.js (SGP4).
const ORBIT_URL = "https://raw.githubusercontent.com/marx1980/NightGlass/station-data/station.json", ORBIT_DAYS = 7;
let orbit = null; // { sat, epoch }
const station = { h: null, seen: false, km: 0, mag: 0, alt: -90 }; // where it is at the displayed moment
function setOrbit(o) {
  try {
    const sat = satellite.json2satrec(o), epoch = Date.parse(o.EPOCH + "Z");
    if (!sat.error && isFinite(epoch) && (!orbit || epoch > orbit.epoch)) { orbit = { sat, epoch }; passes = {}; eventsKey = ""; return true; }
  } catch (e) { /* damaged: treated as missing */ }
  return false;
}
let orbitAsked = 0;
async function loadOrbit() { // at most once an hour; the stored copy serves until then, and offline
  if (Date.now() - orbitAsked < 36e5) return; orbitAsked = Date.now();
  try {
    const r = await fetch(ORBIT_URL, { cache: "no-cache" }); if (!r.ok) return;
    const o = await r.json();
    if (setOrbit(o)) { try { localStorage.setItem("nightglass-orbit", JSON.stringify(o)); } catch (e) {} if (!$("tonightScrim").hidden && !$("tonightPane").hidden) fillTonight(); }
  } catch (e) { orbitAsked = 0; } // no connection: ask again next time
}
const orbitGood = (ms) => !!orbit && Math.abs(ms - orbit.epoch) < ORBIT_DAYS * 864e5;
// where it is at a moment, seen from here; `sun` is the direction of the Sun (equatorial, of date), which changes little during a pass
const sunDir = (ms) => { const e = eqAt(SUN, ms), v = new Float64Array(3); eqv(e.ra * 15, e.dec, v, 0); return v; };
function stationAt(ms, sun) {
  const t = new Date(ms), pv = satellite.propagate(orbit.sat, t); if (!pv || !pv.position) return null;
  const p = pv.position, g = satellite.gstime(t);
  const look = satellite.ecfToLookAngles({ latitude: S.lat * D, longitude: S.lon * D, height: 0 }, satellite.eciToEcf(p, g));
  const alt = look.elevation / D, az = (look.azimuth / D + 360) % 360, r = Math.hypot(p.x, p.y, p.z), along = p.x * sun[0] + p.y * sun[1] + p.z * sun[2];
  const lit = along > 0 || Math.sqrt(r * r - along * along) > EARTH_R; // outside Earth's shadow
  // brightness from distance and how much of the lit side faces us: about −1.8 at 1,000 km, half lit
  const d = look.rangeSat, u = [0, 0, 0], c = Math.cos(S.lat * D), th = g + S.lon * D;
  u[0] = p.x - EARTH_R * c * Math.cos(th); u[1] = p.y - EARTH_R * c * Math.sin(th); u[2] = p.z - EARTH_R * Math.sin(S.lat * D);
  const f = Math.acos(Math.max(-1, Math.min(1, -(u[0] * sun[0] + u[1] * sun[1] + u[2] * sun[2]) / Math.hypot(u[0], u[1], u[2]))));
  return { t: ms, alt, az, lit, km: d, up: r - EARTH_R, mag: -1.8 + 5 * Math.log10(d / 1000) - 2.5 * Math.log10(Math.max(1e-3, Math.sin(f) + (Math.PI - f) * Math.cos(f))) };
}
const dirOf = (alt, az) => { const c = Math.cos(alt * D); return [c * Math.sin(az * D), c * Math.cos(az * D), Math.sin(alt * D)]; };
function updateStation(ms) {
  const q = orbitGood(ms) ? stationAt(ms, sunDir(ms)) : null;
  station.h = q && dirOf(q.alt, q.az); station.alt = q ? q.alt : -90;
  station.seen = !!q && q.alt > 0 && q.lit && sunAlt < -4;
  if (q) { station.km = q.km; station.mag = q.mag; station.up = q.up; }
}
// passes that can be seen in the night starting at local noon t0: { start, top, end } hold the moment, height and direction, `path` the whole arc
let passes = {}; // by night; emptied when the orbit or the place changes
function stationPasses(t0) {
  const key = [t0, S.lat, S.lon].join(); if (passes[key]) return passes[key];
  const out = [], sky = nightSky(t0), dark = (ms) => { const x = (ms - t0) / STEP, k = Math.max(0, Math.min(143, Math.floor(x))); return sky.sun[k] + (sky.sun[k + 1] - sky.sun[k]) * (x - k) < -4; };
  const sun = sunDir(t0 + 432e5);
  for (let x = t0; x < t0 + 864e5; x += 3e4) {
    if (!orbitGood(x) || !(dark(x) || dark(x + 6e5)) || !((stationAt(x, sun) || {}).alt > 0)) continue;
    const path = []; let y = x;
    for (let q; (q = stationAt(y - 5e3, sun)) && q.alt > 0; y -= 5e3); // back to where it rises
    for (let q; (q = stationAt(y, sun)) && q.alt > 0; y += 5e3) { q.seen = q.lit && q.alt >= 10 && dark(y); path.push(q); }
    x = y;
    const vis = path.filter((q) => q.seen); if (vis.length < 9) continue; // under 45 seconds
    const top = vis.reduce((a, b) => (b.alt > a.alt ? b : a)); if (top.alt < 15) continue;
    // to the second: it moves up to a degree in that time
    const at = (ms) => stationAt(ms, sunDir(ms)), sees = (ms) => { const q = at(ms); return q.lit && q.alt >= 10 && altAzAt(SUN, ms).alt < -4; };
    const edge = (ms, step) => { for (let i = 0; i < 9 && !sees(ms); i++) ms -= step; while (sees(ms + step)) ms += step; return at(ms); };
    const start = edge(vis[0].t, -1e3), end = edge(vis[vis.length - 1].t, 1e3); let best = top.t <= start.t ? start : top.t >= end.t ? end : top;
    for (let ms = Math.max(start.t, top.t - 5e3); ms <= Math.min(end.t, top.t + 5e3); ms += 1e3) { const q = at(ms); if (q.alt > best.alt) best = q; }
    out.push({ start, top: best, end, mag: Math.min(...vis.map((q) => q.mag)), path });
  }
  return (passes[key] = out);
}
let next = {}; // the pass under way at the displayed moment or the next one, good from `from` to `until`
function nextPass() {
  const ms = skyMs(); if (!orbitGood(ms)) return null;
  if (next.of !== passes || ms < next.from || ms > next.until) {
    let p = null;
    for (let d = 0, t0 = noonBefore(ms); !p && d <= ORBIT_DAYS && orbitGood(t0); d++, t0 = noonBefore(t0 + 1.5 * 864e5)) p = stationPasses(t0).find((q) => q.end.t > ms);
    next = { of: passes, from: ms, until: p ? p.end.t : ms + 6e4, pass: p };
  }
  return next.pass;
}
// the pass the guide follows: the one chosen from a list, or else the next one.
// Before it begins, the guide points to where the station will appear
function goalPass() {
  if (!goal || goal.t !== "z") return null;
  const left = goal.pass && goal.of === passes ? goal.pass.end.t - skyMs() : -1;
  return left >= 0 && left < 864e5 ? goal.pass : nextPass();
}
const passOn = (p) => { const ms = skyMs(); return !!p && ms >= p.start.t && ms <= p.end.t; };
const dir8 = (q) => COMPASS[Math.round(q.az / 22.5) % 16];
const passWay = (p) => `${dir8(p.start)} to ${dir8(p.end)}`, passLook = (p) => `${altTxt(p.top.alt)} high · ${magTxt(p.mag)}`;
function drawStation() {
  const p = goalPass();
  if (p) { // the arc across the sky: solid where it can be seen
    ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = guideCol();
    for (const seen of [false, true]) {
      ctx.globalAlpha = seen ? 0.9 : 0.35; ctx.lineWidth = seen ? 2 : 1.2; ctx.setLineDash(seen ? [] : [3, 6]); ctx.beginPath(); let pen = false;
      for (const q of p.path) {
        const h = dirOf(q.alt, q.az); proj(h[0], h[1], h[2]);
        if (q.seen !== seen || P.c < (camOn ? 0.12 : 0.05)) { pen = false; continue; }
        if (pen) ctx.lineTo(P.x, P.y); else { ctx.moveTo(P.x, P.y); pen = true; }
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.fillStyle = guideCol(); ctx.font = "600 13px " + uiFont;
    for (const q of [p.start, p.top, p.end]) {
      const h = dirOf(q.alt, q.az); proj(h[0], h[1], h[2]); if (P.c < 0.1 || !onScreen(0)) continue;
      ctx.beginPath(); ctx.arc(P.x, P.y, 3, 0, Math.PI * 2); ctx.fill(); ctx.fillText(hm(q.t), P.x + 8, P.y - 8);
    }
    ctx.restore();
  }
  if (!station.h || station.alt < 0 || !(station.seen || p || (pinned && pinned.t === "z"))) return;
  proj(station.h[0], station.h[1], station.h[2]); if (!onScreen(10)) return;
  const x = P.x, y = P.y;
  ctx.globalAlpha = station.seen ? 1 : 0.45; ctx.fillStyle = "#fff"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6;
  ctx.fillRect(x - 2.5, y - 2.5, 5, 5); ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y);
  for (const dx of [-8.5, 8.5]) { ctx.moveTo(x + dx, y - 4); ctx.lineTo(x + dx, y + 4); }
  ctx.stroke(); ctx.globalAlpha = 1;
  cands.push({ t: "z", i: 0, x, y, w: 45 });
}
function describeStation() {
  const h = station.h, up = h && station.alt > 0, aa = up ? altaz(h) : { alt: h ? station.alt : null, az: h ? altaz(h).az : null };
  const p = goalPass() || nextPass(), day = p && noonBefore(p.start.t) !== noonBefore(skyMs()) ? fmtTime(p.start.t, { weekday: "short" }) + " " : "";
  return { key: "z0", kind: "Satellite", name: "Space Station", alias: "ISS",
    a: [["Distance", h ? nf(sig(station.km, 3), 0) + " km" : "—"], ["Size", "109 m"], ["Speed", "7.7 km/s"]],
    s1l: "Brightness", s1: station.seen ? magTxt(station.mag) : p ? magTxt(p.mag) : "—", alt: aa.alt, az: aa.az,
    pass: p ? `Appears ${day}${hm(p.start.t)} ${dir8(p.start)} · highest ${hm(p.top.t)} (${altTxt(p.top.alt)}) · gone ${hm(p.end.t)}` : orbitGood(skyMs()) ? "No visible pass before " + fmtTime(orbit.epoch + ORBIT_DAYS * 864e5, { day: "numeric", month: "long" }) : "",
    fact: "Looks like a very bright star gliding across the sky in a few minutes, without blinking.",
    meta: sentence([orbit && `It circles Earth every ${Math.round(2 * Math.PI / orbit.sat.no)} minutes${station.up ? `, about ${nf(sig(station.up, 2), 0)} km up` : ""}`, "People have lived aboard since November 2000"]) };
}
const stationSymbol = '<svg viewBox="-12 -12 24 24" aria-hidden="true" fill="none" stroke="#ece8dc" stroke-width="1.6"><path d="M-10 0H10M-8-5V5M-5-5V5M5-5V5M8-5V5"/><rect x="-2" y="-2.5" width="4" height="5" fill="#ece8dc"/></svg>';
function openPass(p) { // tonight's pass stays in live time, so the station comes along when it is due; any other moves the map there
  closeS("tonightScrim");
  if (!(T === null && p.start.t - Date.now() < 432e5)) setWall(utcToWall(p.start.t));
  setGoal({ t: "z", i: 0, pass: p, of: passes });
}

/* ---------- meteor showers ---------- */
// IMO calendar 2027, the showers with 10 or more meteors an hour: solar longitude of the peak (J2000), the radiant's right ascension and declination
// then (°), hourly rate in a perfect sky, how fast it drops away from the peak (Jenniskens 1994), speed in km/s, and what the dust comes from. Object type "r"
const SHOWERS = [
  ["Quadrantids", 283.15, 230, 49, 80, 2.5, 41, "asteroid 2003 EH1"], ["Lyrids", 32.32, 271, 34, 18, 0.22, 49, "Comet Thatcher"], ["Eta Aquariids", 45.5, 338, -1, 50, 0.08, 66, "Halley's Comet"],
  ["Delta Aquariids", 128, 340, -16, 25, 0.09, 41, "Comet Machholz"], ["Perseids", 140, 48, 58, 100, 0.35, 59, "Comet Swift–Tuttle"], ["Orionids", 208, 95, 16, 20, 0.12, 66, "Halley's Comet"],
  ["Leonids", 235.27, 152, 22, 15, 0.39, 71, "Comet Tempel–Tuttle"], ["Geminids", 262.2, 112, 33, 150, 0.39, 35, "asteroid Phaethon"], ["Ursids", 270.7, 217, 76, 10, 0.61, 33, "Comet Tuttle"],
];
const radiants = SHOWERS.map(() => ({ h: null, on: false })); // where the meteors come from at the displayed moment, and whether there are any
const equinox = (t) => 0.01397 * (t.ut / 365.25); // how far longitudes have moved on since 2000 (°)
// days (nearly: degrees of the Sun's way) since the peak. A radiant keeps its distance from the Sun, so it moves about 1° a day along the ecliptic
function sincePeak(i, t) { return wrap180(A.SunPosition(t).elon - equinox(t) - SHOWERS[i][1]); }
function radiantAt(i, t, off = sincePeak(i, t)) {
  const [, , ra, dec] = SHOWERS[i], v = [Math.cos(dec * D) * Math.cos(ra * D), Math.cos(dec * D) * Math.sin(ra * D), Math.sin(dec * D)]; if (Math.abs(off) > 30) return v;
  const e = 23.4393 * D, y = v[1] * Math.cos(e) + v[2] * Math.sin(e), z = v[2] * Math.cos(e) - v[1] * Math.sin(e), c = Math.cos(off * D), n = Math.sin(off * D), x2 = v[0] * c - y * n, y2 = v[0] * n + y * c;
  return [x2, y2 * Math.cos(e) - z * Math.sin(e), z * Math.cos(e) + y2 * Math.sin(e)];
}
function updateRadiants(t) {
  const sun = A.SunPosition(t).elon - equinox(t);
  radiants.forEach((r, i) => {
    const off = wrap180(sun - SHOWERS[i][1]), v = radiantAt(i, t, off); r.h = horOf(v[0], v[1], v[2]);
    r.on = Math.abs(off) < Math.max(1.5, Math.log10(SHOWERS[i][4] / 3) / SHOWERS[i][5]); // about 3 an hour in a perfect sky
  });
}
// the first peak after a moment, and the hour near it with the most meteors here, allowing for the radiant's height, darkness and moonlight
function showerFrom(i, from, nightOf) {
  const [, lon, ra, dec, zhr, drop] = SHOWERS[i], L = (lon + equinox(timeAt(from + 182 * 864e5)) + 360) % 360; // peak longitudes are for the equinox of 2000
  const t = A.SearchSunLongitude(L, timeAt(from), 180) || A.SearchSunLongitude(L, timeAt(from + 170 * 864e5), 200); // in halves: over a whole year it can find the one after the next
  if (!t) return null;
  const e = { ra: ra / 15, dec }, peak = t.date.getTime(); let best = null;
  for (let k = -1; k <= 1; k++) {
    const sky = nightOf(peak, k), glare = (x) => (sky.moon[x] > 0 ? sky.lit : 0);
    const r = sky.pick((x) => sky.sun[x] < -12, (x) => zhr * Math.pow(10, -drop * Math.abs(sky.t(x) - peak) / 864e5) * Math.sin(Math.max(0, sky.alt(e, x)) * D) * (1 - 0.7 * glare(x)));
    if (r && (!best || r.v > best.v)) best = { v: r.v, at: sky.t(r.k), glare: glare(r.k) };
  }
  if (best) best.v *= skyHere().meteors;
  return best || { v: 0, at: peak, glare: 0 };
}
const rateTxt = (v) => `${v > 20 ? Math.round(v / 5) * 5 : Math.round(v)} an hour`;
// [angle, distance from the radiant (°)] of a few meteors, for a picture of how they fly
const STREAKS = [[0.1, 14], [0.65, 25], [1.2, 9], [1.75, 19], [2.3, 30], [2.85, 11], [3.4, 22], [3.95, 14], [4.5, 27], [5.05, 10], [5.6, 18]];
function drawRadiants() { // rays around the point; around a chosen one, meteors flying away from it
  ctx.save(); ctx.lineCap = "round";
  radiants.forEach((r, i) => {
    const mine = (o) => !!o && o.t === "r" && o.i === i, chosen = mine(goal) || mine(pinned); if (!r.h || !(r.on || chosen)) return;
    if (chosen) {
      const [a, b] = sideways(r.h); ctx.lineWidth = 2.4;
      for (const [w, far] of STREAKS) {
        const to = (d) => { const c = Math.cos(d * D), q = Math.sin(d * D), v = [0, 1, 2].map((k) => r.h[k] * c + (a[k] * Math.cos(w) + b[k] * Math.sin(w)) * q); if (v[2] < 0) return null; proj(v[0], v[1], v[2]); return P.c > 0.1 ? [P.x, P.y] : null; };
        const p = to(far), q = to(far * 1.4); if (!p || !q) continue;
        const g = ctx.createLinearGradient(p[0], p[1], q[0], q[1]); g.addColorStop(0, "rgba(200,216,255,0)"); g.addColorStop(1, "rgba(255,255,255,0.9)");
        ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
      }
    }
    proj(r.h[0], r.h[1], r.h[2]); if (!onScreen(12)) return; const x = P.x, y = P.y;
    ctx.strokeStyle = "rgba(190,206,245,0.9)"; ctx.lineWidth = 1.4; ctx.beginPath();
    for (let k = 0; k < 8; k++) { const c = Math.cos(k * Math.PI / 4), q = Math.sin(k * Math.PI / 4); ctx.moveTo(x + c * 4, y + q * 4); ctx.lineTo(x + c * 8.5, y + q * 8.5); }
    ctx.stroke(); cands.push({ t: "r", i, x, y, w: 14 });
  });
  ctx.restore();
}
let showerNow = { key: "" };
function describeShower(o) {
  const [name, , , , , , speed, source] = SHOWERS[o.i], from = Math.floor(skyMs() / 864e5 - 15) * 864e5, aa = altaz(radiants[o.i].h), key = [o.i, from, S.lat, S.lon, S.sky, S.tz].join();
  if (showerNow.key !== key) showerNow = { key, ...showerFrom(o.i, from, nightsNear()) }; // the last peak, if it is less than two weeks ago
  const q = showerNow, seen = q.v >= 0.5;
  return { key: "r" + o.i, kind: "Meteor shower", name, alias: "",
    a: [["Peak", q.at ? fmtTime(q.at, { day: "numeric", month: "short" }) : "—"], ["Best at", seen ? hm(q.at) : "—"], ["Moonlight", !seen ? "—" : q.glare > 0.5 ? "Bright" : q.glare > 0.15 ? "Some" : "None"]],
    s1l: "Meteors", s1: seen ? rateTxt(q.v) : "—", alt: aa.alt, az: aa.az,
    fact: "Its meteors can flash anywhere in the sky, but their paths all lead back to this point.",
    meta: `They are dust from ${source}, burning up at ${speed} km/s.` };
}

/* ---------- aurora ---------- */
// NOAA's forecast of the planetary K index (Kp, 0 quiet to 9 an extreme storm), three-hourly for about three days; stored twice a day by
// .github/workflows/station.yml. The stronger the storm, the closer to the equator the aurora comes. Object type "a"
const AURORA_URL = "https://raw.githubusercontent.com/marx1980/NightGlass/station-data/aurora.json";
let kpNow = null, auroraAsked = 0; // { from, kp: [] }
function setKp(o) {
  try {
    const from = Date.parse(o.from), kp = o.kp.map((x) => (typeof x === "number" && x >= 0 && x <= 9 ? x : null)); if (!isFinite(from) || !kp.length) return false;
    kpNow = { from, kp }; eventsKey = noticeKey = ""; return true;
  } catch (e) { return false; } // damaged: treated as missing
}
async function loadKp() { // at most once an hour; the stored copy serves until then, and offline
  if (Date.now() - auroraAsked < 36e5) return; auroraAsked = Date.now();
  try {
    const r = await fetch(AURORA_URL, { cache: "no-cache" }); if (!r.ok) return;
    const o = await r.json(); if (!setKp(o)) return;
    try { localStorage.setItem("nightglass-aurora", JSON.stringify(o)); } catch (e) {}
    cardDirty = dirty = true; idle(showNotice); if (!$("tonightScrim").hidden && !$("tonightPane").hidden) fillTonight();
  } catch (e) { auroraAsked = 0; } // no connection: ask again next time
}
const kpAt = (ms) => { const v = kpNow && kpNow.kp[Math.floor((ms - kpNow.from) / 108e5)]; return v == null ? null : v; };
// magnetic latitude: the field line through this place is followed out to its highest point, and that tells which part of the aurora's ring it belongs to.
// It differs from the latitude on the map by up to 12°: New York is closer to the aurora than Rome, although both lie at 41° north
function magLat(lat, lon, year) {
  const la = Math.atan(0.99331 * Math.tan(Math.max(-89.9, Math.min(89.9, lat)) * D)), r0 = 6371.2 + 110; let sign = 0;
  const pull = (p) => { // the direction of the field there, away from the Earth
    const r = Math.hypot(...p), s = Math.hypot(p[0], p[1]) / r, c = p[2] / r, lon = Math.atan2(p[1], p[0]), cl = Math.cos(lon), sl = Math.sin(lon), [n, e, d] = magField(s, c, lon / D, r, year);
    if (!sign) sign = d > 0 ? -1 : 1; return norm([-n * c * cl - e * sl - d * s * cl, -n * c * sl + e * cl - d * s * sl, n * s - d * c].map((x) => x * sign));
  };
  let p = [Math.cos(la) * Math.cos(lon * D), Math.cos(la) * Math.sin(lon * D), Math.sin(la)].map((x) => x * r0), far = r0;
  for (let k = 0; k < 500; k++) {
    const h = 0.04 * Math.hypot(...p), a = pull(p), b = pull(p.map((x, i) => x + a[i] * h / 2)); p = p.map((x, i) => x + b[i] * h);
    const r = Math.hypot(...p); if (r < far) break; far = r;
  }
  return -sign * Math.acos(Math.sqrt(r0 / far)) / D;
}
let magKept = { key: "" };
function magHere() { // { lat, az: the way to the aurora }
  const key = [S.lat, S.lon].join(); if (magKept.key === key) return magKept;
  const year = new Date().getUTCFullYear(), lat = magLat(S.lat, S.lon, year); return (magKept = { key, lat, az: (declination(S.lat, S.lon, year) + (lat < 0 ? 540 : 360)) % 360 });
}
// NOAA's rule: around midnight the edge of the aurora is at 66° magnetic latitude for Kp 0 and 2° closer to the equator for each step of Kp; it shows
// from up to 1000 km, or 9°, away (https://www.spaceweather.gov/content/tips-viewing-aurora). Earlier and later the ring draws back toward the pole
const REACH = 9, edgeOff = (kp, hours = 0) => 66 - 2 * kp + 3 * (1 - Math.cos(hours * 15 * D)) - Math.abs(magHere().lat);
// the chance in the night from local noon t0: { off: how far away its edge gets (°, less than 0 when it passes overhead), kp, at, first }; null when it is
// too light or beyond the forecast
function auroraOn(t0, sky = nightSky(t0), from = skyMs()) {
  const mid = sky.sun.indexOf(Math.min(...sky.sun)); let all = 0, known = 0, best = null, first = null;
  for (let k = 0; k < 145; k++) {
    const t = sky.t(k); if (sky.sun[k] > -9 || t < from - STEP) continue; all++; const kp = kpAt(t); if (kp === null) continue; known++;
    const off = edgeOff(kp, (k - mid) * STEP / 36e5); if (!best || off < best.off) best = { off, kp, at: Math.max(from, t) }; if (off <= REACH && first === null) first = Math.max(from, t);
  }
  return known && known >= all * 0.6 ? { ...best, first } : null;
}
let auroraKept = { key: "" };
function auroraTonight(noon = night(true).noon) {
  const t0 = wallToUtc(noon), key = [t0, Math.floor(skyMs() / STEP), S.lat, S.lon, kpNow && kpNow.from].join(); if (auroraKept.key !== key) auroraKept = { key, q: kpNow && auroraOn(t0) };
  return auroraKept.q;
}
const comes = (q) => !!q && q.off <= REACH;
// how high something h km up stands from `off` degrees away
const heightAt = (off, h) => { const a = Math.max(0.5, off) * D; return Math.atan2(Math.cos(a) - 6371 / (6371 + h), Math.sin(a)) / D; };
const auroraAlt = (q) => (comes(q) ? heightAt(q.off, 170) : 5);
const auroraWay = (q) => { const side = magHere().lat < 0 ? "south" : "north"; return q.off <= 1 ? "overhead" : (q.off <= 4.5 ? "in the " : "low in the ") + side; };
const auroraRow = (q, stops) => listRow(symbol({ t: "a" }), "Aurora", `${cap(auroraWay(q))} · Kp ${nf(q.kp, 1)}`, T === null && q.at - skyMs() < 3e5 ? "Now" : hm(q.at), `${altTxt(auroraAlt(q))} ${COMPASS[Math.round(magHere().az / 22.5) % 16]}`,
  stopAt(stops, { t: "a", i: 0, first: q.first, best: q.at, go: () => { closeS("tonightScrim"); setGoal({ t: "a", i: 0 }); } }));
function drawAurora() { // where to look for it: a curtain along its edge, 100 to 260 km up
  if (![goal, pinned].some((o) => o && o.t === "a")) return; const q = auroraTonight(); if (!comes(q)) return;
  const m = magHere(), c0 = (90 - Math.abs(m.lat)) * D, c1 = Math.max(4 * D, c0 - Math.max(0.5, q.off) * D), pts = [];
  for (let w = -80; w <= 80; w++) {
    const f = 75 * Math.pow(w / 80, 3) * D, off = Math.acos(Math.min(1, Math.cos(c0) * Math.cos(c1) + Math.sin(c0) * Math.sin(c1) * Math.cos(f))) / D, az = m.az + Math.atan2(Math.sin(c1) * Math.sin(f), Math.cos(c1) * Math.sin(c0) - Math.sin(c1) * Math.cos(c0) * Math.cos(f)) / D * (m.lat < 0 ? -1 : 1);
    const at = (h) => { const v = dirOf(heightAt(off, h), az); proj(v[0], v[1], v[2]); return P.c > 0.1 ? [P.x, P.y] : null; }; pts.push(heightAt(off, 260) > 0 && [at(100), at(260), az]); // the steps are finer in the middle, where it is closest
  }
  ctx.save();
  for (let k = 1; k < pts.length; k++) {
    const a = pts[k - 1], b = pts[k]; if (!a || !b || !a[0] || !a[1] || !b[0] || !b[1]) continue;
    const g = ctx.createLinearGradient(a[0][0], a[0][1], a[1][0], a[1][1]), s = 0.36 + 0.13 * Math.sin(a[2] * 0.43) + 0.1 * Math.sin(a[2] * 0.17 + 1);
    g.addColorStop(0, "rgba(120,255,170,0)"); g.addColorStop(0.08, `rgba(120,255,170,${s})`); g.addColorStop(0.45, `rgba(90,230,160,${s * 0.45})`); g.addColorStop(0.75, `rgba(220,90,140,${s * 0.25})`); g.addColorStop(1, "rgba(220,70,120,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(...a[0]); ctx.lineTo(...b[0]); ctx.lineTo(...b[1]); ctx.lineTo(...a[1]); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  const v = goalH({ t: "a", i: 0 }); proj(v[0], v[1], v[2]); if (onScreen(0)) cands.push({ t: "a", i: 0, x: P.x, y: P.y, w: 10 });
}
function describeAurora() {
  const m = magHere(), q = auroraTonight(), need = Math.max(0, edgeOff(0) - REACH) / 2, sees = comes(q), light = !night(true).dark && Math.min(...nightSky(wallToUtc(night(true).noon)).sun) > -9;
  return { key: "a0", kind: m.lat < 0 ? "Southern lights" : "Northern lights", name: "Aurora", alias: "",
    a: [["Forecast", q ? "Kp " + nf(q.kp, 1) : "—"], ["Needed here", need > 9 ? "—" : "Kp " + nf(need, 1)], ["Best at", sees ? hm(q.at) : "—"]],
    s1l: "Chance", s1: !q ? "—" : q.off <= 1 ? "Good" : q.off <= 4.5 ? "Fair" : sees ? "Low" : "None", alt: sees ? auroraAlt(q) : null, az: m.az,
    fact: light ? "The nights are too light now." : need > 9 ? "It doesn't come this close to the equator." : !kpNow ? "The forecast needs a connection." : !q ? "The forecast reaches about three days ahead." : sees ? "A phone's night mode shows it before your eyes do." : "",
    meta: "Kp is the strength of the magnetic storm: 0 is quiet, 9 extreme. The forecast is NOAA's." };
}

/* ---------- events: the coming year, as seen from here ---------- */
const noonBefore = (ms) => wallToUtc(Math.floor((utcToWall(ms) - 432e5) / 864e5) * 864e5 + 432e5);
// the nights around a moment, each worked out once
const nightsNear = () => { const nights = {}; return (x, shift = 0) => { const t0 = noonBefore(x + shift * 864e5); return nights[t0] || (nights[t0] = nightSky(t0)); }; };
const upTxt = (g, ms) => { const h = altAzAt(g, ms); return `${altTxt(h.alt)} up, ${COMPASS[Math.round(h.az / 22.5) % 16]}`; };
const bodyI = (n) => bod.findIndex((b) => b.n === n);
// the bright stars on the Moon's way, and the Pleiades
const STOPS = [...["Aldebaran", "Pollux", "Regulus", "Spica", "Antares"].map((n) => ({ t: "s", i: +Object.keys(NAMES).find((i) => NAMES[i][0] === n) })), { t: "m", i: MES.findIndex((m) => m[0] === "M45") }];
// the stars that the Moon can hide and that show beside it, brightest first; seven: the Pleiades among them
const HIDEABLE = [];
for (let i = 0; i < NS && st[i * 4 + 2] <= 4.4; i++) {
  const v = [sEq[i * 3], sEq[i * 3 + 1], sEq[i * 3 + 2]], p = STOPS[5].i * 3, seven = dot(v, [mEq[p], mEq[p + 1], mEq[p + 2]]) > Math.cos(D);
  if ((seven || (st[i * 4 + 2] <= 3.1 && NAMES[i])) && Math.abs(v[2] * Math.cos(23.44 * D) - v[1] * Math.sin(23.44 * D)) < Math.sin(6.8 * D)) HIDEABLE.push({ t: "s", i, v, seven });
}
// from when to when the Moon hides something, seen from here, at its passage around the moment t; null if it passes beside it.
// Checked against the British Astronomical Association's times for Regulus on 29 March 2026 in four cities: 12 seconds apart at most
function hiddenAt(g, t) {
  let e = null;
  if (g.t === "s") { // a star keeps still, but the Earth's motion shifts it by up to 20″, which is 40 seconds of the Moon's way
    const at = timeAt(t), q = A.BaryState("Earth", at), r = A.EquatorFromVector(A.RotateVector(A.Rotation_EQJ_EQD(at), new A.Vector(g.v[0] + q.vx / 173.1446, g.v[1] + q.vy / 173.1446, g.v[2] + q.vz / 173.1446, at))); e = { ra: r.ra, dec: r.dec };
  }
  const gap = (x) => { const m = eqAt(MOON, x); return angle(m, e || eqAt(g, x)) - Math.asin(WIKI.Moon.r / (m.dist * AU_KM)) / D; };
  let mid = t, least = Infinity; for (let k = -18; k <= 18; k++) { const v = gap(t + k * 9e5); if (v < least) { least = v; mid = t + k * 9e5; } }
  if (least > 0.2) return null;
  let a = mid - 9e5, b = mid + 9e5; while (b - a > 2e4) { const c = (b - a) / 3; if (gap(a + c) < gap(b - c)) b -= c; else a += c; } mid = (a + b) / 2;
  if (gap(mid) >= 0) return null;
  const edge = (side) => { let i = mid, o = mid + side * 45e5; while (Math.abs(o - i) > 2e3) { const c = (i + o) / 2; if (gap(c) < 0) i = c; else o = c; } return (i + o) / 2; };
  return { from: edge(-1), to: edge(1) };
}
// Runs a long sum bit by bit, so that the page keeps answering: 12 ms at a time, up to the next yield. null as soon as same() says that it is no longer needed
async function inBits(sum, same) {
  for (;;) {
    const end = performance.now() + 12; let r; do r = sum.next(); while (!r.done && performance.now() < end);
    if (r.done) return r.value; await new Promise((f) => setTimeout(f)); if (!same()) return null;
  }
}
function* events(from = skyMs(), span = 366) { // `span` in days
  const DAY = 864e5, to = from + span * DAY, ms = (t) => t.date.getTime(), out = [], later = [], phases = [], nightOf = nightsNear();
  const add = (e) => { if (e.at >= from) (e.at <= to ? out : later).push(e); };
  for (let q = A.SearchMoonQuarter(timeAt(from)); ms(q.time) < to; q = A.NextMoonQuarter(q)) { phases.push({ at: ms(q.time), q: q.quarter }); yield; }

  // eclipses that can be seen from here; when none falls in this year, the next one goes under Later
  for (let e = A.SearchLunarEclipse(timeAt(from - DAY)), n = 0; n < 40; e = A.NextLunarEclipse(e.peak), n++) {
    yield;
    if (ms(e.peak) > to && (later.length || out.some((x) => x.lunar))) break;
    if (e.kind === "penumbral" || (ms(e.peak) > to && e.obscuration < 0.1)) continue; // hardly to be noticed
    const peak = ms(e.peak), a = peak - e.sd_partial * 6e4, b = peak + e.sd_partial * 6e4;
    let first = null, last = null, at = null;
    for (let x = a; x <= b; x += 3e5) if (altAzAt(MOON, x).alt > 0) { if (first === null) first = x; last = x; if (at === null || Math.abs(x - peak) < Math.abs(at - peak)) at = x; }
    if (at === null) continue;
    const total = e.kind === "total" && peak - e.sd_total * 6e4 < last && peak + e.sd_total * 6e4 > first;
    add({ at, start: Math.max(a, first), end: Math.min(b, last), lunar: true, g: MOON, pic: "lunar", title: (total ? "Total" : "Partial") + " lunar eclipse",
      sub: [total ? `total ${hm(Math.max(first, peak - e.sd_total * 6e4))} to ${hm(Math.min(last, peak + e.sd_total * 6e4))}` : at === peak || e.kind === "partial" ? `${Math.max(1, Math.round(e.obscuration * 100))}% covered` : "",
        first > a + 3e5 ? "Moon rises eclipsed" : last < b - 6e5 ? "Moon sets eclipsed" : `${hm(a)} to ${hm(b)}`] });
  }
  for (let e = A.SearchLocalSolarEclipse(timeAt(from - DAY), observer()), n = 0; n < 40; e = A.NextLocalSolarEclipse(e.peak.time, observer()), n++) {
    yield; const peak = ms(e.peak.time), a = ms(e.partial_begin.time), b = ms(e.partial_end.time), up = e.peak.altitude > 0;
    const first = e.partial_begin.altitude > 0 ? a : passOf(SUN, b).rise, last = e.partial_end.altitude > 0 ? b : passOf(SUN, a).set;
    if (first != null && last != null && last > first) {
      const at = Math.max(first, Math.min(last, peak));
      add({ at, start: first, end: last, g: SUN, pic: "solar", title: cap(up ? e.kind : "partial") + " solar eclipse",
        sub: [up && (e.kind === "partial" ? `${Math.max(1, Math.round(e.obscuration * 100))}% covered` : `${e.kind} ${hm(ms(e.total_begin.time))} to ${hm(ms(e.total_end.time))}`),
          first > a ? "Sun rises eclipsed" : last < b ? "Sun sets eclipsed" : `${hm(a)} to ${hm(b)}`, "eclipse glasses"] });
    }
    if (peak > to || out.some((x) => x.pic === "solar" && peak > to - 180 * DAY)) break;
  }

  // the seasons: at that moment, but the map shows the Sun at its highest that day
  for (let y = new Date(from).getUTCFullYear(), k = 0; k <= Math.ceil(span / 365) * 4 + 4; k++) {
    yield; const q = A.Seasons(y + (k >> 2)), at = ms([q.mar_equinox, q.jun_solstice, q.sep_equinox, q.dec_solstice][k % 4]), i = (k + (S.lat < 0 ? 2 : 0)) % 4, noon = noonBefore(at + 432e5), p = passOf(SUN, noon), long = p.set - p.rise;
    const light = p.never ? "no sunrise" : p.always ? "the Sun stays up" : `${Math.floor(Math.round(long / 6e4) / 60)} h ${Math.round(long / 6e4) % 60} min of daylight`;
    add({ at, look: p.top || noon, g: SUN, title: Math.abs(S.lat) < 10 ? ["March equinox", "June solstice", "September equinox", "December solstice"][k % 4] : ["Spring equinox", "Summer solstice", "Autumn equinox", "Winter solstice"][i], sub: [i % 2 && Math.abs(S.lat) >= 10 && (i === 1 ? "longest day" : "shortest day"), light] });
  }

  // outer planets opposite the Sun, inner ones farthest from it
  const see = (g, x, sunMax, minAlt) => { // best moment of that night
    const sky = nightOf(x), at = sky.track(g), r = sky.pick((k) => sky.sun[k] < sunMax, (k) => sky.alt(at(k), k));
    return r && r.v >= minAlt ? sky.t(r.k) : null;
  };
  for (const n of ["Mars", "Jupiter", "Saturn", "Uranus", "Neptune"]) {
    yield; const t = A.SearchRelativeLongitude(n, 0, timeAt(from - DAY)), g = { t: "b", i: bodyI(n) };
    if (ms(t) > to) continue;
    const at = see(g, ms(t), -12, 10), mag = A.Illumination(n, t).mag;
    if (at) add({ at, g, title: n + " at its brightest", sub: ["opposition", magTxt(mag) + (mag > 5 ? ", binoculars" : "")] });
  }
  for (const n of ["Mercury", "Venus"]) for (let e = A.SearchMaxElongation(n, timeAt(from - DAY)); ms(e.time) < to; e = A.SearchMaxElongation(n, e.time.AddDays(5))) {
    yield; const g = { t: "b", i: bodyI(n) }, at = see(g, ms(e.time), -6, 8);
    if (at) add({ at, g, title: `${n} in the ${e.visibility} sky`, sub: [upTxt(g, at), `${Math.round(e.elongation)}° from the Sun`] });
  }

  // two of the bright ones side by side
  const five = ["Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"], days = span + 2;
  const dirs = five.map(() => []);
  for (const [k, n] of five.entries()) for (let d = 0; d < days; d++) { const v = A.GeoVector(n, timeAt(from + (d - 1) * DAY), false); dirs[k].push(norm([v.x, v.y, v.z])); if (d % 20 === 0) yield; }
  const sepOf = (a, b, d) => Math.acos(Math.min(1, dot(dirs[a][d], dirs[b][d]))) / D;
  // when the Moon goes by a star, or by a planet, within `reach` degrees, seen from the middle of the Earth
  const way = dirs[0], turn = way.slice(1).map((v, d) => norm(cross(way[d], v)));
  const passages = (dirAt, reach) => {
    const r = [], most = Math.sin(reach * D);
    for (let d = 0; d < days - 1; d++) {
      const u = dirAt(d), n = turn[d]; if (Math.abs(dot(n, u)) > most) continue;
      const along = Math.atan2(dot(u, cross(n, way[d])), dot(u, way[d])), all = Math.acos(dot(way[d], way[d + 1])); if (along >= 0 && along < all) r.push(from + (d - 1 + along / all) * DAY);
    }
    return r;
  };
  // hidden by the Moon, if it can be seen going or coming back: with the Moon up, the sky dark enough and the star not lost beside a full Moon
  const covers = [], taken = (g, x) => covers.some((c) => Math.abs(c.from - x) < 0.6 * DAY && (c.g.t === g.t && c.g.i === g.i || (c.g.seven && g.t === "m")));
  const cover = (g, mag, t) => {
    if (g.t === "s" && mag > (A.Illumination("Moon", timeAt(t)).phase_fraction > 0.9 ? 2.1 : 4.4)) return;
    const c = hiddenAt(g, t), sun = mag < 0 ? -1 : mag < 1.6 ? -4 : -9; if (!c) return;
    const seen = [c.from, c.to].map((x) => altAzAt(MOON, x).alt > 5 && altAzAt(SUN, x).alt < sun); if (seen[0] || seen[1]) covers.push({ g, mag, ...c, seen, name: goalName(g) });
  };
  for (const g of HIDEABLE) for (const t of passages(() => g.v, 1.5)) { cover(g, st[g.i * 4 + 2], t); yield; }
  for (let b = 1; b < 6; b++) for (const t of passages((d) => dirs[b][d], 1.5)) { cover({ t: "b", i: bodyI(five[b]) }, A.Illumination(five[b], timeAt(t)).mag, t); yield; }
  for (const c of covers) {
    if (c.g.seven && covers.some((x) => x.g.seven && x !== c && Math.abs(x.from - c.from) < DAY && (x.mag < c.mag))) continue; // of the Pleiades, the brightest stands for them all
    const at = c.seen[0] ? c.from : c.to, all = c.g.seven ? covers.filter((x) => x.g.seven && Math.abs(x.from - c.from) < DAY).sort((a, b) => a.from - b.from) : [c];
    if (c.g.seven) { const first = all[0].seen[0] ? all[0].from : all[0].to; add({ at: first, start: first, end: Math.max(...all.map((x) => (x.seen[1] ? x.to : x.from))), g: c.g, pic: "cover", title: "Moon crosses the Pleiades", sub: ["hides " + listing(all.map((x) => x.name)), upTxt(MOON, first)] }); continue; }
    add({ at, start: at, end: c.seen[1] ? c.to : at, g: c.g, pic: "cover", title: "Moon hides " + c.name, sub: [c.seen[0] ? c.seen[1] && `back at ${hm(c.to)}` : "comes back out", upTxt(MOON, at), c.mag > 2.5 && "binoculars"] });
  }
  // the Moon beside a bright star or the Pleiades, at the hour when they stand closest while both are up
  for (const g of STOPS) {
    const a = g.t === "s" ? sEq : mEq, v = [a[g.i * 3], a[g.i * 3 + 1], a[g.i * 3 + 2]];
    for (const t of passages(() => v, 5)) {
      yield; if (taken(g, t)) continue; const e = eqAt(g, t); let best = null;
      for (let k = -1; k <= 1; k++) {
        const sky = nightOf(t, k), r = sky.pick((x) => sky.t(x) >= from && sky.sun[x] < (g.t === "m" ? -12 : -6) && sky.moon[x] > 8 && sky.alt(e, x) > 8, (x) => -angle(sky.moonAt(x), e));
        if (r && (!best || r.v > best.v)) best = { v: r.v, at: sky.t(r.k), lit: sky.lit };
      }
      if (best && best.v > -3 && !(g.t === "m" && best.lit > 0.95)) add({ at: best.at, g, pair: [MOON, g], title: "Moon and " + (g.t === "m" ? "the " : "") + goalName(g), sub: [nf(-best.v, 1) + "° apart", upTxt(MOON, best.at)] });
    }
  }
  for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) {
    if (!a && five[b] === "Mercury") continue; // too deep in twilight
    const near = a ? 4 : 14, reach = a ? 3 : 1, minAlt = a ? 5 : 8;
    for (let d = 1; d < days - 1; d++) {
      const s = sepOf(a, b, d); if (s > near || s > sepOf(a, b, d - 1) || s >= sepOf(a, b, d + 1)) continue;
      const ga = { t: "b", i: bodyI(five[a]) }, gb = { t: "b", i: bodyI(five[b]) }; if (!a && taken(gb, from + (d - 1) * DAY)) continue;
      let best = null; yield;
      for (let k = -reach; k <= reach; k++) { // the night on which they stand closest while both are up
        const sky = nightOf(from + (d - 1) * DAY, k), pa = a ? sky.track(ga) : sky.moonAt, pb = sky.track(gb);
        const r = sky.pick((x) => sky.t(x) >= from && sky.sun[x] < -6 && sky.alt(pa(x), x) > minAlt && sky.alt(pb(x), x) > minAlt, (x) => -angle(pa(x), pb(x)));
        if (r && (!best || r.v > best.v)) best = { v: r.v, at: sky.t(r.k) };
      }
      if (!best || best.v < -3 || (a && A.Illumination(five[a], timeAt(best.at)).mag > 2)) continue;
      add({ at: best.at, g: gb, pair: [ga, gb], title: `${five[a]} and ${five[b]}`, sub: [nf(-best.v, 1) + "° apart", upTxt(gb, best.at)] });
    }
  }

  for (const [i, [name]] of SHOWERS.entries()) {
    yield; const r = showerFrom(i, from - DAY, nightOf); if (!r || r.v < 3) continue;
    add({ at: r.at, g: { t: "r", i }, title: name.slice(0, -1) + " meteors", sub: ["up to " + rateTxt(r.v), r.glare > 0.5 ? "bright Moon" : r.glare > 0.15 ? "some moonlight" : "no moonlight"] });
  }
  // Algol, for the coming month only: it dims every third day
  for (const q of algolDips(from, Math.min(to, from + 30 * DAY))) add({ at: q.at, start: q.start, end: q.end, g: q.g, pic: "dim", often: true, title: "Algol dims", sub: ["to a third of its light", upTxt(q.g, q.at)] });
  // the nova while it is bright enough: the coming night at its best
  for (let d = 0, g = { t: "s", i: NOVA }; d < 2; d++) { const x = from + d * DAY, mag = novaMag(x), at = mag <= Math.min(8, skyHere().bin) && see(g, x, -12, 10); if (at && at >= from) { add({ at, g, nova: true, title: "T Coronae Borealis flares up", sub: [magTxt(mag), upTxt(g, at)] }); break; } }
  // the aurora, as far as the forecast reaches
  for (let d = 0; kpNow && d < 5; d++) { const x = from + d * DAY, q = auroraOn(noonBefore(x), nightOf(x), from); if (comes(q)) add({ at: q.at, g: { t: "a", i: 0 }, kp: q.kp, title: "Aurora", sub: [auroraWay(q), "Kp " + nf(q.kp, 1)] }); }
  // comets: the night on which one is brightest while it can be seen in the dark, if binoculars show it then
  for (const [i, m] of minors.entries()) {
    const c = m.el.comet; if (!c) continue; const g = { t: "k", i }; let best = null;
    for (let d = -20; d < 366; d += 2) {
      if (d % 10 === 0) yield;
      const x = noonBefore((Math.floor(from / DAY / 2) * 2 + d + 0.9) * DAY), [h, e] = minorGeo(m.el, timeAt(x + 432e5)), mag = cometMag(c, Math.hypot(...h), Math.hypot(...e)); if (mag + 1 > skyHere().binSoft || (best && mag >= best.mag) || Math.abs(x / DAY + 2440587.5 - c.epoch) > COMET_DAYS) continue;
      const sky = nightOf(x + 432e5), at = sky.track(g), r = sky.pick((k) => sky.sun[k] < -12, (k) => sky.alt(at(k), k)); if (r && r.v >= 10) best = { mag, at: sky.t(r.k) };
    }
    if (best) add({ at: best.at, g, title: "Comet " + m.el[0].replace(/^\d+P\//, ""), sub: ["brightest", magTxt(best.mag), upTxt(g, best.at)] });
  }
  const byTime = (a, b) => a.at - b.at;
  return { list: out.sort(byTime), later: later.filter((e) => e.pic === "solar" || e.pic === "lunar").sort(byTime), phases };
}
// the map's own symbols, as small pictures for lists
const svg = (x) => `<svg viewBox="-12 -12 24 24" aria-hidden="true" fill="none" stroke-width="1.6" stroke-linecap="round">${x}</svg>`;
const COMET_ICON = svg('<path d="M-6 3.5 9.5-9.5 1.5 6.5z" fill="#a8eedc" opacity="0.4"/><circle cx="-3.5" cy="4.5" r="4.4" fill="#a8eedc" opacity="0.6"/><circle cx="-3.5" cy="4.5" r="2.2" fill="#e6fff8"/>');
function symbol(o) {
  if (o.t === "k" && minors[o.i].el.comet) return COMET_ICON;
  if (o.t === "k") return svg('<path d="M0-6 6 0 0 6-6 0z" stroke="#c4b2f0"/>');
  if (o.t === "b") {
    const b = bod[o.i];
    if (b.n === "Moon") {
      const ph = A.MoonPhase(timeAt(o.best || skyMs())), k = Math.cos(ph * D), flip = (ph > 180) !== (S.lat < 0) ? -1 : 1;
      return svg(`<circle r="9" fill="#3c4048"/><path transform="scale(${flip} 1)" d="M0-9A9 9 0 0 1 0 9A${Math.abs(k) * 9} 9 0 0 ${k > 0 ? 0 : 1} 0-9" fill="#ece8dc"/>`);
    }
    return svg(`<circle r="${b.r * 1.35}" fill="${b.c}"/>` + (b.n === "Saturn" ? `<ellipse rx="10.5" ry="3.4" transform="rotate(-20)" stroke="${b.c}"/>` : ""));
  }
  if (o.t === "s") return svg(`<circle r="${Math.max(2.5, 6.5 - st[o.i * 4 + 2] * 0.8)}" fill="rgb(${sCol[o.i]})"/>`);
  if (o.t === "c") return svg('<path d="M-9 5-3-4 3-1 9-7" stroke="#8fa6d8"/><g fill="#ece8dc"><circle cx="-9" cy="5" r="1.8"/><circle cx="-3" cy="-4" r="1.8"/><circle cx="3" cy="-1" r="1.8"/><circle cx="9" cy="-7" r="1.8"/></g>');
  if (o.t === "w") return svg('<path d="M-9 5-3-4 3-1 9-7" stroke="#a6bef0"/><g fill="#ece8dc"><circle cx="-9" cy="5" r="1.8"/><circle cx="-3" cy="-4" r="1.8"/><circle cx="3" cy="-1" r="1.8"/><circle cx="9" cy="-7" r="1.8"/></g>');
  if (o.t === "h") return svg('<path d="M-10-4-5-5-1-2 0 4 7 5 9-2-1-2" stroke="#eca8bc"/>');
  if (o.t === "n") return svg('<circle r="4" fill="#ece6d6"/>');
  if (o.t === "z") return stationSymbol;
  if (o.t === "a") return svg('<path d="M-9 5C-6 1-3 8 0 4S6 1 9 5" stroke="#7dfab0"/><path d="M-8 0V-6M-4 1V-8M0-1V-9M4-2V-8M8 0V-6" stroke="#7dfab0" opacity="0.5"/>');
  if (o.t === "r") return svg('<path d="M9-9-5 5M9-1 1 7M1-9-7-1" stroke="#afc3eb"/><circle cx="-5.5" cy="5.5" r="2" fill="#fff"/>');
  if (o.t === "f") return svg('<rect x="-6" y="-6" width="12" height="12" stroke="#7fd8c4"/>');
  const ty = o.t === "m" ? MES[o.i][2] : DS[o.i][2];
  if (/^(s|e|i|G.*)$/.test(ty) && ty !== "GCl") return svg('<g transform="rotate(-30)"><ellipse rx="9.5" ry="4.6" stroke="#96cdff"/><ellipse rx="2.6" ry="1.7" fill="#fff2d2"/></g>');
  if (ty === "gc" || ty === "GCl") return svg('<circle r="7" stroke="#afc3eb" stroke-dasharray="2 3"/><circle r="2.6" fill="#afc3eb"/>');
  if (ty === "oc" || ty === "OCl" || ty === "*Ass") return svg('<circle r="7" stroke="#afc3eb" stroke-dasharray="2 3"/>');
  if (ty === "pn" || ty === "PN") return svg('<circle r="4.5" stroke="#afc3eb"/><path d="M-9 0h3M6 0h3" stroke="#afc3eb"/>');
  return svg('<rect x="-6" y="-6" width="12" height="12" stroke="#afc3eb"/>');
}
function eventSymbol(e) {
  const svg = (x) => `<svg viewBox="-12 -12 24 24" aria-hidden="true" fill="none" stroke-width="1.6" stroke-linecap="round">${x}</svg>`;
  if (e.pic === "solar") return svg('<circle r="8.5" fill="#ffd36b"/><circle cx="4" cy="-3" r="7.6" fill="#0c1222"/>');
  if (e.pic === "lunar") return svg('<circle r="8.5" fill="#c4603f"/><path d="M-6-6A8.5 8.5 0 0 0-6 6 12 12 0 0 1-6-6z" fill="#ece8dc"/>');
  if (e.pic === "cover") return svg('<circle cx="-1.5" cy="1" r="8" fill="#ece8dc"/><circle cx="8.6" cy="-5.6" r="2.2" fill="#fff"/>');
  if (e.pic === "dim") return svg(`<circle cx="1.5" r="7" fill="rgb(${sCol[e.g.i]})"/><circle cx="-3.5" cy="1.5" r="6.2" fill="#a8763c"/>`);
  if (e.pair && e.g.t === "m") return svg('<circle cx="-5" cy="3.5" r="6" fill="#ece8dc"/><g fill="#cfdcff"><circle cx="4" cy="-6" r="1.4"/><circle cx="7.4" cy="-7.6" r="1.1"/><circle cx="6.6" cy="-4" r="1.5"/><circle cx="9.6" cy="-4.6" r="1.1"/><circle cx="6" cy="-1" r="1.1"/></g>');
  if (e.pair) return svg(e.pair.map((g, i) => { if (g.t === "s") return `<circle cx="7" cy="-4.5" r="2.6" fill="rgb(${sCol[g.i]})"/>`; const b = bod[g.i], r = b.n === "Moon" ? 6 : b.r; return `<circle cx="${i ? 6 : -4}" cy="${i ? -4 : 3}" r="${r}" fill="${b.c}"/>`; }).join(""));
  return symbol(e.g);
}
function phaseSymbol(q) { // 0 new, 1 first quarter, 2 full, 3 last quarter
  const lit = (q === 1) === (S.lat >= 0) ? "M0-9A9 9 0 0 1 0 9z" : "M0-9A9 9 0 0 0 0 9z";
  return `<svg viewBox="-10 -10 20 20" aria-hidden="true"><circle r="9" fill="${q === 2 ? "#ece8dc" : "#3c4048"}"/>${q % 2 ? `<path d="${lit}" fill="#ece8dc"/>` : ""}</svg>`;
}
function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
function listRow(pic, title, sub, right, rightSub, onTap) {
  const li = el("li"), b = el("button", "obj"), i = el("i"), m = el("span", "obj-main"), r = el("span", "obj-side");
  b.type = "button"; i.innerHTML = pic;
  m.append(el("b", "", title), el("span", "", sub)); r.append(el("b", "", right), el("span", "", rightSub));
  b.append(i, m, r); b.onclick = onTap; li.append(b);
  return li;
}

function signButton(label, plus) { // the round button with a minus or a plus at the end of a row
  const b = el("button", "icon"); b.type = "button"; b.setAttribute("aria-label", label); b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14${plus ? "M12 5v14" : ""}"/></svg>`; return b;
}

/* ---------- the weather ---------- */
// Hourly forecast for the coming week from Open-Meteo (free for non-commercial use, no key). Asked for only when a list opens, at most once
// an hour, for the place rounded to 0.1° (some 10 km); the last one is kept on the phone and serves for a day. To see how sure it is, a second
// request asks three weather services for their own: the European centre, the American and the German one. Without them the first stands alone
const WX_URL = "https://api.open-meteo.com/v1/forecast?timeformat=unixtime&past_days=1&forecast_days=8", WX_MAIN = "&hourly=cloud_cover,visibility,temperature_2m,dew_point_2m,wind_speed_10m", WX_MORE = "&hourly=cloud_cover&models=ecmwf_ifs025,gfs_seamless,icon_seamless";
const wxPlace = () => [S.lat, S.lon].map((x) => (Math.round(x * 10) / 10 + 0).toFixed(1)).join();
let wx = null, wxAsked = "", wxState = ""; // wx: { place, at, t0, cloud, vis, temp, dew, wind }, one value per hour from t0, and more: the clouds of the other forecasts; wxState: "", "asking" or "failed"
const wxGood = (w) => !!w && w.place === wxPlace() && Math.abs(Date.now() - w.at) < 864e5, lists = (l) => Array.isArray(l) && l.every(Array.isArray);
try { const w = JSON.parse(localStorage.getItem("nightglass-weather")); if (w && isFinite(w.t0) && lists([w.cloud, w.vis, w.temp, w.wind])) { if (!lists(w.more)) delete w.more; if (!Array.isArray(w.dew)) w.dew = []; wx = w; } } catch (e) { /* damaged: treated as missing */ }
async function askWeather(place, what) {
  const [lat, lon] = place.split(","), r = await fetch(`${WX_URL}${what}&latitude=${lat}&longitude=${lon}`, { signal: AbortSignal.timeout ? AbortSignal.timeout(15e3) : undefined }); if (!r.ok) throw 0;
  const h = (await r.json()).hourly; if (!h.time.length) throw 0; return h;
}
async function loadWeather() {
  const place = wxPlace(), fresh = wxGood(wx) && Date.now() - wx.at < 36e5; if (wxAsked === place || (fresh && (wx.more || !S.compare))) return;
  const keep = () => { try { localStorage.setItem("nightglass-weather", JSON.stringify(wx)); } catch (e) {} }, others = S.compare ? askWeather(place, WX_MORE).catch(() => null) : null;
  wxAsked = place;
  if (!fresh) {
    wxState = "asking";
    try {
      const h = await askWeather(place, WX_MAIN); if (h.time.length !== h.cloud_cover.length) throw 0;
      if (place === wxPlace()) { wx = { place, at: Date.now(), t0: h.time[0] * 1000, cloud: h.cloud_cover, vis: h.visibility || [], temp: h.temperature_2m || [], dew: h.dew_point_2m || [], wind: h.wind_speed_10m || [] }; keep(); }
      wxState = "";
    } catch (e) { if (place === wxPlace()) wxState = "failed"; }
    redrawSky();
  }
  const h = await others;
  if (h && place === wxPlace() && wxGood(wx)) { // each forecast is a list of its own, named cloud_cover_ and the service; put on the hours of the first
    const at = new Map(h.time.map((t, i) => [t * 1000, i])), more = Object.keys(h).filter((k) => k.startsWith("cloud_cover") && Array.isArray(h[k])).map((k) => wx.cloud.map((_, i) => h[k][at.get(wx.t0 + i * 36e5)] ?? null));
    if (more.length) { wx.more = more; keep(); redrawSky(); }
  }
  if (wxAsked === place) wxAsked = "";
}
// the whole hours around a night: [start, end]
function hoursOf(n) {
  const h = 36e5, noon = wallToUtc(n.noon), off = tzOff(noon, S.tz), up = !n.set && !n.rise && n.noonAlt > 0;
  return [n.set ? Math.floor((n.set + off) / h) * h - off : noon + (up ? 6 : 0) * h, n.rise ? Math.ceil((n.rise + off) / h) * h - off : noon + (up ? 18 : 24) * h];
}
const hr = (ms) => (HOUR === "numeric" ? hm(ms).replace(":00", "") : hm(ms)); // a whole hour: 9 PM, 21:00
// cloud cover of a night by the hour, fog counting as full cover: { from, to, dark: [start, end], hours: [{ t, cover, low, high, split, fog }], text, dew }.
// With several forecasts cover is their median, low and high are the clearest and the cloudiest one, and split is an hour that is clear in one and cloudy in another
function skyOver(n, [from, to] = hoursOf(n)) {
  const h = 36e5;
  const dark = n.dark ? [n.dark, n.dawn || to] : [n.set || from, n.rise || to], out = { from, to, dark, hours: [], text: "", dew: "" };
  if (!wxGood(wx)) return out;
  for (let k = Math.max(0, Math.ceil((from - h / 2 - wx.t0) / h)); wx.t0 + k * h < to + h / 2 && k < wx.cloud.length; k++) {
    if (wx.cloud[k] == null) continue;
    const fog = wx.vis[k] != null && wx.vis[k] < 1500, all = fog ? [100] : [wx.cloud[k], ...(S.compare && wx.more ? wx.more.map((l) => l[k]).filter((x) => x != null) : [])].sort((a, b) => a - b), n = all.length;
    out.hours.push({ t: wx.t0 + k * h, k, fog, cover: (all[(n - 1) >> 1] + all[n >> 1]) / 2, low: all[0], high: all[n - 1], split: all[0] <= 30 && all[n - 1] > 60 });
  }
  const start = Math.max(dark[0], skyMs()), left = out.hours.filter((x) => x.t > start - h / 2 && x.t < dark[1] + h / 2); // the dark hours still to come
  if (!left.length || left.length < (dark[1] - start) / h - 1) return out;
  let run = [0, 0], a = 0; // the longest clear spell
  left.forEach((x, i) => { if (x.cover > 30) a = i + 1; else if (i + 1 - a > run[1] - run[0]) run = [a, i + 1]; });
  const first = run[0] === 0, last = run[1] === left.length, unsure = (l) => l.filter((x) => x.split).length * 2 >= l.length;
  if (first && last) out.text = "Clear";
  else if (run[1] - run[0] >= 3) out.text = first ? "Clear until " + hr(left[run[1] - 1].t) : last ? "Clear from " + hr(left[run[0]].t) : `Clear ${hr(left[run[0]].t)} to ${hr(left[run[1] - 1].t)}`;
  else out.text = left.filter((x) => x.fog).length * 2 > left.length ? "Fog" : mean(left, (x) => x.cover) > 70 ? "Cloudy" : unsure(left) ? "Forecasts differ" : "Partly cloudy";
  if (/^Cl/.test(out.text) && unsure(out.text === "Cloudy" ? left : left.slice(...run))) out.text = "Maybe c" + out.text.slice(1); // most of them say so, but not all
  out.dew = S.dew ? dewOver(left) : "";
  return out;
}
// dew settles on lenses when the air is nearly at its dew point and hardly moves, under a sky open enough to cool them; below freezing it is frost
function dewOver(left) {
  const wet = left.map((x) => wx.temp[x.k] != null && wx.dew[x.k] != null && wx.temp[x.k] - wx.dew[x.k] <= 2 && !(wx.wind[x.k] > 12) && (x.fog || x.cover <= 70)), a = wet.indexOf(true), b = wet.lastIndexOf(true); if (wet.filter(Boolean).length < 2) return "";
  return (wx.temp[left[a].k] < 0 ? "Frost " : "Dew ") + (a ? "from " + hr(left[a].t) : b === left.length - 1 ? "all night" : "until " + hr(left[b].t));
}
const mean = (list, f) => { const v = list.map(f).filter((x) => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
const forecastable = (o) => o.to > Date.now() - 864e5 && o.from < Date.now() + 7 * 864e5;
const credit = () => { const a = el("a", "", "Open-Meteo.com"); a.href = "https://open-meteo.com/"; a.target = "_blank"; a.rel = "noopener"; a.title = "Weather data by Open-Meteo.com"; return a; };
function fillSky(box, n, plan) {
  const o = skyOver(n), near = forecastable(o), top = el("div", "cols"), low = el("div", "cols"), left = o.hours.filter((x) => x.t > o.dark[0] - 18e5 && x.t < o.dark[1] + 18e5);
  const say = o.text || (!near || o.hours.length ? "" : wxState === "failed" ? "Clouds need a connection" : "");
  top.append(say ? el(o.text ? "b" : "span", "", say) : "", el("span", "", n.dark ? `Dark ${hm(n.dark)} to ${hm(n.dawn)}` : n.set || n.rise ? "Never fully dark" : n.noonAlt > 0 ? "Sun up all night" : "Sun down all day"));
  if (top.children.length < 2) top.prepend(el("b"));
  const temp = mean(left, (x) => wx.temp[x.k]), wind = mean(left, (x) => wx.wind[x.k]);
  low.append(el("span", "", [temp != null && `${String(Math.round(temp)).replace("-", "−")} °C`, wind != null && `Wind ${Math.round(wind)} km/h`].filter(Boolean).join(" · ")));
  if (o.hours.length) low.append(credit());
  const q = auroraTonight(n.noon), say2 = !q || Math.abs(magHere().lat) < 39 ? "" : !comes(q) ? "No aurora" : plan !== undefined ? "Aurora possible" : ""; // the row in the list says it
  const wet = el("div", "cols"); if (o.dew) wet.append(el("span", "", o.dew), el("span", "", say2)); else if (say2) low.firstChild.append(low.firstChild.textContent ? " · " + say2 : say2);
  const cv = el("canvas"); box.replaceChildren(top, cv, ...(o.hours.length || say2 ? [low] : []), ...(o.dew ? [wet] : [])); drawSky(cv, o, plan);
}
function brush(cv) { const c = cv.getContext("2d"), w = cv.clientWidth, h = cv.clientHeight; cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); c.setTransform(DPR, 0, 0, DPR, 0, 0); return [c, w, h]; }
// the colour of the sky through the night, lighter while the Moon is up, with the clouds hanging down over it: the longer the bar, the more of the sky
// they cover, solid where all forecasts expect them and lighter where only some do. bare: without the hours below
function drawSky(cv, o, plan, bare) {
  const [c, w, h] = brush(cv), H = bare ? h : h - 16, x = (t) => (t - o.from) / (o.to - o.from) * w; if (!w) return;
  const sky = turning(o.from), sun = sky.track(SUN), moon = sky.track(MOON, 3), lit = Math.pow(A.Illumination("Moon", timeAt((o.from + o.to) / 2)).phase_fraction, 1.5), g = c.createLinearGradient(0, 0, w, 0), n = 48;
  for (let i = 0; i <= n; i++) { const k = (o.to - o.from) * i / n / STEP, m = lit * Math.max(0, Math.min(1, sky.alt(moon(k), k) / 20)); g.addColorStop(i / n, `rgb(${skyColor(sky.alt(sun(k), k)).map((v, j) => Math.round(v * 1.35 + m * [34, 40, 44][j]))})`); }
  c.save(); c.beginPath(); if (c.roundRect) c.roundRect(0, 0, w, H, bare ? 5 : 8); else c.rect(0, 0, w, H); c.clip();
  c.fillStyle = g; c.fillRect(0, 0, w, H);
  for (const q of o.hours) {
    const a = Math.max(0, x(q.t - 18e5)), b = Math.min(w, x(q.t + 18e5)); if (b <= a) continue;
    c.fillStyle = "rgba(190,200,220,0.62)"; c.fillRect(a + 0.5, 0, b - a - 1, H * q.low / 100); c.fillStyle = "rgba(190,200,220,0.27)"; c.fillRect(a + 0.5, H * q.low / 100, b - a - 1, H * (q.high - q.low) / 100);
  }
  const now = skyMs(); if (now > o.from && now < o.to) { c.fillStyle = "#f1b45c"; c.fillRect(x(now) - 1, 0, 2, H); }
  if (plan) { // the hours to observe, and the moments planned
    c.fillStyle = "#f1b45c"; c.fillRect(x(plan.from), H - 2, x(plan.to) - x(plan.from), 2);
    c.fillStyle = "#fff"; for (const m of plan.marks) { c.beginPath(); c.arc(x(m), H - 9, 2.5, 0, Math.PI * 2); c.fill(); }
  }
  c.restore(); if (bare) return;
  drawHours(c, o, w, h - 2);
  cv.setAttribute("role", "img"); cv.setAttribute("aria-label", o.hours.length ? "Cloud cover: " + o.hours.map((q) => `${hm(q.t)} ${q.fog ? "fog" : q.high > q.low ? `${q.low} to ${q.high}%` : q.low + "%"}`).join(", ") : "The night by the hour");
}
function drawHours(c, o, w, y) {
  c.font = "500 12px " + uiFont; c.fillStyle = "#8e98b0"; c.textBaseline = "alphabetic";
  const every = o.to - o.from > 15 * 36e5 || HOUR === "numeric" ? 3 : 2;
  for (let t = o.from; t <= o.to; t += 36e5) {
    const h = new Date(utcToWall(t)).getUTCHours(); if (h % every) continue;
    const s = hourTxt(h), half = c.measureText(s).width / 2; c.fillText(s, Math.max(0, Math.min(w - 2 * half, (t - o.from) / (o.to - o.from) * w - half)), y);
  }
}
function redrawSky() { if ($("tonightScrim").hidden) return; if (!$("tonightPane").hidden) fillSky($("tonightSky"), night(true)); else if (!$("planPane").hidden) fillPlan(); }

// Next goes through the rows of a list. A stop is the object of a row and go(), what a tap on it does; first: from when it can be seen; best: null if it can't be seen at all.
// walk: { stops, at, live }. While live it skips what isn't up. back: where in the lists a row was tapped, to return there
let walk = null, back = null;
const isUp = (s) => { if (s.best === null) return false; const now = skyMs(); if (s.pass) return s.pass.end.t > now && s.pass.start.t - now < 6e5; const h = goalH(s); return !!h && h[2] > 0.1 && !(s.first > now); };
function follow(stops, at) {
  const tab = Object.keys(TABS).find((k) => !$(TABS[k][1]).hidden), from = { tab, y: $("tonightSheet").scrollTop, noon: night(true).noon + (tab === "plan" ? planDay : 0) * 864e5, at: Date.now() };
  stops[at].go(); walk = { stops, at, live: tab !== "plan" && stops.some(isUp) }; back = from;
}
const nextStop = () => walk && walk.stops.find((s, i) => i > walk.at && (walk.live ? isUp(s) : s.best !== null));
$("guideNext").onclick = () => {
  if (trail && trail.at < trail.stops.length - 1) return trailTo(trail.at + 1);
  const s = nextStop(), was = [walk, back]; if (!s) return; s.go(true); [walk, back] = was; walk.at = walk.stops.indexOf(s);
};
const stopAt = (stops, s) => { const at = stops.push(s) - 1; return () => follow(stops, at); };

function fillTonight() {
  const box = $("tonightList"), r = tonight(), n = r.n;
  fillSky($("tonightSky"), n);
  box.textContent = "";
  const now = skyMs(), line = (a, b) => { const h = el("h3", "sub cols"); h.append(el("span", "", a), el("span", "", b)); box.append(h); };
  const iss = orbitGood(now) ? stationPasses(wallToUtc(n.noon)).filter((p) => p.end.t > now) : [];
  if (!orbitGood(now) && Math.abs(now - Date.now()) < ORBIT_DAYS * 864e5) line("Space Station", "Needs a connection");
  const stops = [], glow = auroraTonight(n.noon);
  for (const [k, title] of [["eye", "Naked eye"], ["bin", "Binoculars"], ["tel", "Small telescope"]]) {
    // the aurora is at the top; a pass of the Space Station moves there two hours before it begins
    const rows = [...(k === "eye" && comes(glow) ? [[r.from, () => auroraRow(glow, stops)]] : []), ...(k === "eye" ? iss : []).map((p) => [Math.max(r.from, p.start.t - 72e5), () => passRow(p, stops)]), ...r[k].map((o) => [o.first, () => objRow(o, stops)])].sort((a, b) => a[0] - b[0]);
    if (!rows.length) continue;
    const up = now < r.from ? 0 : rows.filter((x) => x[0] === r.from).length; if (up && up < rows.length) rows.splice(up, 0, [0, () => el("li", "later", "Later")]);
    const ul = el("ul", "objs"); line(title, "Best"); ul.append(...rows.map((x) => x[1]())); box.append(ul);
  }
  $("noTonight").hidden = !!box.querySelector(".obj");
}
const passRow = (p, stops) => listRow(stationSymbol, "Space Station", passWay(p) + " · " + passLook(p), passOn(p) ? "Now" : hm(p.start.t), "to " + hm(p.end.t), stopAt(stops, { t: "z", i: 0, pass: p, go: () => openPass(p) }));
const objRow = (o, stops) => listRow(symbol(o), goalName(o), cap([o.lead, o.when].filter(Boolean).join(" · ")), o.best == null ? "" : o.now ? "Now" : hm(o.best), o.best == null ? "" : `${altTxt(o.alt)} ${COMPASS[Math.round(o.az / 22.5) % 16]}`,
  stopAt(stops, { t: o.t, i: o.i, first: o.first, best: o.best == null ? null : o.best, go: () => { closeS("tonightScrim"); setGoal({ t: o.t, i: o.i }); } }));

/* favourites: kept on the phone under names that survive a rebuild of the catalogues, such as "m:M31" or "s:32349" (a star's Hipparcos number) */
const keyOf = (o) => o.t + ":" + (o.t === "s" ? SINFO[o.i][0] : o.t === "m" ? MES[o.i][0] : o.t === "d" ? DS[o.i][0] : o.t === "w" ? folk[o.i].id + ":" + folk[o.i].key : goalName(o));
let KEYS = null;
function fromKey(key) {
  if (!KEYS) {
    KEYS = new Map();
    const all = (t, n) => { for (let i = 0; i < n; i++) KEYS.set(keyOf({ t, i }), { t, i }); };
    all("c", CONS.length); all("h", shapes.length); all("w", folk.length); all("s", NS); all("m", MES.length); all("d", NDS); all("f", DF.length); all("b", bod.length); all("n", MOONS.length); all("k", minors.length); all("z", 1);
  }
  return KEYS.get(key) || null;
}
S.saved = Array.isArray(S.saved) ? [...new Set(S.saved.filter((k) => typeof k === "string"))] : [];
const isSaved = (o) => !!o && S.saved.includes(keyOf(o));
$("favBtn").onclick = () => {
  const o = cardObj(); if (!o) return; const k = keyOf(o);
  S.saved = isSaved(o) ? S.saved.filter((x) => x !== k) : [...S.saved, k]; save(); updateCard(true);
};
// moonlight spoils it
const softOf = (o) => (o.t === "m" ? isSoft(MES[o.i][2], MES[o.i][3], MES[o.i][0]) : o.t === "d" ? isSoft(DS[o.i][2], dMag(DS[o.i]), DS[o.i][0]) : o.t === "k" ? !!minors[o.i].el.comet && minors[o.i].mag > 4 : o.t === "f");
// what an object needs to be seen well: how far down the Sun, how high up
function needs(o, dark) {
  if (o.t === "b") return o.i === 1 ? [0, 3] : bod[o.i].mag < 5 ? [-6, 5] : [dark, 10];
  if (o.t === "n") return [-6, 5];
  if (o.t === "s") return [st[o.i * 4 + 2] < 1.5 ? -6 : -12, 5];
  if (o.t === "k" && minors[o.i].mag < 8) return [-12, 10];
  return [o.t === "c" || o.t === "h" || o.t === "w" ? -12 : dark, 10];
}
function favourites() { // { up: in the order of their best moments tonight, not: the others }
  const n = night(true), t0 = wallToUtc(n.noon), { sky, dark, best } = lookout(t0), out = { up: [], not: [] };
  for (const key of S.saved) {
    const o = fromKey(key); if (!o) { if (key.startsWith("k:")) out.not.push({ key, when: minors.some((m) => m.el.comet) ? "not among the bright comets now" : "needs a connection" }); continue; } // too faint by now, or none are loaded yet
    if (o.t === "z") { const p = nextPass(); if (p && p.start.t < t0 + 864e5) out.up.push({ ...o, pass: p, best: p.start.t }); else out.not.push({ ...o, when: "no pass tonight" }); continue; }
    if (o.t === "k" && !minors[o.i].h) { out.not.push({ ...o, when: "" }); continue; }
    if (o.t === "b" && !o.i) { const p = passOf(o, Math.max(skyMs(), t0)); out.not.push({ ...o, when: p.never ? "doesn't rise today" : p.always ? "up all day" : `rises ${hm(p.rise)}, sets ${hm(p.set)}` }); continue; }
    const [sunMax, minAlt] = needs(o, dark), g = { ...o, soft: softOf(o) };
    const r = best(g, sunMax, minAlt), r2 = r || (g.soft && best({ ...g, soft: false }, sunMax, minAlt));
    if (r2) out.up.push({ ...o, ...r2, when: r2.when + (r ? "" : " · moonlight") });
    else { const p = passOf(o, t0 + 432e5); out.not.push({ ...o, when: p.never ? "doesn't rise" : p.topAlt < minAlt ? "too low" : "up in daylight" }); }
  }
  out.up.sort((a, b) => a.best - b.best);
  return out;
}
function goneRow(o) { // a comet that the map doesn't have has no card with a star, so it is taken off the list here
  const name = o.key.slice(2), li = listRow(COMET_ICON, name, cap(o.when), "", "", null), b = signButton("Remove " + name); li.firstChild.disabled = true; li.className = "duo"; li.append(b);
  b.onclick = () => { S.saved = S.saved.filter((k) => k !== o.key); save(); fillFavourites(); }; return li;
}
function fillFavourites() {
  const box = $("favList"), r = favourites(); box.textContent = "";
  for (const [list, a, b] of [[r.up, "Up tonight", "Best"], [r.not, "Not tonight", ""]]) {
    if (!list.length) continue;
    const h = el("h3", "sub cols"), ul = el("ul", "objs"), stops = []; h.append(el("span", "", a), el("span", "", b));
    ul.append(...list.map((o) => (o.key ? goneRow(o) : o.pass ? passRow(o.pass, stops) : objRow(o, stops)))); box.append(h, ul);
  }
  $("noFav").hidden = !!box.firstChild; $("keepHint").hidden = !BROWSER || !S.saved.length || !!S.hintOff; $("favSave").hidden = !S.saved.length;
}
$("keepClose").onclick = () => { S.hintOff = true; save(); fillFavourites(); };
function download(file) {
  const a = el("a"), url = URL.createObjectURL(file); a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
$("favSave").onclick = () => {
  const file = new File([JSON.stringify({ app: "NightGlass", saved: S.saved, plans: S.plans }, null, 1)], "nightglass-favourites.json", { type: "application/json" });
  // on an iPhone the share sheet can put it into Files; an app on the Home Screen has no downloads
  if (IOS && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).catch((e) => { if (e.name !== "AbortError") download(file); }); else download(file);
};
$("favLoad").onclick = () => $("favFile").click();
$("favFile").onchange = async () => {
  const f = $("favFile").files[0]; if (!f) return; let r = null; try { r = JSON.parse(await f.text()); } catch (e) { /* not a file of this app */ } $("favFile").value = "";
  const keys = (l) => (Array.isArray(l) ? l.filter((k) => typeof k === "string" && /^[a-z]:.{1,60}$/.test(k)) : []), saved = keys(r && r.saved), was = S.saved.length; if (!saved.length) return toast("No favourites in this file.");
  S.saved = [...new Set([...S.saved, ...saved])];
  for (const [day, l] of Object.entries((r.plans && typeof r.plans === "object" && r.plans) || {})) if (Date.parse(day) > Date.now() - 3 * 864e5 && keys(l).length) S.plans[day] = [...new Set([...(S.plans[day] || []), ...keys(l)])];
  save(); fillFavourites(); updateCard(true); toast(`${S.saved.length - was} added, ${S.saved.length} favourites`);
};

/* ---------- a plan for a night: recommended objects, and those chosen in the best order ---------- */
// what there is to see: showpieces by catalogue number, wide double stars for a telescope by Hipparcos number, constellations for the naked eye
const LOOK = {
  M45: "Seven bright blue stars", M42: "Glowing cloud with newborn stars", M31: "Nearest large galaxy", "ESO056-115": "Companion of the Milky Way", "NGC 5139": "Largest globular cluster",
  "NGC 3372": "Outshines the Orion Nebula", M44: "Swarm of stars in Cancer", "NGC 292": "Companion of the Milky Way", "NGC 104": "Bright, dense ball of stars", M7: "Large, bright star cluster", "NGC 869": "Two clusters side by side",
  "IC 2602": "The southern Pleiades", M24: "Dense cloud of stars", "NGC 3532": "Very rich star cluster", M6: "Shaped like a butterfly", "NGC 6231": "Tight group of hot blue stars",
  M13: "Ball of several 100,000 stars", M22: "Large, bright globular cluster", M8: "Glowing cloud with a cluster", M11: "Very dense star cluster", M35: "Large, rich star cluster", "NGC 4755": "Red star among blue ones", M37: "Richest cluster in Auriga",
  "NGC 2516": "Large, bright star cluster", M81: "Spiral beside the Cigar Galaxy", M33: "Large, faint spiral galaxy", M5: "Bright globular cluster", M3: "Ball of half a million stars", "NGC 253": "Long, bright spiral galaxy", M4: "Globular cluster by Antares",
  M15: "Very dense globular cluster", M41: "Star cluster below Sirius", M47: "Bright, loose star cluster", M34: "Loose star cluster", Cl399: "Stars shaped like a coathanger", "NGC 6752": "Bright globular cluster", "NGC 5128": "Galaxy with a dark dust band",
  M27: "Bright shell of a dying star", M2: "Rich globular cluster", M25: "Loose star cluster", M46: "Rich cluster beside M47", M36: "Compact star cluster", M38: "Rich, loose star cluster", M39: "Wide, loose star cluster", "NGC 6397": "One of the nearest globulars",
  M23: "Rich star cluster", M92: "One of the oldest clusters", M67: "Very old star cluster", M48: "Large, loose star cluster", "NGC 752": "Wide, old star cluster", M93: "Small, bright star cluster", M50: "Rich star cluster", M10: "Globular cluster beside M12", M12: "Globular cluster beside M10",
  M57: "Smoke ring of a dying star", M51: "Spiral arms and a companion", M82: "Bright galaxy seen edge-on", M104: "Galaxy with a dark dust lane", M1: "Remains of the supernova of 1054", M64: "Galaxy with a dark eye", M17: "Glowing cloud like a swan",
  M20: "Cloud split by dark lanes", M16: "Cluster in a glowing cloud", M66: "Pair of galaxies with M65", M83: "Spiral galaxy seen face-on", M101: "Large, faint spiral galaxy", "NGC 457": "Owl with two bright eyes", "NGC 7662": "Small blue disc",
  "NGC 2392": "Small disc with a bright centre", "NGC 3242": "Pale disc the size of Jupiter", M87: "Giant of the Virgo cluster", "NGC 6826": "Seems to blink as you look", "NGC 6543": "Small green disc", "NGC 7009": "Small green oval disc", M97: "Faint disc with two dark eyes",
  M94: "Galaxy with a bright core", M106: "Large, bright spiral galaxy", M63: "Spiral galaxy", "NGC 891": "Galaxy seen edge-on", "NGC 4565": "Needle-thin galaxy, edge-on", "NGC 6960": "Thread of an exploded star", "NGC 7789": "Hundreds of faint stars",
  "NGC 2903": "Bright spiral galaxy in Leo", M77: "Galaxy with a bright core", M78: "Dust lit by two stars", M65: "Pair of galaxies with M66", M32: "Small companion of Andromeda", "NGC 7293": "Large, faint ring", M103: "Small fan of stars", M76: "Small nebula with two lobes",
};
const DOUBLES = { 95947: "Gold and blue pair", 9640: "Orange and blue pair", 63125: "Wide pair of white stars", 50583: "Two golden stars side by side", 36850: "Two white stars side by side", 3821: "Yellow and reddish pair", 43103: "Yellow and blue pair", 91919: "The Double Double: two pairs", 60718: "Two blue-white stars", 71683: "Two Sun-like stars", 102532: "Golden pair", 78820: "Pair of blue-white stars" };
const PICTURES = { Ori: "Three stars in the belt", UMa: "The Big Dipper", Cas: "Five stars in a W", Leo: "The Sickle, with Regulus", Sco: "Curved tail and red Antares", Cyg: "The Northern Cross", Cru: "The Southern Cross", Tau: "Red Aldebaran and the Hyades", Gem: "Castor and Pollux", Lyr: "Bright Vega", Peg: "The Great Square", Sgr: "The Teapot", Boo: "Orange Arcturus", CMa: "Sirius, the brightest star", Cen: "Alpha and Beta Centauri" };
const DOUBLE_LIST = Object.keys(DOUBLES).map((h) => ({ t: "s", i: SINFO.findIndex((r) => r && r[0] === +h) })).filter((g) => g.i >= 0);
const PICTURE_LIST = Object.keys(PICTURES).map((c) => ({ t: "c", i: CONS.findIndex((x) => x[0] === c) }));
const lookOf = (o) => (o.t === "m" ? LOOK[MES[o.i][0]] : o.t === "d" ? LOOK[DS[o.i][0]] : o.t === "s" ? DOUBLES[SINFO[o.i] && SINFO[o.i][0]] : o.t === "c" ? PICTURES[CONS[o.i][0]] : "") || "";
const kindOf = (o) => (o.t === "s" ? "Star, " + magTxt(st[o.i * 4 + 2]) : o.t === "k" ? minors[o.i].el[1] + ", " + magTxt(minors[o.i].mag) : describe(o).kind.split(" · ")[0]);
// what it takes to see it under this sky: 0 the naked eye, 1 binoculars, 2 a telescope, 3 a large one
const SHOWN_KEYS = new Map(SHOWN.map((g) => [g.t + g.i, g]));
const magOf = (o) => (o.t === "b" ? bod[o.i].mag : o.t === "n" ? MOONS[o.i].mag : o.t === "s" ? st[o.i * 4 + 2] : o.t === "k" ? minors[o.i].mag : o.t === "m" ? MES[o.i][3] : dMag(DS[o.i]));
function gearFor(o) {
  const q = skyHere(), g = SHOWN_KEYS.get(o.t + o.i); if (o.t === "z" || o.t === "c" || o.t === "h" || o.t === "w") return 0; if (o.t === "f") return 3;
  if (g) return Math.max(0, ["eye", "bin", "tel"].indexOf(groupHere(g) || "tel"));
  const soft = softOf(o), mag = magOf(o) + (o.t === "k" && soft ? 1 : 0);
  return o.t !== "n" && mag <= q.star ? 0 : mag <= (soft ? q.binSoft : q.bin) ? 1 : mag <= (soft ? Math.min(12, q.telSoft) : 12) ? 2 : 3;
}
const GEAR = ["", "needs binoculars", "needs a telescope", "needs a large telescope"];
S.plans = S.plans && typeof S.plans === "object" && !Array.isArray(S.plans) ? S.plans : {}; // by night: the names (keyOf) of the objects chosen
for (const k of Object.keys(S.plans)) if (!Array.isArray(S.plans[k]) || Date.parse(k) < Date.now() - 3 * 864e5) delete S.plans[k];
if (![0, 1, 2].includes(S.gear)) S.gear = 1;
// the hours to observe, counted from noon: from dusk (0) and to midnight, unless chosen; 24 is until dawn
if (!(S.planFrom >= 0 && S.planFrom < 24)) S.planFrom = 0;
if (!(S.planTo > 0 && S.planTo <= 24)) S.planTo = 12;
let planDay = 0; // nights from the one displayed
const nightKey = (n) => new Date(n.noon).toISOString().slice(0, 10);

function planner(n) {
  const t0 = wallToUtc(n.noon), { sky, dark, mid } = lookout(t0), now = skyMs(), lowest = Math.min(...sky.sun), low = lowest < -6 ? -6 : 0;
  const dusk = sky.sun.findIndex((a) => a < low), dawn = sky.sun.findLastIndex((a) => a < low), stepAt = (h) => Math.round((wallToUtc(n.noon + h * 36e5) - t0) / STEP);
  let from = Math.max(dusk, S.planFrom ? stepAt(S.planFrom) : 0), to = Math.min(dawn, S.planTo < 24 ? stepAt(S.planTo) : 144);
  if (to - from < 3) to = dawn; if (to - from < 3) from = dusk; // hours that this night doesn't have
  const at = Math.floor((now - t0) / STEP); if (at > from) { from = at; if (to - from < 3) to = dawn; }
  const P = { n, t0, sky, dark, mid, dusk, dawn, from, to, none: dusk < 0 || from > dawn };
  // where an object is during those hours: { ok, alt, wash } by step, and its best step or -1
  P.look = (g) => {
    const moon = g.t === "b" && g.i === 1, e = moon ? null : eqAt(g, mid), pos = moon ? sky.moonAt : () => e, [sunMax, minAlt] = needs(g, dark), glare = sky.lit > 0.35 && softOf(g), v = { pos, alt: [], ok: [], wash: [], best: -1 };
    for (let k = 0; k < 145; k++) {
      v.alt[k] = sky.alt(pos(k), k); v.ok[k] = !P.none && k >= from && k <= to && sky.sun[k] < sunMax && v.alt[k] >= minAlt; v.wash[k] = glare && sky.moon[k] > 0;
      if (v.ok[k] && (v.best < 0 || (v.wash[k] === v.wash[v.best] ? v.alt[k] > v.alt[v.best] : !v.wash[k]))) v.best = k;
    }
    return v;
  };
  P.pass = () => { const l = P.none || !orbitGood(t0 + 432e5) ? [] : stationPasses(t0).filter((p) => p.start.t >= t0 + from * STEP && p.start.t <= t0 + to * STEP); return l.length ? l.reduce((a, b) => (b.top.alt > a.top.alt ? b : a)) : null; };
  return P;
}
// objects particularly good that night with the chosen equipment, best first: { ...object, best, alt, az, why }. `whys` collects what there is to see
function recommend(P, whys) {
  const out = [], q = skyHere(), t = timeAt(P.mid), lit = P.sky.lit, six = ["Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"].map(bodyI), gear = S.gear;
  const add = (g, points, why, kind, least = 15) => {
    const v = P.look(g), k = v.best; if (k < 0 || v.wash[k] || v.alt[k] < least) return null;
    const o = { ...g, k, points: points - Math.max(0, 45 - v.alt[k]) * 0.6, why, kind, pos: v.pos(k), best: P.t0 + k * STEP }; out.push(o); return o;
  };
  for (const i of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const g = { t: "b", i }, name = bod[i].n; let points = 0, why = "";
    if (name === "Moon") {
      if (lit < 0.02) continue;
      [points, why] = lit > 0.96 ? [40, "Full moon"] : lit < 0.2 ? [75, "Thin crescent"] : gear ? [90, standTxt(lunaSun(t), 2) || "Craters along the shadow"] : [62, `${Math.round(lit * 100)}% lit`];
    } else {
      const s = A.Illumination(name, t), dist = Math.hypot(s.gc.x, s.gc.y, s.gc.z), top = Math.abs(A.PairLongitude(name, "Sun", t) - 180) < 25; if (s.mag > (gear ? q.bin : Math.min(5, q.star))) continue;
      const bright = `Bright, ${magTxt(s.mag)}`;
      if (name === "Jupiter") [points, why] = [90, gear > 1 ? "Cloud belts and four moons" : gear ? "Its four large moons" : bright];
      if (name === "Saturn") [points, why] = [gear > 1 ? 94 : 62, gear > 1 ? "The rings" : bright];
      if (name === "Venus") [points, why] = [80, gear > 1 && s.phase_fraction < 0.6 ? (s.phase_fraction < 0.4 ? "A crescent, like the Moon" : "Half lit, like the Moon") : `Brilliant, ${magTxt(s.mag)}`];
      if (name === "Mars") [points, why] = [dist < 0.8 ? 86 : 58, dist < 0.8 && gear > 1 ? "Dark markings, polar cap" : `Red, ${magTxt(s.mag)}`];
      if (name === "Mercury") [points, why] = [66, "Seldom this easy to see"];
      if (name === "Uranus") [points, why] = [gear > 1 ? 50 : 42, gear > 1 ? "Tiny green disc" : "Pale green dot"];
      if (name === "Neptune") [points, why] = [36, "Faint blue dot"];
      if (top && points) { points += 8; why = "At its best this year"; }
    }
    const o = points && add(g, points, why, "planet", name === "Mercury" ? 5 : name === "Venus" ? 8 : 12); if (!o) continue;
    for (const j of six) if (j < i && six.includes(i) && name !== "Moon") { // beside another one
      const near = angle(o.pos, j === 1 ? P.sky.moonAt(o.k) : eqAt({ t: "b", i: j }, o.best)); if (near < (j === 1 ? 5 : 3)) { o.points += 15; o.why = `${nf(near, 1)}° from ${j === 1 ? "the Moon" : bod[j].n}`; }
    }
  }
  minors.forEach((m, i) => {
    if (!m.h) return; const c = !!m.el.comet, need = m.mag + (c ? 1 : 0), lim = [Math.min(5, q.eye), c ? q.binSoft : q.bin, c ? Math.min(11.5, q.telSoft) : q.bin][gear]; if (need > lim) return;
    if (c) add({ t: "k", i }, m.mag < 6 ? 98 : m.mag < 8.5 ? 82 : 60, `Comet, ${magTxt(m.mag)}`, "comet", 10); else if (m.mag < 8) add({ t: "k", i }, 44, `${m.el[1]}, ${magTxt(m.mag)}`, "minor");
  });
  for (const g of SHOWN) { const to = groupHere(g), need = ["eye", "bin", "tel"].indexOf(to); if (to && need <= gear) add({ t: g.t, i: g.i }, 86 - g.rank * (g.group === "eye" ? 1.5 : 1.1) - (g.group === "eye" ? 0 : 4) - (gear > 1 && need < 2 ? 3 : 0), lookOf(g), /globular/i.test(kindOf(g)) ? "globular" : /cluster/i.test(kindOf(g)) ? "cluster" : /galaxy/i.test(kindOf(g)) ? "galaxy" : "nebula", need ? 25 : 15); }
  if (gear > 1) DOUBLE_LIST.forEach((g, r) => add(g, 74 - r * 1.5, lookOf(g), "double", 25));
  PICTURE_LIST.forEach((g, r) => add(g, (gear ? 40 : 72) - r, lookOf(g), "picture", 25));
  const p = P.pass(); if (p) { out.push({ t: "z", i: 0, pass: p, best: p.start.t, points: 45 + p.top.alt * 0.4, why: passLook(p), kind: "station" }); }
  const left = { globular: 2, cluster: 3, galaxy: 3, nebula: 3, double: 2, picture: gear ? 1 : 3, planet: 6, minor: 1, comet: 3, station: 1 };
  for (const o of out) whys.set(keyOf(o), o.why);
  return out.sort((a, b) => b.points - a.points).filter((o) => left[o.kind]-- > 0).slice(0, 10).map((o) => (o.pass ? o : { ...o, ...altAzAt(o, o.best) }));
}
// the cheapest way to give each row a column of its own (Hungarian method); there are at least as many columns as rows
function assign(cost) {
  const n = cost.length, m = cost[0].length, u = Array(n + 1).fill(0), v = Array(m + 1).fill(0), row = Array(m + 1).fill(0), way = Array(m + 1).fill(0), out = Array(n);
  for (let i = 1; i <= n; i++) {
    const least = Array(m + 1).fill(Infinity), used = Array(m + 1).fill(false); let j0 = 0; row[0] = i;
    do {
      used[j0] = true; const i0 = row[j0]; let d = Infinity, j1 = 0;
      for (let j = 1; j <= m; j++) if (!used[j]) { const c = cost[i0 - 1][j - 1] - u[i0] - v[j]; if (c < least[j]) { least[j] = c; way[j] = j0; } if (least[j] < d) { d = least[j]; j1 = j; } }
      for (let j = 0; j <= m; j++) if (used[j]) { u[row[j]] += d; v[j] -= d; } else least[j] -= d;
      j0 = j1;
    } while (row[j0]);
    do { const j1 = way[j0]; row[j0] = row[j1]; j0 = j1; } while (j0);
  }
  for (let j = 1; j <= m; j++) if (row[j]) out[row[j] - 1] = j - 1;
  return out;
}
// a time for each chosen object, so that all together stand as high as they can: 20 minutes each, or 10 where the night is short.
// Cloudy hours are avoided when there is a forecast. Objects that can't be seen in those hours come last, without a time
function schedule(P, keys, about) {
  const list = keys.map(fromKey).filter(Boolean), out = [], free = [], clouds = skyOver(P.n).hours, taken = [];
  for (const o of list) {
    if (o.t === "z") { const p = P.pass(); if (p) { out.push({ ...o, pass: p, best: p.start.t }); taken.push(p.start.t); } else out.push({ ...o, best: null, why: "No pass in these hours" }); continue; }
    if (o.t === "k" && !minors[o.i].h) { out.push({ ...o, best: null, why: "" }); continue; }
    const v = P.look(o); if (v.best < 0) out.push({ ...o, best: null, why: "Not up in these hours" }); else free.push({ o, v });
  }
  const air = (alt) => 1 / Math.sin(Math.max(3, alt) * D), cloud = (ms) => { const c = clouds.find((x) => Math.abs(x.t - ms) <= 18e5); return c ? (c.cover > 60 ? 1 : c.cover > 30 ? 0.3 : 0) : 0; };
  for (const every of free.length ? [2, 1] : []) {
    const steps = []; for (let k = P.from; k <= P.to; k += every) if (!taken.some((x) => Math.abs(x - P.t0 - k * STEP) < 9e5)) steps.push(k);
    const columns = [...steps, ...free.map(() => -1)]; // the extra ones are for those that don't fit
    const got = assign(free.map(({ v }) => columns.map((k) => (k < 0 ? 1e4 : !v.ok[k] ? 1e6 : air(v.alt[k]) / air(v.alt[v.best]) - 1 + (v.wash[k] ? 2 : 0) + cloud(P.t0 + k * STEP) + k * 1e-4)))).map((j) => columns[j]);
    if (every > 1 && got.includes(-1)) continue;
    free.forEach(({ o, v }, i) => { const k = got[i], best = k < 0 ? null : P.t0 + k * STEP; out.push(best == null ? { ...o, best, why: "No time left" } : { ...o, best, ...altAzAt(o, best), why: about(o, v.wash[k]) }); });
    break;
  }
  return out.sort((a, b) => (a.best == null) - (b.best == null) || a.best - b.best);
}
// the week around the night shown: which of seven nights to go out
let planWeek = false;
// when the Moon is up between two moments: "until 01:55", "from 21:30", "all night" or "" for never
function moonUp(a, b) {
  const p = passOf(MOON, a), q = passOf(MOON, b), m = [passOf(MOON, (a + b) / 2), p, q].find((x) => x.rise > a && x.set != null && x.set < b);
  if (p.up && q.up) return p.set != null && p.set < b ? "until " + hm(p.set) : "all night";
  return p.up ? "until " + hm(p.set) : q.up ? "from " + hm(q.rise) : m ? `${hm(m.rise)} to ${hm(m.set)}` : "";
}
// how many hours of dark, clear sky without moonlight the hours to observe are worth, and how many they could be at best
function worth(P, o) {
  let got = 0, max = 0;
  for (let k = P.from; k <= P.to && !P.none; k++) {
    const s = P.sky.sun[k], dark = s < -18 ? 1 : s < -12 ? 0.6 : s < -6 ? 0.2 : 0, t = P.t0 + k * STEP, c = o.hours.find((x) => Math.abs(x.t - t) <= 18e5);
    max += dark; got += dark * (c ? Math.max(0, Math.min(1, (75 - c.cover) / 55)) : 1) * (P.sky.moon[k] > 0 ? 1 - 0.6 * P.sky.lit : 1);
  }
  return [got * STEP / 36e5, max * STEP / 36e5];
}
function fillWeek() {
  const base = night(true).noon, first = planDay - planDay % 7, nights = [0, 1, 2, 3, 4, 5, 6].map((i) => nightFrom(base + (first + i) * 864e5));
  const span = nights.map((n) => hoursOf(n).map((t) => t - wallToUtc(n.noon))), from = Math.min(...span.map((x) => x[0])), to = Math.max(...span.map((x) => x[1])); // the same hours for all, so that they compare
  const list = nights.map((n, i) => { const t = wallToUtc(n.noon), o = skyOver(n, [t + from, t + to]), P = planner(n), [got, max] = worth(P, o); return { n, i, o, P, got, max, moon: moonUp(...o.dark) }; });
  // the best one; an earlier night wins a near tie, because its forecast is safer. Beyond the forecast it is about the Moon alone
  const known = list.filter((x) => x.o.text), pool = known.length ? known : list, best = pool.reduce((a, b) => (b.got > a.got * 1.1 ? b : a)), worst = Math.min(...pool.map((x) => x.got)), mark = known.length ? best.got > best.max * 0.25 && "Best" : best.got > worst * 1.2 && "Darkest";
  const date = (n, o) => new Date(n.noon).toLocaleDateString(LANG, { timeZone: "UTC", ...o }), a = nights[0], b = nights[6], month = { day: "numeric", month: "short" }, newYear = new Date(a.noon).getUTCFullYear() < new Date(b.noon).getUTCFullYear();
  $("planDate").textContent = newYear ? date(a, month) + " – " + date(b, month) : new Intl.DateTimeFormat(LANG, { timeZone: "UTC", ...month }).formatRange(a.noon, b.noon); // without the years, which don't fit
  $("planPrev").disabled = !first; $("planNext").disabled = first + 7 > 365;
  // dark on all seven nights
  const dark = nights.every((n) => n.dark) && nights.map((n) => [n.dark, n.dawn].map((t) => t - wallToUtc(n.noon))), all = (f) => nights.every(f), t0 = wallToUtc(a.noon);
  const when = dark ? `Dark ${hm(t0 + Math.max(...dark.map((x) => x[0])))} to ${hm(t0 + Math.min(...dark.map((x) => x[1])))}` : all((n) => !n.set && !n.rise) ? (a.noonAlt > 0 ? "Sun up all night" : "Sun down all day") : all((n) => !n.dark) ? "Never fully dark" : "";
  $("weekHead").replaceChildren(el("span", "", when), list.some((x) => x.o.hours.length) ? credit() : el("span", "", wxState === "failed" && list.some((x) => forecastable(x.o)) ? "Clouds need a connection" : ""));
  $("weekList").replaceChildren(...list.map((x) => {
    const li = el("li"), e = el("button", "eve"), day = el("span"), main = el("span"), top = el("span", "cols"), say = el("span"), moon = el("span", "moon"), cv = el("canvas"), today = !first && !x.i && T === null;
    e.type = "button"; cv.setAttribute("aria-hidden", "true"); day.append(el("b", "", today ? "Tonight" : date(x.n, { weekday: "short" })), el("span", "date", date(x.n, month)));
    if (mark && x === best) say.append(el("b", "best", mark), " "); say.append(x.o.text || (known.length ? "No forecast" : ""));
    if (x.moon) moon.innerHTML = symbol({ ...MOON, best: (x.o.dark[0] + x.o.dark[1]) / 2 }); moon.append(x.moon || "No Moon"); top.append(...(known.length ? [say, moon] : [moon, say])); main.append(top, cv); e.append(day, main);
    e.onclick = () => { planDay = first + x.i; planWeek = false; fillPlan(); $("tonightSheet").scrollTop = 0; }; li.append(e); return li;
  }));
  const [c, w, h] = brush($("weekHours")); drawHours(c, list[0].o, w, h - 4);
  list.forEach((x, i) => drawSky($("weekList").children[i].querySelector("canvas"), x.o, x.P.none ? null : { from: x.P.t0 + x.P.from * STEP, to: x.P.t0 + x.P.to * STEP, marks: [] }, true));
}
function fillPlan() {
  $("weekPane").hidden = !planWeek; $("nightPane").hidden = planWeek; $("planWeek").setAttribute("aria-pressed", planWeek);
  for (const [id, way] of [["planPrev", "before"], ["planNext", "after"]]) $(id).setAttribute("aria-label", (planWeek ? "Week " : "Night ") + way);
  if (planWeek) return fillWeek();
  const n = nightFrom(night(true).noon + planDay * 864e5), key = nightKey(n), P = planner(n), box = $("planList"), mine = S.plans[key] || [], now = skyMs();
  const day = new Date(n.noon).toLocaleDateString(LANG, { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", ...(planDay > 180 ? { year: "numeric" } : {}) }), label = $("planDate");
  label.replaceChildren(...(!planDay && T === null ? ["Tonight ", el("span", "", day)] : [day])); $("planPrev").disabled = !planDay; $("planNext").disabled = planDay >= 365;
  // the hours of this night to choose from
  const hours = []; for (let h = 1; h < 24; h++) { const k = (wallToUtc(n.noon + h * 36e5) - P.t0) / STEP; if (k > P.dusk && k < P.dawn) hours.push(h); }
  const fill = (id, first, last, chosen) => $(id).replaceChildren(...[...first, ...hours.map((h) => [h, hm(wallToUtc(n.noon + h * 36e5))]), ...last].map(([v, txt]) => { const o = el("option", "", (id === "planFrom" ? "From " : "To ") + txt); o.value = v; o.selected = v === chosen; return o; }));
  fill("planFrom", [[0, "dusk"]], [], hours.includes(S.planFrom) ? S.planFrom : 0); fill("planTo", [], [[24, "dawn"]], hours.includes(S.planTo) ? S.planTo : 24); $("planGear").value = S.gear;
  const whys = new Map(), top = P.none ? [] : recommend(P, whys), rec = top.filter((o) => !mine.includes(keyOf(o)));
  const about = (o, wash) => cap([gearFor(o) > S.gear && GEAR[gearFor(o)], wash && gearFor(o) < 3 && "moonlight"].filter(Boolean).join(" · ")) || whys.get(keyOf(o)) || lookOf(o) || kindOf(o), plan = schedule(P, mine, about);
  const favs = P.none ? [] : S.saved.filter((k) => !mine.includes(k) && !rec.some((o) => keyOf(o) === k)).map(fromKey).filter((o) => o && !(o.t === "b" && !o.i) && !(o.t === "k" && !minors[o.i].h)).map((o) => {
    if (o.t === "z") { const p = P.pass(); return p && { ...o, pass: p, best: p.start.t, why: passLook(p) }; }
    const v = P.look(o), best = P.t0 + v.best * STEP; return v.best < 0 ? null : { ...o, best, ...altAzAt(o, best), why: about(o, v.wash[v.best]) };
  }).filter(Boolean);
  fillSky($("planSky"), n, P.none ? null : { from: P.t0 + P.from * STEP, to: P.t0 + P.to * STEP, marks: plan.filter((o) => o.best != null).map((o) => o.best) });
  const change = (keys, title) => { // the list under the finger stays where it is
    const l = [...new Set(keys)], sheet = $("tonightSheet"), y = sheet.scrollTop, place = () => { const h = [...box.querySelectorAll("h3")].find((x) => x.firstChild.textContent === title); return h ? h.getBoundingClientRect().top + sheet.scrollTop : null; }, was = place();
    if (l.length) S.plans[key] = l; else delete S.plans[key]; save(); fillPlan(); const is = place(); sheet.scrollTop = y + (was != null && is != null ? is - was : 0);
  };
  const row = (o, planned, title, stops) => {
    // the map goes to the time of the row, but Next stays in the present for what is up already
    const go = (next) => { closeS("tonightScrim"); if (o.best != null && !(T === null && (o.best - Date.now() < 12e5 || (next && isUp(o))))) setWall(utcToWall(o.best)); setGoal({ t: o.t, i: o.i }); };
    const due = o.best != null && T === null && Math.abs(o.best - now) < 6e5, onTap = stopAt(stops, { ...o, go: o.pass ? () => openPass(o.pass) : go }), li = o.pass ? listRow(stationSymbol, "Space Station", passLook(o.pass), due ? "Now" : hm(o.best), "to " + hm(o.pass.end.t), onTap)
      : listRow(symbol(o), goalName(o), o.why, o.best == null ? "" : due ? "Now" : hm(o.best), o.best == null ? "" : `${altTxt(o.alt)} ${COMPASS[Math.round(o.az / 22.5) % 16]}`, onTap);
    const b = signButton((planned ? "Remove " : "Add ") + goalName(o), !planned);
    b.onclick = () => change(planned ? mine.filter((k) => k !== keyOf(o)) : [...mine, keyOf(o)], title); li.className = "duo"; li.append(b); return li;
  };
  box.textContent = "";
  for (const [title, list, planned] of [["Plan", plan, true], ["Recommended", rec, false], ["Favourites", favs, false]]) {
    if (!list.length) continue;
    const h = el("h3", "sub cols"), ul = el("ul", "objs"); h.append(el("span", "", title));
    if (title === "Recommended") { const b = el("button", "all", "Add all"); b.type = "button"; b.onclick = () => change([...mine, ...list.map(keyOf)]); h.append(b); }
    if (planned) { const b = el("button", "all", "Clear"); b.type = "button"; b.onclick = () => change([]); h.append(b); }
    const stops = []; ul.append(...list.map((o) => row(o, planned, title, stops))); box.append(h, ul);
  }
  $("noPlan").hidden = !!box.firstChild;
}
const stepPlan = (d) => { planDay = Math.max(0, Math.min(365, planDay + d * (planWeek ? 7 : 1))); fillPlan(); };
$("planWeek").onclick = () => { planWeek = !planWeek; fillPlan(); };
$("planPrev").onclick = () => stepPlan(-1); $("planNext").onclick = () => stepPlan(1);
$("planFrom").onchange = () => { S.planFrom = +$("planFrom").value; save(); fillPlan(); };
$("planTo").onchange = () => { S.planTo = +$("planTo").value; save(); fillPlan(); };
$("planGear").onchange = () => { S.gear = +$("planGear").value; save(); fillPlan(); };


/* ---------- alerts: a notice in the app, and events for the phone's calendar ---------- */
const eventSub = (e) => cap(e.sub.filter(Boolean).join(" · "));
const openEvent = (e) => {
  closeS("tonightScrim"); setWall(utcToWall(e.look || e.at));
  const apart = e.pair ? Math.acos(Math.max(-1, Math.min(1, dot(goalH(e.pair[0]), goalH(e.pair[1]))))) / D : 0;
  if ((e.pic && e.start) || e.pair) openTimeBar(true); // pull it to watch them move; and the card doesn't cover one of a pair
  setGoal({ t: e.g.t, i: e.g.i }, e.pic === "solar" || e.pic === "cover" ? 2 : e.pic === "dim" ? 30 : apart ? Math.max(6, Math.min(30, apart * 3.5)) : 0);
};
const CAL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h5M4 9.5h16M8 3v4M16 3v4M17 14v6M14 17h6"/></svg>';
// iCalendar (RFC 5545). The reminder comes at 18:00 before the night of the event, or an hour before it when that is too late; for an eclipse
// also an hour before it begins. An event keeps its name (UID), so adding it again updates it
function calendar(list) {
  const utc = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, ""), txt = (s) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n"), out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NightGlass//Sky events//EN", "METHOD:PUBLISH"];
  const place = [S.lat, S.lon].map((x) => x.toFixed(1)).join(" ");
  for (const e of list) {
    const start = e.start || e.at, end = Math.max(e.end || 0, start + 36e5), eve = wallToUtc(utcToWall(noonBefore(start)) + 6 * 36e5), alarms = [start - eve > 36e5 ? eve : start - 36e5]; if (e.end && start - eve > 2 * 36e5) alarms.push(start - 36e5);
    out.push("BEGIN:VEVENT", `UID:${[e.title, new Date(noonBefore(e.at)).toISOString().slice(0, 10), place].join(" ").toLowerCase().replace(/[^a-z0-9.-]+/g, "-")}@nightglass`, "DTSTAMP:" + utc(Date.now()), "DTSTART:" + utc(start), "DTEND:" + utc(end), "SUMMARY:" + txt(e.title),
      "DESCRIPTION:" + txt(eventSub(e) + (e.start ? "\nBest at " + hm(e.at) : "")), ...(S.place ? ["LOCATION:" + txt(S.place)] : []), "URL:https://marx1980.github.io/NightGlass/", "TRANSP:TRANSPARENT");
    for (const a of alarms) out.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + txt(e.title), `TRIGGER:-PT${Math.round((start - a) / 6e4)}M`, "END:VALARM");
    out.push("END:VEVENT");
  }
  out.push("END:VCALENDAR");
  const bytes = new TextEncoder(), fold = (l) => { let r = "", n = 0; for (const c of l) { const k = bytes.encode(c).length; if (n + k > 74) { r += "\r\n "; n = 1; } r += c; n += k; } return r; }; // lines of at most 75 bytes
  return out.map(fold).join("\r\n") + "\r\n";
}
function saveCalendar(list) {
  download(new File([calendar(list)], list.length > 1 ? "nightglass-events.ics" : "nightglass-event.ics", { type: "text/calendar;charset=utf-8" }));
}
// the notice: the next eclipse from a week before, anything else from the day before; once more on the day itself. Closed ones don't come back
S.noticed = Array.isArray(S.noticed) ? S.noticed.filter((k) => typeof k === "string" && Date.parse(k.slice(0, 10)) > Date.now() - 10 * 864e5) : [];
let noticeKey = "";
async function showNotice() {
  if (goal) return; // its place is taken
  const now = Date.now(), box = $("notice"), about = () => [Math.floor(now / 36e5), S.lat, S.lon, S.sky, S.changing].join(), key = about(); if (key === noticeKey) return; noticeKey = key; if (!box.hidden) { box.hidden = true; dirty = true; }
  const night = noonBefore(now), days = (e) => Math.round((noonBefore(e.at) - night) / 864e5), day = (e) => Math.round((utcToWall(e.at) - utcToWall(now)) / 864e5 + (utcToWall(now) % 864e5 - utcToWall(e.at) % 864e5) / 864e5);
  const id = (e) => new Date(utcToWall(e.at)).toISOString().slice(0, 10) + (days(e) < 1 || day(e) < 1 ? " today " : " ") + e.title, hour = (ms) => new Date(utcToWall(ms)).getUTCHours();
  // the nova goes first and, once closed, doesn't come back; something that comes round every few days makes way for the rest
  let e; try {
    const r = await inBits(events(now, 8), () => !goal && noticeKey === key && about() === key); if (!r) { if (noticeKey === key) noticeKey = ""; return; } // next time
    const l = r.list.filter((x) => (x.end || x.at) > now && days(x) <= (x.pic === "solar" || x.pic === "lunar" ? 7 : 1) && !(x.kp < 5) && !(x.nova ? S.noticed.some((k) => k.endsWith(x.title)) : S.noticed.includes(id(x)))); e = l.find((x) => x.nova) || l.find((x) => !x.often) || l[0];
  } catch (x) { return; } if (!e) return;
  const x = (!e.often && e.start) || e.at, when = (day(e) === 0 && hour(x) >= 18) || (days(e) === 0 && hour(now) >= 12 && hour(x) < 8) ? "Tonight" : day(e) === 0 ? "Today" : day(e) === 1 ? "Tomorrow" : fmtTime(e.at, { weekday: "short", day: "numeric", month: "short" });
  const done = () => { S.noticed.push(id(e)); save(); box.hidden = true; dirty = true; }, li = listRow(eventSymbol(e), e.title, `${when} ${hm(x)} · ${e.sub.filter(Boolean)[0]}`, "", "", () => { done(); openEvent(e); });
  const b = el("button", "icon close"); b.type = "button"; b.setAttribute("aria-label", "Close"); b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'; b.onclick = done;
  box.replaceChildren(li.firstChild, b); box.hidden = false; dirty = true;
}
const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 4000 }) : (f) => setTimeout(f, 500);
setTimeout(() => idle(showNotice), 1500);
document.addEventListener("visibilitychange", () => { // back after a while: the Space Station, the comets, the aurora and the nova may have changed
  if (document.hidden) return; loadOrbit(); loadComets(); loadKp(); loadNova(); if (!$("tonightScrim").hidden) loadWeather(); idle(showNotice);
});

const PHASE = ["New moon", "First quarter", "Full moon", "Last quarter"];
function* yearAhead() { // the events, and the finest Space Station pass of each coming night
  const r = yield* events(); r.best = [];
  for (let d = 1, t0 = noonBefore(skyMs()); d <= 5; d++) { yield; t0 = noonBefore(t0 + 1.5 * 864e5); const l = orbitGood(t0) ? stationPasses(t0) : []; if (l.length) r.best.push(l.reduce((a, b) => (b.top.alt > a.top.alt ? b : a))); }
  return r;
}
async function fillEvents() {
  const about = () => [S.lat, S.lon, S.tz, S.sky, S.changing, Math.floor(skyMs() / 36e5)].join(), key = about(); if (key === eventsKey) return; eventsKey = key;
  const box = $("eventList"); box.setAttribute("aria-busy", true);
  let r; try { r = await inBits(yearAhead(), () => eventsKey === key && about() === key); } catch (e) { eventsKey = ""; box.removeAttribute("aria-busy"); throw e; }
  if (!r) { if (eventsKey === key) eventsKey = ""; if (!eventsKey && !$("tonightScrim").hidden && !$("eventList").hidden) fillEvents(); return; } // the place, the time or the comets changed on the way
  box.removeAttribute("aria-busy");
  const wall = (ms) => new Date(utcToWall(ms)), month = (ms) => { const w = wall(ms); return w.getUTCFullYear() * 12 + w.getUTCMonth(); };
  const day = (ms, o) => wall(ms).toLocaleDateString(LANG, { timeZone: "UTC", ...o }), now = month(skyMs());
  const row = (e, date) => {
    const li = listRow(eventSymbol(e), e.title, eventSub(e), date, hm(e.at), () => openEvent(e)), b = el("button", "icon"); b.type = "button"; b.setAttribute("aria-label", "Add to calendar: " + e.title); b.innerHTML = CAL_ICON;
    b.onclick = () => saveCalendar([e]); li.className = "duo"; li.append(b); return li;
  };
  const group = (title, ph, rows) => {
    const h = el("h3", "sub cols"), side = el("span", "phases"), ul = el("ul", "objs");
    for (const p of ph) { const q = el("span"); q.title = PHASE[p.q]; q.innerHTML = phaseSymbol(p.q); q.append(el("em", "", PHASE[p.q] + " "), el("b", "", String(wall(p.at).getUTCDate()))); side.append(q); }
    h.append(el("span", "", title), side); ul.append(...rows); box.append(h, ul);
  };
  box.textContent = "";
  if (r.list.length + r.later.length) { const b = el("button", "btn slim", "Add all to calendar"); b.type = "button"; b.onclick = () => saveCalendar([...r.list, ...r.later].filter((e) => e.kp == null && !e.nova)); box.append(b); } // a forecast can change
  if (r.best.length) {
    const h = el("h3", "sub cols"), ul = el("ul", "objs"); h.append(el("span", "", "Space Station"), el("span", "", "Best each night"));
    ul.append(...r.best.map((p) => listRow(stationSymbol, passWay(p), passLook(p), `${day(p.start.t, { weekday: "short" })} ${wall(p.start.t).getUTCDate()}`, hm(p.start.t), () => openPass(p)))); box.append(h, ul);
  }
  for (let m = now; m <= now + 12; m++) {
    const list = r.list.filter((e) => month(e.at) === m), ph = r.phases.filter((p) => month(p.at) === m); if (!list.length && !ph.length) continue;
    const first = new Date(0); first.setUTCFullYear(Math.floor(m / 12), m % 12, 1);
    group(first.toLocaleDateString(LANG, { timeZone: "UTC", month: "long", ...(m === now || m % 12 === 0 ? { year: "numeric" } : {}) }), ph, list.map((e) => row(e, `${day(e.at, { weekday: "short" })} ${wall(e.at).getUTCDate()}`)));
  }
  if (r.later.length) group("Later", [], r.later.map((e) => row(e, day(e.at, { day: "numeric", month: "short", year: "numeric" }))));
}
const TABS = { tonight: ["tabTonight", "tonightPane"], plan: ["tabPlan", "planPane"], events: ["tabEvents", "eventList"], favs: ["tabFavs", "favPane"] };
function showTab(t, y = 0) {
  for (const [k, [tab, pane]] of Object.entries(TABS)) { $(tab).setAttribute("aria-pressed", k === t); $(pane).hidden = k !== t; }
  $("tonightSheet").scrollTop = 0;
  if (t === "events") fillEvents();
  else if (t === "favs") fillFavourites(); else if (t === "plan") fillPlan(); else fillTonight();
  $("tonightSheet").scrollTop = y;
}
for (const [k, [tab]] of Object.entries(TABS)) $(tab).onclick = () => showTab(k);
$("tonightBtn").onclick = () => {
  endAges();
  loadOrbit(); loadComets(); loadKp(); loadNova(); loadWeather();
  const b = back && Date.now() - back.at < 36e5 ? back : null; back = null; // to the row that was tapped last, unless the list was closed since
  planDay = b ? Math.max(0, Math.round((b.noon - night(true).noon) / 864e5)) : 0; openS("tonightScrim"); showTab(b ? b.tab : "tonight", b ? b.y : 0);
};

/* display */
const CHECKS = { fLines: "lines", fFigures: "figures", fLabels: "labels", fMilky: "milky", fPhotos: "photos", fShapes: "shapes", fLoops: "loops", fChanging: "changing", fSound: "sound", fCompare: "compare", fDew: "dew" };
const peopleRows = () => { $("fFigures").disabled = people.length > 0; $("ownSeg").hidden = !people.some((i) => folk[i].own && folk[i].own !== folk[i].en); document.querySelectorAll("[data-own]").forEach((b) => b.setAttribute("aria-pressed", !!S.own === (b.dataset.own === "1"))); };
for (const [id, name] of [["western", "Western"], ...FOLK]) $("fPeople").add(new Option(name, id));
$("fPeople").onchange = () => {
  setPeople($("fPeople").value); const gone = (o) => !!o && (o.t === "c" || (o.t === "w" && folk[o.i].id !== S.people)); if (gone(goal)) $("guideStop").click(); if (gone(pinned)) pinned = null;
  save(); peopleRows(); dirty = true; updateCard(true);
};
document.querySelectorAll("[data-own]").forEach((b) => (b.onclick = () => { S.own = b.dataset.own === "1"; FIND = null; save(); peopleRows(); dirty = true; updateCard(true); }));
$("setBtn").onclick = () => { $("fPeople").value = S.people; peopleRows(); for (const [id, k] of Object.entries(CHECKS)) $(id).checked = !!S[k]; openS("viewScrim"); };
for (const [id, k] of Object.entries(CHECKS)) $(id).onchange = () => { if (k === "sound") return setSound($(id).checked); S[k] = $(id).checked; save(); dirty = true; updateCard(true); if (k === "changing") { updateNova(skyMs()); loadNova(); idle(showNotice); } };
function setSky(k) { S.sky = k; save(); dirty = true; document.querySelectorAll("[data-sky]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.sky === k)); }
document.querySelectorAll("[data-sky]").forEach((x) => (x.onclick = () => setSky(x.dataset.sky)));
setSky(S.sky); setPeople(S.people);

let toastT = null;
function toast(msg) { const t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(hideToast, 5200); }
function hideToast() { clearTimeout(toastT); $("toast").hidden = true; }
$("toast").onclick = hideToast;

(function () {
  const d = new Date(SOLAR.checked + "T12:00:00Z").toLocaleDateString(LANG, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  $("dataNote").textContent = `Planet, moon, asteroid and dwarf-planet values come from Wikipedia, last checked ${d}. Stars come from the HYG catalogue, and ${nf(NDS + MES.length, 0)} deep-sky objects from OpenNGC and the Messier catalogue, with distances from Wikipedia where it lists them.`;
})();

/* ---------- loop ---------- */
try { const o = JSON.parse(localStorage.getItem("nightglass-orbit")); if (o) setOrbit(o); } catch (e) {}
try { const o = JSON.parse(localStorage.getItem("nightglass-comets")); if (o && setComets(o)) { updateSky(); dirty = true; } } catch (e) {}
try { const o = JSON.parse(localStorage.getItem("nightglass-aurora")); if (o) setKp(o); } catch (e) {}
try { const o = JSON.parse(localStorage.getItem("nightglass-nova")); if (o && setNova(o)) { updateSky(); dirty = true; } } catch (e) {}
loadOrbit(); loadComets(); loadKp(); loadNova();
let stationTick = 0;
// it crosses the sky in minutes, so while it is up it moves ten times a second; otherwise a look each second is enough
function stepStation(now) {
  if (T !== null || era.on || !orbit || now - stationTick < (station.alt > 0 ? 100 : 1000)) return; stationTick = now;
  const was = station.seen; updateStation(Date.now());
  if (station.seen || was || (station.alt > 0 && goal && goal.t === "z")) dirty = true;
}
window.addEventListener("resize", resize);
resize(); applyRed(); updateSky(); fmtClock(); setCardMode(S.cardMode); cardT = -1e9; // the first card came before the first drawing
if (S.ask) { firstPlace(); openS("firstScrim"); }
if (window.DeviceOrientationEvent && window.matchMedia && matchMedia("(pointer: coarse)").matches) {
  if (MOTION_NEEDS_TAP) {
    // iOS: show Point as chosen, and ask for motion access on the first tap anywhere
    setMode("point");
    const stopAsking = () => { document.removeEventListener("click", first, true); document.removeEventListener("touchend", first, true); };
    const first = (e) => {
      if (S.ask && e.target.id !== "firstGo" && e.target.id !== "firstScrim") return; // first the place and the sky
      stopAsking(); if (e.target !== $("toast")) hideToast();
      if (e.target.closest && e.target.closest("#modeDrag")) return;
      if (V.mode === "point" && motionOK === null) enterPoint(true);
    };
    document.addEventListener("click", first, true); document.addEventListener("touchend", first, true);
    // already allowed (Android, or a reload on iOS): no tap needed. iOS refuses this silently until there is one.
    DeviceOrientationEvent.requestPermission().then((r) => r === "granted", () => false).then((ok) => {
      if (motionOK !== null || motionAsk) return;
      if (ok) { stopAsking(); motionOK = true; if (V.mode === "point") enterPoint(false); }
      else if (V.mode === "point" && !S.ask) toast("Tap anywhere to let the map follow your phone.");
    });
  } else enterPoint(false);
}
setInterval(() => {
  if (!document.hidden) loadNova();
  if (T !== null) return;
  // zoomed in, the sky's own turning would carry a planet out of view within seconds, so Drag mode keeps the same stars in the crosshair
  const hold = V.mode === "drag" && V.fov < 10 && !fly && !lock ? eqjOf(F) : null;
  updateSky(); fmtClock();
  if (hold) { const aa = altaz(horOf(hold[0], hold[1], hold[2])); V.az = aa.az; V.alt = Math.max(-89, Math.min(89, aa.alt)); }
}, 5000);
const SCRIMS = [...document.querySelectorAll(".scrim")]; let drawnAt = -1e9; // behind an open sheet the map moves on only four times a second, to save the battery
function loop(t) {
  requestAnimationFrame(loop); // first, so an error in one frame can't freeze the map
  t = t || performance.now(); stepOri(t); stepStation(t); stepTime(t); stepFly(t); stepZoom(t); stepEar(t);
  if (dirty && (t - drawnAt > 250 || !SCRIMS.some((q) => !q.hidden))) { dirty = false; drawnAt = t; draw(); cardDirty = true; }
  if (cardDirty) updateCard();
}
// The pictures are fetched in the background, one by one, so that they are there without a connection too. Not on mobile data or with the data saver on, as far as the
// phone tells (an iPhone doesn't): then only what has been on the screen is kept. A first visit has to last a minute, so that a short look doesn't load it all
const KEEP = [...(S.figures ? FIGURES.map((g) => "figures/" + g[1] + ".webp") : []), ...(S.photos ? photos.filter((p) => p.best).map(photoUrl) : []), "ages/motion.json", ...LUNA_FILES.map(lunaUrl), ...ORB_FILES];
async function keepPictures() {
  const sw = navigator.serviceWorker, net = navigator.connection; if (!sw || !window.caches || !KEEP.length || (net && (net.saveData || net.type === "cellular"))) return;
  await sw.ready; if (!sw.controller) await new Promise((f) => sw.addEventListener("controllerchange", f, { once: true })); // it does the keeping
  try {
    const kept = new Set(); for (const c of await caches.keys()) for (const r of await (await caches.open(c)).keys()) kept.add(r.url);
    while (KEEP.length) { if (!kept.has(new URL(KEEP[0], location).href)) await (await fetch(KEEP[0])).blob(); KEEP.shift(); }
  } catch (e) { setTimeout(keepPictures, 3e5); } // no connection: go on later
}
setTimeout(keepPictures, navigator.serviceWorker && navigator.serviceWorker.controller ? 15e3 : 6e4);
// redraw once fonts arrive so labels use the right face
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => (dirty = true));
loop();
})();
