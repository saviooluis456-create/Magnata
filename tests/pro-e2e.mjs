// End-to-end test of the Magnata Pro features: Liquid Glass themes, pro timeline tools and the Color station.
// Usage: npm run dev (port 5173) in another terminal, then `npm run test:pro`. Requires ffmpeg for fixtures.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const fx = path.join(here, 'fixtures');
const out = path.join(here, 'out');
fs.mkdirSync(fx, { recursive: true });
fs.mkdirSync(out, { recursive: true });
const URL = process.env.APP_URL ?? 'http://localhost:5173/';
const f = (n) => path.join(fx, n);
const ff = (args) => execSync(`ffmpeg -y -loglevel error ${args}`, { stdio: 'inherit' });
if (!fs.existsSync(f('clipA.mp4'))) ff(`-f lavfi -i "testsrc2=size=720x1280:rate=30:duration=6" -f lavfi -i "sine=frequency=440:duration=6" -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest ${f('clipA.mp4')}`);
if (!fs.existsSync(f('clipB.mp4'))) ff(`-f lavfi -i "smptebars=size=1280x720:rate=30:duration=4" -f lavfi -i "sine=frequency=660:duration=4" -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest ${f('clipB.mp4')}`);
if (!fs.existsSync(f('music.mp3'))) ff(`-f lavfi -i "aevalsrc='0.8*sin(2*PI*60*t)*exp(-12*mod(t,0.5))':d=8:s=44100" -c:a libmp3lame ${f('music.mp3')}`);

const results = [];
const step = async (name, fn) => {
  const t0 = Date.now();
  try { await fn(); results.push({ name, ok: true }); console.log(`✔ ${name} (${Date.now() - t0}ms)`); }
  catch (e) { results.push({ name, ok: false }); console.log(`✘ ${name}: ${e.message}`); }
};

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ ...devices['Pixel 7'] });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource|net::ERR/.test(m.text())) errors.push('console: ' + m.text()); });
const shot = (n) => page.screenshot({ path: path.join(out, `${n}.png`) });
const pick = async (trigger, files) => {
  const [chooser] = await Promise.all([page.waitForEvent('filechooser', { timeout: 10000 }), trigger()]);
  await chooser.setFiles(files);
};
const S = (fn, arg) => page.evaluate(fn, arg);
const lumaAt = () => S(() => window.__session.player.luma());

await step('home in Órbita (dark) theme', async () => {
  await page.goto(URL);
  await page.evaluate(() => { localStorage.clear(); indexedDB.deleteDatabase('magnata'); });
  await page.goto(URL);
  await page.getByTestId('new-project').waitFor();
  const th = await S(() => document.documentElement.dataset.theme);
  if (th !== 'dark') throw new Error('theme ' + th);
  await shot('pro-01-home-dark');
});

await step('theme toggles to Solar (light) and persists', async () => {
  await page.getByTestId('theme').click();
  if ((await S(() => document.documentElement.dataset.theme)) !== 'light') throw new Error('not light');
  await shot('pro-02-home-light');
  await page.reload();
  await page.getByTestId('new-project').waitFor();
  if ((await S(() => document.documentElement.dataset.theme)) !== 'light') throw new Error('not persisted');
  await page.getByTestId('theme').click();
});

await step('create project + import media', async () => {
  await page.getByTestId('new-project').click();
  await pick(() => page.getByTestId('add-media-empty').click(), [f('clipA.mp4'), f('clipB.mp4')]);
  await page.waitForFunction(() => document.querySelectorAll('[data-testid="clip-video"]').length === 2, null, { timeout: 30000 });
  await page.waitForTimeout(800);
  await shot('pro-03-editor');
});

await step('LCD timecode shows HH:MM:SS:FF', async () => {
  await S(() => window.__editor.getState().setTime(1.5));
  const tc = await page.locator('.time.lcd b').first().textContent();
  if (!/^00:00:01:15$/.test(tc)) throw new Error('timecode ' + tc);
});

await step('razor tool cuts at tap position', async () => {
  await page.getByTestId('tltool-razor').click();
  const box = await page.locator('[data-testid="clip-video"]').first().boundingBox();
  await page.mouse.click(box.x + box.width * 0.5, box.y + box.height / 2);
  const n = await S(() => window.__editor.getState().project.clips.filter((c) => c.trackId === 'main').length);
  if (n !== 3) throw new Error('main clips ' + n);
  await page.getByTestId('tltool-select').click();
});

await step('add tracks (unlimited) + lock prevents edits', async () => {
  for (let i = 0; i < 5; i++) { await page.getByTestId('add-track').click(); await page.getByRole('button', { name: '+ Vídeo' }).click(); }
  const vids = await S(() => window.__editor.getState().project.tracks.filter((t) => t.kind === 'video').length);
  if (vids < 5) throw new Error('video tracks ' + vids);
  await S(() => {
    const s = window.__editor.getState();
    const id = s.project.tracks.find((t) => t.kind === 'video').id;
    s.edit((p) => { p.clips.push({ ...structuredClone(p.clips[0]), id: 'lockc', trackId: id, start: 0, transition: null }); });
    s.toggleTrack(id, 'locked');
    s.moveClip('lockc', 2);
  });
  const st = await S(() => window.__editor.getState().project.clips.find((c) => c.id === 'lockc').start);
  if (st !== 0) throw new Error('locked clip moved to ' + st);
  await shot('pro-04-tracks');
  await S(() => { const s = window.__editor.getState(); const t = s.project.clips.find((c) => c.id === 'lockc').trackId; s.toggleTrack(t, 'locked'); s.select('lockc'); s.deleteSelected(); });
});

await step('slip changes source in-point, keeps position', async () => {
  const r = await S(() => {
    const s = window.__editor.getState();
    const c = s.project.clips.filter((x) => x.trackId === 'main').sort((a, b) => a.start - b.start)[1];
    const before = { in: c.in, start: c.start, dur: c.duration };
    s.slipClip(c.id, -0.5);
    const a = window.__editor.getState().project.clips.find((x) => x.id === c.id);
    return { before, after: { in: a.in, start: a.start, dur: a.duration } };
  });
  if (!(r.after.in < r.before.in) || r.after.start !== r.before.start || r.after.dur !== r.before.dur) throw new Error(JSON.stringify(r));
});

await step('roll edit moves the cut between two clips', async () => {
  const r = await S(() => {
    const s = window.__editor.getState();
    const m = () => window.__editor.getState().project.clips.filter((x) => x.trackId === 'main').sort((a, b) => a.start - b.start);
    const [a, b] = m();
    const total = m().reduce((x, c) => x + c.duration, 0);
    s.rollEdit(b.id, -0.4);
    const [a2, b2] = m();
    return { da: a2.duration - a.duration, db: b2.duration - b.duration, total, total2: m().reduce((x, c) => x + c.duration, 0) };
  });
  if (Math.abs(r.da + 0.4) > 0.01 || Math.abs(r.db - 0.4) > 0.01 || Math.abs(r.total - r.total2) > 0.01) throw new Error(JSON.stringify(r));
});

await step('ripple trim on overlay track pushes following clips', async () => {
  const r = await S(() => {
    const s = window.__editor.getState();
    const tid = s.project.tracks.find((t) => t.kind === 'video').id;
    s.edit((p) => {
      p.clips.push({ ...structuredClone(p.clips[0]), id: 'r1', trackId: tid, start: 0, duration: 2, in: 0, transition: null });
      p.clips.push({ ...structuredClone(p.clips[0]), id: 'r2', trackId: tid, start: 2, duration: 1, in: 0, transition: null });
    });
    s.rippleTrim('r1', 'end', -0.5);
    const p = window.__editor.getState().project;
    return { d1: p.clips.find((c) => c.id === 'r1').duration, s2: p.clips.find((c) => c.id === 'r2').start };
  });
  if (Math.abs(r.d1 - 1.5) > 0.01 || Math.abs(r.s2 - 1.5) > 0.01) throw new Error(JSON.stringify(r));
});

await step('ripple delete closes the gap', async () => {
  const s2 = await S(() => {
    const s = window.__editor.getState();
    s.select('r1');
    s.rippleDelete();
    return window.__editor.getState().project.clips.find((c) => c.id === 'r2').start;
  });
  if (Math.abs(s2) > 0.01) throw new Error('r2 at ' + s2);
  await S(() => { const s = window.__editor.getState(); s.select('r2'); s.deleteSelected(); });
});

await step('markers with M key', async () => {
  await S(() => window.__editor.getState().setTime(2));
  await page.keyboard.press('m');
  const n = await S(() => window.__editor.getState().project.markers.length);
  if (n < 1) throw new Error('no marker');
});

await step('solo audio track mutes others', async () => {
  const r = await S(async () => {
    const s = window.__editor.getState();
    s.addTrack('audio');
    const a = window.__editor.getState().project.tracks.filter((t) => t.kind === 'audio').pop();
    s.toggleTrack(a.id, 'solo');
    const { clipVolumeAt } = await import('/src/engine/volume.ts');
    const p = window.__editor.getState().project;
    const main = p.clips.find((c) => c.trackId === 'main');
    const v = clipVolumeAt(p, main, main.start + 0.5);
    s.toggleTrack(a.id, 'solo');
    return v;
  });
  if (r !== 0) throw new Error('main still audible ' + r);
});

await step('Color station: scopes render', async () => {
  await S(() => { const s = window.__editor.getState(); s.select(null); s.setTime(1); });
  await page.getByTestId('station-color').click();
  await page.getByTestId('scope').waitFor();
  await page.waitForTimeout(600);
  const lit = await S(() => { const c = document.querySelector('[data-testid=scope]'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 150) n++; return n; });
  if (lit < 100) throw new Error('scope empty: ' + lit);
  await shot('pro-05-color-wave');
  for (const name of ['Vetorscópio', 'Parade RGB', 'Histograma']) {
    await page.getByRole('button', { name }).click();
    await page.waitForTimeout(250);
  }
  await shot('pro-06-color-hist');
});

await step('curves: S-curve changes the image', async () => {
  const before = await lumaAt();
  await page.getByTestId('cs-curves').click();
  await page.getByRole('button', { name: 'Desbotado' }).click();
  await page.waitForTimeout(300);
  const after = await lumaAt();
  const cv = await S(() => window.__editor.getState().project.clips.find((c) => c.trackId === 'main').curves);
  if (!cv || cv.master.length < 3) throw new Error('curve not stored');
  if (Math.abs(after - before) < 0.5) throw new Error(`no visual change ${before} → ${after}`);
  await page.getByRole('button', { name: 'Matiz × Sat' }).click();
  const box = await page.getByTestId('curve').boundingBox();
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.1, { steps: 4 });
  await page.mouse.up();
  const hs = await S(() => window.__editor.getState().project.clips.find((c) => c.trackId === 'main').curves.hueSat);
  if (!hs.length) throw new Error('hue curve point not created');
  await shot('pro-07-curves');
});

await step('qualifier: eyedropper picks a color and isolates it', async () => {
  await page.getByTestId('cs-qualifier').click();
  await page.getByTestId('q-start').click();
  await page.getByTestId('picker').waitFor();
  const box = await page.getByTestId('picker').boundingBox();
  await page.mouse.click(box.x + box.width * 0.3, box.y + box.height * 0.3);
  const q = await S(() => window.__editor.getState().project.clips.find((c) => c.trackId === 'main').secondary);
  if (!q || !q.enabled) throw new Error('no secondary');
  await page.getByRole('button', { name: 'Ver seleção' }).click();
  await page.waitForTimeout(300);
  await shot('pro-08-qualifier');
  await page.getByRole('button', { name: 'Ver seleção' }).click();
});

await step('before/after wipe renders ungraded half', async () => {
  await S(() => { const s = window.__editor.getState(); const c = s.project.clips.find((x) => x.trackId === 'main'); s.updateClip(c.id, (d) => { d.adjust.exposure = -100; }); });
  await page.waitForTimeout(200);
  const graded = await lumaAt();
  await page.getByTestId('wipe').click();
  await S(() => window.__editor.setState({ wipe: 1 }));
  await page.waitForTimeout(200);
  const ungraded = await lumaAt();
  if (!(ungraded > graded + 5)) throw new Error(`wipe no effect ${graded} vs ${ungraded}`);
  await S(() => window.__editor.setState({ wipe: 0.5 }));
  await page.waitForTimeout(300);
  await shot('pro-09-wipe');
  await page.getByTestId('wipe').click();
});

await step('grade applies to all clips', async () => {
  if (process.env.DBG) console.log(await S(() => JSON.stringify(window.__editor.getState().project.clips.map((c) => [c.kind, c.trackId, !!c.curves, !!c.secondary, c.adjust.exposure]))));
  await page.getByRole('button', { name: '⇉ Aplicar a todos' }).click();
  if (process.env.DBG) console.log(await S(() => JSON.stringify([window.__editor.getState().past.length, window.__editor.getState().project.clips.map((c) => [c.kind, !!c.curves])])));
  const n = await S(() => window.__editor.getState().project.clips.filter((c) => c.kind === 'video' && c.curves).length);
  if (n < 3) throw new Error('graded clips ' + n);
});

await step('Color station in Solar theme', async () => {
  await page.getByTestId('theme').click();
  await page.waitForTimeout(300);
  await shot('pro-10-color-light');
  await page.getByTestId('station-edit').click();
  await page.waitForTimeout(300);
  await shot('pro-11-edit-light');
  await page.getByTestId('theme').click();
});

await step('curves survive reload (persistence)', async () => {
  await page.waitForTimeout(1200);
  await page.reload();
  await page.locator('.proj button').first().click();
  await page.getByTestId('preview').waitFor();
  const ok = await S(() => window.__editor.getState().project.clips.some((c) => c.curves && c.secondary));
  if (!ok) throw new Error('grade lost');
});

console.log('\nErrors captured:', errors.length ? errors : 'none');
const passed = results.filter((r) => r.ok).length;
console.log(`\n${passed}/${results.length} steps passed`);
await browser.close();
process.exit(passed === results.length && !errors.length ? 0 : 1);
