"""
Mastered Original Street-Racing Soundtrack Generator for NO ESCAPE: HEAT ∞
Generates 6 original, seamless ~40-48s stereo 44100Hz 128kbps MP3 tracks in public/music/
plus public/music/playlist.json and public/music/README.txt.

Tracks (100% original synthesized DSP compositions):
  1. 01_shibuya_drift.mp3   (128 BPM) - JDM Drift Bell-Riff & 808 Bounce (Tokyo Drift vibe)
  2. 02_persian_nights.mp3  (126 BPM) - Exotic Club Dance & Hijaz Pluck (Boro Boro vibe)
  3. 03_turbo_dembow.mp3    ( 98 BPM) - Street Reggaeton Dembow & Brass (Gasolina vibe)
  4. 04_drill_heat.mp3      (142 BPM) - Dark NY Drill 3-3-2 Hats & 808 Glides (Whoopty vibe)
  5. 05_phantom_flute.mp3   (150 BPM half-time) - Breathy Flute Dark Trap Remix (Mask Off Aesthetic Remix vibe)
  6. 06_midnight_phonk.mp3  (134 BPM) - Crunchy Drift Phonk Cowbell & 808
"""

import glob
import json
import os
import shutil
import subprocess
from pathlib import Path
import numpy as np

SR = 44100
ROOT = Path(__file__).resolve().parents[1]
MUSIC_DIR = ROOT / "public" / "music"
MUSIC_DIR.mkdir(parents=True, exist_ok=True)


def find_ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    winget = os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WinGet\Packages\*FFmpeg*\**\bin\ffmpeg.exe")
    matches = glob.glob(winget, recursive=True)
    if matches:
        return matches[0]
    raise FileNotFoundError("ffmpeg.exe not found on PATH or WinGet packages")


FFMPEG = find_ffmpeg()


def midi_to_hz(note: float) -> float:
    return 440.0 * (2.0 ** ((note - 69.0) / 12.0))


def simple_lowpass(x: np.ndarray, cutoff_hz: float) -> np.ndarray:
    """Fast 1-pole IIR lowpass using vector exponential smoothing per sample chunk? No, small exact loop or FFT."""
    # Exact frequency-domain brickwall/smooth rolloff filter is instant in NumPy FFT and 100% wrap-around safe!
    n = x.shape[0]
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    resp = 1.0 / (1.0 + (freqs / max(cutoff_hz, 20.0)) ** 4)
    if x.ndim == 1:
        return np.fft.irfft(np.fft.rfft(x) * resp, n=n).astype(np.float32)
    out = np.empty_like(x)
    for ch in range(x.shape[1]):
        out[:, ch] = np.fft.irfft(np.fft.rfft(x[:, ch]) * resp, n=n)
    return out.astype(np.float32)


def add_stereo_delay_reverb(sig_lr: np.ndarray, bpm: float, wet: float = 0.24) -> np.ndarray:
    """Fast circular stereo ping-pong delay + diffused hall tail (wrap-safe for seamless looping!)."""
    n = sig_lr.shape[0]
    step_s = 60.0 / bpm
    taps = [
        (int(round(step_s * 0.375 * SR)), 0.42, 0.14),
        (int(round(step_s * 0.750 * SR)), 0.16, 0.36),
        (int(round(step_s * 1.125 * SR)), 0.24, 0.09),
        (int(round(step_s * 1.500 * SR)), 0.08, 0.20),
        (int(round(0.037 * SR)), 0.22, 0.18),
        (int(round(0.061 * SR)), 0.16, 0.22),
        (int(round(0.093 * SR)), 0.12, 0.14),
    ]
    rev = np.zeros_like(sig_lr)
    for d_samp, gl, gr in taps:
        rev[:, 0] += np.roll(sig_lr[:, 1], d_samp) * gl
        rev[:, 1] += np.roll(sig_lr[:, 0], d_samp) * gr
    rev = simple_lowpass(rev, 5200.0)
    return (sig_lr + rev * wet).astype(np.float32)


def place(buf: np.ndarray, pos: int, wave: np.ndarray, pan: float = 0.0, gain: float = 1.0):
    """Circular wrap-safe stereo placement so bar 1 tail loops seamlessly from end to start."""
    n = buf.shape[0]
    m = wave.shape[0]
    gl = gain * np.cos((pan + 1.0) * 0.25 * np.pi)
    gr = gain * np.sin((pan + 1.0) * 0.25 * np.pi)
    idx = (np.arange(m) + pos) % n
    if wave.ndim == 1:
        buf[idx, 0] += wave * gl
        buf[idx, 1] += wave * gr
    else:
        buf[idx, 0] += wave[:, 0] * gain
        buf[idx, 1] += wave[:, 1] * gain


def synth_kick(dur: float = 0.36, f0: float = 155.0, f1: float = 44.0, drive: float = 1.6) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    freq = f1 + (f0 - f1) * np.exp(-t * 36.0)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 10.5) * np.minimum(1.0, t / 0.0025)
    click = np.exp(-t * 220.0) * 0.45 * np.sin(2.0 * np.pi * 1900.0 * t)
    body = np.tanh(np.sin(phase) * drive) * env
    return (body * 0.85 + click).astype(np.float32)


def synth_snare(dur: float = 0.22, tone_hz: float = 190.0, snappy: float = 0.7, seed: int = 1) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(seed)
    noise = rng.normal(0.0, 1.0, n).astype(np.float32)
    noise = simple_lowpass(noise, 7800.0)
    f = tone_hz + 90.0 * np.exp(-t * 45.0)
    body = np.sin(2.0 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22.0)
    snap = noise * np.exp(-t * 16.0) * snappy
    return np.tanh((body * 0.55 + snap) * 1.3).astype(np.float32)


def synth_clap(dur: float = 0.24, seed: int = 7) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(seed)
    noise = rng.normal(0.0, 1.0, n).astype(np.float32)
    noise = simple_lowpass(noise, 7200.0) - simple_lowpass(noise, 950.0)
    env = (
        np.exp(-t * 70.0)
        + np.exp(-np.maximum(0.0, t - 0.011) * 70.0) * (t >= 0.011) * 0.85
        + np.exp(-np.maximum(0.0, t - 0.022) * 20.0) * (t >= 0.022)
    )
    return np.tanh(noise * env * 1.8).astype(np.float32)


def synth_hat(dur: float = 0.075, open_hat: bool = False, seed: int = 3) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(seed)
    noise = rng.normal(0.0, 1.0, n).astype(np.float32)
    # Metallic FM cluster + bright air noise
    metal = (
        np.sign(np.sin(2 * np.pi * 2410 * t))
        + np.sign(np.sin(2 * np.pi * 3650 * t))
        + np.sign(np.sin(2 * np.pi * 5180 * t))
    ) * 0.14
    hi = (noise * 0.65 + metal) - simple_lowpass(noise * 0.65 + metal, 6400.0)
    decay = 14.0 if open_hat else 68.0
    return (hi * np.exp(-t * decay) * np.minimum(1.0, t / 0.001)).astype(np.float32)


def synth_808_glide(f_start: float, f_end: float, dur: float, drive: float = 2.0) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    glide = 1.0 / (1.0 + np.exp(-26.0 * (t - min(dur * 0.25, 0.07))))
    freq = f_start + (f_end - f_start) * glide
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    env = np.minimum(1.0, t / 0.005) * np.exp(-t * 2.8) * np.minimum(1.0, np.maximum(0.0, dur - t) / 0.015)
    sub = np.sin(phase) * 0.72 + np.tanh(np.sin(phase) * drive + np.sin(2.0 * phase) * 0.35) * 0.45
    return (sub * env).astype(np.float32)


def synth_cowbell_phonk(freq: float, dur: float = 0.28, crunch: float = 1.8) -> np.ndarray:
    """Crisp FM 808-style drift cowbell / Tokyo bell hook."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    mod = np.sin(2.0 * np.pi * freq * 1.483 * t) * np.exp(-t * 18.0) * 1.8
    car = np.sin(2.0 * np.pi * freq * t + mod) + 0.55 * np.sin(2.0 * np.pi * freq * 1.504 * t)
    env = np.minimum(1.0, t / 0.002) * np.exp(-t * 11.5)
    sig = np.tanh(car * env * crunch)
    return simple_lowpass(sig, 5800.0)


def synth_exotic_pluck(freq: float, dur: float = 0.30, bright: float = 4200.0) -> np.ndarray:
    """Sharp resonant club / oud / string pluck."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    p = 2.0 * np.pi * freq * t
    saw = sum(np.sin(k * p) / k for k in range(1, 9)) * 0.6
    # Subtle second detuned string for chorus richness
    p2 = 2.0 * np.pi * (freq * 1.004) * t
    saw2 = sum(np.sin(k * p2) / k for k in range(1, 9)) * 0.5
    env = np.minimum(1.0, t / 0.003) * np.exp(-t * 10.5)
    raw = (saw + saw2) * env
    return simple_lowpass(raw, bright)


def synth_brass_stab(freqs: list[float], dur: float = 0.28) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    sig = np.zeros(n, dtype=np.float32)
    for f in freqs:
        for det in (0.996, 1.0, 1.005):
            p = 2.0 * np.pi * f * det * t
            sig += sum(np.sin(k * p) / (k ** 0.85) for k in range(1, 8))
    sig /= max(1.0, len(freqs) * 3.0)
    env = np.minimum(1.0, t / 0.014) * np.exp(-t * 6.5) * np.minimum(1.0, np.maximum(0.0, dur - t) / 0.02)
    return np.tanh(simple_lowpass(sig * env, 4600.0) * 1.6)


def synth_flute_note(freq: float, dur: float = 0.42, breath: float = 0.16, seed: int = 11) -> np.ndarray:
    """Airy breathy dark-trap bamboo/silver flute note with natural vibrato."""
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    vib = 1.0 + 0.007 * np.sin(2.0 * np.pi * 5.2 * t) * np.minimum(1.0, t / 0.12)
    phase = 2.0 * np.pi * np.cumsum(freq * vib) / SR
    tone = np.sin(phase) * 0.78 + np.sin(2.0 * phase) * 0.24 + np.sin(3.0 * phase) * 0.07
    rng = np.random.default_rng(seed + int(freq))
    air = rng.normal(0.0, 1.0, n).astype(np.float32)
    air = simple_lowpass(air, freq * 2.8) - simple_lowpass(air, freq * 0.7)
    env = np.minimum(1.0, t / 0.032) * np.exp(-t * 2.2) * np.minimum(1.0, np.maximum(0.0, dur - t) / 0.03)
    return ((tone + air * breath * 2.2) * env).astype(np.float32)


def synth_pad_chord(freqs: list[float], dur: float) -> np.ndarray:
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    l = np.zeros(n, dtype=np.float32)
    r = np.zeros(n, dtype=np.float32)
    for idx, f in enumerate(freqs):
        for det, pan in ((0.994, -0.5), (1.0, 0.0), (1.006, 0.5)):
            p = 2.0 * np.pi * f * det * t
            w = np.sin(p) * 0.6 + np.sin(2.0 * p) * 0.25 + np.sin(3.0 * p) * 0.1
            gl = 0.5 - pan * 0.35
            gr = 0.5 + pan * 0.35
            l += w * gl
            r += w * gr
    fade = np.minimum(1.0, t / 0.25) * np.minimum(1.0, np.maximum(0.0, dur - t) / 0.25)
    out = np.stack([l, r], axis=-1) * (fade[:, None] / max(1.0, len(freqs) * 1.5))
    return simple_lowpass(out, 1800.0)


def apply_sidechain_and_master(lr: np.ndarray, kick_positions: list[int], bpm: float, loop_bars: int) -> np.ndarray:
    """Subtle pumping sidechain duck around kicks + warm mastering soft-limiter."""
    n = lr.shape[0]
    duck = np.ones(n, dtype=np.float32)
    dk_len = int(SR * 0.14)
    curve = 1.0 - 0.32 * np.exp(-np.arange(dk_len, dtype=np.float32) / (SR * 0.045))
    for kp in kick_positions:
        idx = (np.arange(dk_len) + kp) % n
        duck[idx] = np.minimum(duck[idx], curve)
    lr = lr * duck[:, None]
    lr = add_stereo_delay_reverb(lr, bpm, wet=0.22)
    # Mastering limiter (-1 dBFS peak with punchy glue)
    peak = float(np.max(np.abs(lr))) or 1.0
    lr = np.tanh(lr / max(peak * 0.72, 0.45) * 1.25) * 0.88
    return np.clip(lr, -0.96, 0.96).astype(np.float32)


def export_mp3(filename: str, stereo: np.ndarray):
    out_path = MUSIC_DIR / filename
    pcm = (np.clip(stereo, -1.0, 1.0) * 32767.0).astype("<i2").tobytes()
    cmd = [
        FFMPEG, "-y",
        "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "pipe:0",
        "-codec:a", "libmp3lame", "-b:a", "128k", "-q:a", "2",
        str(out_path),
    ]
    res = subprocess.run(cmd, input=pcm, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    if res.returncode != 0:
        raise RuntimeError(f"ffmpeg failed for {filename}: {res.stderr.decode(errors='ignore')}")
    print(f"WROTE_MUSIC: {filename} ({out_path.stat().st_size // 1024} KB, {stereo.shape[0] / SR:.1f}s)")


# ------------------------------------------------------------------
# TRACK 1: SHIBUYA DRIFT (128 BPM - Tokyo Drift JDM Bell & 808 Bounce)
# ------------------------------------------------------------------
def build_shibuya_drift():
    bpm = 128.0
    sp16 = int(round((60.0 / bpm / 4.0) * SR))
    bars = 24  # ~45.0s
    n = bars * 16 * sp16
    buf = np.zeros((n, 2), dtype=np.float32)

    kick = synth_kick(0.32, 165.0, 48.0, 1.8)
    clap = synth_clap(0.22, seed=11)
    rim = synth_snare(0.09, 680.0, 0.25, seed=2)
    hat_c = synth_hat(0.055, False, seed=3)
    hat_o = synth_hat(0.24, True, seed=4)

    # Signature syncopated JDM bell hook in F# Phrygian / minor (bar of 16 16ths)
    # Notes: F#4(66), G4(67), B4(71), A4(69), D5(74)
    hook_a = [(0, 66), (3, 66), (6, 66), (8, 67), (10, 66), (12, 71), (14, 69)]
    hook_b = [(0, 66), (3, 66), (6, 66), (8, 74), (10, 71), (12, 69), (14, 67)]
    kicks = []

    for b in range(bars):
        base = b * 16 * sp16
        section = 0 if b < 4 else 1 if b < 16 else 2
        # Punchy 808 bounce kick pattern
        for s in (0, 6, 10) if b % 2 == 0 else (0, 3, 6, 10, 14):
            if section == 0 and s in (3, 14):
                continue
            kp = base + s * sp16
            kicks.append(kp)
            place(buf, kp, kick, 0.0, 0.92)
            # Sub 808 punch aligned with kick
            f0 = midi_to_hz(30 if b % 4 < 2 else (31 if b % 4 == 2 else 28))
            place(buf, kp, synth_808_glide(f0, f0, 0.34, 1.8), 0.0, 0.80)

        # Clap on beat 2 & 4
        if section >= 1 or b >= 2:
            place(buf, base + 4 * sp16, clap, 0.05, 0.78)
            place(buf, base + 12 * sp16, clap, -0.05, 0.80)
        else:
            place(buf, base + 12 * sp16, rim, 0.12, 0.55)

        # Hats + drift rolls
        for s in range(16):
            if s in (14, 15) and b % 2 == 1 and section >= 1:
                for sub in range(3):
                    place(buf, base + s * sp16 + sub * (sp16 // 3), hat_c, -0.22 + sub * 0.15, 0.36)
            elif s % 2 == 0:
                place(buf, base + s * sp16, hat_c, 0.18 if s % 4 == 0 else -0.18, 0.34)
            elif section >= 1:
                place(buf, base + s * sp16, hat_c, 0.25, 0.22)
        if b % 2 == 1 and section >= 1:
            place(buf, base + 10 * sp16, hat_o, -0.28, 0.35)

        # Iconic staccato metallic bell hook
        pat = hook_a if b % 2 == 0 else hook_b
        for s, mn in pat:
            f = midi_to_hz(mn + (12 if section == 2 else 0))
            w = synth_cowbell_phonk(f, 0.22, 1.5)
            place(buf, base + s * sp16, w, -0.15 if b % 2 == 0 else 0.15, 0.46 if section > 0 else 0.34)
            if section == 2 and s in (0, 8, 12):
                place(buf, base + s * sp16, synth_cowbell_phonk(f * 0.5, 0.24, 1.9), 0.22, 0.28)

        # Dark atmospheric chord pad every 2 bars
        if b % 2 == 0:
            root_m = 42 if b % 4 < 2 else 43
            pad = synth_pad_chord([midi_to_hz(root_m), midi_to_hz(root_m + 7), midi_to_hz(root_m + 12)], 8 * 4 * sp16 / SR)
            place(buf, base, pad, 0.0, 0.22)

    export_mp3("01_shibuya_drift.mp3", apply_sidechain_and_master(buf, kicks, bpm, bars))


# ------------------------------------------------------------------
# TRACK 2: PERSIAN NIGHTS (126 BPM - Exotic Club Dance / Boro Boro vibe)
# ------------------------------------------------------------------
def build_persian_nights():
    bpm = 126.0
    sp16 = int(round((60.0 / bpm / 4.0) * SR))
    bars = 24  # ~45.7s
    n = bars * 16 * sp16
    buf = np.zeros((n, 2), dtype=np.float32)

    kick = synth_kick(0.28, 145.0, 50.0, 1.4)
    clap = synth_clap(0.20, seed=21)
    hat_c = synth_hat(0.05, False, seed=22)
    hat_o = synth_hat(0.20, True, seed=23)
    shaker = synth_hat(0.035, False, seed=24)

    # Hijaz / Phrygian Dominant scale from D4: D(62), Eb(63), F#(66), G(67), A(69), Bb(70), C(72), D5(74)
    mel_a = [(0, 69), (2, 70), (4, 69), (6, 67), (8, 66), (10, 63), (12, 62), (14, 66)]
    mel_b = [(0, 69), (2, 72), (4, 70), (6, 69), (8, 67), (10, 66), (12, 67), (14, 69)]
    kicks = []

    for b in range(bars):
        base = b * 16 * sp16
        energy = 0.72 if b < 4 else 1.0
        # Driving 4-on-the-floor club kick
        for s in (0, 4, 8, 12):
            kp = base + s * sp16
            kicks.append(kp)
            place(buf, kp, kick, 0.0, 0.90)
            # Offbeat Euro-Persian club bass on the "&" (s+2)
            bf = midi_to_hz(38 if b % 4 < 2 else (39 if b % 4 == 2 else 36))
            place(buf, base + (s + 2) * sp16, synth_808_glide(bf, bf, 0.20, 1.5), 0.0, 0.68 * energy)

        # Club claps + offbeat open hats + 16th shakers
        if b >= 2:
            place(buf, base + 4 * sp16, clap, 0.08, 0.72 * energy)
            place(buf, base + 12 * sp16, clap, -0.08, 0.74 * energy)
        for s in range(16):
            if s % 4 == 2:
                place(buf, base + s * sp16, hat_o, -0.25, 0.42 * energy)
            elif s % 2 == 1:
                place(buf, base + s * sp16, shaker, 0.28, 0.25)
            else:
                place(buf, base + s * sp16, hat_c, -0.15, 0.18)

        # Exotic Hijaz plucked synth lead
        pat = mel_a if b % 2 == 0 else mel_b
        oct_up = 12 if (12 <= b < 20) else 0
        for s, mn in pat:
            f = midi_to_hz(mn + oct_up)
            place(buf, base + s * sp16, synth_exotic_pluck(f, 0.24, 5200.0), -0.14 if s % 4 == 0 else 0.14, 0.50)

        if b % 2 == 0:
            rm = 50 if b % 4 < 2 else 51
            place(buf, base, synth_pad_chord([midi_to_hz(rm), midi_to_hz(rm + 4), midi_to_hz(rm + 7)], 8 * 4 * sp16 / SR), 0.0, 0.20)

    export_mp3("02_persian_nights.mp3", apply_sidechain_and_master(buf, kicks, bpm, bars))


# ------------------------------------------------------------------
# TRACK 3: TURBO DEMBOW (98 BPM - Street Reggaeton / Gasolina vibe)
# ------------------------------------------------------------------
def build_turbo_dembow():
    bpm = 98.0
    sp16 = int(round((60.0 / bpm / 4.0) * SR))
    bars = 18  # ~44.1s
    n = bars * 16 * sp16
    buf = np.zeros((n, 2), dtype=np.float32)

    kick = synth_kick(0.30, 150.0, 52.0, 1.9)
    snare = synth_snare(0.18, 220.0, 0.85, seed=31)
    rim = synth_snare(0.10, 540.0, 0.45, seed=32)
    hat_c = synth_hat(0.05, False, seed=33)
    kicks = []

    chords = [
        [45, 52, 57, 60],  # Am
        [45, 52, 57, 60],
        [43, 50, 55, 59],  # G
        [41, 48, 53, 57],  # F
    ]

    for b in range(bars):
        base = b * 16 * sp16
        # Classic Reggaeton Dembow beat: Kick on 0, 4, 8, 12; Snare syncopated on 3, 6, 11, 14!
        for s in (0, 4, 8, 12):
            kp = base + s * sp16
            kicks.append(kp)
            place(buf, kp, kick, 0.0, 0.94)
        for s in (3, 6, 11, 14):
            w = snare if b >= 2 else rim
            place(buf, base + s * sp16, w, 0.10 if s % 2 == 0 else -0.10, 0.78)
        for s in range(0, 16, 2):
            place(buf, base + s * sp16, hat_c, -0.22, 0.24)

        # Bold stadium brass stabs + heavy sub bass!
        ch = chords[b % len(chords)]
        bf = midi_to_hz(ch[0] - 12)
        for s in (0, 6, 8, 14):
            place(buf, base + s * sp16, synth_808_glide(bf, bf, 0.28, 2.0), 0.0, 0.76)
        if b >= 2:
            brass = synth_brass_stab([midi_to_hz(m + 12) for m in ch[1:]], 0.22)
            for s in (0, 3, 6, 10, 12):
                if b % 2 == 1 and s == 10:
                    continue
                place(buf, base + s * sp16, brass, 0.16 if s % 4 == 0 else -0.16, 0.54)

    export_mp3("03_turbo_dembow.mp3", apply_sidechain_and_master(buf, kicks, bpm, bars))


# ------------------------------------------------------------------
# TRACK 4: DRILL HEAT (142 BPM - Dark NY Drill 3-3-2 Hats & 808 Glides / Whoopty vibe)
# ------------------------------------------------------------------
def build_drill_heat():
    bpm = 142.0
    sp16 = int(round((60.0 / bpm / 4.0) * SR))
    bars = 28  # ~47.3s
    n = bars * 16 * sp16
    buf = np.zeros((n, 2), dtype=np.float32)

    kick = synth_kick(0.32, 160.0, 44.0, 2.1)
    snare = synth_snare(0.18, 210.0, 0.90, seed=41)
    hat_c = synth_hat(0.045, False, seed=42)
    hat_o = synth_hat(0.20, True, seed=43)
    kicks = []

    # C harmonic minor dark drill pluck motif: C4(60), D(62), Eb(63), G(67), Ab(68), B(71)
    motif = [(0, 67), (3, 68), (6, 67), (8, 63), (11, 62), (14, 60)]

    for b in range(bars):
        base = b * 16 * sp16
        drop = b >= 4
        # Classic UK/NY Drill 3-3-2 hi-hat bounce!
        for s in (0, 3, 6, 8, 11, 14):
            place(buf, base + s * sp16, hat_c, 0.22 if s % 2 == 0 else -0.22, 0.42)
        if drop and b % 2 == 1:
            for sub in range(3):
                place(buf, base + 15 * sp16 + sub * (sp16 // 3), hat_c, -0.30 + sub * 0.25, 0.34)
        if drop:
            place(buf, base + 10 * sp16, hat_o, -0.28, 0.30)

        # Drill snare on step 6 & 14 (or 8 & 14)
        if b >= 2:
            place(buf, base + 6 * sp16, snare, 0.08, 0.78)
            place(buf, base + 14 * sp16, snare, -0.08, 0.84)

        # Sliding 808 + kick punches
        if drop:
            for s in (0, 6, 11):
                kp = base + s * sp16
                kicks.append(kp)
                place(buf, kp, kick, 0.0, 0.90)
            # Signature high-octave sliding drill 808 glides!
            r = 36 if b % 4 < 2 else 32
            place(buf, base, synth_808_glide(midi_to_hz(r), midi_to_hz(r), 0.55, 2.3), 0.0, 0.85)
            if b % 2 == 1:
                place(buf, base + 11 * sp16, synth_808_glide(midi_to_hz(r + 12), midi_to_hz(r + 15), 0.26, 2.5), 0.0, 0.72)
            else:
                place(buf, base + 12 * sp16, synth_808_glide(midi_to_hz(r + 12), midi_to_hz(r), 0.30, 2.5), 0.0, 0.74)

        # Dark exotic violin/oud pluck motif
        for s, mn in motif:
            f = midi_to_hz(mn + (12 if 12 <= b < 24 else 0))
            place(buf, base + s * sp16, synth_exotic_pluck(f, 0.28, 3600.0), -0.18, 0.44)

        if b % 2 == 0:
            place(buf, base, synth_pad_chord([midi_to_hz(48), midi_to_hz(51), midi_to_hz(55)], 8 * 4 * sp16 / SR), 0.0, 0.20)

    export_mp3("04_drill_heat.mp3", apply_sidechain_and_master(buf, kicks, bpm, bars))


# ------------------------------------------------------------------
# TRACK 5: PHANTOM FLUTE (150 BPM half-time - Aesthetic Trap Flute Remix / Mask Off vibe)
# ------------------------------------------------------------------
def build_phantom_flute():
    bpm = 150.0
    sp16 = int(round((60.0 / bpm / 4.0) * SR))
    bars = 28  # ~44.8s
    n = bars * 16 * sp16
    buf = np.zeros((n, 2), dtype=np.float32)

    kick = synth_kick(0.38, 145.0, 40.0, 1.9)
    snare = synth_clap(0.24, seed=51)
    hat_c = synth_hat(0.05, False, seed=52)
    hat_o = synth_hat(0.26, True, seed=53)
    kicks = []

    # Hypnotic D-minor slowed/aesthetic flute melody across 2-bar phrases
    # Notes: A4(69), Bb4(70), A4(69), F4(65), G4(67), D4(62)
    flute_phrases = [
        (0, 69, 0.52), (4, 70, 0.38), (6, 69, 0.44), (10, 65, 0.48), (13, 67, 0.42),
        (16, 69, 0.46), (20, 67, 0.38), (22, 65, 0.44), (26, 62, 0.65),
    ]

    for b in range(bars):
        base = b * 16 * sp16
        drop = b >= 4
        # Half-time heavy trap groove (snare on beat 3 = step 8 of each bar, or every 2nd bar at 150 BPM -> 2-bar loop)
        if b % 2 == 0:
            kp = base
            kicks.append(kp)
            place(buf, kp, kick, 0.0, 0.94)
            f0 = midi_to_hz(38 if b % 8 < 4 else (34 if b % 8 < 6 else 36))
            place(buf, kp, synth_808_glide(f0, f0, 0.72, 2.2), 0.0, 0.88)
            if drop:
                place(buf, base + 10 * sp16, kick, 0.0, 0.78)
                place(buf, base + 10 * sp16, synth_808_glide(f0, f0 * 1.122, 0.42, 2.2), 0.0, 0.75)
        else:
            if drop or b >= 2:
                place(buf, base, snare, 0.04, 0.82)
            if drop and b % 4 == 3:
                kp = base + 12 * sp16
                kicks.append(kp)
                place(buf, kp, kick, 0.0, 0.80)

        # Crisp trap hi-hats + triplet rolls
        if drop:
            for s in range(0, 16, 2):
                if b % 2 == 1 and s == 12:
                    for sub in range(3):
                        place(buf, base + s * sp16 + sub * (sp16 // 3), hat_c, -0.24 + sub * 0.24, 0.32)
                else:
                    place(buf, base + s * sp16, hat_c, 0.16 if s % 4 == 0 else -0.16, 0.30)
            if b % 2 == 0:
                place(buf, base + 6 * sp16, hat_o, 0.25, 0.30)

        # Breath-textured Aesthetic Flute lead (plays cleanly every 2 bars!)
        if b % 2 == 0:
            oct_off = 12 if (12 <= b < 20) else 0
            for s_off, mn, dur in flute_phrases:
                fl = synth_flute_note(midi_to_hz(mn + oct_off), dur, breath=0.18, seed=55)
                place(buf, base + s_off * sp16, fl, 0.08 if s_off < 16 else -0.08, 0.56)

        # Lush slow-mo atmospheric minor pad
        if b % 4 == 0:
            rm = 50 if b % 8 == 0 else 46
            place(buf, base, synth_pad_chord([midi_to_hz(rm), midi_to_hz(rm + 3), midi_to_hz(rm + 7), midi_to_hz(rm + 12)], 16 * 4 * sp16 / SR), 0.0, 0.30)

    export_mp3("05_phantom_flute.mp3", apply_sidechain_and_master(buf, kicks, bpm, bars))


# ------------------------------------------------------------------
# TRACK 6: MIDNIGHT PHONK (134 BPM - High-Speed Highway Drift Phonk)
# ------------------------------------------------------------------
def build_midnight_phonk():
    bpm = 134.0
    sp16 = int(round((60.0 / bpm / 4.0) * SR))
    bars = 24  # ~43.0s
    n = bars * 16 * sp16
    buf = np.zeros((n, 2), dtype=np.float32)

    kick = synth_kick(0.32, 175.0, 46.0, 2.3)
    snare = synth_snare(0.19, 195.0, 0.85, seed=61)
    hat_c = synth_hat(0.05, False, seed=62)
    kicks = []

    cow_mel = [(0, 64), (2, 67), (4, 69), (6, 71), (8, 72), (10, 71), (12, 69), (14, 67)]

    for b in range(bars):
        base = b * 16 * sp16
        drop = b >= 2
        for s in (0, 6, 10) if b % 2 == 0 else (0, 4, 8, 12):
            kp = base + s * sp16
            kicks.append(kp)
            place(buf, kp, kick, 0.0, 0.94)
            bf = midi_to_hz(28 if b % 4 < 2 else 31)
            place(buf, kp, synth_808_glide(bf, bf, 0.28, 2.4), 0.0, 0.84)

        if drop:
            place(buf, base + 4 * sp16, snare, 0.06, 0.78)
            place(buf, base + 12 * sp16, snare, -0.06, 0.82)
        for s in range(0, 16, 2):
            place(buf, base + s * sp16, hat_c, 0.2 if s % 4 == 0 else -0.2, 0.34)

        for s, mn in cow_mel:
            f = midi_to_hz(mn + (12 if 8 <= b < 20 else 0))
            place(buf, base + s * sp16, synth_cowbell_phonk(f, 0.20, 2.2), -0.14 if s % 4 == 0 else 0.14, 0.44)

        if b % 2 == 0:
            place(buf, base, synth_pad_chord([midi_to_hz(40), midi_to_hz(47), midi_to_hz(52)], 8 * 4 * sp16 / SR), 0.0, 0.20)

    export_mp3("06_midnight_phonk.mp3", apply_sidechain_and_master(buf, kicks, bpm, bars))


def write_playlist_and_readme():
    playlist = {
        "tracks": [
            {"title": "SHIBUYA DRIFT",   "artist": "TOKYO DRIFT VIBE",          "file": "./music/01_shibuya_drift.mp3"},
            {"title": "PERSIAN NIGHTS",  "artist": "BORO BORO CLUB VIBE",       "file": "./music/02_persian_nights.mp3"},
            {"title": "TURBO DEMBOW",    "artist": "GASOLINA STREET VIBE",      "file": "./music/03_turbo_dembow.mp3"},
            {"title": "DRILL HEAT",      "artist": "WHOOPTY DRILL VIBE",        "file": "./music/04_drill_heat.mp3"},
            {"title": "PHANTOM FLUTE",   "artist": "MASK OFF AESTHETIC VIBE",   "file": "./music/05_phantom_flute.mp3"},
            {"title": "MIDNIGHT PHONK",  "artist": "HIGHWAY PHONK OVERDRIVE",   "file": "./music/06_midnight_phonk.mp3"},
        ]
    }
    (MUSIC_DIR / "playlist.json").write_text(json.dumps(playlist, indent=2), encoding="utf-8")
    readme = (
        "NO ESCAPE: HEAT INFINITY — Street Racing Music Playlist\n"
        "======================================================\n\n"
        "Included are 6 original synthesized tracks inspired by Tokyo Drift, Boro Boro,\n"
        "Gasolina, Whoopty, Mask Off Aesthetic Remix, and Drift Phonk.\n\n"
        "To play your OWN exact MP3 songs:\n"
        "  Option A (Instant In-Game): Click '+ MP3' on the Radio pill while playing and select any MP3s from your PC.\n"
        "  Option B (Permanent): Drop your .mp3 files into public/music/ and list them in public/music/playlist.json.\n"
    )
    (MUSIC_DIR / "README.txt").write_text(readme, encoding="utf-8")
    print("WROTE: public/music/playlist.json & README.txt")


if __name__ == "__main__":
    print(f"Using FFmpeg: {FFMPEG}")
    build_shibuya_drift()
    build_persian_nights()
    build_turbo_dembow()
    build_drill_heat()
    build_phantom_flute()
    build_midnight_phonk()
    write_playlist_and_readme()
