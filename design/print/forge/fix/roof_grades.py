"""Grades the teal roofs so the colour says how many rooms are free.

Each teal roof (a connected patch of the app's free teal) gets one of three
levels, keeping its painted light and shade:
  many free  -> deep teal   #00796B  (the app's free colour)
  a few free -> light mint  #B2DFDB  (the app's free container)
  none free  -> light grey  like the other roofs
    python fix/roof_grades.py <in.png> <out.png> [levels, e.g. deep,mint,grey,...] [--show]
Levels are given largest roof first; --show writes <out>-labels.png with the
roof numbers so the order can be checked.
"""
import sys
import numpy as np, cv2
from PIL import Image, ImageDraw

TARGET = {'deep': (0, 121, 107), 'mid': (64, 178, 160), 'mint': (96, 196, 184), 'grey': (204, 206, 210)}

def main(src, dst, levels='deep,mint,grey,deep,mint,grey,deep,mint', show=False):
    a = np.asarray(Image.open(src).convert('RGB')).astype(float)
    hsv = cv2.cvtColor(a.astype('uint8'), cv2.COLOR_RGB2HSV).astype(int)
    teal = (hsv[..., 0] > 70) & (hsv[..., 0] < 95) & (hsv[..., 1] > 70) & (hsv[..., 2] > 90)
    teal = cv2.morphologyEx(teal.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, stats, cent = cv2.connectedComponentsWithStats(teal, 8)
    roofs = sorted([i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > 400], key=lambda i: -stats[i, cv2.CC_STAT_AREA])
    lv = levels.split(',')
    out = a.copy()
    # soft edge: how teal each pixel is, so the anti-aliased rim is recoloured too
    hue_ok = np.clip(1 - np.abs(hsv[..., 0] - 82) / 20.0, 0, 1)
    sat_ok = np.clip((hsv[..., 1] - 15) / 40.0, 0, 1)
    tealness = hue_ok * sat_ok
    for k, i in enumerate(roofs):
        core = (lab == i).astype(np.uint8)
        zone = cv2.dilate(core, np.ones((9, 9), np.uint8)).astype(bool)
        lum = a[core.astype(bool)].mean(1); ref = np.median(lum)
        t = np.array(TARGET[lv[k % len(lv)]], float)
        w = np.where(core.astype(bool), 1.0, tealness)[zone][:, None]
        rec = np.clip(t[None, :] * (a[zone].mean(1) / ref)[:, None], 0, 255)
        out[zone] = a[zone] * (1 - w) + rec * w
        # the rim line: one soft step darker than the roof, not cyan
        rim = (cv2.dilate(core, np.ones((5, 5), np.uint8)) - cv2.erode(core, np.ones((3, 3), np.uint8))).astype(bool)
        med = cv2.medianBlur(out.clip(0, 255).astype('uint8'), 5).astype(float)
        out[rim] = med[rim]
    # painted grain and a soft light falloff inside the recoloured roofs, like
    # the rest of the picture; and the seam where two roof patches met
    rng = np.random.default_rng(3)
    allroofs = np.zeros(a.shape[:2], bool)
    for i in roofs: allroofs |= (lab == i)
    grain = np.zeros(a.shape[:2], np.float32)
    fall = (np.linspace(1.015, 0.985, a.shape[0])[:, None] * np.ones(a.shape[1]))
    out[allroofs] = np.clip(out[allroofs] * fall[allroofs][:, None] + grain[allroofs][:, None], 0, 255)
    g = (a[..., 0] > 186) & (a[..., 0] < 228) & (a[..., 1] > 170) & (a[..., 1] < 208) & (a[..., 2] > 186) & (a[..., 2] < 222)         & (a[..., 0] - a[..., 1] > 6) & (a[..., 0] - a[..., 1] < 34)
    g = cv2.morphologyEx(g.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    gn, glab, gst, _ = cv2.connectedComponentsWithStats(g, 8)
    for i in range(1, gn):
        if gst[i, cv2.CC_STAT_AREA] < 900: continue
        core = (glab == i).astype(np.uint8)
        zone = cv2.dilate(core, np.ones((3, 3), np.uint8)).astype(bool)
        lum = out[zone].mean(1); ref = np.median(lum)
        out[zone] = np.clip(np.array(TARGET['grey'], float)[None, :] * np.clip(lum / ref, 0.85, 1.1)[:, None], 0, 255)
    Image.fromarray(out.clip(0, 255).astype('uint8')).save(dst)
    if show:
        im = Image.fromarray(a.astype('uint8')); d = ImageDraw.Draw(im)
        for k, i in enumerate(roofs):
            x, y = cent[i]; d.text((x - 6, y - 8), str(k), fill=(255, 0, 0))
        im.save(dst.replace('.png', '-labels.png'))
    print(len(roofs), 'roofs')

if __name__ == '__main__':
    args = [x for x in sys.argv[1:] if x != '--show']
    main(*args, show='--show' in sys.argv)
