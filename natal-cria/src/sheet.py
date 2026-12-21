# Folha de revisão: aplica foto de exemplo nos furos e monta mosaico por categoria
import json, sys, os, glob
from PIL import Image, ImageDraw, ImageOps
kit, man, out = sys.argv[1], sys.argv[2], sys.argv[3]
M = {t['id']: t for t in json.load(open(man))}
sample = Image.open(sys.argv[4]).convert('RGB')
os.makedirs(out, exist_ok=True)
def checker(w, h, s=24):
    im = Image.new('RGB', (w, h), (200, 200, 205)); d = ImageDraw.Draw(im)
    for y in range(0, h, s):
        for x in range((y//s % 2)*s, w, 2*s): d.rectangle([x, y, x+s-1, y+s-1], fill=(232, 232, 236))
    return im
for cat in sorted(os.listdir(kit)):
    if cat.startswith('_'): continue
    files = sorted(glob.glob(os.path.join(kit, cat, '*.png')))
    thumbs = []
    for f in files:
        base = os.path.basename(f)[:-4]; tid = base.split('__')[0]; t = M.get(tid)
        im = Image.open(f).convert('RGBA')
        if t and t['slots'] and not t['trim']:
            sc = im.width / t['w']; bg = Image.new('RGBA', im.size, (0, 0, 0, 0))
            for s in t['slots']:
                w, h = int(s['w']*sc), int(s['h']*sc); ph = ImageOps.fit(sample, (w, h)).convert('RGBA')
                if s.get('rot'): ph = ph.rotate(-s['rot'], expand=True, resample=Image.BICUBIC)
                bg.alpha_composite(ph, (int(s['x']*sc + w/2 - ph.width/2), int(s['y']*sc + h/2 - ph.height/2)))
            bg.alpha_composite(im); im = bg
        th = 300; im.thumbnail((th*2, th))
        c = checker(im.width, im.height); c.paste(im, (0, 0), im); thumbs.append((c, base))
    if not thumbs: continue
    cols = 6 if cat not in ('03_Lower_Thirds', '09_Stickers_Textos', '10_Elementos_Natalinos') else 5
    cw = max(t.width for t, _ in thumbs) + 16; ch = 300 + 36
    rows = (len(thumbs)+cols-1)//cols
    sheet = Image.new('RGB', (cols*cw, rows*ch), (40, 40, 48)); d = ImageDraw.Draw(sheet)
    for i, (t, n) in enumerate(thumbs):
        x, y = (i % cols)*cw + 8, (i//cols)*ch + 8; sheet.paste(t, (x, y)); d.text((x, y+t.height+4), n[:60], fill=(255, 255, 255))
    sheet.save(os.path.join(out, cat + '.jpg'), quality=85)
    print(cat, len(thumbs))
