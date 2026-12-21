// Harness Playwright: carrega kit.js + fontes e renderiza SVG → PNG (fundo transparente)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const SRC = __dirname;

async function openKit(extraScripts = []) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 1080, height: 1920 } });
  const page = await ctx.newPage();
  await page.setContent('<html><head><style>html,body{margin:0;padding:0;background:transparent}svg{display:block}</style></head><body><div id="c"></div></body></html>');
  await page.addScriptTag({ path: path.join(SRC, 'opentype.min.js') });
  await page.addScriptTag({ path: path.join(SRC, 'kit.js') });
  for (const s of extraScripts) await page.addScriptTag({ path: s });
  const fonts = {};
  const FF = { f500: 'fredoka-latin-500-normal.woff', f600: 'fredoka-latin-600-normal.woff', f700: 'fredoka-latin-700-normal.woff', memo: 'mouse-memoirs-latin-400-normal.woff', script: 'pacifico-latin-400-normal.woff', round: 'sniglet-latin-800-normal.woff' };
  for (const k in FF) fonts[k] = fs.readFileSync(path.join(SRC, 'fonts', FF[k])).toString('base64');
  await page.evaluate((fonts) => {
    const bufs = {};
    for (const k in fonts) { const bin = atob(fonts[k]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); bufs[k] = u.buffer; }
    KIT.loadFontsFromBuffers(bufs);
  }, fonts);
  async function render(svg, W, H, out, scale = 2) {
    await page.setViewportSize({ width: W, height: H });
    await page.evaluate(({ svg }) => { document.getElementById('c').innerHTML = svg; }, { svg });
    // escala via deviceScaleFactor: recria contexto se escala diferente
    await page.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: W, height: H } });
  }
  return { browser, page, render };
}
module.exports = { openKit };
