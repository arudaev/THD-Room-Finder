"""Puts the October poster's wall graph back, exactly as it was.

The room art was made from the October art (refs/focus-vertical.png), so the
wall, lamp and window line up pixel for pixel. The graph's rectangle is copied
across; the wall tone under it is matched to the room by removing the low-
frequency difference measured on the wall around the cells; anything standing
in front of the wall in the room art (the far chair's backrest) stays in front.

    python fix/og_graph.py <room.png> <room-plain-wall.png> <october.png> <out.png>
"""
import sys
import numpy as np, cv2
from PIL import Image

BOX = (420, 168, 1010, 466)          # x0, y0, x1, y1 of the October graph

def main(room, plain, october, dst):
    r = np.asarray(Image.open(room).convert('RGB')).astype(float)
    w = np.asarray(Image.open(plain).convert('RGB')).astype(float)
    o = np.asarray(Image.open(october).convert('RGB')).astype(float)
    # the plain wall first, where the forge's 9-column grid was
    m = np.zeros(r.shape[:2], np.float32); m[70:410, 600:1024] = 1
    m = cv2.GaussianBlur(m, (0, 0), 10)[..., None]
    r = r * (1 - m) + w * m
    # tone-match the October wall to the room wall, cells excluded
    diff = o - r
    cells = cv2.dilate((np.abs(diff).max(2) > 16).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    wt = (~cells).astype(np.float32)
    low = np.stack([cv2.GaussianBlur(diff[..., i] * wt, (0, 0), 25) for i in range(3)], -1)
    low /= cv2.GaussianBlur(wt, (0, 0), 25)[..., None] + 1e-3
    oo = o - low
    x0, y0, x1, y1 = BOX
    a = np.zeros(r.shape[:2], np.float32); a[y0:y1, x0:x1] = 1
    a = cv2.GaussianBlur(a, (0, 0), 8)
    # whatever stands in front of the wall in the room art stays in front
    front = (np.abs(r - w).max(2) > 18).astype(np.uint8)
    front[:400] = 0
    front = cv2.GaussianBlur(cv2.dilate(front, np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), 1.5)
    a = a * (1 - front)
    out = r * (1 - a[..., None]) + oo * a[..., None]
    Image.fromarray(out.clip(0, 255).astype('uint8')).save(dst)

if __name__ == '__main__':
    main(*sys.argv[1:5])
