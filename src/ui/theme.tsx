import { useEffect, useState } from 'react';

export type ThemePref = 'dark' | 'light' | 'auto';
const KEY = 'mg-theme';

function read(): ThemePref {
  try { const v = localStorage.getItem(KEY); if (v === 'dark' || v === 'light' || v === 'auto') return v; } catch { /* */ }
  return 'dark';
}

function resolved(p: ThemePref): 'dark' | 'light' {
  if (p !== 'auto') return p;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function apply(p: ThemePref) {
  const t = resolved(p);
  document.documentElement.dataset.theme = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#fbf8f2' : '#07060f');
}

/** Initialise theme + the moving specular highlight of the liquid glass (pointer and device tilt). */
export function initTheme() {
  apply(read());
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => apply(read()));
  const root = document.documentElement;
  let raf = 0, gx = 0.3, gy = 0.2;
  const push = () => { raf = 0; root.style.setProperty('--gx', `${Math.round(gx * 100)}%`); root.style.setProperty('--gy', `${Math.round(gy * 100)}%`); };
  const queue = () => { if (!raf) raf = requestAnimationFrame(push); };
  window.addEventListener('pointermove', (e) => { gx = e.clientX / window.innerWidth; gy = e.clientY / window.innerHeight; queue(); }, { passive: true });
  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma == null || e.beta == null) return;
    gx = Math.min(1, Math.max(0, 0.5 + e.gamma / 60));
    gy = Math.min(1, Math.max(0, 0.5 + (e.beta - 45) / 60));
    queue();
  }, { passive: true });
  push();
}

export function useTheme(): [ThemePref, (p: ThemePref) => void] {
  const [pref, setPref] = useState<ThemePref>(read);
  useEffect(() => { apply(pref); try { localStorage.setItem(KEY, pref); } catch { /* */ } }, [pref]);
  return [pref, setPref];
}

export function ThemeToggle() {
  const [pref, setPref] = useTheme();
  const dark = resolved(pref) === 'dark';
  return (
    <button className="icon-btn theme-btn" onClick={() => setPref(dark ? 'light' : 'dark')} aria-label={dark ? 'Tema diurno' : 'Tema noturno'} title={dark ? 'Tema Solar (dia)' : 'Tema Órbita (noite)'} data-testid="theme">
      {dark ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" /></svg>
      )}
    </button>
  );
}
