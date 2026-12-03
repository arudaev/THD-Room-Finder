"""Hand fixes on the focus art after the forge edits (round 2 of the reader loop).

Each fix is pixel work on a flat-grey silhouette or a small patch, so it is
deterministic and repeatable. Input: the room art after the forge rounds.
    python fix/focus_fixes.py <in.png> <out.png>
"""
import sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter

GREY = (152, 159, 170)

def silhouette(a):
    return np.abs(a.astype(int) - np.array(GREY)).max(2) < 16

def paint(img, polys, blur=0.6):
    lay = Image.new('L', img.size, 0); d = ImageDraw.Draw(lay)
    for p in polys: d.polygon(p, fill=255)
    lay = lay.filter(ImageFilter.GaussianBlur(blur))
    img.paste(Image.new('RGB', img.size, GREY), (0, 0), lay)

def main(src, dst):
    img = Image.open(src).convert('RGB')
    a0 = np.asarray(img).astype(int)
    sil0 = silhouette(a0)
    # 1. The near shin was vertical under the seat (knee under the chair).
    #    Angle it back so it reads as a foot tucked under the seat.
    paint(img, [[(352, 757), (412, 750), (386, 798), (356, 822)]])
    a = np.asarray(img).copy()
    protect = (a0.sum(2) < 420) & ~sil0          # chair frame and seat stay in front
    a[protect] = a0[protect]
    img = Image.fromarray(a.astype('uint8'))
    # 2. The thigh lies ON the seat: grey over the cushion top right of the
    #    backrest; the cushion's lower edge stays visible under the thigh.
    paint(img, [[(378, 711), (456, 699), (456, 715), (378, 731)]], blur=1.2)
    # 3. A soft contact shadow under the feet, cast away from the window.
    a = np.asarray(img).astype(float); sil = silhouette(a)
    sh = Image.new('L', img.size, 0); d = ImageDraw.Draw(sh)
    d.ellipse((295, 848, 545, 884), fill=150)
    d.polygon([(330, 860), (520, 852), (640, 880), (420, 892)], fill=90)
    m = np.asarray(sh.filter(ImageFilter.GaussianBlur(10))).astype(float) / 255 * 0.55
    m[sil] = 0
    a = a * (1 - m[..., None]) + np.array([92, 84, 150.]) * m[..., None]
    Image.fromarray(a.clip(0, 255).astype('uint8')).save(dst)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
