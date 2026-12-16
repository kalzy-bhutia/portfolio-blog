"""Synthesizes the music bed for each film: a soft marimba / music-box loop.
Made from sine waves and noise only, so there is nothing to license.
usage: python3 music.py <out.wav> <seconds> [key_semitones] [seed]"""
import sys, wave
import numpy as np

SR = 48000
out, dur = sys.argv[1], float(sys.argv[2])
key = int(sys.argv[3]) if len(sys.argv) > 3 else 0
rng = np.random.default_rng(int(sys.argv[4]) if len(sys.argv) > 4 else 1)
BPM = 96
beat = 60 / BPM
n = int(SR * dur)
buf = np.zeros(n + SR * 4)

def hz(semi):            # semitones above C4
    return 261.63 * 2 ** ((semi + key) / 12)

def add(sig, t, gain):
    i = int(t * SR)
    if i >= n: return
    buf[i:i + len(sig)] += sig[: len(buf) - i] * gain

def pluck(f, length=1.2, bright=0.3):
    t = np.arange(int(SR * length)) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 5.5)
    s += bright * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 16)
    s += 0.08 * np.sin(2 * np.pi * 10 * f * t) * np.exp(-t * 40)
    s[:96] *= np.linspace(0, 1, 96)
    return s

def bass(f, length=1.4):
    t = np.arange(int(SR * length)) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.6) + 0.2 * np.sin(4 * np.pi * f * t) * np.exp(-t * 5)
    s[:480] *= np.linspace(0, 1, 480)
    return s

def pad(fs, length):
    t = np.arange(int(SR * length)) / SR
    env = np.minimum(1, t / 0.9) * np.minimum(1, (length - t) / 0.9)
    s = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate(fs)) / len(fs)
    return s * env * (0.85 + 0.15 * np.sin(2 * np.pi * 0.4 * t))

def shaker():
    x = np.diff(rng.standard_normal(int(SR * 0.07)), prepend=0)
    return x * np.exp(-np.arange(len(x)) / SR * 60)

# I - vi - IV - V, one bar each; chord tones as semitones above C4
CHORDS = [[0, 4, 7, 12], [-3, 0, 4, 9], [-7, -3, 0, 5], [-5, -1, 2, 7]]
PENTA = [12, 14, 16, 19, 21, 24]
ARP = [0, 2, 1, 2, 3, 2, 1, 2]
bars = int(np.ceil(dur / (4 * beat)))
last_bar = max(1, int((dur - 2.6) // (4 * beat)))      # where the tune comes to rest
for b in range(bars):
    t0 = b * 4 * beat
    if b > last_bar: break
    resting = b == last_bar
    ch = CHORDS[0] if resting else CHORDS[b % 4]
    add(pad([hz(s) for s in ch[:3]], 4 * beat + 0.8), t0, 0.10)
    add(bass(hz(ch[0] - 24) * 2), t0, 0.34)
    if resting:
        for i, s in enumerate([0, 7, 12, 16, 24]):
            add(pluck(hz(s), 2.4), t0 + i * 0.09, 0.30)
        break
    add(bass(hz(ch[0] - 24) * 2), t0 + 2.5 * beat, 0.22)
    for e in range(8):                                    # eighth-note arpeggio
        add(pluck(hz(ch[ARP[e]] + 12)), t0 + e * beat / 2, 0.20 if e % 2 == 0 else 0.13)
        if b >= 2 and e % 2 == 1:
            add(shaker(), t0 + e * beat / 2, 0.035)
    if b >= 1:                                            # a sparse tune on top
        for e in (0, 3, 6) if b % 2 else (2, 5):
            add(pluck(hz(PENTA[rng.integers(len(PENTA))] + 0), 1.4, 0.18), t0 + e * beat / 2, 0.17)

d = int(SR * beat * 0.75)                                 # dotted-eighth echo for a little room
wet = buf.copy(); wet[d:] += buf[:-d] * 0.28; wet[2 * d:] += buf[:-2 * d] * 0.10
x = wet[:n]
x[: int(SR * 0.05)] *= np.linspace(0, 1, int(SR * 0.05))
fo = int(SR * 1.2); x[-fo:] *= np.linspace(1, 0, fo) ** 2
x = x / np.max(np.abs(x)) * 0.7
L = x.copy(); R = x.copy()
k = int(SR * 0.011); R[k:] = 0.7 * x[k:] + 0.3 * x[:-k]   # slight width
pcm = (np.stack([L, R], 1) * 32767).astype('<i2')
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print(out, round(dur, 2), 's')
