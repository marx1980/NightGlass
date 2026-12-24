#!/usr/bin/env python3
# Writes data/clusters.json: the stars inside the open clusters on the map, from the AT-HYG star catalogue (CC BY-SA 4.0).
# usage: python3 tools/mkclusters.py <clone of github.com/astronexus/ATHYG-Database>   (run from the repo root; needs numpy)
#
# A star belongs to a cluster if it moves with it across the sky and is as far away. Stars that anyone sees there in binoculars are kept
# too, whether they belong to it or only stand in front. Those that the map draws already (data/stars.js) are left out.
# Each entry: name: [radius of its main part and of all its stars in arcminutes, magnitude of the light of all fainter stars (0: hardly any),
# stars]. Six characters a star, brightest first: east (2), north (2), magnitude, colour.
import csv, gzip, io, json, re, sys
import numpy as np

D = np.pi / 180
FAINT, BINOCULARS = 12.4, 9.0  # magnitudes
STARRY = {"M8", "M16", "M20", "M42", "NGC 3372"}  # nebulae with a cluster in them
PATTERN = {"Cl399": (7.6, 0), "M24": (11.3, 2.3), "M103": (11.6, 2)}  # no real clusters, or one with few stars this bright: all stars down to this magnitude, brighter ones only towards the edge
TWINS = {"NGC 869", "NGC 884"}  # the Double Cluster: they move together, so they part halfway
B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"

def load(folder):
    want = ["ra", "dec", "dist", "mag", "ci", "pm_ra", "pm_dec"]; rows = []; head = None
    for k in (1, 2):
        r = csv.reader(io.TextIOWrapper(gzip.open(f"{folder}/data/athyg_v32-{k}.csv.gz"), encoding="utf-8"))
        if head is None: head = next(r); at = [head.index(c) for c in want]
        rows += [[x[i] or "nan" for i in at] for x in r]
    v = np.array(rows, dtype=float).T; v[0] *= 15
    return v[:, v[3] < FAINT + 0.1]

def targets():
    s = open("data/stars.js").read(); sky = json.loads(s[s.index("{"):s.rindex("}") + 1]); info = json.load(open("data/minfo.json")); out = []
    for m in sky["messier"]:
        if m[2] == "oc" or m[0] in STARRY or m[0] in PATTERN: out.append((m[0], m[4], m[5], {"M24": 90, "M103": 9}.get(m[0]) or float(re.match(r"[\d.]+", info[m[0]][7]).group()), info[m[0]][2], m[3]))
    for o in json.load(open("data/dso.json"))["dso"]:
        if o[2] in ("OCl", "Cl+N") or o[0] in STARRY or o[0] in PATTERN: out.append((o[0], o[3], o[4], o[5], o[10], o[8]))
    return out, np.array(sky["stars"]).reshape(-1, 4)

def main(folder):
    ra, dec, dist, mag, ci, pmra, pmdec = load(folder); order = np.argsort(dec); dsort = dec[order]
    with np.errstate(all="ignore"): plx = 1000 / dist
    def near(a, d, r):
        i = order[np.searchsorted(dsort, d - r):np.searchsorted(dsort, d + r)]
        x = np.sin((dec[i] - d) * D / 2) ** 2 + np.cos(dec[i] * D) * np.cos(d * D) * np.sin((ra[i] - a) * D / 2) ** 2; q = 2 * np.arcsin(np.sqrt(x)) / D
        return i[q < r], q[q < r]
    # which stars move with the cluster, and how far out it reaches (degrees)
    def members(a, d, size, ly, cap):
        r0 = max(size / 120, 0.05); far = max(5 * r0, 1.3); rim = max(3 * r0, 0.7); i, q = near(a, d, far); ok = np.isfinite(pmra[i]) & (plx[i] > 0.08) & np.isfinite(plx[i]); i, q = i[ok], q[ok]
        p = np.c_[pmra[i], pmdec[i], plx[i]]; p0 = 3261.56 / ly if ly else None; best = (0, None); inn = q < 1.2 * r0; out = q > rim; share = (1.2 * r0) ** 2 / (far ** 2 - rim ** 2)
        def like(c, dm, km, dp, share_p, w=1): return (np.hypot(p[:, 0] - c[0], p[:, 1] - c[1]) < np.hypot(dm, km * c[2] / 4.74) * w) & (abs(p[:, 2] - c[2]) < np.hypot(dp, share_p * c[2]) * w)
        for k in np.where(q < r0)[0]:  # the movement that most stars here share, against those farther out
            if p0 and not 0.6 * p0 < p[k, 2] < 1.6 * p0: continue
            z = like(p[k], 0.3, 1.6, 0.1, 0.1); n, b = (z & inn).sum(), (z & out).sum() * share; score = (n - b) / np.sqrt(n + b + 1)
            if score > best[0]: best = (score, p[k])
        if best[1] is None: return best[0], i[:0], r0
        c = best[1]
        for _ in range(8):
            z = like(c, 0.3, 1.6, 0.1, 0.1) & inn
            if z.sum() < 3: break
            c = np.median(p[z], 0)
        z = like(c, 0.35, 2.2, 0.12, 0.13, np.where(mag[i] < 8.5, 2.2, 1)); back = (z & out).sum() / (far ** 2 - rim ** 2)  # bright stars are measured less well
        # out to where they stand out best
        steps = [r for r in r0 * 1.1 ** np.arange(-6, 16) if r <= cap] or [cap]; count = [(z & (q < r)).sum() for r in steps]
        r = min(cap, 1.15 * steps[int(np.argmax([(n - back * r * r) / np.sqrt(n + 2 * back * r * r + 1) for n, r in zip(count, steps)]))])
        return best[0], i[z & (q < r)], r
    found, sky = targets(); out = {}; taken = {}
    for name, a, d, size, ly, total in found:
        if name in PATTERN: r = size / 120; i, q = near(a, d, r); lim, fall = PATTERN[name]; keep = own = i[mag[i] < lim - fall * (q / r) ** 2]; score = 9
        else:
            if not size: continue
            score, own, r = members(a, d, size, ly, size / 120 if name in STARRY else 0.26 if name in TWINS else max(0.6, size / 55))
            if score < 2.6 or len(own) < 8: continue
            i, q = near(a, d, r); keep = np.union1d(own, i[mag[i] < BINOCULARS + 0.5 - 1.5 * (q / r) ** 2])
        x = (ra[keep] - a + 180) % 360 - 180; x = np.cos(dec[keep] * D) * np.sin(x * D); c0 = np.sin(d * D) * np.sin(dec[keep] * D) + np.cos(d * D) * np.cos(dec[keep] * D) * np.cos((ra[keep] - a) * D)
        y = (np.cos(d * D) * np.sin(dec[keep] * D) - np.sin(d * D) * np.cos(dec[keep] * D) * np.cos((ra[keep] - a) * D)) / c0; x = x / c0  # flat plane through the middle
        for k, u, v in zip(keep, x, y):
            if np.any((abs(sky[:, 1] - dec[k]) < 0.006) & (abs((sky[:, 0] - ra[k] + 180) % 360 - 180) * np.cos(dec[k] * D) < 0.006) & (abs(sky[:, 2] - mag[k]) < 1)): continue  # on the map
            e = np.hypot(u, v) / (r * D)
            if k not in taken or e < taken[k][0]: taken[k] = (e, name, u, v)
        left = 10 ** (-0.4 * total) - np.sum(10 ** (-0.4 * mag[own])) if total and name not in STARRY else 0
        out[name] = [r, len(own), score, round(float(-2.5 * np.log10(left)), 1) if total and left > 0.25 * 10 ** (-0.4 * total) else 0]
    for name, a, d, size, ly, total in found:
        if name not in out: continue
        s = sorted((mag[k], u, v, ci[k]) for k, (e, n, u, v) in taken.items() if n == name); r, own, score, haze = out[name]; R = max([np.hypot(u, v) for _, u, v, _ in s] + [r * D]); R = np.ceil(R / D * 60 * 1.001 * 10) / 10; txt = ""
        for m, u, v, c in s:
            w = [int(round((t / (R / 60 * D) + 1) / 2 * 4095)) for t in (u, v)]; c = 0.5 if np.isnan(c) else c
            txt += "".join(B64[t >> 6] + B64[t & 63] for t in w) + B64[int(np.clip(round((m - 2.5) / 0.16), 0, 63))] + B64[int(np.clip(round((c + 0.4) / 0.04), 0, 63))]
        reach = np.percentile([np.hypot(u, v) for _, u, v, _ in s], 50) / D * 60; out[name] = [float(np.ceil(max(reach, size / 2))), float(R), haze, txt]; print(f"{name:9s} size {size:6.1f} main part {out[name][0]:4.0f} radius {R:6.1f} belong {own:4d} stars {len(s):4d} score {score:4.1f} haze {haze}")
    json.dump(out, open("data/clusters.json", "w"), separators=(",", ":")); print(len(out), "clusters,", sum(len(v[3]) // 6 for v in out.values()), "stars")

main(sys.argv[1])
