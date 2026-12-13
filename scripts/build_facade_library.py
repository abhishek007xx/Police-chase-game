"""
Stage B — 12-Family Architectural PBR Facade Library Generator for NO ESCAPE: HEAT ∞
Generates 8 brand-new high-detail 512x1024 seamless Albedo + Emissive facade pairs
in public/textures/facades/ (paired with heritage, industrial, lockdown & coastal villa
materials = 12 genuinely distinct building facade families so NO two adjacent
skyscrapers ever look like clones!).
"""

import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "textures" / "facades"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def save_pair(name: str, alb: Image.Image, emi: Image.Image):
    alb.save(OUT_DIR / f"{name}_diff.jpg", quality=91, subsampling=0)
    emi.save(OUT_DIR / f"{name}_emi.jpg", quality=90, subsampling=0)
    print(f"WROTE_FACADE: {name} (512x1024)")


def h01(x: float) -> float:
    v = math.sin(x * 127.1 + 311.7) * 43758.5453123
    return v - math.floor(v)


def add_subtle_grime(img: Image.Image, seed: int, strength: float = 0.08) -> Image.Image:
    arr = np.asarray(img, dtype=np.float32)
    rng = np.random.default_rng(seed)
    noise = rng.normal(0.0, strength * 255.0, (img.height // 4, img.width // 4, 1)).astype(np.float32)
    noise = np.repeat(np.repeat(noise, 4, axis=0), 4, axis=1)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


# 1. DIAGRID GLASS TOWER (Guangzhou IFC / Shanghai Tower cross-braced diamond truss!)
def build_diagrid_glass():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (14, 24, 42))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    cols, rows = 8, 24
    cw, ch = W / cols, H / rows
    for r in range(rows):
        floor_on = h01(r * 19.3 + 7)
        for c in range(cols):
            x0, y0 = int(c * cw) + 2, int(r * ch) + 3
            x1, y1 = int((c + 1) * cw) - 2, int((r + 1) * ch) - 3
            da.rectangle([x0, y0, x1, y1], fill=(20, 38, 64))
            s = h01(r * 37.1 + (c // 2) * 13.7) * 0.65 + h01(r * 11.3 + c * 29.9) * 0.35
            if s < 0.10 + floor_on * 0.14:
                t = h01(r * 7.3 + c * 41.1)
                col = (115, 226, 255) if t < 0.55 else (175, 210, 255) if t < 0.85 else (235, 165, 255)
                da.rectangle([x0 + 2, y0 + 2, x1 - 2, y1 - 2], fill=col)
                de.rectangle([x0 + 2, y0 + 2, x1 - 2, y1 - 2], fill=col)

    # Bold silver-titanium structural diamond DIAGRID steel exoskeleton!
    diag_col = (64, 82, 108)
    diag_hi = (98, 124, 156)
    step = 128
    for oy in range(-W, H + W, step):
        da.line([(0, oy), (W, oy + W)], fill=diag_col, width=10)
        da.line([(0, oy), (W, oy + W)], fill=diag_hi, width=3)
        de.line([(0, oy), (W, oy + W)], fill=(0, 0, 0), width=10)
        da.line([(W, oy), (0, oy + W)], fill=diag_col, width=10)
        da.line([(W, oy), (0, oy + W)], fill=diag_hi, width=3)
        de.line([(W, oy), (0, oy + W)], fill=(0, 0, 0), width=10)
    # Horizontal ring beams at every 4th floor
    for ry in range(0, H, 128):
        da.rectangle([0, ry - 4, W, ry + 4], fill=(42, 54, 74))
        de.rectangle([0, ry - 4, W, ry + 4], fill=(0, 0, 0))
    save_pair("diagrid_glass", alb, emi)


# 2. CORPORATE SMOKED OBSIDIAN GLASS (Sleek horizontal ribbon windows + dark mirror glass)
def build_corporate_smoked():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (10, 14, 24))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    cols, rows = 10, 28
    cw, ch = W / cols, H / rows
    for r in range(rows):
        if r in (9, 19):
            # Mechanical ventilation louver floor
            da.rectangle([0, int(r * ch), W, int((r + 1) * ch)], fill=(18, 22, 32))
            for ly in range(int(r * ch) + 3, int((r + 1) * ch), 5):
                da.line([(0, ly), (W, ly)], fill=(8, 10, 16), width=2)
            continue
        # Horizontal dark charcoal spandrel band
        da.rectangle([0, int(r * ch), W, int(r * ch) + 9], fill=(16, 20, 30))
        suite_run = h01(r * 53.7 + 3)
        for c in range(cols):
            x0, y0 = int(c * cw) + 2, int(r * ch) + 10
            x1, y1 = int((c + 1) * cw) - 2, int((r + 1) * ch) - 2
            da.rectangle([x0, y0, x1, y1], fill=(18, 28, 44))
            # Whole executive office floors often light up in continuous horizontal ribbons!
            s = h01(r * 29.1 + (c // 3) * 17.3) * 0.72 + h01(c * 11.7 + r * 5.3) * 0.28
            if s < 0.08 + suite_run * 0.16:
                t = h01(r * 13.1 + c * 7.9)
                col = (145, 228, 255) if t < 0.60 else (220, 236, 255) if t < 0.85 else (255, 212, 152)
                da.rectangle([x0 + 1, y0 + 1, x1 - 1, y1 - 1], fill=col)
                de.rectangle([x0 + 1, y0 + 1, x1 - 1, y1 - 1], fill=col)
    save_pair("corporate_smoked", alb, emi)


# 3. ART-DECO BRONZE & GOLD SKYSCRAPER (Jin Mao / Neo-Shanghai vertical stone pilasters + warm amber!)
def build_artdeco_bronze():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (28, 24, 22))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    cols, rows = 6, 20
    cw, ch = W / cols, H / rows
    # Fluted bronze/dark granite vertical piers between every bay
    for c in range(cols + 1):
        px = int(c * cw)
        da.rectangle([px - 9, 0, px + 9, H], fill=(46, 38, 32))
        da.rectangle([px - 3, 0, px + 3, H], fill=(74, 58, 42))

    for r in range(rows):
        if r in (6, 13):
            da.rectangle([0, int(r * ch), W, int((r + 1) * ch)], fill=(42, 34, 28))
            da.line([(0, int(r * ch) + 4), (W, int(r * ch) + 4)], fill=(120, 92, 54), width=3)
            continue
        act = h01(r * 31.7 + 9)
        for c in range(cols):
            x0, y0 = int(c * cw) + 11, int(r * ch) + 7
            x1, y1 = int((c + 1) * cw) - 11, int((r + 1) * ch) - 6
            da.rectangle([x0, y0, x1, y1], fill=(22, 26, 34))
            s = h01(r * 17.9 + (c // 2) * 23.1) * 0.65 + h01(r * 7.1 + c * 43.3) * 0.35
            if s < 0.10 + act * 0.14:
                t = h01(r * 11.3 + c * 19.7)
                col = (255, 208, 132) if t < 0.64 else (255, 178, 92) if t < 0.86 else (155, 225, 255)
                da.rectangle([x0 + 2, y0 + 2, x1 - 2, y1 - 2], fill=col)
                de.rectangle([x0 + 2, y0 + 2, x1 - 2, y1 - 2], fill=col)
                # Center vertical bronze mullion inside tall Art-Deco window
                mx = (x0 + x1) // 2
                da.rectangle([mx - 2, y0, mx + 2, y1], fill=(42, 34, 28))
                de.rectangle([mx - 2, y0, mx + 2, y1], fill=(0, 0, 0))
    save_pair("artdeco_bronze", add_subtle_grime(alb, 303, 0.03), emi)


# 4. WHITE COMPOSITE FUTURISTIC TOWER (Neo-Tokyo / Pudong sleek titanium-white + electric cyan vents)
def build_white_futuristic():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (62, 72, 88))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    cols, rows = 4, 16
    cw, ch = W / cols, H / rows
    # Sleek composite panel grid joints
    for r in range(rows):
        y0, y1 = int(r * ch), int((r + 1) * ch)
        da.rectangle([0, y0, W, y0 + 14], fill=(82, 94, 114))
        da.line([(0, y0), (W, y0)], fill=(30, 38, 52), width=3)
        # Occasional glowing cyan architectural accent slit
        if r in (4, 12):
            da.rectangle([16, y0 + 5, W - 16, y0 + 9], fill=(0, 210, 240))
            de.rectangle([16, y0 + 5, W - 16, y0 + 9], fill=(0, 165, 200))
        act = h01(r * 41.3 + 17)
        for c in range(cols):
            x0, x1 = int(c * cw) + 8, int((c + 1) * cw) - 8
            wy0, wy1 = y0 + 16, y1 - 6
            da.rectangle([x0, wy0, x1, wy1], fill=(16, 26, 42))
            if h01(r * 19.1 + c * 29.7) < 0.10 + act * 0.15:
                t = h01(r * 13.9 + c * 7.3)
                col = (128, 240, 255) if t < 0.65 else (196, 224, 255) if t < 0.88 else (238, 152, 255)
                da.rectangle([x0 + 3, wy0 + 3, x1 - 3, wy1 - 3], fill=col)
                de.rectangle([x0 + 3, wy0 + 3, x1 - 3, wy1 - 3], fill=col)
    save_pair("white_futuristic", add_subtle_grime(alb, 404, 0.025), emi)


# 5. SHINJUKU / PUXI STACKED NEON COMMERCIAL BLOCK (Dense multi-story shops, ac balconies & neon ledges!)
def build_shinjuku_neon():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (30, 28, 38))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    cols, rows = 6, 14
    cw, ch = W / cols, H / rows
    led_pal = [(255, 58, 206), (0, 232, 255), (255, 194, 58), (156, 98, 255), (255, 68, 92)]
    for r in range(rows):
        y0, y1 = int(r * ch), int((r + 1) * ch)
        # Concrete balcony overhang slab + metal railing on every floor!
        da.rectangle([0, y1 - 14, W, y1], fill=(44, 42, 54))
        da.line([(0, y1 - 14), (W, y1 - 14)], fill=(66, 68, 86), width=3)
        # Subtle glowing shop fascia trim on select commercial stories
        if r in (5, 11):
            fc = led_pal[int(h01(r * 23.1) * len(led_pal)) % len(led_pal)]
            da.rectangle([10, y1 - 11, W - 10, y1 - 6], fill=fc)
            de.rectangle([10, y1 - 11, W - 10, y1 - 6], fill=tuple(int(v * 0.65) for v in fc))
        for c in range(cols):
            x0, x1 = int(c * cw) + 5, int((c + 1) * cw) - 5
            wy0, wy1 = y0 + 6, y1 - 18
            da.rectangle([x0, wy0, x1, wy1], fill=(18, 20, 30))
            if h01(r * 13.7 + c * 31.1) < 0.24:
                t = h01(r * 29.3 + c * 11.7)
                col = (255, 118, 224) if t < 0.30 else (98, 238, 255) if t < 0.62 else (255, 206, 128) if t < 0.86 else (188, 138, 255)
                da.rectangle([x0 + 2, wy0 + 2, x1 - 2, wy1 - 2], fill=col)
                de.rectangle([x0 + 2, wy0 + 2, x1 - 2, wy1 - 2], fill=col)
                # Metal balcony railing bars across lower window
                for bx in range(x0 + 6, x1 - 4, 10):
                    da.line([(bx, wy1 - 14), (bx, wy1)], fill=(26, 28, 38), width=2)
                    de.line([(bx, wy1 - 14), (bx, wy1)], fill=(0, 0, 0), width=2)
    save_pair("shinjuku_neon", add_subtle_grime(alb, 505, 0.04), emi)


# 6. CYBERPUNK BRUTALIST MEGABUILDING (Night City Megabuilding H10 — raw concrete + acid-yellow/magenta loggias!)
def build_cyber_brutalist():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (34, 36, 44))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    # Heavy vertical brutalist concrete structural ribs dividing the facade into 3 mega-bays
    for px in (0, 170, 340, 496):
        da.rectangle([px, 0, px + 18, H], fill=(48, 52, 62))
        da.line([(px + 18, 0), (px + 18, H)], fill=(18, 20, 26), width=3)

    rows = 16
    ch = H / rows
    for r in range(rows):
        y0, y1 = int(r * ch), int((r + 1) * ch)
        # Heavy brutalist concrete floor slab
        da.rectangle([0, y0, W, y0 + 14], fill=(44, 48, 58))
        # Iconic Cyberpunk 2077 Acid-Yellow structural hazard band
        if r == 8:
            da.rectangle([20, y0 + 3, W - 20, y0 + 11], fill=(210, 174, 24))
            de.rectangle([20, y0 + 3, W - 20, y0 + 11], fill=(120, 96, 12))
        for bay in range(3):
            bx0 = bay * 170 + 22
            bx1 = (bay + 1) * 170 - 6
            # Recessed dark brutalist loggia pocket
            da.rectangle([bx0, y0 + 16, bx1, y1 - 4], fill=(14, 16, 22))
            for sub in range(2):
                sx0 = bx0 + 4 + sub * 68
                sx1 = sx0 + 60
                if h01(r * 17.3 + bay * 29.1 + sub * 11.7) < 0.18:
                    t = h01(r * 41.7 + bay * 7.3 + sub * 19.3)
                    col = (255, 192, 86) if t < 0.44 else (255, 86, 186) if t < 0.72 else (78, 232, 255)
                    da.rectangle([sx0, y0 + 20, sx1, y1 - 8], fill=col)
                    de.rectangle([sx0, y0 + 20, sx1, y1 - 8], fill=col)
    save_pair("cyber_brutalist", add_subtle_grime(alb, 606, 0.055), emi)


# 7. GLASS ATRIUM SHOPPING MALL (Double-height showcase glass + glowing interior retail trusses!)
def build_glass_atrium():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (18, 24, 36))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    cols, rows = 4, 8
    cw, ch = W / cols, H / rows
    for r in range(rows):
        y0, y1 = int(r * ch), int((r + 1) * ch)
        da.rectangle([0, y0, W, y0 + 12], fill=(42, 50, 66))
        for c in range(cols):
            x0, x1 = int(c * cw) + 6, int((c + 1) * cw) - 6
            wy0, wy1 = y0 + 14, y1 - 6
            da.rectangle([x0, wy0, x1, wy1], fill=(22, 34, 54))
            if h01(r * 23.7 + c * 17.1) < 0.28:
                t = h01(r * 11.3 + c * 31.7)
                col = (255, 224, 162) if t < 0.45 else (112, 236, 255) if t < 0.80 else (255, 138, 224)
                da.rectangle([x0 + 3, wy0 + 3, x1 - 3, wy1 - 3], fill=col)
                de.rectangle([x0 + 3, wy0 + 3, x1 - 3, wy1 - 3], fill=tuple(int(v * 0.72) for v in col))
                # Diagonal escalator / interior steel truss accent
                da.line([(x0 + 10, wy1 - 6), (x1 - 10, wy0 + 18)], fill=(30, 38, 52), width=5)
                de.line([(x0 + 10, wy1 - 6), (x1 - 10, wy0 + 18)], fill=(0, 0, 0), width=5)
    save_pair("glass_atrium", alb, emi)


# 8. MODERN RESIDENTIAL HIGH-RISE (Architectural slate/terracotta panels + warm lived-in balconies!)
def build_modern_residential():
    W, H = 512, 1024
    alb = Image.new("RGB", (W, H), (44, 42, 46))
    emi = Image.new("RGB", (W, H), (0, 0, 0))
    da, de = ImageDraw.Draw(alb), ImageDraw.Draw(emi)

    cols, rows = 6, 18
    cw, ch = W / cols, H / rows
    for r in range(rows):
        y0, y1 = int(r * ch), int((r + 1) * ch)
        # Warm stone/concrete balcony deck strip
        da.rectangle([0, y1 - 10, W, y1], fill=(64, 58, 56))
        for c in range(cols):
            x0, x1 = int(c * cw) + 6, int((c + 1) * cw) - 6
            wy0, wy1 = y0 + 6, y1 - 12
            da.rectangle([x0, wy0, x1, wy1], fill=(20, 24, 34))
            if h01(r * 37.3 + c * 19.9) < 0.20:
                t = h01(r * 7.7 + c * 23.3)
                # Warm cozy residential apartment interior tones (contrasts beautifully against cold cyan glass towers!)
                col = (255, 212, 146) if t < 0.65 else (255, 184, 112) if t < 0.85 else (168, 222, 255)
                da.rectangle([x0 + 2, wy0 + 2, x1 - 2, wy1 - 2], fill=col)
                de.rectangle([x0 + 2, wy0 + 2, x1 - 2, wy1 - 2], fill=col)
                # Smoked glass balcony balustrade across lower third
                da.rectangle([x0, wy1 - 12, x1, wy1], fill=(32, 38, 50))
                de.rectangle([x0, wy1 - 12, x1, wy1], fill=(24, 24, 24))
    save_pair("modern_residential", add_subtle_grime(alb, 808, 0.035), emi)


if __name__ == "__main__":
    build_diagrid_glass()
    build_corporate_smoked()
    build_artdeco_bronze()
    build_white_futuristic()
    build_shinjuku_neon()
    build_cyber_brutalist()
    build_glass_atrium()
    build_modern_residential()
