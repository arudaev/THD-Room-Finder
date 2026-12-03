"""Takes whole buildings from a forge candidate into the standard art and
paints each taken roof in its key colour.

A redrawn building can come out a little taller or shifted, so the area taken
is the building's outline grown on every side (it ends on ground, where the
candidate matches the standard's manner). The candidate's roof corners
(L, T, R, B: left, far, right, near) are read by eye from a gridded zoom and
given in a JSON file, because roof and paving share a colour.
The roof's painted light is kept; white roof boxes stay white.
    python fix/take_buildings.py <standard.png> <candidate.png> <out.png> <roofs.json>
  roofs.json: {"C5": {"grade": "deep", "roof": [[x,y],[x,y],[x,y],[x,y]]}, ...}
"""
import json, os, sys
import numpy as np, cv2
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
B = {b['id']: b for b in json.load(open(os.path.join(HERE, 'buildings.json')))['buildings']}
TARGET = {'deep': (38, 140, 128), 'mint': (178, 223, 219), 'grey': (206, 208, 214)}

def outline(b):
    L, Bc, R = (np.array(b[k], float) for k in ('L', 'B', 'R'))
    F = L + R - Bc; dn = np.array([0, b['H']])
    return [L, F, R, R + dn, Bc + dn, L + dn]

def poly_mask(shape, pts, grow):
    m = Image.new('L', (shape[1], shape[0]), 0)
    ImageDraw.Draw(m).polygon([tuple(p) for p in pts], fill=255)
    return cv2.dilate(np.asarray(m), np.ones((grow, grow), np.uint8))

def main(std, cand, dst, roofs_file):
    specs = json.load(open(roofs_file))
    s = np.asarray(Image.open(std).convert('RGB')).astype(float)
    c = np.asarray(Image.open(cand).convert('RGB')).astype(float)
    out = s.copy()
    # optional "_take": building ids whose whole outlines are taken together
    # (their hull, so the ground between them comes along), before any roof
    take = specs.pop('_take', None)
    if take:
        pts = np.concatenate([np.array(outline(B[t])) for t in take])
        hull = cv2.convexHull(pts.astype(np.float32)).reshape(-1, 2)
        region = poly_mask(s.shape, hull, 41)
        a = cv2.GaussianBlur(region.astype(np.float32) / 255, (0, 0), 6)[..., None]
        out = out * (1 - a) + c * a
    for bid, spec in specs.items():
        grade = spec['grade']
        if take:
            region = None
        else:
            region = poly_mask(s.shape, outline(B[bid]), 41)
        if region is not None:
            a = cv2.GaussianBlur(region.astype(np.float32) / 255, (0, 0), 6)[..., None]
            out = out * (1 - a) + c * a
        roof = [np.array(p, float) for p in spec['roof']]
        # anti-aliased roof: the polygon drawn at 4x, shrunk 1 px so the parapet line stays
        big = Image.new('L', (s.shape[1] * 4, s.shape[0] * 4), 0)
        ImageDraw.Draw(big).polygon([tuple(p * 4) for p in roof], fill=255)
        al = np.asarray(big.resize((s.shape[1], s.shape[0]), Image.LANCZOS)).astype(np.float32) / 255
        al = cv2.erode(al, np.ones((3, 3), np.uint8))
        lum = c.mean(2)
        inside = al > 0.5
        ref = np.median(lum[inside & (lum < 222)])
        t = np.array(TARGET[grade], float)
        rec = np.clip(t[None, None, :] * (lum / ref)[..., None], 0, 255)
        w = (al * (lum < 222))[..., None]                        # white roof boxes stay white
        out = out * (1 - w) + rec * w
    Image.fromarray(out.clip(0, 255).astype('uint8')).save(dst)

if __name__ == '__main__':
    main(*sys.argv[1:5])
