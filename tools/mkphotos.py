#!/usr/bin/env python3
"""Turns photos of nebulae, galaxies and clusters into pictures for the map: north up, on a black ground, with the place and width of each.

  python3 -I tools/mkphotos.py <folder with the originals>        needs numpy, scipy and Pillow

Reads tools/photos.json. One entry per picture:
  name     file name in photos/, without .webp
  file     the original in the given folder, or the tiles that make it up. stellarium/… are the pictures of Stellarium's nebulae/default folder
           (github.com/Stellarium/stellarium), commons/… and obs/… those of the page in "url", ps1/… come from tools/mkps1.py
  corners  [right ascension, declination] of its lower left, lower right, upper right and upper left corner. They come from Stellarium's
           textures.json, from the observatory's page or from matching the stars on the picture with the AT-HYG catalogue. One list for each tile
  sky      instead of the corners, for ps1/…: see tools/mkps1.py
  ids      what it shows, the main object first; r: the radius of that in arcminutes
  by, edit, lic, url   its author, who edited it before, its licence and its page
  black    optional: brightness of the empty sky, taken away; keep: optional [right ascension, declination, radius in arcminutes], the part to use
  frame    optional: corners [column, row] of a white frame drawn on the original, to be filled with what is beside it
Writes photos/*.webp, photos/README.md and data/photos.json: [name, right ascension, declination, width′, pixels across, pixels down, r, author, licence, page, ids]
"""
import json, math, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
D = math.pi / 180
LARGEST = 1100  # pixels
LINKS = {"CC0 1.0": "publicdomain/zero/1.0", "CC BY 3.0": "licenses/by/3.0", "CC BY 4.0": "licenses/by/4.0", "CC BY-SA 2.5": "licenses/by-sa/2.5", "CC BY-SA 3.0": "licenses/by-sa/3.0",
         "CC BY-SA 3.0 US": "licenses/by-sa/3.0/us", "CC BY-SA 3.0 DE": "licenses/by-sa/3.0/de", "CC BY-SA 4.0": "licenses/by-sa/4.0", "CC BY 2.0": "licenses/by/2.0", "CC BY-SA 2.0": "licenses/by-sa/2.0"}


def plane(ra, de, ra0, de0):  # degrees on the sky to degrees on a flat picture around (ra0, de0): x to the east, y to the north
    ra, de, ra0, de0 = [np.asarray(v, float) * D for v in (ra, de, ra0, de0)]
    c = np.sin(de0) * np.sin(de) + np.cos(de0) * np.cos(de) * np.cos(ra - ra0)
    return np.cos(de) * np.sin(ra - ra0) / c / D, (np.cos(de0) * np.sin(de) - np.sin(de0) * np.cos(de) * np.cos(ra - ra0)) / c / D


def sky(x, y, ra0, de0):  # and back
    x, y, ra0, de0 = x * D, y * D, ra0 * D, de0 * D
    r = max(math.hypot(x, y), 1e-12)
    c = math.atan(r)
    de = math.asin(math.cos(c) * math.sin(de0) + y * math.sin(c) * math.cos(de0) / r)
    return (ra0 + math.atan2(x * math.sin(c), r * math.cos(de0) * math.cos(c) - y * math.sin(de0) * math.sin(c))) / D % 360, de / D


def fit(corners, w, h, ra0, de0):  # [column, row, 1] @ m = place on the flat picture
    at = np.array([plane(c[0], c[1], ra0, de0) for c in corners], float)
    return np.linalg.lstsq(np.array([[0, h, 1], [w, h, 1], [w, 0, 1], [0, 0, 1]], float), at, rcond=None)[0]


def turned(im, m, box, step):  # the part inside box = (east, south, west, north), step degrees per pixel, north up
    w, h = max(8, round((box[0] - box[2]) / step)), max(8, round((box[3] - box[1]) / step))
    inv = np.linalg.inv(np.c_[m, [0, 0, 1]])
    own = math.sqrt(abs(np.linalg.det(m[:2])))
    if step > own * 1.4:  # smaller than the original: average first
        k = step / own
        small = im.resize((max(8, round(im.width / k)), max(8, round(im.height / k))), Image.LANCZOS)
        inv = inv @ np.diag([small.width / im.width, small.height / im.height, 1])
        im = small
    f = lambda col, row: np.array([box[0] - col * step, box[3] - row * step, 1]) @ inv
    o, a, b = f(0, 0), f(1, 0), f(0, 1)
    return im.transform((w, h), Image.AFFINE, (a[0] - o[0], b[0] - o[0], o[0], a[1] - o[1], b[1] - o[1], o[1]), Image.BICUBIC)


def original(path):
    im = Image.open(path)
    if im.mode in ("P", "LA", "RGBA"):
        im = im.convert("RGBA")
        im = Image.alpha_composite(Image.new("RGBA", im.size, (0, 0, 0, 255)), im)
    return im.convert("RGB")


def unframed(im, frame):
    line = Image.new("L", im.size)
    ImageDraw.Draw(line).line([tuple(p) for p in [*frame, *frame[:2]]], fill=255, width=16)
    box = [f(v) + s for f, s in ((min, -40), (max, 40)) for v in zip(*frame)]
    a, seen = np.asarray(im.crop(box), np.float32), (np.asarray(line.crop(box)) == 0).astype(np.float32)[..., None]
    blur = lambda v: nd.gaussian_filter(v, (6, 6, 0))
    im.paste(Image.fromarray((a * seen + (1 - seen) * blur(a * seen) / np.maximum(blur(seen), 1e-6)).astype(np.uint8)), box[:2])
    return im


def feather(d):  # 0 at the edge, 1 from there on
    d = np.clip(d, 0, 1)
    return d * d * (3 - 2 * d)


def render(e, ims, corners, ra0, de0, box=None, largest=LARGEST):  # box: (east, south, west, north) of the middle, in degrees
    ms = [fit(c, im.width, im.height, ra0, de0) for c, im in zip(corners, ims)]
    if box is None:
        at = np.array([plane(p[0], p[1], ra0, de0) for c in corners for p in c])
        box = (at[:, 0].max(), at[:, 1].min(), at[:, 0].min(), at[:, 1].max())
    step = max(max(math.sqrt(abs(np.linalg.det(m[:2]))) for m in ms), max(box[0] - box[2], box[3] - box[1]) / largest)
    a = None
    for im, m in zip(ims, ms):
        t = np.asarray(turned(im, m, box, step), np.float32)
        if e.get("black"):
            t = np.clip((t - e["black"]) * (255 / (255 - e["black"])), 0, 255)
        if len(ims) == 1 and (e.get("black") or e.get("sky") or rim(im) > 5):  # the picture ends in the open: a soft edge
            y, x = np.mgrid[0 : t.shape[0], 0 : t.shape[1]] + 0.5
            q = np.stack([box[0] - x * step, box[3] - y * step, np.ones_like(x)], -1) @ np.linalg.inv(np.c_[m, [0, 0, 1]])
            u, v = q[..., 0] / im.width, q[..., 1] / im.height
            t *= feather(np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v)) / 0.1)[..., None]
        a = t if a is None else np.maximum(a, t)
    return a, box, step


def rim(im):  # how bright the edge of a picture is
    a = np.asarray(im.convert("L"), np.float32)
    n = max(2, min(a.shape) // 60)
    return max(np.median(x) for x in (a[:n], a[-n:], a[:, :n], a[:, -n:]))


def make(job):
    e, folder = job
    files = e["file"] if isinstance(e["file"], list) else [e["file"]]
    ims = [original(os.path.join(folder, f)) for f in files]
    if e.get("frame"):
        ims = [unframed(ims[0], e["frame"])]
    if e.get("sky"):
        r = e["sky"][2] / 60
        corners = [[sky(x, y, *e["sky"][:2]) for x, y in ((r, -r), (-r, -r), (-r, r), (r, r))]]
    else:
        corners = e["corners"] if isinstance(e["file"], list) else [e["corners"]]
    if e.get("keep"):
        ra0, de0, r = e["keep"][0], e["keep"][1], e["keep"][2] / 60
        a, box, step = render(e, ims, corners, ra0, de0, (r, -r, -r, r))
        y, x = (np.mgrid[0 : a.shape[0], 0 : a.shape[1]] + 0.5) / np.array(a.shape[:2])[:, None, None] * 2 - 1
        a *= feather((1 - (x**4 + y**4) ** 0.25) / 0.2)[..., None]
    else:
        every = [p for c in corners for p in c]
        east = [(p[0] - every[0][0] + 180) % 360 - 180 for p in every]
        ra0, de0 = (every[0][0] + (min(east) + max(east)) / 2) % 360, (min(p[1] for p in every) + max(p[1] for p in every)) / 2
        a, box, step = render(e, ims, corners, ra0, de0, largest=300)
        lit = nd.uniform_filter(a.max(2), 5) > 7  # without the black around it
        rows, cols = np.nonzero(lit.any(1))[0], np.nonzero(lit.any(0))[0]
        east, west = box[0] - max(0, cols[0] - 2) * step, box[0] - min(a.shape[1], cols[-1] + 3) * step
        north, south = box[3] - max(0, rows[0] - 2) * step, box[3] - min(a.shape[0], rows[-1] + 3) * step
        ra0, de0 = sky((east + west) / 2, (north + south) / 2, ra0, de0)
        w, h = (east - west) / 2, (north - south) / 2
        a, box, step = render(e, ims, corners, ra0, de0, (w, -h, -w, h))
    out = Image.fromarray(np.clip(a + 0.5, 0, 255).astype(np.uint8))
    out.save(os.path.join(ROOT, "photos", e["name"] + ".webp"), quality=76, method=6)
    return [e["name"], round(ra0, 5), round(de0, 5), round(out.width * step * 60, 3), out.width, out.height, e["r"], e["by"], e["lic"], e["url"], e["ids"]]


def main():
    folder, only = sys.argv[1], set(sys.argv[2:])
    table = json.load(open(os.path.join(ROOT, "tools", "photos.json"), encoding="utf8"))
    os.makedirs(os.path.join(ROOT, "photos"), exist_ok=True)
    with ProcessPoolExecutor() as ex:
        rows = list(ex.map(make, [(e, folder) for e in table if not only or e["name"] in only], chunksize=4))
    if only:
        return print(rows)
    for f in os.listdir(os.path.join(ROOT, "photos")):
        if f.endswith(".webp") and f[:-5] not in {e["name"] for e in table}:
            os.remove(os.path.join(ROOT, "photos", f))
    json.dump(rows, open(os.path.join(ROOT, "data", "photos.json"), "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    esc = lambda s: s.replace("|", "\\|")
    lines = ["# Photos on the map", "",
             "Each photo keeps the licence of its original. All were changed for the map: turned so that north is up, cut to size, set on a black ground and saved smaller. "
             "The authors and licences of the photos marked with a star are those that [Stellarium](https://github.com/Stellarium/stellarium/blob/master/CREDITS.md) gives; "
             "`tools/photos.json` has the source and place of each.", "",
             "The pictures from the Pan-STARRS1 sky survey are made with `tools/mkps1.py` from its images in infrared, red and green light. The Space Telescope Science Institute (STScI) "
             "[allows anyone](https://registry.opendata.aws/mast-panstarrs/) to use, reproduce and publicly display them. They leave out the faint outer parts of the largest galaxies.", "", "| Photo | Shows | Author | Licence |", "|---|---|---|---|"]
    for e in sorted(table, key=lambda e: e["name"]):
        first = (e["file"][0] if isinstance(e["file"], list) else e["file"]).startswith("stellarium/")
        by = esc(e["by"]) + (f", edited by {e['edit']}" if e.get("edit") else "")
        lic = f"[{e['lic']}](https://creativecommons.org/{LINKS[e['lic']]}/)" if e["lic"] in LINKS else e["lic"]
        lines.append(f"| [{e['name']}]({e['name']}.webp){' \\*' if first else ''} | {', '.join(e['ids'])} | {'[' + by + '](' + e['url'] + ')' if e['url'] else by} | {lic} |")
    open(os.path.join(ROOT, "photos", "README.md"), "w", encoding="utf8").write("\n".join(lines) + "\n")
    print(len(rows), "photos,", sum(os.path.getsize(os.path.join(ROOT, "photos", r[0] + ".webp")) for r in rows) // 1024, "KB")


if __name__ == "__main__":
    main()
