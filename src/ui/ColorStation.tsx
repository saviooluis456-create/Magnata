import { useEffect, useMemo, useRef, useState } from 'react';
import { monotone, periodic } from '../engine/curves';
import { defaultCurves, defaultSecondary, defaultWheels } from '../model/defaults';
import { clipEnd, mainClips, mediaById } from '../model/timeline';
import type { Clip, CurvePt, Curves, Secondary } from '../model/types';
import { useEditor } from '../store/editor';
import { session } from './actions';
import { Slider, Toggle } from './components/ui';
import { CameraTab, LutTab, MatchTab, WheelsTab } from './panels/ColorPanel';
import { AdjustPanel, FiltersPanel } from './panels/LookPanels';
import { upd, useTargetClip } from './panels/hooks';

type Tool = 'wheels' | 'curves' | 'qualifier' | 'primary' | 'lut' | 'match' | 'camera' | 'looks';
const TOOLS: { id: Tool; label: string }[] = [
  { id: 'wheels', label: 'Rodas' },
  { id: 'curves', label: 'Curvas' },
  { id: 'qualifier', label: 'Qualificador' },
  { id: 'primary', label: 'Primárias' },
  { id: 'lut', label: 'LUTs' },
  { id: 'looks', label: 'Looks' },
  { id: 'match', label: 'Copiar visual' },
  { id: 'camera', label: 'Câmera/Log' },
];

/** Bottom half of the editor while the Color station is active (DaVinci-style). */
export default function ColorStation() {
  const c = useTargetClip(true);
  const [tool, setTool] = useState<Tool>('wheels');
  const wipe = useEditor((s) => s.wipe);
  if (!c) return <div className="cs-empty">Adicione um clipe de vídeo ou foto na estação Editar para corrigir a cor.</div>;
  const visual = c.kind === 'video' || c.kind === 'image' || c.kind === 'color';
  return (
    <div className="color-station">
      <ClipStrip current={c.id} />
      <div className="cs-row">
        <Scopes />
        <div className="cs-actions">
          <button className={`chip ${wipe >= 0 ? 'on' : ''}`} onClick={() => useEditor.setState({ wipe: wipe >= 0 ? -1 : 0.5 })} data-testid="wipe">◧ Antes/Depois</button>
          <button className="chip" onClick={() => copyGradeToAll(c)}>⇉ Aplicar a todos</button>
          <button className="chip" onClick={() => resetGrade(c)}>↺ Zerar cor</button>
        </div>
      </div>
      {!visual ? <p className="hint">Selecione um clipe de vídeo ou foto.</p> : (
        <>
          <div className="cs-tabs scroll" role="tablist">
            {TOOLS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tool === t.id} className={tool === t.id ? 'on' : ''} onClick={() => setTool(t.id)} data-testid={`cs-${t.id}`}>{t.label}</button>
            ))}
          </div>
          <div className="cs-body">
            {tool === 'wheels' && <WheelsTab c={c} />}
            {tool === 'curves' && <CurvesTool c={c} />}
            {tool === 'qualifier' && <QualifierTool c={c} />}
            {tool === 'primary' && <AdjustPanel />}
            {tool === 'lut' && <LutTab c={c} />}
            {tool === 'looks' && <FiltersPanel />}
            {tool === 'match' && <MatchTab c={c} />}
            {tool === 'camera' && <CameraTab c={c} />}
          </div>
        </>
      )}
    </div>
  );
}

function copyGradeToAll(c: Clip) {
  const s = useEditor.getState();
  s.edit((p) => {
    for (const x of p.clips) {
      if (x.id === c.id || !(x.kind === 'video' || x.kind === 'image')) continue;
      x.lut = structuredClone(c.lut); x.wheels = structuredClone(c.wheels); x.curves = structuredClone(c.curves ?? null);
      x.secondary = structuredClone(c.secondary ?? null); x.adjust = structuredClone(c.adjust); x.filter = structuredClone(c.filter);
    }
  });
  s.notify('Correção de cor aplicada a todos os clipes', 'ok');
}

function resetGrade(c: Clip) {
  upd(c.id, (d) => {
    d.lut = null; d.wheels = defaultWheels(); d.curves = null; d.secondary = null; d.filter = null;
    for (const k of Object.keys(d.adjust) as (keyof typeof d.adjust)[]) d.adjust[k] = 0;
  });
}

// ------------------------------------------------------------------ clip strip (Resolve-style thumbnails)
function ClipStrip({ current }: { current: string }) {
  const project = useEditor((s) => s.project!);
  const clips = useMemo(() => {
    const vis = [...mainClips(project), ...project.clips.filter((c) => c.trackId !== 'main' && (c.kind === 'video' || c.kind === 'image')).sort((a, b) => a.start - b.start)];
    return vis.filter((c) => c.kind === 'video' || c.kind === 'image');
  }, [project]);
  const graded = (c: Clip) => !!(c.lut || c.curves || c.secondary?.enabled || c.filter || c.wheels.lift.some((v) => v) || c.wheels.gamma.some((v) => v) || c.wheels.gain.some((v) => v) || Object.values(c.adjust).some((v) => v));
  return (
    <div className="cs-strip scroll" data-testid="clip-strip">
      {clips.map((c, i) => {
        const m = mediaById(project, c.mediaId);
        return (
          <button key={c.id} className={`cs-thumb ${c.id === current ? 'on' : ''}`} onClick={() => { const s = useEditor.getState(); s.setPlaying(false); s.select(c.id); s.setTime(Math.min(clipEnd(c) - 0.05, Math.max(c.start, s.time >= c.start && s.time < clipEnd(c) ? s.time : c.start + Math.min(0.5, c.duration / 2)))); }}>
            <span className="cs-img" style={{ backgroundImage: m?.thumb ? `url(${m.thumb})` : undefined }} />
            <small>{String(i + 1).padStart(2, '0')}{graded(c) ? ' ●' : ''}</small>
          </button>
        );
      })}
    </div>
  );
}

// ------------------------------------------------------------------ scopes
type ScopeKind = 'wave' | 'parade' | 'vector' | 'hist';
const SCOPES: { id: ScopeKind; label: string; short: string }[] = [
  { id: 'wave', label: 'Forma de onda', short: 'Onda' }, { id: 'parade', label: 'Parade RGB', short: 'Parade' }, { id: 'vector', label: 'Vetorscópio', short: 'Vetor' }, { id: 'hist', label: 'Histograma', short: 'Histo' },
];

export function Scopes() {
  const [kind, setKind] = useState<ScopeKind>(() => (localStorage.getItem('mg-scope') as ScopeKind) || 'wave');
  const ref = useRef<HTMLCanvasElement>(null);
  const kindRef = useRef(kind);
  kindRef.current = kind;
  useEffect(() => { try { localStorage.setItem('mg-scope', kind); } catch { /* */ } session.player?.invalidate(); }, [kind]);
  useEffect(() => {
    const small = document.createElement('canvas');
    small.width = 192; small.height = 108;
    const sctx = small.getContext('2d', { willReadFrequently: true })!;
    let last = 0;
    const draw = () => {
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      const comp = session.player?.compositor;
      const out = ref.current;
      if (!comp || !out) return;
      try { sctx.drawImage(comp.canvas as HTMLCanvasElement, 0, 0, small.width, small.height); } catch { return; }
      const px = sctx.getImageData(0, 0, small.width, small.height).data;
      renderScope(out, kindRef.current, px, small.width, small.height);
    };
    const attach = () => { const comp = session.player?.compositor; if (comp) { comp.onFrame = draw; session.player!.invalidate(); return true; } return false; };
    let iv: number | undefined;
    if (!attach()) iv = window.setInterval(() => { if (attach()) clearInterval(iv); }, 200);
    return () => { if (iv) clearInterval(iv); const comp = session.player?.compositor; if (comp && comp.onFrame === draw) comp.onFrame = undefined; };
  }, []);
  return (
    <div className="scopes">
      <canvas ref={ref} width={384} height={200} data-testid="scope" />
      <div className="scope-tabs">
        {SCOPES.map((s) => <button key={s.id} className={kind === s.id ? 'on' : ''} onClick={() => setKind(s.id)} title={s.label} aria-label={s.label}>{s.short}</button>)}
      </div>
    </div>
  );
}

function renderScope(cv: HTMLCanvasElement, kind: ScopeKind, px: Uint8ClampedArray, w: number, h: number) {
  const ctx = cv.getContext('2d')!;
  const W = cv.width, H = cv.height;
  ctx.fillStyle = '#05060a';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,.08)';
  ctx.lineWidth = 1;
  if (kind === 'wave' || kind === 'parade') {
    for (let i = 0; i <= 4; i++) { const y = Math.round(8 + (H - 16) * (i / 4)) + 0.5; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    const img = ctx.getImageData(0, 0, W, H);
    const d = img.data;
    const plotH = H - 16;
    const chans = kind === 'wave' ? [3] : [0, 1, 2];
    const colW = kind === 'wave' ? W : Math.floor(W / 3);
    const tint = [[255, 70, 90], [60, 255, 140], [70, 160, 255], [120, 255, 200]];
    chans.forEach((ch, ci) => {
      const acc = new Float32Array(colW * plotH);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const v = ch === 3 ? 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2] : px[i + ch];
        const cx = Math.floor((x / w) * colW);
        const cy = plotH - 1 - Math.floor((v / 255) * (plotH - 1));
        acc[cy * colW + cx] += 1;
      }
      const t = tint[ch];
      const k = 255 / Math.max(1, h * 0.25);
      for (let y = 0; y < plotH; y++) for (let x = 0; x < colW; x++) {
        const a = acc[y * colW + x];
        if (!a) continue;
        const o = ((y + 8) * W + x + ci * colW) * 4;
        const v = Math.min(1, (a * k) / 255 + 0.25);
        d[o] = Math.min(255, d[o] + t[0] * v); d[o + 1] = Math.min(255, d[o + 1] + t[1] * v); d[o + 2] = Math.min(255, d[o + 2] + t[2] * v); d[o + 3] = 255;
      }
    });
    ctx.putImageData(img, 0, 0);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.font = '9px monospace';
    ['100', '75', '50', '25', '0'].forEach((l, i) => ctx.fillText(l, 2, 8 + (H - 16) * (i / 4) - 1));
  } else if (kind === 'vector') {
    const R = Math.min(W, H) / 2 - 8, cx = W / 2, cy = H / 2;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.75, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
    // skin tone line (~123°)
    ctx.strokeStyle = 'rgba(255,190,140,.5)';
    const sa = (-123 * Math.PI) / 180;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(sa) * R, cy + Math.sin(sa) * R); ctx.stroke();
    // targets
    const targets: [string, number, number, number][] = [['R', 1, 0, 0], ['Y', 1, 1, 0], ['G', 0, 1, 0], ['C', 0, 1, 1], ['B', 0, 0, 1], ['M', 1, 0, 1]];
    ctx.font = '9px monospace';
    for (const [n, r, g, b] of targets) {
      const [u, v] = uv(r * 0.75, g * 0.75, b * 0.75);
      ctx.strokeStyle = 'rgba(255,255,255,.3)';
      ctx.strokeRect(cx + u * R * 1.6 - 4, cy - v * R * 1.6 - 4, 8, 8);
      ctx.fillStyle = 'rgba(255,255,255,.4)';
      ctx.fillText(n, cx + u * R * 1.6 + 6, cy - v * R * 1.6 + 3);
    }
    const img = ctx.getImageData(0, 0, W, H);
    const d = img.data;
    for (let i = 0; i < px.length; i += 4) {
      const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
      const [u, v] = uv(r, g, b);
      const x = Math.round(cx + u * R * 1.6), y = Math.round(cy - v * R * 1.6);
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const o = (y * W + x) * 4;
      d[o] = Math.min(255, d[o] + 40 + r * 60); d[o + 1] = Math.min(255, d[o + 1] + 40 + g * 60); d[o + 2] = Math.min(255, d[o + 2] + 40 + b * 60);
    }
    ctx.putImageData(img, 0, 0);
  } else {
    const bins = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)];
    for (let i = 0; i < px.length; i += 4) { bins[0][px[i]]++; bins[1][px[i + 1]]++; bins[2][px[i + 2]]++; }
    let max = 1;
    for (const b of bins) for (let i = 2; i < 254; i++) max = Math.max(max, b[i]);
    ctx.globalCompositeOperation = 'lighter';
    const cols = ['rgba(255,70,90,.7)', 'rgba(60,255,140,.6)', 'rgba(70,160,255,.7)'];
    bins.forEach((b, ci) => {
      ctx.fillStyle = cols[ci];
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let i = 0; i < 256; i++) ctx.lineTo((i / 255) * W, H - Math.min(1, b[i] / max) * (H - 6));
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    });
    ctx.globalCompositeOperation = 'source-over';
  }
}

function uv(r: number, g: number, b: number): [number, number] {
  return [-0.1146 * r - 0.3854 * g + 0.5 * b, 0.5 * r - 0.4542 * g - 0.0458 * b];
}

// ------------------------------------------------------------------ curves
type CurveKey = keyof Curves;
const CURVE_TABS: { id: CurveKey; label: string; color: string; hue?: boolean }[] = [
  { id: 'master', label: 'Y', color: '#f4f1ea' },
  { id: 'r', label: 'R', color: '#ff4d6d' },
  { id: 'g', label: 'G', color: '#39ff88' },
  { id: 'b', label: 'B', color: '#3aa0ff' },
  { id: 'hueSat', label: 'Matiz × Sat', color: '#ffc21a', hue: true },
  { id: 'hueHue', label: 'Matiz × Matiz', color: '#ff2e88', hue: true },
  { id: 'hueLum', label: 'Matiz × Lum', color: '#16d6f5', hue: true },
  { id: 'lumSat', label: 'Lum × Sat', color: '#8a5cff' },
];

function CurvesTool({ c }: { c: Clip }) {
  const [key, setKey] = useState<CurveKey>('master');
  const curves = c.curves ?? defaultCurves();
  const def = CURVE_TABS.find((t) => t.id === key)!;
  const setPts = (pts: CurvePt[]) => upd(c.id, (d) => { d.curves = { ...(d.curves ?? defaultCurves()), [key]: pts }; }, `curve:${c.id}:${key}`);
  const preset = (pts: CurvePt[]) => upd(c.id, (d) => { d.curves = { ...(d.curves ?? defaultCurves()), master: pts }; });
  return (
    <>
      <div className="curve-tabs">
        {CURVE_TABS.map((t) => (
          <button key={t.id} className={key === t.id ? 'on' : ''} style={{ ['--c' as string]: t.color }} onClick={() => setKey(t.id)}>{t.label}</button>
        ))}
      </div>
      <CurveEditor pts={curves[key]} onChange={setPts} color={def.color} hue={!!def.hue} neutral={def.hue || key === 'lumSat'} />
      <div className="chips scroll" style={{ marginTop: 8 }}>
        <button onClick={() => preset([{ x: 0, y: 0 }, { x: 0.25, y: 0.2 }, { x: 0.75, y: 0.82 }, { x: 1, y: 1 }])}>Contraste S</button>
        <button onClick={() => preset([{ x: 0, y: 0.08 }, { x: 0.5, y: 0.52 }, { x: 1, y: 0.95 }])}>Desbotado</button>
        <button onClick={() => preset([{ x: 0, y: 0 }, { x: 0.3, y: 0.38 }, { x: 1, y: 1 }])}>Abrir sombras</button>
        <button onClick={() => setPts(def.hue ? [] : key === 'lumSat' ? [{ x: 0, y: 0.5 }, { x: 1, y: 0.5 }] : [{ x: 0, y: 0 }, { x: 1, y: 1 }])}>Zerar curva</button>
        <button onClick={() => upd(c.id, (d) => { d.curves = null; })}>Zerar todas</button>
      </div>
      <p className="hint">{def.hue ? 'Toque na curva para criar pontos em uma cor e arraste para cima ou para baixo. A linha do meio é neutra.' : 'Toque para criar um ponto, arraste para ajustar. Toque duas vezes em um ponto para removê-lo.'}</p>
    </>
  );
}

function CurveEditor({ pts, onChange, color, hue, neutral }: { pts: CurvePt[]; onChange: (p: CurvePt[]) => void; color: string; hue: boolean; neutral: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const drag = useRef<number | null>(null);
  const S = 256;
  const f = hue ? periodic(pts) : pts.length ? monotone(pts) : () => 0.5;
  const path = Array.from({ length: 65 }, (_, i) => { const x = i / 64; return `${i ? 'L' : 'M'}${x * S},${(1 - Math.max(0, Math.min(1, f(x)))) * S}`; }).join(' ');
  const at = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height)) };
  };
  const down = (e: React.PointerEvent) => {
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const p = at(e);
    let idx = pts.findIndex((q) => Math.hypot((q.x - p.x) * 1.2, q.y - p.y) < 0.07);
    if (idx < 0) {
      const np = [...pts, hue ? { x: p.x, y: 0.5 } : { x: p.x, y: f(p.x) }].sort((a, b) => a.x - b.x);
      idx = np.findIndex((q) => q.x === p.x);
      if (hue && pts.length === 0) {
        // anchor neighbours so a single tap creates a local bump
        np.push({ x: (p.x + 0.12) % 1, y: 0.5 }, { x: (p.x + 0.88) % 1, y: 0.5 });
        np.sort((a, b) => a.x - b.x);
        idx = np.findIndex((q) => q.x === p.x);
      }
      onChange(np);
    }
    drag.current = idx;
  };
  const move = (e: React.PointerEvent) => {
    if (drag.current === null) return;
    const p = at(e);
    const i = drag.current;
    const np = pts.map((q) => ({ ...q }));
    if (!np[i]) return;
    const end = !hue && (i === 0 || i === np.length - 1);
    const lo = i > 0 ? np[i - 1].x + 0.01 : 0, hi = i < np.length - 1 ? np[i + 1].x - 0.01 : 1;
    if (!end) np[i].x = Math.max(lo, Math.min(hi, p.x));
    np[i].y = p.y;
    onChange(np);
  };
  const remove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const p = { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height };
    const idx = pts.findIndex((q) => Math.hypot(q.x - p.x, q.y - p.y) < 0.07);
    if (idx < 0) return;
    if (!hue && (idx === 0 || idx === pts.length - 1)) return;
    onChange(pts.filter((_, i) => i !== idx));
  };
  return (
    <svg ref={ref} className={`curve ${hue ? 'hue' : ''}`} viewBox={`0 0 ${S} ${S}`} preserveAspectRatio="none"
      onPointerDown={down} onPointerMove={move} onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)} onDoubleClick={remove} data-testid="curve">
      {[0.25, 0.5, 0.75].map((g) => <g key={g}><line x1={g * S} x2={g * S} y1={0} y2={S} /><line y1={g * S} y2={g * S} x1={0} x2={S} /></g>)}
      {neutral ? <line className="base" x1={0} y1={S / 2} x2={S} y2={S / 2} /> : <line className="base" x1={0} y1={S} x2={S} y2={0} />}
      <path d={path} stroke={color} />
      {pts.map((q, i) => <circle key={i} cx={q.x * S} cy={(1 - q.y) * S} r={7} fill={color} />)}
    </svg>
  );
}

// ------------------------------------------------------------------ qualifier (HSL secondary)
function QualifierTool({ c }: { c: Clip }) {
  const q = c.secondary ?? null;
  const picking = useEditor((s) => s.picking);
  const set = (patch: Partial<Secondary>) => upd(c.id, (d) => { d.secondary = { ...(d.secondary ?? defaultSecondary()), ...patch }; }, `q:${c.id}:${Object.keys(patch)[0]}`);
  if (!q) {
    return (
      <div className="cs-intro">
        <p>O qualificador isola uma cor da imagem (pele, céu, roupa) e corrige só ela, como no DaVinci Resolve.</p>
        <button className="btn primary" onClick={() => { set({}); useEditor.setState({ picking: true }); }} data-testid="q-start">◎ Escolher cor na imagem</button>
      </div>
    );
  }
  const hueColor = `hsl(${Math.round(q.hue * 360)} 90% 55%)`;
  return (
    <>
      <div className="q-head">
        <span className="q-swatch" style={{ background: hueColor }} />
        <button className={`chip ${picking ? 'on' : ''}`} onClick={() => useEditor.setState({ picking: !picking })}>◎ {picking ? 'Toque na imagem…' : 'Conta-gotas'}</button>
        <button className={`chip ${q.show ? 'on' : ''}`} onClick={() => set({ show: !q.show })}>Ver seleção</button>
        <button className="chip" onClick={() => upd(c.id, (d) => { d.secondary = null; })}>Remover</button>
      </div>
      <Toggle label="Ativo" value={q.enabled} onChange={(v) => set({ enabled: v })} />
      <div className="q-hue" style={{ ['--h' as string]: `${q.hue * 100}%`, ['--w' as string]: `${q.hueWidth * 200}%` }} />
      <Slider label="Matiz (centro)" value={q.hue} min={0} max={1} step={0.005} onChange={(v) => set({ hue: v })} format={(v) => `${Math.round(v * 360)}°`} />
      <Slider label="Largura da matiz" value={q.hueWidth} min={0.01} max={0.5} step={0.005} onChange={(v) => set({ hueWidth: v })} format={(v) => `${Math.round(v * 360)}°`} />
      <Slider label="Saturação mín." value={q.satLo} min={0} max={1} step={0.01} onChange={(v) => set({ satLo: v })} />
      <Slider label="Saturação máx." value={q.satHi} min={0} max={1} step={0.01} onChange={(v) => set({ satHi: v })} />
      <Slider label="Luminância mín." value={q.lumLo} min={0} max={1} step={0.01} onChange={(v) => set({ lumLo: v })} />
      <Slider label="Luminância máx." value={q.lumHi} min={0} max={1} step={0.01} onChange={(v) => set({ lumHi: v })} />
      <Slider label="Suavidade" value={q.soft} min={0} max={0.3} step={0.005} onChange={(v) => set({ soft: v })} />
      <div className="section-title"><span>Correção na área selecionada</span></div>
      <Slider label="Girar matiz" value={q.hueShift} min={-0.5} max={0.5} step={0.005} center={0} onChange={(v) => set({ hueShift: v })} format={(v) => `${Math.round(v * 360)}°`} onReset={() => set({ hueShift: 0 })} />
      <Slider label="Saturação" value={q.sat} min={-1} max={1} step={0.01} center={0} onChange={(v) => set({ sat: v })} onReset={() => set({ sat: 0 })} />
      <Slider label="Exposição" value={q.exposure} min={-1} max={1} step={0.01} center={0} onChange={(v) => set({ exposure: v })} onReset={() => set({ exposure: 0 })} />
    </>
  );
}

/** Overlay on the preview in the Color station: before/after split handle and the qualifier eyedropper. */
export function ColorOverlay({ w, h }: { w: number; h: number }) {
  const wipe = useEditor((s) => s.wipe);
  const picking = useEditor((s) => s.picking);
  const dragging = useRef(false);
  if (wipe < 0 && !picking) return null;
  const pick = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const comp = session.player?.compositor;
    const s = useEditor.getState();
    const c = s.project?.clips.find((cl) => cl.id === s.selectedId) ?? mainClips(s.project!).find((cl) => s.time >= cl.start && s.time < clipEnd(cl));
    if (!comp || !c) return;
    const prevWipe = comp.wipe;
    comp.wipe = 2; // render ungraded for sampling
    session.player!.compositor.render(s.project!, s.time, session.player!);
    const cv = document.createElement('canvas');
    cv.width = 9; cv.height = 9;
    const ctx = cv.getContext('2d', { willReadFrequently: true })!;
    const src = comp.canvas as HTMLCanvasElement;
    ctx.drawImage(src, x * src.width - 4, y * src.height - 4, 9, 9, 0, 0, 9, 9);
    comp.wipe = prevWipe;
    session.player!.invalidate();
    const d = ctx.getImageData(0, 0, 9, 9).data;
    let sr = 0, sg = 0, sb = 0;
    for (let i = 0; i < d.length; i += 4) { sr += d[i]; sg += d[i + 1]; sb += d[i + 2]; }
    const n = d.length / 4;
    const [hh, ss, ll] = hsl(sr / n / 255, sg / n / 255, sb / n / 255);
    upd(c.id, (cl) => {
      const q = cl.secondary ?? defaultSecondary();
      cl.secondary = { ...q, enabled: true, hue: hh, satLo: Math.max(0, ss - 0.35), satHi: Math.min(1, ss + 0.45), lumLo: Math.max(0, ll - 0.4), lumHi: Math.min(1, ll + 0.4) };
    });
    useEditor.setState({ picking: false });
    s.notify('Cor selecionada', 'ok');
  };
  if (picking) {
    return <div className="color-overlay picking" onPointerDown={pick} data-testid="picker"><span>Toque na cor que deseja isolar</span></div>;
  }
  const move = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    useEditor.setState({ wipe: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) });
  };
  return (
    <div className="color-overlay" style={{ width: w, height: h }}
      onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); dragging.current = true; move(e); }}
      onPointerMove={move} onPointerUp={() => (dragging.current = false)}>
      <div className="wipe-line" style={{ left: `${wipe * 100}%` }}><i>◀ ▶</i></div>
      <span className="wipe-tag l">ANTES</span><span className="wipe-tag r">DEPOIS</span>
    </div>
  );
}

function hsl(r: number, g: number, b: number): [number, number, number] {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const d = mx - mn;
  const s = mx > 0 ? d / mx : 0;
  let h = 0;
  if (d > 1e-6) {
    if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    h /= 6; if (h < 0) h += 1;
  }
  return [h, s, 0.299 * r + 0.587 * g + 0.114 * b];
}
