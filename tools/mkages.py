#!/usr/bin/env python3
# Writes ages/stars.json: how the stars move through space, for the sky of the past and the future, from the AT-HYG star catalogue (CC BY-SA 4.0).
# usage: python3 tools/mkages.py <clone of github.com/astronexus/ATHYG-Database>   (run from the repo root; needs numpy)
#
# own:  one row for each star of data/stars.js, in the same order, and one for T Coronae Borealis, which the app adds: [movement east and north in milliarcseconds a year, speed away from us in km/s
#       (null: not measured), distance in light-years where data/sinfo.json has none or one that Gaia has corrected by more than 15%]
# more: stars too faint for the map today that come close enough to be seen at some time within SPAN years:
#       [Hipparcos number or name, right ascension, declination, magnitude, colour, distance, movement east, north, speed, spectral type]
import csv, gzip, io, json, sys
import numpy as np

SPAN, SEEN = 5e6, 5.5  # years either way, magnitude
D, LY = np.pi / 180, 3.261564
NAMED = {"4034-1077-1": "HD 7977"}  # the catalogue lacks this number of the star that came closest to us
FIELDS = ["hip", "hd", "gl", "proper", "tyc", "ra", "dec", "dist", "mag", "ci", "rv", "pm_ra", "pm_dec", "spect"]
# Alpha Centauri's two stars circle each other, so their own movements are not that of the pair: Akeson et al. 2021, https://arxiv.org/abs/2104.10086
PAIR = {71683: (-3639.95, 700.40, -22.39), 71681: (-3639.95, 700.40, -22.39)}
EXTRA = {10826}  # Mira, at the end of a constellation line but too faint for the map most of the time

def load(folder):
    out = {f: [] for f in FIELDS}; at = None
    for k in (1, 2):
        r = csv.reader(io.TextIOWrapper(gzip.open(f"{folder}/data/athyg_v32-{k}.csv.gz"), encoding="utf-8"))
        if at is None: head = next(r); at = [(out[f], head.index(f)) for f in FIELDS]
        for x in r:
            for col, i in at: col.append(x[i])
    a = {f: np.array(v) if f in ("hd", "gl", "proper", "tyc", "spect") else np.array([float(x) if x else np.nan for x in v]) for f, v in out.items()}
    a["ra"] *= 15; a["dist"][~(a["dist"] > 0)] = np.nan; a["dist"] *= LY
    return a

def unit(ra, dec):
    r, d = ra * D, dec * D
    return np.c_[np.cos(d) * np.cos(r), np.cos(d) * np.sin(r), np.sin(d)]

def nearest(a, i, ra, dec, mag, away):  # AT-HYG lists a few double stars without their Hipparcos number: the closest star that is about as bright
    d = np.hypot((a["ra"] - ra + 180) % 360 - 180, a["dec"] - dec); d[abs(a["mag"] - mag) > 1] = 9
    k = int(d.argmin()); return k if d[k] < away else -1

def short(x, n):  # n significant digits, as an integer where possible
    if not np.isfinite(x): return None
    v = float(f"{x:.{n}g}"); return int(v) if v == int(v) else v

def main(folder):
    a = load(folder); s = open("data/stars.js").read(); sky = json.loads(s[s.index("{"):s.rindex("}") + 1]); info = json.load(open("data/sinfo.json")) + [[78322, 2990]]
    st = np.array(sky["stars"] + [239.8757, 25.9202, 10, 1.4]).reshape(-1, 4); by = {int(h): k for k, h in enumerate(a["hip"]) if h == h}
    row = [by.get(r[0], -1) for r in info]; row = [k if k >= 0 else nearest(a, i, *st[i, :3], 0.05) for i, k in enumerate(row)]
    ly = np.array([r[1] if len(r) > 1 and r[1] and r[1] > 0 else np.nan for r in info])
    pm = np.array([[a["pm_ra"][k], a["pm_dec"][k], a["rv"][k]] if k >= 0 else [np.nan] * 3 for k in row]); new = np.array([a["dist"][k] if k >= 0 else np.nan for k in row])
    for i, r in enumerate(info):
        if r[0] in PAIR: pm[i] = PAIR[r[0]]
    # bright stars are too bright for Gaia, so Hipparcos knows their distance better
    fix = np.isfinite(new) & (~np.isfinite(ly) | ((st[:, 2] >= 3.6) & (abs(np.log(new / np.where(ly > 0, ly, 1))) > 0.15))); far = np.where(fix, new, ly)
    # close pairs that travel together keep together: they get the movement and the distance of the brighter one, weighed by their light
    u = unit(st[:, 0], st[:, 1]); near = np.triu(u @ u.T, 1) > np.cos(1.5 / 60 * D); pairs = 0
    for i, j in zip(*np.where(near)):
        if info[i][0] in PAIR or not 0.8 < far[i] / far[j] < 1.25: continue
        apart = np.hypot(*(pm[i, :2] - pm[j, :2])) * 4.74 * far[i] / LY / 1000
        if not apart < 12: continue
        w = 10 ** (-0.4 * st[[i, j], 2]); m = np.nansum(pm[[i, j]] * w[:, None], 0) / np.nansum(np.isfinite(pm[[i, j]]) * w[:, None], 0)
        pm[i] = pm[j] = m; far[j] = far[i]; fix[i] = fix[j] = True; pairs += 1
    own = [[short(p[0], 5), short(p[1], 5), short(p[2], 3)] + ([short(far[i], 4)] if fix[i] else []) for i, p in enumerate(pm)]

    # the visitors: those that the map lacks today
    ours = set(k for k in row if k >= 0); mine = np.zeros(len(a["ra"]), bool); mine[list(ours)] = True
    for i in np.where(~mine & (a["mag"] < 7))[0]:  # companions whose light is in that of the pair already
        c = unit(a["ra"][[i]], a["dec"][[i]])[0]; mine[i] = (u @ c).max() > np.cos(0.3 / 60 * D)
    ok = ~mine & np.isfinite(a["dist"] + a["pm_ra"] + a["pm_dec"] + a["rv"]) & (abs(a["rv"]) < 300) & (a["mag"] < 20)
    k = np.where(ok)[0]; r, d = a["ra"][k] * D, a["dec"][k] * D; p = unit(a["ra"][k], a["dec"][k]); e = np.c_[-np.sin(r), np.cos(r), 0 * r]; n = np.c_[-np.sin(d) * np.cos(r), -np.sin(d) * np.sin(r), np.cos(d)]
    v = p * a["rv"][k][:, None] + (e * a["pm_ra"][k][:, None] + n * a["pm_dec"][k][:, None]) * (4.740470 * a["dist"][k] / LY / 1000)[:, None]; v /= 299792.458; x = p * a["dist"][k][:, None]
    t = np.clip(-(x * v).sum(1) / (v * v).sum(1), -SPAN, SPAN); best = a["mag"][k] + 5 * np.log10(np.sqrt(((x + v * t[:, None]) ** 2).sum(1)) / a["dist"][k])
    k = np.array(sorted([i for i, m in zip(k, best) if m < SEEN] + [by[h] for h in EXTRA], key=lambda i: a["mag"][i]))
    def name(i):
        if a["proper"][i]: return str(a["proper"][i])
        if str(a["gl"][i]).startswith("Gl "): return "Gliese " + str(a["gl"][i])[3:].strip()
        return int(a["hip"][i]) if a["hip"][i] == a["hip"][i] else "HD " + a["hd"][i] if a["hd"][i] else NAMED.get(a["tyc"][i]) or "TYC " + a["tyc"][i]
    more = [[name(i), short(round(a["ra"][i], 4), 7), short(round(a["dec"][i], 4), 6), short(round(a["mag"][i], 2), 4), short(round(a["ci"][i], 2), 3) if np.isfinite(a["ci"][i]) else 0.6, short(a["dist"][i], 4),
             short(a["pm_ra"][i], 5), short(a["pm_dec"][i], 5), short(a["rv"][i], 4), str(a["spect"][i]).strip()] for i in k]
    with open("ages/stars.json", "w") as f: json.dump({"span": int(SPAN), "own": own, "more": more}, f, separators=(",", ":"), ensure_ascii=False)
    print(len(own), "stars of the map,", sum(o[2] is None for o in own), "without a speed towards or away from us,", sum(len(o) > 3 for o in own), "with a newer distance,", pairs, "pairs;", len(more), "visitors")

main(sys.argv[1])
