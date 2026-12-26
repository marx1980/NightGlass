# Brings the distances in data/sinfo.json up to date with those that Gaia measured, and the size, mass, light and kind that follow from them. Run from the repo root:
#   git clone https://github.com/astronexus/athyg-database /tmp/athyg && python3 tools/mkdist.py /tmp/athyg && python3 tools/mkages.py /tmp/athyg
# sinfo rows: [hip, ly, spectral, K, luminosity, radius (Suns), mass (Suns), kind, varname, vmin, vmax, wikiflags]; the distances in it come from Hipparcos (HYG v4.1)
import csv, gzip, io, json, math, re, sys

LY = 3.261564
# Gaia is worse than Hipparcos for very bright stars and for some double ones. These keep the distance they have: their error is larger in Gaia DR3 than in the new
# reduction of Hipparcos (van Leeuwen 2007), or it is more than a quarter of the parallax, or two copies of Gaia's value differ
KEEP = {2383, 2920, 3504, 5300, 6242, 7321, 8068, 12093, 15382, 17531, 20885, 22549, 22565, 23453, 25945, 26237, 29276, 30772, 30883, 32698, 34981, 35202, 35415, 38164, 38518, 40357, 42312, 42568, 42835, 43023, 45527,
        46974, 48559, 51624, 54463, 55425, 57175, 59050, 61199, 62985, 66006, 66803, 68756, 69112, 70248, 70300, 70574, 73129, 73199, 73507, 74707, 79101, 79195, 80047, 82676, 88670, 88714, 90913, 92027, 92609, 94160, 95477,
        96693, 98412, 102618, 103632, 105259, 106723, 107136, 109908, 113031, 113726}
BRIGHT, OFF = 3.6, 0.15  # those brighter than this keep theirs, too, and so do those whose two distances differ by less than 15%
WITH = {92946}  # closer than that, but its companion has moved
# double stars that both have wrong or not at all: Wikipedia, 26 December 2026
GIVEN = {55203: (28.5, "F8.5V"), 78727: (90.9, "F5IV"), 115125: (73.3, "K2V"), 115126: (72.6, None)}
FAINT = {115125}  # shown with the light of the brighter star next to it, so nothing can be worked out from that

def gaia(folder):
    out = {}; at = None
    for k in (1, 2):
        r = csv.reader(io.TextIOWrapper(gzip.open(f"{folder}/data/athyg_v32-{k}.csv.gz"), encoding="utf-8"))
        if at is None: head = next(r); at = [head.index(f) for f in ("hip", "dist", "dist_src")]
        hip, dist, src = at
        for x in r:
            if x[hip] and x[src] == "G_R3" and float(x[dist] or 0) > 0: out[int(x[hip])] = float(x[dist]) * LY
    return out

# the temperature that goes with a type, for stars without one: most are supergiants so far away that dust has reddened them, so their colour says little
HEAT = {"O5": 41400, "O6": 39020, "O7": 36650, "O8": 34280, "O9": 31900, "B0": 31400, "B1": 26000, "B2": 20600, "B3": 17000, "B4": 16350, "B5": 15700, "B6": 14500, "B7": 14000, "B8": 12300, "B9": 10700, "A0": 9700, "A1": 9270, "A2": 8840, "A3": 8600,
        "A5": 8200, "A7": 7800, "F0": 7400, "F2": 7100, "F5": 6600, "F8": 6100, "G0": 5700, "G2": 5400, "G5": 5000, "G8": 4800, "K0": 4600, "K2": 4300, "K3": 4100, "K5": 3850, "M0": 3800, "M2": 3650, "M4": 3500, "M6": 3160}
def heat(spect):
    m = re.match(r"([OBAFGKM])(\d(?:\.\d)?)", spect or ""); at = lambda k: "OBAFGKM".index(k[0]) * 10 + float(k[1:])
    if not m: return 0
    x = max(at(m[0]), 5); l = sorted((at(k), T) for k, T in HEAT.items())
    return next((T + (U - T) * (x - a) / (b - a) for (a, T), (b, U) in zip(l, l[1:]) if a <= x <= b), l[-1][1])

def correction(T):  # from visual to all light: Torres 2010, https://doi.org/10.1088/0004-6256/140/5/1158
    x = math.log10(T)
    c = [-0.190537291496456e5, 0.155144866764412e5, -0.421278819301717e4, 0.381476328422343e3] if x < 3.7 else [-0.370510203809015e5, 0.385672629965804e5, -0.150651486316025e5, 0.261724637119416e4, -0.170623810323864e3] if x < 3.9 else \
        [-0.118115450538963e6, 0.137145973583929e6, -0.636233812100225e5, 0.147412923562646e5, -0.170587278406872e4, 0.788731721804990e2]
    return sum(k * x ** j for j, k in enumerate(c))

LINE = [(6500, 2.2), (7000, 1.85), (7700, 1.36), (8300, 1.2), (8840, 0.85), (9700, 0.5), (10700, 0.05), (12300, -0.8), (15700, -1.5), (31000, -5)]  # between dwarfs and subgiants, for types without a class
def kind(spect, T, L):  # 0 main sequence, 1 subgiant, 2 giant, 3 bright giant, 4 supergiant
    M = 4.74 - 2.5 * math.log10(L); m = re.search(r"Ia|Ib|III|II|IV|V|I", spect or "")
    if m:
        c = m[0]
        if c[0] == "V" or re.search(r"IV[-/]V", spect): return 0
        if c == "IV": return 1
        return 4 if c in ("Ia", "Ib", "I") or M <= (-3.96 if c == "II" else -6) else 2 if c == "III" else 3
    if T < 6400: return 4 if M <= -5 else 2
    if M <= -4: return 4
    for (a, p), (b, q) in zip(LINE, LINE[1:]):
        if T <= b: return 0 if M > p + (q - p) * max(0, T - a) / (b - a) else 1
    return 0

def mass(k, T, L):
    dwarf = (L / 0.23) ** (1 / 2.3) if L < 0.033 else L ** 0.25 if L < 16 else (L / 1.4) ** (1 / 3.5)
    return dwarf if k == 0 else 0.847 * dwarf if k == 1 else 0.675 * L ** 0.2837 if k == 4 else 0.82 * dwarf if T >= 6500 else max(0.9, 0.638 * L ** 0.12)

def sig(x, n):
    v = float(f"{x:.{n}g}"); return int(v) if v >= 100 and v == int(v) else v

def main(folder):
    new = gaia(folder); s = open("data/stars.js").read(); st = json.loads(s[s.index("{"):s.rindex("}") + 1])["stars"]; rows = json.load(open("data/sinfo.json")); known = found = kinds = 0
    for i, r in enumerate(rows):
        mag = st[i * 4 + 2]; r += [0, 0, 0, 0, 0, 0, -1, "", None, None][len(r) - 1:]; hip, ly = r[0], r[1]; to = None
        if hip in GIVEN: to = GIVEN[hip][0]; r[2] = GIVEN[hip][1] or r[2]
        elif hip in new and hip not in KEEP and mag >= BRIGHT and (not ly or ly < 0 or abs(math.log(new[hip] / ly)) > OFF or hip in WITH): to = new[hip]
        if to and sig(to, 3) != ly:
            known += ly > 0; found += not ly > 0; r[1] = sig(to, 3); r[3] = r[3] or sig(heat(r[2]), 3); flags = r[11] if len(r) > 11 else 0
            if r[3] and hip not in FAINT:
                T = r[3]; L = r[4] * (r[1] / ly) ** 2 if r[4] and ly > 0 else 10 ** (0.4 * (4.74 - mag + 5 * math.log10(r[1] / 10 / LY) - correction(T)))
                r[4] = sig(L, 3); r[7] = kind(r[2], T, L)
                if not flags & 1: r[5] = sig(math.sqrt(L) * (5772 / T) ** 2, 3 if L > 1e4 else 2)
                if not flags & 2: r[6] = sig(mass(r[7], T, L), 2)
        elif r[4] and r[7] == 4 and kind(r[2], r[3], r[4]) in ((0, 1, 2, 3) if "/" in str(r[2]) else (0, 1)):  # a type like G8/K0III or B0.5IV was taken for a supergiant
            kinds += 1; r[7] = kind(r[2], r[3], r[4])
            if not (r[11] if len(r) > 11 else 0) & 2: r[6] = sig(mass(r[7], r[3], r[4]), 2)
    json.dump(rows, open("data/sinfo.json", "w"), separators=(",", ":"), ensure_ascii=False); print(known, "distances changed,", found, "found that were missing,", kinds, "kinds corrected")

main(sys.argv[1])
