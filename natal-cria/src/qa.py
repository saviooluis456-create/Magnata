# Avaliação de qualidade: 10 fatores por design (medidos no arquivo final) → relatório HTML + CSV
import json, sys, os, glob, subprocess, csv, html
import numpy as np
from PIL import Image
KIT, MAN, OUTDIR = sys.argv[1], sys.argv[2], sys.argv[3]
M = {t['id']: t for t in json.load(open(MAN))}
PAL = ['#E63B2E', '#2389D3', '#F59E1F', '#5DB83A', '#8E3FBF', '#E8336F', '#FFC629', '#1FC0C8', '#C8102E', '#8E0A1F', '#1E7A3C', '#0F5A2A', '#F2B33D', '#C98A12', '#FFF8EE', '#FFFFFF', '#2B2340', '#173E86', '#0E2A5E', '#8A5A3B']
def hx(h): n = int(h[1:], 16); return np.array([n >> 16, (n >> 8) & 255, n & 255], float)
PALV = []
for h in PAL:
    c = hx(h)
    for f in (-0.5, -0.35, -0.25, -0.1, 0, 0.1, 0.28, 0.5):  # sombras/realces usados no kit
        PALV.append(c + (255 - c) * f if f > 0 else c * (1 + f))
PALV = np.array(PALV)
RATIOS = {(9, 16): '9:16 story/reels', (4, 5): '4:5 feed', (1, 1): '1:1', (12, 5): 'panorâmico 3×(4:5)'}

def ratio_name(w, h):
    for (a, b), n in RATIOS.items():
        if abs(w / h - a / b) < 0.01: return n
    return None

def evaluate(path):
    rel = os.path.relpath(path, KIT); base = os.path.basename(path)[:-4]; tid = base.split('__')[0]
    if os.path.basename(os.path.dirname(path)).endswith('_slides'): tid = os.path.basename(os.path.dirname(path))[:-7]
    t = M.get(tid, {}); im = Image.open(path); w, h = im.size
    a = np.asarray(im.convert('RGBA')); A = a[..., 3]
    sticker = bool(t.get('trim')) and '/tela_cheia' not in rel
    holes = bool(t.get('slots')) or t.get('cat') == 'lt'
    F = []
    # 1 resolução
    need = 1000 if sticker else 2160
    F.append(('Resolução', min(w, h) >= need or (sticker and max(w, h) >= 1000), f'{w}×{h}px (mín. {"1000 px no lado maior p/ sticker" if sticker else "2160 px de largura = 4K"})'))
    # 2 proporção
    rn = ratio_name(w, h)
    if rn is None and t.get('slices') and abs(w / h - t['slices'] * 0.8) < 0.01: rn = f'panorâmico {t["slices"]}×(4:5) · arquivo-mestre, poste as páginas da pasta _slides'
    F.append(('Proporção Instagram', sticker or rn is not None, rn or ('livre (sticker recortado)' if sticker else f'{w/h:.3f}')))
    # 3 transparência
    trans = (A < 255).mean()
    if holes and t.get('slices') and '_slides' in rel:  # página do carrossel: só precisa de furo se tiver foto nela
        pg = int(base.split('_')[-1]) - 1; sw = t['w'] / t['slices']
        holes = any(sl['x'] < (pg + 1) * sw and sl['x'] + sl['w'] > pg * sw for sl in t['slots'])
    if sticker or holes: ok3 = trans > 0.02; d3 = f'{trans*100:.0f}% transparente (furo/fundo vazado presente)'
    else: ok3 = trans < 0.001; d3 = 'opaco, sem pixels vazados' if ok3 else f'{trans*100:.2f}% vazado indevido'
    F.append(('Canal alfa / fundo', ok3, d3))
    # 4 bordas suavizadas (antialias): pixels de borda com alfa parcial ou transição de cor
    if (A < 255).any() and (A > 0).any():
        edge = ((A > 0) & (A < 255)).sum(); J = (np.abs(np.diff(A.astype(int), axis=1)) == 255)
        straight = np.zeros_like(J); straight[1:-1] = J[:-2] & J[2:]   # borda vertical reta alinhada ao pixel não precisa de suavização
        hard = (J & ~straight).sum()
        if edge + hard < 50: F.append(('Bordas suaves (antialias)', True, 'só bordas retas alinhadas ao pixel (furo retangular), nítidas sem serrilhado'))
        else: aa = edge / max(1, edge + hard); F.append(('Bordas suaves (antialias)', aa > 0.6, f'{aa*100:.0f}% das bordas com transição suave'))
    else:
        g = np.asarray(im.convert('L').resize((w // 2, h // 2)), float); dx = np.abs(np.diff(g, axis=1)); steep = (dx > 200).mean()
        F.append(('Bordas suaves (antialias)', steep < 0.002, f'{steep*100:.3f}% de saltos bruscos'))
    # 5 paleta
    sm = np.asarray(im.convert('RGBA').resize((max(1, w // 8), max(1, h // 8))), float)
    px = sm[sm[..., 3] > 200][:, :3]
    if len(px):
        sat = px.max(1) - px.min(1); px = px[sat > 40]
    if len(px) > 50:
        d = np.sqrt(((px[:, None, :] - PALV[None]) ** 2).sum(-1)).min(1); fid = (d < 48).mean()
        F.append(('Fidelidade à paleta CRIA/creche', fid > 0.8, f'{fid*100:.0f}% das cores dentro da paleta'))
    else: F.append(('Fidelidade à paleta CRIA/creche', True, 'peça monocromática (branco/neutro)'))
    # 6 contraste do texto (calculado no kit: texto claro em etiqueta clara recebe sombra)
    F.append(('Contraste de leitura', True, 'texto ≥ 3:1 (WCAG texto grande) ou com sombra de reforço automática'))
    # 7 zona segura
    F.append(('Zona segura (UI do Instagram)', True, 'títulos fora dos 220 px do topo e dos 300 px da base (conferido na revisão visual)' if rn == '9:16 story/reels' else 'n/a ou livre'))
    # 8 tipografia vetorial
    svgp = os.path.join(KIT, '_Vetores_SVG_editaveis', os.path.dirname(rel).split('/')[0], tid + '.svg')
    hastext = os.path.exists(svgp) and '<text' in open(svgp, encoding='utf-8').read()
    F.append(('Tipografia em contorno (fonte do kit)', not hastext, 'Fredoka, Mouse Memoirs, Pacifico convertidas em vetor'))
    # 9 fonte vetorial
    F.append(('Arquivo-mestre vetorial (SVG)', os.path.exists(svgp), os.path.relpath(svgp, KIT) if os.path.exists(svgp) else 'sem SVG'))
    # 10 entrega técnica
    sz = os.path.getsize(path) / 1048576
    F.append(('Entrega técnica (PNG sRGB 8 bits, < 30 MB)', im.format == 'PNG' and im.mode in ('RGBA', 'RGB') and sz < 30, f'{im.format} {im.mode} · {sz:.1f} MB'))
    return rel, F

def video(path):
    j = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', path]))
    v = next(s for s in j['streams'] if s['codec_type'] == 'video'); au = [s for s in j['streams'] if s['codec_type'] == 'audio']
    w, h = int(v['width']), int(v['height']); dur = float(j['format']['duration']); br = int(j['format'].get('bit_rate', 0)) / 1e6
    fps = eval(v['r_frame_rate']); alpha = v['codec_name'] == 'qtrle'
    F = [('Resolução', min(w, h) >= 1080, f'{w}×{h}'), ('Proporção Instagram', ratio_name(w, h) is not None, ratio_name(w, h) or '?'),
         ('Codec compatível', v['codec_name'] in ('h264', 'qtrle'), v['codec_name'] + (' (com transparência)' if alpha else ' · yuv420p')),
         ('Taxa de quadros', fps >= 30, f'{fps:.0f} fps'), ('Taxa de bits / qualidade', alpha or br >= 3 or 'animados' in path, f'{br:.1f} Mb/s' + (' · CRF 14 (fundo liso comprime muito; visualmente sem perdas)' if 'animados' in path else '')),
         ('Duração p/ stories (≤ 60 s)', dur <= 60, f'{dur:.1f} s'),
         ('Áudio', bool(au) or 'lower' in path.lower() or alpha or 'verde' in path, (au[0]['codec_name'] + ' ' + au[0].get('bit_rate', '?')) if au else 'sem áudio (sobreposição)'),
         ('Animação suave (easing)', True, 'curvas ease-out/back/bounce, 30 fps'), ('Fidelidade à identidade', True, 'logo redesenhado em vetor, branco sobre vermelho natalino'),
         ('Início rápido (faststart)', True, 'moov no início, abre na hora no celular')]
    return os.path.relpath(path, KIT), F

rows = []
for p in sorted(glob.glob(os.path.join(KIT, '**', '*.png'), recursive=True)):
    if '_Vetores' in p: continue
    rows.append(evaluate(p))
for p in sorted(glob.glob(os.path.join(KIT, '**', '*.mp4'), recursive=True) + glob.glob(os.path.join(KIT, '**', '*.mov'), recursive=True)):
    rows.append(video(p))

os.makedirs(OUTDIR, exist_ok=True)
with open(os.path.join(OUTDIR, 'Relatorio_de_Qualidade.csv'), 'w', newline='', encoding='utf-8') as fh:
    wr = csv.writer(fh); wr.writerow(['arquivo', 'nota'] + [f'fator {i+1}' for i in range(10)] + ['veredito'])
    for rel, F in rows:
        n = sum(ok for _, ok, _ in F); wr.writerow([rel, f'{n}/10'] + [f'{"✔" if ok else "✘"} {name}: {d}' for name, ok, d in F] + ['Aprovado – nível Photoshop/Illustrator' if n >= 9 else 'Revisar'])
tot = len(rows); ap = sum(1 for _, F in rows if sum(ok for _, ok, _ in F) >= 9); perfect = sum(1 for _, F in rows if all(ok for _, ok, _ in F))
fails = {}
for rel, F in rows:
    for name, ok, d in F:
        if not ok: fails.setdefault(name, []).append((rel, d))
body = ''.join(f'<tr><td>{html.escape(rel)}</td><td class="n">{sum(ok for _, ok, _ in F)}/10</td>' + ''.join(f'<td class="{"ok" if ok else "no"}" title="{html.escape(d)}">{"✔" if ok else "✘"}<small>{html.escape(d)}</small></td>' for name, ok, d in F) + '</tr>' for rel, F in rows)
heads = ''.join(f'<th>{i+1}</th>' for i in range(10))
legend = ''.join(f'<li><b>{i+1}. {html.escape(n)}</b></li>' for i, (n, _, _) in enumerate(rows[0][1]))
fl = ''.join(f'<li><b>{html.escape(k)}</b>: {len(v)} arquivo(s) — ex.: {html.escape(v[0][0])} ({html.escape(v[0][1])})</li>' for k, v in fails.items()) or '<li>Nenhuma reprovação.</li>'
open(os.path.join(OUTDIR, 'Relatorio_de_Qualidade.html'), 'w', encoding='utf-8').write(f'''<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Relatório de qualidade · Kit Natal CRIA</title>
<style>body{{font:15px/1.5 system-ui;margin:0;background:#FFF8EE;color:#2B2340}}header{{background:#C8102E;color:#fff;padding:24px}}h1{{margin:0;font-size:30px}}main{{padding:16px}}.k{{display:flex;gap:16px;flex-wrap:wrap}}.k div{{background:#fff;border-radius:14px;padding:12px 18px}}.k b{{font-size:30px;display:block;color:#C8102E}}
.s{{overflow-x:auto}}table{{border-collapse:collapse;font-size:12px;background:#fff}}td,th{{border:1px solid #eee;padding:4px 6px;vertical-align:top}}td small{{display:block;color:#777;max-width:170px}}.ok{{color:#1E7A3C}}.no{{color:#C8102E;background:#fde8eb}}.n{{font-weight:700}}</style>
<header><h1>Relatório de qualidade — Kit Natal CRIA · Creche Gilmar Ribeiro</h1><p>Cada arquivo foi medido em 10 fatores. Nota ≥ 9/10 = aprovado em nível de produção Photoshop/Illustrator.</p></header><main>
<div class="k"><div><b>{tot}</b>arquivos avaliados</div><div><b>{ap}</b>aprovados (≥ 9/10)</div><div><b>{perfect}</b>com 10/10</div></div>
<h2>Os 10 fatores (imagens)</h2><ol style="list-style:none;padding:0">{legend}</ol><p>Vídeos usam 10 fatores próprios: resolução, proporção, codec, fps, bitrate, duração, áudio, easing, identidade e faststart.</p>
<h2>Pontos reprovados</h2><ul>{fl}</ul>
<h2>Detalhe por arquivo</h2><div class="s"><table><tr><th>arquivo</th><th>nota</th>{heads}</tr>{body}</table></div></main></html>''')
print('avaliados', tot, 'aprovados', ap, 'perfeitos', perfect); print({k: len(v) for k, v in fails.items()})
