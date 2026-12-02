import sys, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
model, src, out = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert('RGB'); W_, H_ = im.size
x = np.asarray(im.resize((320, 320), Image.LANCZOS)).astype(np.float32)
x = x / max(x.max(), 1e-6)
x = (x - np.array([0.485, 0.456, 0.406])) / np.array([0.229, 0.224, 0.225])
x = x.transpose(2, 0, 1)[None].astype(np.float32)
s = ort.InferenceSession(model); y = s.run(None, {s.get_inputs()[0].name: x})[0][0, 0]
y = (y - y.min()) / (y.max() - y.min())
m = Image.fromarray((y * 255).astype(np.uint8)).resize((W_, H_), Image.LANCZOS)
m = m.point(lambda v: 0 if v < 60 else (255 if v > 190 else int((v - 60) * 255 / 130))).filter(ImageFilter.GaussianBlur(0.8))
rgba = im.copy(); rgba.putalpha(m); rgba.save(out)
print('ok', out, im.size)
