"""Turns the tiny coloured walkers into flat grey silhouettes (#9AA0A8), the
THD AI brand rule used on the focus poster. A walker is a small, saturated
red, blue or skin-toned blob; trees (yellow-green) and roofs are left alone.
    python fix/grey_people.py <in.png> <out.png>
"""
import sys
import numpy as np, cv2
from PIL import Image

def main(src, dst):
    a = np.asarray(Image.open(src).convert('RGB')).astype(float)
    hsv = cv2.cvtColor(a.astype('uint8'), cv2.COLOR_RGB2HSV).astype(int)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    red = ((h < 8) | (h > 165)) & (s > 90) & (v > 60)
    blue = (h > 100) & (h < 130) & (s > 90) & (v < 200)
    dark = (v < 95) & (s > 40)
    cand = (red | blue | dark).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(cand, 8)
    mask = np.zeros(a.shape[:2], np.uint8)
    for i in range(1, n):
        x, y, w, hh, area = st[i]
        if area <= 40 and w <= 9 and hh <= 16:       # people are tiny
            mask[lab == i] = 1
    mask = cv2.dilate(mask, np.ones((3, 3), np.uint8))
    # only pixels that are not ground: darker or more saturated than their surroundings
    bg = cv2.medianBlur(a.astype('uint8'), 9).astype(float)
    body = mask.astype(bool) & ((np.abs(a - bg).max(2) > 22))
    g = np.array([154, 160, 168.])
    out = a.copy(); out[body] = g
    Image.fromarray(out.astype('uint8')).save(dst)
    print(int(body.sum()), 'pixels greyed')

if __name__ == '__main__':
    main(*sys.argv[1:3])
