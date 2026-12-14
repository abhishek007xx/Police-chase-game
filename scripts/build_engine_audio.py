"""
Realistic Motorsport BMW Inline-6 / Straight-Cut Engine & Exhaust Audio Generator
Exports 6 studio-crafted 44100Hz MP3 assets to public/audio/engine/:
  - engine_idle.mp3  (900 RPM, ~3.2s seamless exact-cycle loop)
  - engine_low.mp3   (2400 RPM, ~3.2s seamless exact-cycle loop)
  - engine_mid.mp3   (4800 RPM, ~3.2s seamless exact-cycle loop)
  - engine_high.mp3  (7600 RPM, ~3.2s seamless exact-cycle loop — M3 GTR straight-cut scream!)
  - turbo_bov.mp3    (0.65s realistic compressor flutter 'stututu-psshhh' blow-off valve)
  - exhaust_pop.mp3  (0.42s deep punchy shotgun overrun exhaust crackle/backfire)
"""

import glob
import os
import shutil
import subprocess
from pathlib import Path
import numpy as np

SR = 44100
ROOT = Path(__file__).resolve().parents[1]
ENG_DIR = ROOT / "public" / "audio" / "engine"
ENG_DIR.mkdir(parents=True, exist_ok=True)


def find_ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    winget = os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WinGet\Packages\*FFmpeg*\**\bin\ffmpeg.exe")
    matches = glob.glob(winget, recursive=True)
    if matches:
        return matches[0]
    raise FileNotFoundError("ffmpeg.exe not found")


FFMPEG = find_ffmpeg()


def fft_eq_exhaust(x: np.ndarray, resonances: list[tuple[float, float, float]], lp_hz: float, hp_hz: float = 28.0) -> np.ndarray:
    """Apply physical exhaust manifold Helmholtz resonances + high/low-pass shaping via wrap-safe FFT."""
    n = x.shape[0]
    f = np.fft.rfftfreq(n, 1.0 / SR)
    spec = np.fft.rfft(x)
    # Highpass + lowpass transfer
    hp = (f / hp_hz) ** 2 / (1.0 + (f / hp_hz) ** 2)
    lp = 1.0 / (1.0 + (f / lp_hz) ** 3.2)
    eq = hp * lp
    # Exhaust header & muffler resonances (Gaussian/Lorentzian peaks)
    for center, bw, boost in resonances:
        eq += boost / (1.0 + ((f - center) / bw) ** 2)
    return np.fft.irfft(spec * eq, n=n).astype(np.float32)


def synth_engine_loop(rpm: float, target_dur: float, seed: int, gear_whine: float = 0.0, rasp: float = 0.35) -> np.ndarray:
    """
    Generate an exact-integer-4-stroke-cycle seamless engine loop at `rpm`.
    Inline-6 4-stroke fires 3 times per crank rev; full 6-cylinder firing sequence repeats every 2 crank revs.
    """
    cycle_hz = rpm / 120.0  # full 2-rev 6-cylinder sequence frequency
    num_cycles = max(12, int(round(target_dur * cycle_hz)))
    # Quantize n slightly if needed so loop period matches integer samples smoothly
    n = int(round((num_cycles / cycle_hz) * SR))
    t = np.arange(n, dtype=np.float32) / SR
    # Exact fundamental angular frequency so phase(n) == phase(0) modulo 2*pi*num_cycles!
    w0 = 2.0 * np.pi * num_cycles / (n / SR)

    rng = np.random.default_rng(seed)

    # 6 cylinder pulse trains across each 2-rev cycle, with realistic subtle cylinder-to-cylinder imbalance
    cyl_gains = 1.0 + rng.uniform(-0.14, 0.14, 6)
    cyl_phase_jit = rng.uniform(-0.04, 0.04, 6)

    comb = np.zeros(n, dtype=np.float32)
    # Build harmonic combustion series in terms of 6-cylinder 4-stroke cycle harmonics:
    # k=1 -> 0.5x crank, k=2 -> 1x crank, k=3 -> 1.5x firing fundamental (primary I6 note!),
    # k=4,5,6 -> 2x, 2.5x, 3x, plus upper raspy orders k=9,12,15!
    harmonic_weights = [
        (1, 0.22), (2, 0.34), (3, 1.00), (4, 0.26), (5, 0.18),
        (6, 0.68), (7, 0.15), (9, 0.44 * (0.6 + rasp)), (12, 0.28 * (0.5 + rasp)),
        (15, 0.18 * rasp), (18, 0.12 * rasp),
    ]
    for k, amp in harmonic_weights:
        ph = rng.uniform(0, 2.0 * np.pi)
        comb += amp * np.sin(k * w0 * t + ph)

    # Per-cylinder asymmetric combustion pulse envelope
    theta = (w0 * t) % (2.0 * np.pi)
    pulse_mod = np.zeros(n, dtype=np.float32)
    for c in range(6):
        center = (c / 6.0) * 2.0 * np.pi + cyl_phase_jit[c]
        d = ((theta - center + np.pi) % (2.0 * np.pi)) - np.pi
        pulse_mod += cyl_gains[c] * np.exp(-(d * d) / 0.11)
    pulse_mod = 0.55 + 0.65 * (pulse_mod / max(float(np.max(pulse_mod)), 1e-6))

    # Analog manifold saturation (asymmetric warm exhaust overdrive)
    raw = np.tanh((comb * pulse_mod) * (1.25 + rasp * 0.9))

    # Firing-modulated intake & exhaust gas air-rush turbulence (wrap-safe periodic noise)
    gas = rng.normal(0.0, 1.0, n).astype(np.float32)
    gas = fft_eq_exhaust(gas, [(520.0, 260.0, 0.8), (1550.0, 480.0, 0.6)], lp_hz=4200.0, hp_hz=180.0)
    gas *= (0.45 + 0.85 * pulse_mod)

    # M3 GTR straight-cut gearbox whine (tracks exact integer multiples so it stays seamless!)
    whine = np.zeros(n, dtype=np.float32)
    if gear_whine > 0.01:
        k_whine1 = round((rpm * 0.26) / (num_cycles / (n / SR))) * num_cycles
        k_whine2 = round((rpm * 0.52) / (num_cycles / (n / SR))) * num_cycles
        whine = (
            0.65 * np.sin(2.0 * np.pi * k_whine1 * t / (n / SR))
            + 0.35 * np.sin(2.0 * np.pi * k_whine2 * t / (n / SR))
        ) * gear_whine

    mix = raw * 0.78 + gas * (0.20 + rasp * 0.22) + whine
    # Sculpted BMW stainless-steel exhaust manifold Helmholtz resonances
    resonances = [
        (115.0, 38.0, 1.35),
        (290.0, 85.0, 1.15),
        (780.0, 190.0, 0.70 + rasp * 0.5),
        (1850.0, 420.0, 0.45 + rasp * 0.55),
    ]
    lp = 1100.0 + (rpm / 7600.0) * 5200.0
    shaped = fft_eq_exhaust(mix, resonances, lp_hz=lp, hp_hz=32.0)

    # Smooth micro-crossfade across loop seam just in case noise differs at boundary, keeping exact periodicity
    fade = 512
    w_in = np.linspace(0.0, 1.0, fade, dtype=np.float32)
    head = shaped[:fade].copy()
    tail = shaped[-fade:].copy()
    shaped[:fade] = head * w_in + tail * (1.0 - w_in)
    shaped[-fade:] = tail * (1.0 - w_in) + head * w_in

    # Stereo subtle width (left/right tiny exhaust tailpipe separation)
    l = np.tanh(shaped * 1.15)
    r = np.tanh((shaped * 0.92 + np.roll(shaped, 9) * 0.08) * 1.15)
    peak = max(float(np.max(np.abs(l))), float(np.max(np.abs(r))), 1e-6)
    lr = np.stack([l / peak, r / peak], axis=-1) * 0.86
    return lr.astype(np.float32)


def synth_turbo_bov() -> np.ndarray:
    """Realistic ~0.65s compressor surge flutter ('stututu-psshhh') blow-off valve one-shot."""
    dur = 0.65
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(707)
    noise = rng.normal(0.0, 1.0, n).astype(np.float32)
    high_air = fft_eq_exhaust(noise, [(3100.0, 900.0, 1.8), (5400.0, 1200.0, 1.1)], lp_hz=8500.0, hp_hz=1200.0)

    # Rapid decelerating flutter chops (turbo blade stall 'stu-tu-tu-tu') + trailing psshhh hiss
    flutter_rate = 24.0 * np.exp(-t * 2.1) + 9.0
    flutter_phase = 2.0 * np.pi * np.cumsum(flutter_rate) / SR
    chop = 0.35 + 0.65 * np.maximum(0.0, np.sin(flutter_phase)) ** 1.4
    tonal_chirp = np.sin(2.0 * np.pi * (2400.0 * np.exp(-t * 1.9) + 950.0) * t) * 0.24 * chop

    env = np.minimum(1.0, t / 0.012) * np.exp(-t * 4.8) * np.minimum(1.0, (dur - t) / 0.04)
    sig = np.tanh((high_air * chop + tonal_chirp) * env * 1.8) * 0.85
    l = sig
    r = np.roll(sig, 18) * 0.96
    return np.stack([l, r], axis=-1).astype(np.float32)


def synth_exhaust_pop() -> np.ndarray:
    """Realistic ~0.42s motorsport shotgun exhaust backfire pop & crackle."""
    dur = 0.42
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(808)
    noise = rng.normal(0.0, 1.0, n).astype(np.float32)

    # Primary bang + double quick secondary crackle
    bang_freq = 160.0 * np.exp(-t * 28.0) + 42.0
    bang = np.sin(2.0 * np.pi * np.cumsum(bang_freq) / SR) * np.exp(-t * 16.0)
    crackle_env = (
        np.exp(-t * 26.0)
        + 0.65 * np.exp(-np.maximum(0.0, t - 0.055) * 38.0) * (t >= 0.055)
        + 0.42 * np.exp(-np.maximum(0.0, t - 0.115) * 44.0) * (t >= 0.115)
    )
    snap = fft_eq_exhaust(noise, [(480.0, 220.0, 1.2), (1650.0, 500.0, 0.9)], lp_hz=6400.0, hp_hz=120.0)
    raw = (bang * 0.72 + snap * crackle_env * 0.95) * np.minimum(1.0, (dur - t) / 0.03)
    sig = np.tanh(raw * 2.2) * 0.90
    l = sig
    r = np.roll(sig, 14) * 0.97
    return np.stack([l, r], axis=-1).astype(np.float32)


def export_mp3(filename: str, stereo: np.ndarray):
    out_path = ENG_DIR / filename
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
    print(f"WROTE_ENGINE: {filename} ({out_path.stat().st_size // 1024} KB, {stereo.shape[0] / SR:.2f}s)")


if __name__ == "__main__":
    print(f"Using FFmpeg: {FFMPEG}")
    export_mp3("engine_idle.mp3", synth_engine_loop(900.0,  3.2, seed=101, gear_whine=0.00, rasp=0.14))
    export_mp3("engine_low.mp3",  synth_engine_loop(2400.0, 3.2, seed=202, gear_whine=0.02, rasp=0.28))
    export_mp3("engine_mid.mp3",  synth_engine_loop(4800.0, 3.2, seed=303, gear_whine=0.06, rasp=0.46))
    export_mp3("engine_high.mp3", synth_engine_loop(7600.0, 3.2, seed=404, gear_whine=0.12, rasp=0.65))
    export_mp3("turbo_bov.mp3",   synth_turbo_bov())
    export_mp3("exhaust_pop.mp3", synth_exhaust_pop())
