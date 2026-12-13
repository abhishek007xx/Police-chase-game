"""Generate high-contrast Pure Midnight Cyberpunk PBR textures & 2048x2048 Giant Pixel-LED Atlas.

Combines Material Maker 1.8 exported PBR maps (when present in local-mm-export/) with
procedural puddle-basin roughness, cracks, tar seams, and multi-panel cyberpunk LED matrix
billboards, then optionally runs GIMP 3.2 CLI polish.
"""
from pathlib import Path
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUB_TEX = ROOT / "public" / "textures"
MM_DIR = ROOT / "local-mm-export"
PUB_TEX.mkdir(parents=True, exist_ok=True)


def tileable_fbm(size: int, base_freq: int, octaves: int, seed: int) -> np.ndarray:
    rng = np.random.default_rng(seed)
    out = np.zeros((size, size), dtype=np.float32)
    amp = 0.5
    norm = 0.0
    for oc in range(octaves):
        f = base_freq * (2 ** oc)
        grid = rng.random((f, f), dtype=np.float32)
        ys = np.linspace(0, f, size, endpoint=False)
        xs = np.linspace(0, f, size, endpoint=False)
        y0 = np.floor(ys).astype(np.int32) % f
        x0 = np.floor(xs).astype(np.int32) % f
        y1 = (y0 + 1) % f
        x1 = (x0 + 1) % f
        fy = (ys - np.floor(ys)).astype(np.float32)
        fx = (xs - np.floor(xs)).astype(np.float32)
        # smoothstep
        fy = fy * fy * (3.0 - 2.0 * fy)
        fx = fx * fx * (3.0 - 2.0 * fx)
        v00 = grid[np.ix_(y0, x0)]
        v10 = grid[np.ix_(y0, x1)]
        v01 = grid[np.ix_(y1, x0)]
        v11 = grid[np.ix_(y1, x1)]
        top = v00 * (1.0 - fx[None, :]) + v10 * fx[None, :]
        bot = v01 * (1.0 - fx[None, :]) + v11 * fx[None, :]
        val = top * (1.0 - fy[:, None]) + bot * fy[:, None]
        out += val * amp
        norm += amp
        amp *= 0.52
    return out / norm


def build_wet_asphalt():
    S = 1024
    # Check if Material Maker exported albedo/roughness/normal maps into local-mm-export
    mm_albedo = next(MM_DIR.glob("*albedo*.png"), None) if MM_DIR.exists() else None
    mm_rough = next(MM_DIR.glob("*roughness*.png"), None) if MM_DIR.exists() else None
    mm_norm = next(MM_DIR.glob("*normal*.png"), None) if MM_DIR.exists() else None

    fine = tileable_fbm(S, 32, 4, seed=101)
    med = tileable_fbm(S, 8, 3, seed=202)
    puddle_field = tileable_fbm(S, 3, 4, seed=303)
    crack_field = np.abs(tileable_fbm(S, 6, 3, seed=404) - 0.5)

    # Puddle mask: soft organic rain pools (wide smoothstep so ZERO harsh dark outline border!)
    puddle = np.clip((0.48 - puddle_field) * 4.2, 0.0, 1.0)
    puddle = puddle * puddle * (3.0 - 2.0 * puddle)

    # Longitudinal tire polish ruts (slightly wetter/darker along driving lanes)
    xs = np.linspace(0, 1, S, endpoint=False)
    ruts = (0.5 + 0.5 * np.sin(xs * math.pi * 4.0)) ** 2.2
    ruts = ruts[None, :].astype(np.float32)

    # Subtle micro tar cracks
    cracks = np.clip((0.016 - crack_field) / 0.016, 0.0, 1.0) ** 2.2 * (1.0 - puddle * 0.85)

    # 1. Albedo: sleek deep midnight obsidian-charcoal asphalt (rich dark contrast for neon!)
    if mm_albedo:
        base = np.asarray(Image.open(mm_albedo).convert("RGB").resize((S, S)), dtype=np.float32) / 255.0
        base = base * 0.36 + np.stack([fine * 0.025, fine * 0.028, fine * 0.036], axis=-1)
    else:
        lum = 0.044 + fine * 0.048 + med * 0.022 - ruts * 0.014 - cracks * 0.028
        base = np.stack([lum * 0.88, lum * 0.94, lum * 1.12], axis=-1)

    # Wet puddles darken diffuse albedo smoothly
    base *= (1.0 - puddle[:, :, None] * 0.32)
    base = np.clip(base * 255.0, 4, 255).astype(np.uint8)
    Image.fromarray(base, "RGB").save(PUB_TEX / "asphalt_diff.jpg", quality=92, subsampling=0)

    # 2. Roughness: mirror puddles (0.07) vs damp dark aggregate tarmac (0.54..0.76)
    if mm_rough:
        r_mm = np.asarray(Image.open(mm_rough).convert("L").resize((S, S)), dtype=np.float32) / 255.0
        rough = r_mm * 0.55 + (0.52 + fine * 0.22 - ruts * 0.14) * 0.45
    else:
        rough = 0.56 + fine * 0.20 - ruts * 0.14
    rough = rough * (1.0 - puddle) + 0.075 * puddle
    rough = np.clip(rough * 255.0, 14, 235).astype(np.uint8)
    Image.fromarray(rough, "L").save(PUB_TEX / "asphalt_rough.jpg", quality=92)

    # 3. Normal map: differentiate asphalt aggregate FIRST, then smoothly damp inside puddles (ZERO puddle-edge cliff!)
    if mm_norm:
        n_img = np.asarray(Image.open(mm_norm).convert("RGB").resize((S, S)), dtype=np.float32) / 255.0
        nx = (n_img[:, :, 0] * 2.0 - 1.0) * (1.0 - puddle * 0.94)
        ny = (n_img[:, :, 1] * 2.0 - 1.0) * (1.0 - puddle * 0.94)
        nz = np.sqrt(np.clip(1.0 - nx * nx - ny * ny, 0.05, 1.0))
    else:
        h = fine * 0.65 + med * 0.35 - cracks * 0.45
        damp = 1.0 - puddle * 0.94
        dx = (np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)) * 1.45 * damp
        dy = (np.roll(h, -1, axis=0) - np.roll(h, 1, axis=0)) * 1.45 * damp
        nx = -dx
        ny = -dy
        nz = np.ones_like(nx)
        inv = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz)
        nx *= inv
        ny *= inv
        nz *= inv
    norm_rgb = np.stack([(nx * 0.5 + 0.5), (ny * 0.5 + 0.5), (nz * 0.5 + 0.5)], axis=-1)
    norm_rgb = np.clip(norm_rgb * 255.0, 0, 255).astype(np.uint8)
    Image.fromarray(norm_rgb, "RGB").save(PUB_TEX / "asphalt_norm.jpg", quality=92, subsampling=0)
    print("WROTE_WET_ASPHALT (mm_used=", bool(mm_albedo), ")")


def load_font(size: int, cjk: bool = False):
    candidates = (
        [r"C:\Windows\Fonts\msyhbd.ttc", r"C:\Windows\Fonts\msyh.ttc", r"C:\Windows\Fonts\meiryob.ttc"]
        if cjk else
        [r"C:\Windows\Fonts\bahnschrift.ttf", r"C:\Windows\Fonts\arialbd.ttf", r"C:\Windows\Fonts\impact.ttf"]
    )
    for p in candidates:
        if Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


def draw_led_tile(canvas: Image.Image, gx: int, gy: int, style: int):
    tw, th = 512, 1024
    x0, y0 = gx * tw, gy * th
    tile = Image.new("RGB", (tw, th), (6, 8, 22))
    d = ImageDraw.Draw(tile)

    palettes = [
        ((10, 22, 68), (22, 232, 255), (255, 42, 184)),   # 0: Ref 1 Cyan/Blue/Magenta LED pixel wall
        ((14, 16, 54), (36, 175, 255), (155, 76, 255)),   # 1: BAX VISION Electric Blue/Violet
        ((32, 8, 48),  (255, 42, 178), (38, 238, 255)),   # 2: Magenta/Cyan Cyber Kanji
        ((10, 26, 58), (82, 198, 255), (255, 212, 86)),   # 3: HOTEL Electric Cyan/Gold
        ((24, 10, 44), (255, 58, 128), (32, 245, 218)),   # 4: Cyber Pulse Visor Wall
        ((34, 8, 24),  (255, 48, 86),  (48, 218, 255)),   # 5: Sector 09 Crimson/Cyan
        ((26, 14, 34), (255, 186, 54), (255, 48, 168)),   # 6: Night Market Amber/Pink
        ((12, 18, 48), (168, 72, 255), (36, 242, 255)),   # 7: Data Stream Violet/Cyan
    ]
    bg, c1, c2 = palettes[style % len(palettes)]

    # Vertical gradient backing
    for y in range(th):
        t = y / th
        r = int(bg[0] * (1 - t) + (c2[0] * 0.22) * t)
        g = int(bg[1] * (1 - t) + (c1[1] * 0.18) * t)
        b = int(bg[2] * (1 - t) + (c1[2] * 0.30) * t)
        d.line([(0, y), (tw, y)], fill=(r, g, b))

    # Giant LED dot-matrix graphic motif (Ref 1 signature!)
    cell = 16
    rng = np.random.default_rng(700 + style * 37)
    for py in range(16, th - 16, cell):
        for px in range(16, tw - 16, cell):
            nx = (px - tw * 0.5) / (tw * 0.42)
            ny = (py - th * 0.46) / (th * 0.38)
            rad = math.hypot(nx, ny * 1.15)
            lit = False
            col = c1
            if style == 0:
                # IconicRef1 pixel cyber-emblem / dragon-wave matrix
                wave = math.sin(nx * 4.5 + ny * 3.0) * 0.25 + rad
                lit = (wave < 0.72 and rng.random() > 0.16) or (abs(rad - 0.85) < 0.08)
                col = c1 if (nx + ny) < 0.2 else c2
            elif style == 1:
                # Vertical equalizer bars + diagonal cyber chevrons
                lit = (abs(nx) < 0.78 and ((py // cell + int(abs(nx) * 8)) % 4 == 0)) or (abs(nx) > 0.82)
                col = c1 if py < th * 0.55 else c2
            elif style == 2:
                # Glowing diagonal neon lattice + central ring
                lit = abs(rad - 0.55) < 0.12 or abs(rad - 0.82) < 0.06 or (abs(nx) < 0.18 and abs(ny) < 0.8)
                col = c1 if rad < 0.65 else c2
            elif style == 4:
                # Cyber visor scan bands
                lit = (abs(ny + 0.15) < 0.22 and abs(nx) < 0.78) or (rad < 0.62 and (py // cell) % 2 == 0)
                col = c2 if abs(ny + 0.15) < 0.14 else c1
            elif style == 7:
                # Matrix data rain columns
                col_seed = (px // cell) * 19 + style
                h_cut = 0.2 + 0.65 * ((math.sin(col_seed) * 0.5 + 0.5))
                lit = (py / th) < h_cut and rng.random() > 0.25
                col = c2 if rng.random() > 0.35 else c1
            else:
                lit = ((px // cell + py // cell) % 5 == 0 and rad < 0.92) or (abs(nx) > 0.84)
                col = c1 if (py // cell) % 2 == 0 else c2

            if lit:
                bright = 0.55 + 0.45 * (1.0 - min(1.0, rad))
                rc = (int(col[0] * bright), int(col[1] * bright), int(col[2] * bright))
                d.rectangle([px + 2, py + 2, px + cell - 3, py + cell - 3], fill=rc)
            else:
                d.rectangle([px + 3, py + 3, px + cell - 4, py + cell - 4], fill=(10, 14, 30))

    # Crisp neon frame border
    d.rectangle([8, 8, tw - 9, th - 9], outline=c1, width=6)
    d.rectangle([18, 18, tw - 19, th - 19], outline=c2, width=2)

    # Bold Cyberpunk Typography & CJK neon titles
    f_big = load_font(68, cjk=False)
    f_sub = load_font(42, cjk=False)
    f_cjk = load_font(78, cjk=True)

    titles = [
        ("BAX", "VISION", "未来都市"),
        ("SHANGHAI", "2099", "浦东天际"),
        ("NEON", "NIGHT", "サイバー"),
        ("HOTEL", "LUXE", "外滩星光"),
        ("CYBER", "CORE", "霓虹核心"),
        ("SECTOR", "09", "封锁区域"),
        ("NIGHT", "MARKET", "浦西夜市"),
        ("APEX", "GRID", "极速脉冲"),
    ]
    t1, t2, cjk = titles[style % len(titles)]

    # Glowing dark-backed banner strips so text pops cleanly at 250 km/h
    d.rectangle([28, 70, tw - 28, 250], fill=(8, 10, 26), outline=c1, width=4)
    d.text((tw // 2, 125), t1, fill=(240, 252, 255), font=f_big, anchor="mm")
    d.text((tw // 2, 200), t2, fill=c1, font=f_sub, anchor="mm")

    d.rectangle([28, th - 260, tw - 28, th - 72], fill=(10, 8, 28), outline=c2, width=4)
    d.text((tw // 2, th - 165), cjk, fill=(255, 245, 255), font=f_cjk, anchor="mm")

    # Add soft bloom halo over bright pixels
    glow = tile.filter(ImageFilter.GaussianBlur(radius=6))
    arr = np.asarray(tile, dtype=np.float32) + np.asarray(glow, dtype=np.float32) * 0.55
    # Scanline LED micro-grid
    arr[::4, :, :] *= 0.72
    arr[:, ::4, :] *= 0.85
    tile = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")
    canvas.paste(tile, (x0, y0))


def build_cyber_led_atlas():
    atlas = Image.new("RGB", (2048, 2048), (4, 6, 16))
    for idx in range(8):
        draw_led_tile(atlas, idx % 4, idx // 4, idx)
    out_path = PUB_TEX / "cyber_led_atlas.jpg"
    atlas.save(out_path, quality=90, subsampling=0)
    print("WROTE_LED_ATLAS:", out_path)


if __name__ == "__main__":
    build_wet_asphalt()
    build_cyber_led_atlas()
