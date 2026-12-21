// Gera o pacote: PNG 2x (4K em stories), versões sem fundo recortadas, SVG mestre e manifest
const { openKit } = require('./harness');
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const OUT = process.argv[2]; const ONLY = process.argv[3];
(async () => {
  const k = await openKit([path.join(__dirname, 'templates.js')]);
  const list = await k.page.evaluate(() => KIT.TEMPLATES.map(t => ({ id: t.id, cat: t.cat, name: t.name, w: t.w, h: t.h, slots: t.slots, fields: t.fields, variants: t.variants || null, trim: !!t.trim, overlay: !!t.overlay, nameBox: t.nameBox || null, slices: t.slices || 0 })));
  const cats = await k.page.evaluate(() => KIT.CATS);
  fs.mkdirSync(OUT, { recursive: true });
  const jobs = [];
  for (const t of list) {
    if (ONLY && !t.id.startsWith(ONLY)) continue;
    const vars = t.variants || [{ suffix: '', values: {} }];
    for (const v of vars) {
      const svg = await k.page.evaluate(({ id, values }) => { const t = KIT.TEMPLATES.find(x => x.id === id); return KIT.wrapSVG(t.w, t.h, t.svg(values)); }, { id: t.id, values: v.values });
      const dir = path.join(OUT, cats[t.cat]);
      fs.mkdirSync(dir, { recursive: true });
      const base = t.id + (v.suffix ? '__' + v.suffix : '');
      const png = path.join(dir, base + '.png');
      if (t.slices) { // renderiza cada página separada (evita imagem gigante) e o pós-processo costura o panorama
        const sw = t.w / t.slices, sd = png.replace(/\.png$/, '_slides'); fs.mkdirSync(sd, { recursive: true });
        for (let i = 0; i < t.slices; i++) {
          const part = svg.replace(/^<svg([^>]*?) width="\d+" height="\d+" viewBox="[^"]*"/, `<svg$1 width="${sw}" height="${t.h}" viewBox="${i * sw} 0 ${sw} ${t.h}"`);
          await k.render(part, sw, t.h, path.join(sd, `slide_${String(i + 1).padStart(2, '0')}.png`));
        }
        jobs.push({ png, stitch: sd, n: t.slices });
      } else {
        await k.render(svg, t.w, t.h, png);
        jobs.push({ png, trim: t.trim, lt: t.cat === 'lt', slices: t.slices });
      }
      if (v === vars[0]) { const sd = path.join(OUT, '_Vetores_SVG_editaveis', cats[t.cat]); fs.mkdirSync(sd, { recursive: true }); fs.writeFileSync(path.join(sd, t.id + '.svg'), svg); }
    }
    process.stdout.write('.');
  }
  await k.browser.close();
  fs.writeFileSync(path.join(OUT, '..', 'manifest.json'), JSON.stringify(list));
  fs.writeFileSync(path.join(__dirname, 'jobs.json'), JSON.stringify(jobs));
  execFileSync('python3', [path.join(__dirname, 'post.py'), path.join(__dirname, 'jobs.json')], { stdio: 'inherit' });
  console.log('\nok', jobs.length);
})();
