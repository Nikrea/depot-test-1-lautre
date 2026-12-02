import sys, numpy as np
from collections import deque
from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageDraw
src, out, ring_rgb, halftone = sys.argv[1], sys.argv[2], tuple(int(sys.argv[3][i:i+2],16) for i in (1,3,5)), sys.argv[4]=='1'
im = Image.open(src).convert('RGBA'); a = np.array(im.split()[3])
# keep only big connected blobs (drops stray background bits)
small = (np.array(Image.fromarray(a).resize((a.shape[1]//4, a.shape[0]//4))) > 100)
lab = np.zeros(small.shape, int); sizes = {}; cur = 0
for y0, x0 in zip(*np.nonzero(small)):
    if lab[y0, x0]: continue
    cur += 1; q = deque([(y0, x0)]); lab[y0, x0] = cur; n = 0
    while q:
        y, x = q.popleft(); n += 1
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
            yy, xx = y+dy, x+dx
            if 0 <= yy < small.shape[0] and 0 <= xx < small.shape[1] and small[yy, xx] and not lab[yy, xx]:
                lab[yy, xx] = cur; q.append((yy, xx))
    sizes[cur] = n
big = max(sizes.values()); keep = [k for k, v in sizes.items() if v > 0.04 * big]
km = np.isin(lab, keep).astype(np.uint8) * 255
km = np.array(Image.fromarray(km).resize((a.shape[1], a.shape[0]), Image.NEAREST).filter(ImageFilter.MaxFilter(9)))
a = np.minimum(a, km)
alpha = Image.fromarray(a)
# black & white, high contrast
g = ImageOps.autocontrast(im.convert('L'), cutoff=1); g = ImageEnhance.Contrast(g).enhance(1.3).filter(ImageFilter.UnsharpMask(2, 110, 2))
if halftone:
    w, h = g.size; cell = 6; dots = Image.new('L', (w, h), 255); d = ImageDraw.Draw(dots); px = g.load()
    for y in range(0, h, cell):
        for x in range(0, w, cell):
            v = px[min(x+cell//2, w-1), min(y+cell//2, h-1)]; r = (1 - v/255) * cell * 0.72
            if r > 0.4: d.ellipse([x+cell/2-r, y+cell/2-r, x+cell/2+r, y+cell/2+r], fill=0)
    g = Image.blend(g, dots, 0.6)
pad = 60; W2, H2 = g.width + 2*pad, g.height + 2*pad
canvas = Image.new('RGBA', (W2, H2), (0,0,0,0))
A = Image.new('L', (W2, H2), 0); A.paste(alpha, (pad, pad)); A = A.point(lambda v: 255 if v > 110 else 0)
outer = A.filter(ImageFilter.MaxFilter(41)); inner = A.filter(ImageFilter.MaxFilter(27))
ring = Image.fromarray(np.clip(np.array(outer).astype(int) - np.array(inner).astype(int), 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1))
canvas.paste(Image.new('RGBA', (W2, H2), ring_rgb + (255,)), (0, 0), ring)
photo = Image.merge('RGBA', (g, g, g, alpha)); canvas.alpha_composite(photo, (pad, pad))
canvas.save(out); print('ok', out, canvas.size)
