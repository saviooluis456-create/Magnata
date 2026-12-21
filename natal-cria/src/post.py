import json, sys, os
from PIL import Image
jobs = json.load(open(sys.argv[1]))
for j in jobs:
    p = j['png']; im = Image.open(p).convert('RGBA')
    if j.get('slices'):
        n = j['slices']; W, H = im.size; w = W // n
        d = os.path.splitext(p)[0] + '_slides'; os.makedirs(d, exist_ok=True)
        for i in range(n): im.crop((i*w, 0, (i+1)*w, H)).save(os.path.join(d, f'slide_{i+1}.png'))
    if j.get('trim'):
        if j.get('lt'):
            d = os.path.join(os.path.dirname(p), 'tela_cheia_9x16_para_CapCut'); os.makedirs(d, exist_ok=True)
            im.save(os.path.join(d, os.path.basename(p)))
        bb = im.getchannel('A').getbbox()
        if bb:
            pad = 48; x0, y0, x1, y1 = bb
            im = im.crop((max(0, x0-pad), max(0, y0-pad), min(im.width, x1+pad), min(im.height, y1+pad)))
    im.save(p)
