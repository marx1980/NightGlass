#!/usr/bin/env python3
"""Makes colour pictures of galaxies and nebulae out of the images of the Pan-STARRS1 sky survey, for tools/mkphotos.py.

  python3 -I tools/mkps1.py <folder for the originals> [names]        needs numpy, scipy, Pillow and astropy

Takes the entries of tools/photos.json that have "sky": [right ascension, declination, half the width in arcminutes, "galaxy" or "nebula"] and writes
<folder>/ps1/<name>.png, north up. The images come from the archive of the Space Telescope Science Institute on Amazon (stpubdata, no account needed,
about 200 MB for each picture), whose licence allows anyone to use and show them; the survey covers the sky north of declination -30.
"""
import io, json, math, os, re, sys, time, urllib.error, urllib.parse, urllib.request, warnings
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
import numpy as np
from astropy.io import fits
from PIL import Image
from scipy import ndimage as nd

warnings.filterwarnings("ignore")
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
S3 = "https://stpubdata.s3.amazonaws.com/"
CELLS = "panstarrs/ps1/public/rings.v3.skycell/"
D = math.pi / 180


def read(url, first=None):
    for k in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={"Range": f"bytes=0-{first - 1}"} if first else {}), timeout=90).read()
        except urllib.error.HTTPError as e:
            if e.code in (403, 404):
                return None
        except OSError:
            pass
        time.sleep(1 + k)
    return None


def cell(p, s, band):
    return f"{S3}{CELLS}{p}/{s}/rings.v3.skycell.{p}.{s}.stk.{band}.unconv.fits"


def grid():  # the survey's 2009 flat maps: {number: [right ascension, declination, columns and rows of one of its 100 images]}
    names, token = [], ""
    while True:
        t = read(f"{S3}?list-type=2&delimiter=/&prefix={CELLS}" + (f"&continuation-token={urllib.parse.quote(token)}" if token else "")).decode()
        names += re.findall(r"skycell/(\d+)/</Prefix>", t)
        more = re.search(r"<NextContinuationToken>([^<]*)", t)
        if not more:
            break
        token = more.group(1)

    def one(p):
        d = read(cell(p, "045", "r"), 20160)
        v = d and [re.search(k + r"\s*=\s*([-\d.E+]+)", d.decode("latin1")) for k in ("CRVAL1", "CRVAL2", "ZNAXIS1", "ZNAXIS2")]
        return p, [float(x.group(1)) for x in v] if v and all(v) else None

    with ThreadPoolExecutor(32) as ex:
        return {p: v for p, v in ex.map(one, names) if v}


def plane(ra, de, ra0, de0):
    ra, de, ra0, de0 = [np.asarray(v, float) * D for v in (ra, de, ra0, de0)]
    c = np.sin(de0) * np.sin(de) + np.cos(de0) * np.cos(de) * np.cos(ra - ra0)
    return np.cos(de) * np.sin(ra - ra0) / c / D, (np.cos(de0) * np.sin(de) - np.sin(de0) * np.cos(de) * np.cos(ra - ra0)) / c / D


def sky(x, y, ra0, de0):
    x, y, ra0, de0 = np.asarray(x, float) * D, np.asarray(y, float) * D, ra0 * D, de0 * D
    r = np.maximum(np.hypot(x, y), 1e-12)
    c = np.arctan(r)
    return (ra0 + np.arctan2(x * np.sin(c), r * np.cos(de0) * np.cos(c) - y * np.sin(de0) * np.sin(c))) / D % 360, np.arcsin(np.cos(c) * np.sin(de0) + y * np.sin(c) * np.cos(de0) / r) / D


def light(ra, de, half, px, maps):  # brightness in the bands i, r and g on a square, north up
    step = 2 * half / 60 / px
    f = max(1, int(step * 3600 / 0.25))  # the survey has 0.25 arcseconds per pixel
    at = half / 60 - (np.arange(px) + 0.5) * step
    ras, des = sky(*np.meshgrid(at, at), ra, de)
    need = {}
    for a, b in zip(ras[:: px // 8, :: px // 8].ravel(), des[:: px // 8, :: px // 8].ravel()):
        far = lambda p: -math.sin(b * D) * math.sin(maps[p][1] * D) - math.cos(b * D) * math.cos(maps[p][1] * D) * math.cos((a - maps[p][0]) * D)
        for p in sorted((p for p in maps if abs(maps[p][1] - b) < 6), key=far)[:3]:
            x, y = plane(a, b, *maps[p][:2])
            c, r = 5 + math.floor(-x * 14400 / (maps[p][2] - 480)), 5 + math.floor(y * 14400 / (maps[p][3] - 480))
            if 0 <= c < 10 and 0 <= r < 10:
                need[p, f"0{r}{c}"] = 1
                break
    out = np.full((3, px, px), np.nan, np.float32)
    jobs = [(p, s, k) for p, s in need for k in range(3)]
    with ThreadPoolExecutor(6) as ex:
        for (p, s, k), raw in zip(jobs, ex.map(lambda q: read(cell(q[0], q[1], "irg"[q[2]])), jobs)):
            if raw is None:
                continue
            hdu = fits.open(io.BytesIO(raw))[1]
            h, a = hdu.header, hdu.data.astype(np.float32)
            if "BSOFTEN" in h:
                a = h["BOFFSET"] + h["BSOFTEN"] * 2 * np.sinh(a / 1.0857362)
            a = a / h.get("EXPTIME", 1)
            n2, n1 = a.shape[0] // f, a.shape[1] // f
            a = np.nanmean(a[: n2 * f, : n1 * f].reshape(n2, f, n1, f), axis=(1, 3))
            x, y = plane(ras, des, h["CRVAL1"], h["CRVAL2"])
            at2 = [(y * 14400 + h["CRPIX2"] - 0.5) / f - 0.5, (-x * 14400 + h["CRPIX1"] - 0.5) / f - 0.5]
            good = np.isfinite(a)
            t = nd.map_coordinates(np.where(good, a, 0), at2, order=1, cval=np.nan)
            w = nd.map_coordinates(good.astype(np.float32), at2, order=1, cval=0)
            t = np.where(w > 0.6, t / np.maximum(w, 0.6), np.nan)
            out[k] = np.where(np.isfinite(out[k]), out[k], t)
    return out


def colour(a, nebula, wide=False):  # wide: the survey took part of the light of large galaxies for sky, more in one colour than in another
    i, r, g = [x.astype(np.float32).copy() for x in a]
    n = i.shape[0]
    edge = np.ones_like(i, bool)
    edge[n // 12 : -(n // 12), n // 12 : -(n // 12)] = False
    for x in (i, r, g):
        bad = ~np.isfinite(x)
        if bad.any() and not bad.all():  # the middle of a bright star
            near = nd.distance_transform_edt(bad, return_distances=False, return_indices=True)
            x[bad] = x[tuple(near)][bad]
        x -= np.median(x[edge])  # the empty sky
    noise = 1.48 * np.median(abs(g[edge])) + 1.48 * np.median(abs(r[edge]))
    if nebula:  # r holds the red light of hydrogen, g the blue-green light of oxygen
        red, green, blue = r * 0.8 + i * 0.2, r * 0.25 + g * 0.75, r * 0.3 + g * 0.9
    else:  # a star like the Sun comes out nearly white, and nothing in the sky is green
        red, blue = i * 0.9, g * 1.5
        green = np.minimum(r, (red + blue) / 2 * 1.03)
    grey = (red + green + blue) / 3
    top = np.percentile(nd.gaussian_filter(grey, 2)[n // 4 : 3 * n // 4, n // 4 : 3 * n // 4], 99.7)
    soft = nd.gaussian_filter(grey, 0.5)
    k = (7 if nebula else 12) * max(1, (top / (noise * 60 + 1e-9)) ** 0.5)
    lum = np.arcsinh(k * np.maximum(soft - 0.25 * noise, 0) / top) / np.arcsinh(k)
    calm = [nd.gaussian_filter(np.maximum(x, 0), 8 if wide else 2.5) + 0.15 * noise for x in (red, green, blue)]
    mean = sum(calm) / 3
    tint = [np.clip(c / mean, *((0, 3) if nebula else (0.7, 1.32) if wide else (0.5, 1.5))) for c in calm]
    rgb = np.stack([lum * (0.75 * c + 0.25 * np.clip(x / np.maximum(soft, 1e-9), *((0, 3) if nebula else (0.5, 1.6)))) for c, x in zip(tint, (red, green, blue))], -1)
    if not nebula:  # no pink stars either
        most = rgb[..., 1:2] * 1.12
        pink = (rgb[..., :1] > most) & (rgb[..., 2:] > most)
        rgb = np.where(pink, np.minimum(rgb, most), rgb)
    lum = lum[..., None]
    rgb = lum + (rgb - lum) * np.clip(lum / 0.1, 0, 1)  # no specks of colour in the dark
    return np.clip(rgb / np.maximum(rgb.max(-1, keepdims=True), 1), 0, 1)


def make(job):
    e, folder, maps = job
    ra, de, half, kind = e["sky"]
    px = 960 if half > 8 else min(960, max(420, round(half * 60 / 0.45)))
    old = os.path.join(folder, "ps1", e["name"] + ".npy")
    a = np.load(old) if os.path.exists(old) else light(ra, de, half, px, maps)
    Image.fromarray((colour(a, kind == "nebula", half > 6) * 255 + 0.5).astype(np.uint8)).save(os.path.join(folder, "ps1", e["name"] + ".png"))
    return e["name"]


if __name__ == "__main__":
    folder, only = sys.argv[1], set(sys.argv[2:])
    os.makedirs(os.path.join(folder, "ps1"), exist_ok=True)
    todo = [e for e in json.load(open(os.path.join(ROOT, "tools", "photos.json"), encoding="utf8")) if e.get("sky") and (e["name"] in only if only else not os.path.exists(os.path.join(folder, "ps1", e["name"] + ".png")))]
    saved = os.path.join(folder, "ps1", "grid.json")
    maps = json.load(open(saved)) if os.path.exists(saved) else grid()
    json.dump(maps, open(saved, "w"))
    with ProcessPoolExecutor(4) as ex:
        for name in ex.map(make, [(e, folder, maps) for e in todo]):
            print(name, flush=True)
