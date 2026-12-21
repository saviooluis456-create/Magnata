# Prévia dos carrosséis panorâmicos: coloca fotos de exemplo nos espaços e monta as 10 páginas em 2 linhas
import json, sys, os
from PIL import Image, ImageDraw, ImageOps
kitdir, man, outdir, samples = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
S = 2
pics = [Image.open(p).convert('RGB') for p in samples]
os.makedirs(outdir, exist_ok=True)
for t in json.load(open(man)):
    if t['cat'] != 'pano': continue
    ov = Image.open(os.path.join(kitdir, '14_Carrosseis_Panoramicos', t['id'] + '.png')).convert('RGBA')
    base = Image.new('RGBA', ov.size, (0, 0, 0, 0))
    for i, sl in enumerate(t['slots']):
        w, h = int(sl['w'] * S), int(sl['h'] * S)
        src = pics[i % len(pics)]
        if len(pics) == 1: src = ImageOps.mirror(src) if i % 2 else src
        im = ImageOps.fit(src, (w, h), Image.LANCZOS, centering=((i * 0.37) % 1, 0.5)).convert('RGBA')
        m = Image.new('L', (w, h), 0); d = ImageDraw.Draw(m)
        if sl.get('shape') == 'circle': d.ellipse((0, 0, w - 1, h - 1), fill=255)
        elif sl.get('shape') == 'arch': d.rectangle((0, w // 2, w - 1, h - 1), fill=255); d.pieslice((0, 0, w - 1, w - 1), 180, 360, fill=255)
        else: d.rounded_rectangle((0, 0, w - 1, h - 1), radius=int(sl.get('r', 0) * S), fill=255)
        im.putalpha(m)
        if sl.get('rot'):
            im = im.rotate(-sl['rot'], resample=Image.BICUBIC, expand=True)
        cx, cy = (sl['x'] + sl['w'] / 2) * S, (sl['y'] + sl['h'] / 2) * S
        base.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))
    base.alpha_composite(ov)
    n = t['slices']; sw = base.width // n; sc = 0.25; g = 24
    tw, th = int(sw * sc), int(base.height * sc)
    sheet = Image.new('RGB', (5 * tw + 6 * g, 2 * th + 3 * g), (30, 30, 36))
    for k in range(n):
        sl = base.crop((k * sw, 0, (k + 1) * sw, base.height)).resize((tw, th), Image.LANCZOS)
        sheet.paste(sl.convert('RGB'), (g + (k % 5) * (tw + g), g + (k // 5) * (th + g)))
    sheet.save(os.path.join(outdir, t['id'] + '.jpg'), quality=88)
    strip = base.resize((base.width // 8, base.height // 8), Image.LANCZOS).convert('RGB')
    strip.save(os.path.join(outdir, t['id'] + '_faixa.jpg'), quality=85)
    print(t['id'], base.size)
