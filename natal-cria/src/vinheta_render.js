const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const { openKit } = require('./harness');
const [out, W, H, FPS, DUR] = [process.argv[2], +process.argv[3], +process.argv[4], +(process.argv[5] || 30), +(process.argv[6] || 8)];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const k = await openKit([path.join(__dirname, 'vinheta.js')]);
  await k.page.setViewportSize({ width: W, height: H });
  const n = Math.round(FPS * DUR);
  for (let i = 0; i < n; i++) {
    const svg = await k.page.evaluate(({ t, W, H }) => KIT.vinheta(t, W, H), { t: i / FPS, W, H });
    await k.page.evaluate(({ svg }) => { document.getElementById('c').innerHTML = svg; }, { svg });
    await k.page.screenshot({ path: path.join(out, String(i).padStart(4, '0') + '.png'), clip: { x: 0, y: 0, width: W, height: H } });
  }
  await k.browser.close(); console.log('frames', n);
})();
