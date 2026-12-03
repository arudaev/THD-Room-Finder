"""Builds the facade map and the masks for the campus facade boards.

Input: the standard campus art and fix/buildings.json (per building the three
lower roof corners L, B, R and the wall height H). Each visible wall face gets
a facade type (from rounds/r5/building-facts.md and r8/library-bridges.md);
the map paints every face flat in its type's code colour on a white sheet, so
the image model can read which facade goes where. Masks cover the walls of one
group, never the roofs.
    python fix/facade_guide.py <base.png> <outdir>
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
B = {b['id']: b for b in json.load(open(os.path.join(HERE, 'buildings.json')))['buildings']}

# face types: colour on the map, and which group paints it
TYPES = {
    'colonnade': ((200, 40, 160), 'pink'),   # forum side of the north bar
    'river':     ((240, 200, 0), 'pink'),    # punched windows with pale blinds
    'gable':     ((0, 170, 220), 'pink'),    # window bands with grey panels
    'mensa':     ((250, 120, 20), 'pink'),   # Mensa: punched windows + steel stair tower
    'library':   ((120, 60, 220), 'pink'),   # library: see r8/library-bridges.md
    'cube':      ((30, 30, 30), 'cube'),     # charcoal, few staggered windows
    'glass':     ((0, 200, 120), 'cube'),    # full-height glass corner foyer
    'itc':       ((150, 150, 150), 'itc'),   # white render, punched window rows
}
FACES = {   # building: (left face type, right face type)
    'N1': ('colonnade', 'gable'), 'N3': ('colonnade', 'gable'), 'N4': ('colonnade', 'gable'),
    'S1': ('river', 'gable'), 'S2': ('river', 'gable'), 'N2': ('mensa', 'mensa'),
    'P1': ('library', 'library'),
    'C1': ('cube', 'cube'), 'C2': ('cube', 'cube'), 'C3': ('cube', 'cube'), 'C4': ('cube', 'cube'), 'C5': ('cube', 'cube'),
    'W1': ('itc', 'itc'), 'W2': ('itc', 'itc'),
}

def faces(b):
    L, Bc, R, H = np.array(b['L'], float), np.array(b['B'], float), np.array(b['R'], float), b['H']
    d = np.array([0, H])
    return [L, Bc, Bc + d, L + d], [Bc, R, R + d, Bc + d]

def main(base, out):
    os.makedirs(out, exist_ok=True)
    im = Image.open(base).convert('RGB'); W, Hh = im.size
    guide = Image.new('RGB', (W, Hh), 'white'); g = ImageDraw.Draw(guide)
    masks = {k: Image.new('L', (W, Hh), 0) for k in ('pink', 'cube', 'itc')}
    for bid, (lt, rt) in FACES.items():
        b = B[bid]; lf, rf = faces(b)
        for poly, t in ((lf, lt), (rf, rt)):
            col, grp = TYPES[t]
            g.polygon([tuple(p) for p in poly], fill=col, outline=(0, 0, 0))
            ImageDraw.Draw(masks[grp]).polygon([tuple(p) for p in poly], fill=255)
        if b['kind'] == 'cube':      # glass corner: a narrow strip at the nearest corner, on the glass side
            Bc = np.array(b['B'], float); side = np.array(b['L'] if b.get('glass') == 'left' else b['R'], float)
            v = (side - Bc) / np.linalg.norm(side - Bc) * 9
            strip = [Bc, Bc + v, Bc + v + [0, b['H']], Bc + [0, b['H']]]
            g.polygon([tuple(p) for p in strip], fill=TYPES['glass'][0])
    guide.save(os.path.join(out, 'guide-facades.png'))
    # overlay for checking by eye
    ov = Image.blend(im, guide, 0.55); ov.save(os.path.join(out, 'guide-facades-overlay.png'))
    for k, m in masks.items():
        m = m.filter(ImageFilter.MaxFilter(5))          # 2 px over the wall edges
        m.save(os.path.join(out, f'mask-{k}-L.png'))
        rgba = im.convert('RGBA'); rgba.putalpha(Image.eval(m, lambda v: 255 - v))
        rgba.save(os.path.join(out, f'mask-{k}.png'))

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
