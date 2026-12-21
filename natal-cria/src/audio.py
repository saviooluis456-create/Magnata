# Trilha da vinheta: sinos de trenó + glockenspiel + "Jingle Bells" (domínio público, J. Pierpont 1857), sintetizado do zero.
import numpy as np, wave, sys
SR = 48000; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 8.0
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
def add(sig, t, pan=0.0, g=1.0):
    i = int(t * SR); n = min(len(sig), N - i)
    if n <= 0: return
    L[i:i+n] += sig[:n] * g * np.cos((pan + 1) * np.pi / 4); R[i:i+n] += sig[:n] * g * np.sin((pan + 1) * np.pi / 4)
def f(m): return 440 * 2 ** ((m - 69) / 12)
def glock(m, d=1.6, v=1.0):
    t = np.arange(int(SR * d)) / SR; fr = f(m)
    s = (np.sin(2*np.pi*fr*t) * np.exp(-t*3.2) + 0.35*np.sin(2*np.pi*fr*2.76*t)*np.exp(-t*7) + 0.18*np.sin(2*np.pi*fr*5.40*t)*np.exp(-t*12) + 0.08*np.sin(2*np.pi*fr*8.93*t)*np.exp(-t*20))
    att = np.minimum(1, t / 0.002); return s * att * v
def celesta(m, d=1.2, v=1.0):
    t = np.arange(int(SR * d)) / SR; fr = f(m)
    s = np.sin(2*np.pi*fr*t + 0.8*np.sin(2*np.pi*fr*4*t)*np.exp(-t*6)) * np.exp(-t*2.6)
    return s * np.minimum(1, t/0.003) * v
def sleigh(v=1.0, d=0.18):
    t = np.arange(int(SR * d)) / SR; s = np.zeros_like(t)
    for fr in rng.uniform(5200, 11000, 9): s += np.sin(2*np.pi*fr*t + rng.uniform(0, 6.28)) * np.exp(-t*rng.uniform(25, 45))
    nz = rng.normal(0, 1, len(t)); nz = np.diff(np.concatenate([[0], nz])) * np.exp(-t*60)
    return (s * 0.12 + nz * 0.25) * v
def bass(m, d=0.6, v=1.0):
    t = np.arange(int(SR * d)) / SR; fr = f(m)
    return (np.sin(2*np.pi*fr*t) + 0.25*np.sin(4*np.pi*fr*t)) * np.exp(-t*3) * np.minimum(1, t/0.01) * v
def whoosh(d=0.7, up=True, v=1.0):
    n = int(SR*d); t = np.arange(n)/SR; nz = rng.normal(0, 1, n)
    out = np.zeros(n); y = 0; env = np.sin(np.pi*t/d)**2
    cut = np.linspace(0.02, 0.25, n) if up else np.linspace(0.25, 0.02, n)
    for i in range(n): y += cut[i]*(nz[i]-y); out[i] = y
    return out * env * v * 2.2
def pad(ms, t0, d, v):
    n = int(SR*d); t = np.arange(n)/SR; s = np.zeros(n)
    for m in ms:
        for det in (-0.06, 0, 0.06): s += np.sin(2*np.pi*f(m+det)*t + rng.uniform(0, 6.28))
    env = np.minimum(1, t/0.6) * np.minimum(1, (d-t)/0.8); add(s*env*v/len(ms)/3, t0, 0, 1)
# ── tempos da animação (iguais a KIT.VINHETA_TL)
TL = dict(ground=0.35, cols=0.7, beams=1.35, tower=1.6, gate=2.0, pill=2.25, heart=2.45, hat=2.6, caps=3.0, wreath=3.15, lights=3.25, creche=3.4, name=3.85, feliz=4.75)
BPM = 150; e = 60 / BPM / 2  # colcheia
# sinos de trenó em semicolcheia o tempo todo (acentuados)
k = 0; t = 0.1
while t < DUR - 0.3:
    add(sleigh(0.55 if k % 4 == 0 else 0.28), t, rng.uniform(-0.4, 0.4)); t += e/2*2; k += 1
add(whoosh(0.6, True, 0.5), 0.0, 0)
add(glock(84, 2.5, 0.6), 0.32, 0)  # brilho de abertura
# colunas: arpejo ascendente C-maior pentatônico
scale = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96, 98]
for i in range(12):
    order = i % 6; t0 = TL['cols'] + order*0.06
    add(celesta(scale[order + (6 if i >= 6 else 0)] - 12, 0.8, 0.22), t0 + 0.05, -0.5 if i < 6 else 0.5)
add(whoosh(0.35, True, 0.35), TL['beams'] - 0.1, 0)
add(bass(48, 0.8, 0.5), TL['tower'] + 0.15)
for i in range(6): add(glock(79 + [0, 2, 4, 7, 9, 12][i], 0.9, 0.18), TL['gate'] + 0.08 + i*0.04, -0.5 + i*0.2)
add(glock(91, 1.5, 0.45), TL['pill'] + 0.1); add(glock(96, 1.8, 0.4), TL['heart'] + 0.1)
add(whoosh(0.55, False, 0.45), TL['hat']); add(bass(43, 0.4, 0.6), TL['hat'] + 0.33); add(glock(88, 1.0, 0.35), TL['hat'] + 0.33)
for i, m in enumerate([84, 88, 91, 96]): add(glock(m, 1.2, 0.2), TL['lights'] + i*0.1, 0.6 - i*0.4)
for i in range(6): add(celesta([84, 86, 88, 91, 93, 96][i], 0.7, 0.2), TL['creche'] + i*0.06 + 0.1, -0.6 + i*0.24)
for i in range(13): add(celesta(72 + [0, 4, 7, 12, 16, 19, 24, 19, 16, 12, 7, 12, 16][i], 0.6, 0.14), TL['name'] + i*0.055 + 0.1, -0.8 + i*0.13)
# "Jingle bells, jingle bells, jingle all the way" — Mi Mi Mi | Mi Mi Mi | Mi Sol Dó Ré | Mi
mel = [(76, 1), (76, 1), (76, 2), (76, 1), (76, 1), (76, 2), (76, 1), (79, 1), (72, 1.5), (74, 0.5), (76, 4)]
t = TL['feliz'] - 0.05
for m, d in mel:
    add(glock(m + 12, 1.8, 0.55), t, -0.15); add(celesta(m, 1.4, 0.32), t, 0.2); t += d * e
# baixo e pad acompanhando
t = TL['feliz'] - 0.05
for m, d in [(48, 4), (48, 4), (45, 2), (50, 2), (48, 4)]:
    add(bass(m, d*e + 0.3, 0.5), t); t += d * e
pad([60, 64, 67, 72], TL['feliz'] - 0.3, DUR - TL['feliz'] + 0.3, 0.12)
add(glock(96, 3.0, 0.35), t, 0); add(glock(100, 3.0, 0.25), t + 0.05, 0.4); add(glock(103, 3.0, 0.2), t + 0.1, -0.4)
# reverb (IR de ruído com decaimento)
ir_n = int(SR*1.8); it = np.arange(ir_n)/SR
def rev(x, seed):
    ir = np.random.default_rng(seed).normal(0, 1, ir_n) * np.exp(-it*3.2); ir[0] = 0
    return np.fft.irfft(np.fft.rfft(x, N + ir_n) * np.fft.rfft(ir, N + ir_n))[:N]
wl, wr = rev(L, 1), rev(R, 2); sc = 0.035
L2 = L + wl*sc; R2 = R + wr*sc
# fade final e normalização (-1 dBFS)
fo = int(SR*0.6); env = np.ones(N); env[-fo:] = np.linspace(1, 0, fo)
L2 *= env; R2 *= env; pk = max(np.abs(L2).max(), np.abs(R2).max()); g = 10**(-1/20)/pk
st = (np.stack([L2, R2], 1) * g * 32767).astype(np.int16)
with wave.open(sys.argv[1], 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print('ok', DUR)
