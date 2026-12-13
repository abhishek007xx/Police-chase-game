"""
Stage 1 — Photorealistic Dark Wet Charcoal Asphalt & Granite Sidewalk PBR Generator
Replaces the old cartoon-ring puddle asphalt with authentic AAA night-racing road textures
(NFS Heat / Cyberpunk 2077 style):
  - public/textures/asphalt_diff.jpg  (1024x1024): deep dark charcoal tarmac aggregate + subtle tire-wear bands + fine hairline tar seams
  - public/textures/asphalt_rough.jpg (1024x1024): smooth Gaussian-feathered organic wet puddles (ZERO hard contour rings!)
  - public/textures/asphalt_norm.jpg  (1024x1024): fine crisp tarmac micro-aggregate normal map (ZERO giant cartoon ridges!)
  - public/textures/paving_diff.jpg   (1024x1024): detailed Shanghai/Tokyo midnight granite sidewalk flagstones + mortar joints + storm-drain texture
  - public/textures/paving_norm.jpg   (1024x1024): crisp beveled granite flagstone tile joint normal map
"""

from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
TEX_DIR = ROOT / "public" / "textures"
TEX_DIR.mkdir(parents=True, exist_ok=True)


def tileable_fbm(size: int, octaves: list[tuple[int, float]], seed: int) -> np.ndarray:
    """Fast seamless periodic 2D fBm noise on [0, 1] using FFT/cosine-free periodic bilinear upsampling."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((size, size), dtype=np.float32)
    wsum = 0.0
    for freq, amp in octaves:
        grid = rng.random((freq, freq), dtype=np.float32)
        # Periodic wrap by padding 1 row/col and bilinear resizing via Pillow
        pad = np.pad(grid, ((0, 1), (0, 1)), mode="wrap")
        # Manual periodic bilinear interpolation for exact seam-free tiling
        ys = np.linspace(0, freq, size, endpoint=False, dtype=np.float32)
        xs = np.linspace(0, freq, size, endpoint=False, dtype=np.float32)
        y0 = np.floor(ys).astype(np.int32)
        x0 = np.floor(xs).astype(np.int32)
        fy = (ys - y0)[:, None]
        fx = (xs - x0)[None, :]
        # Smoothstep interpolation
        sy = fy * fy * (3.0 - 2.0 * fy)
        sx = fx * fx * (3.0 - 2.0 * fx)
        v00 = pad[y0[:, None], x0[None, :]]
        v10 = pad[y0[:, None], x0[None, :] + 1]
        v01 = pad[y0[:, None] + 1, x0[None, :]]
        v11 = pad[y0[:, None] + 1, x0[None, :] + 1]
        interp = (v00 * (1 - sx) + v10 * sx) * (1 - sy) + (v01 * (1 - sx) + v11 * sx) * sy
        acc += interp * amp
        wsum += amp
    acc /= max(wsum, 1e-6)
    return acc


def height_to_normal(height: np.ndarray, strength: float = 2.0) -> Image.Image:
    """Convert seamless [0,1] heightmap to tangent-space RGB normal map."""
    gx = (np.roll(height, -1, axis=1) - np.roll(height, 1, axis=1)) * 0.5 * strength
    gy = (np.roll(height, -1, axis=0) - np.roll(height, 1, axis=0)) * 0.5 * strength
    nx = -gx
    ny = -gy
    nz = np.ones_like(height)
    inv = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz + 1e-8)
    rgb = np.stack([(nx * inv * 0.5 + 0.5), (ny * inv * 0.5 + 0.5), (nz * inv * 0.5 + 0.5)], axis=-1)
    return Image.fromarray(np.clip(rgb * 255.0, 0, 255).astype(np.uint8), "RGB")


def build_wet_asphalt():
    S = 1024
    rng = np.random.default_rng(777)

    # Multi-scale aggregate tarmac grain (crisp fine stone pebbles + subtle asphalt patch variation)
    macro = tileable_fbm(S, [(4, 0.55), (8, 0.30), (16, 0.15)], seed=101)
    med = tileable_fbm(S, [(32, 0.5), (64, 0.35), (128, 0.15)], seed=202)
    fine = rng.normal(0.5, 0.16, (S, S)).astype(np.float32)
    fine = np.clip(fine, 0.0, 1.0)
    speckle = (rng.random((S, S)) > 0.965).astype(np.float32) * 0.25  # tiny quartz aggregate glints

    # Longitudinal tire-wear tracks (2 subtle dark polished wheel tracks per tile width)
    u = np.linspace(0, 1, S, endpoint=False, dtype=np.float32)[None, :]
    tire_wear = (
        np.exp(-((u - 0.28) / 0.09) ** 2)
        + np.exp(-((u - 0.72) / 0.09) ** 2)
    ) * 0.65

    # Deep dark midnight charcoal tarmac albedo (reads as rich black-charcoal asphalt, NOT bright blue!)
    base_lum = 0.145 + (macro - 0.5) * 0.055 + (med - 0.5) * 0.045 + (fine - 0.5) * 0.055 + speckle * 0.12 - tire_wear * 0.025
    r = np.clip(base_lum * 0.94, 0.05, 0.38)
    g = np.clip(base_lum * 0.98, 0.05, 0.40)
    b = np.clip(base_lum * 1.08, 0.06, 0.46)

    # Subtle realistic hairline tar-sealer cracks (thin organic dark lines, NEVER cartoon outlines!)
    crack_img = Image.new("L", (S, S), 0)
    cd = ImageDraw.Draw(crack_img)
    for k in range(6):
        cx = int(rng.integers(0, S))
        cy = int(rng.integers(0, S))
        pts = [(cx, cy)]
        ang = rng.uniform(0, np.pi * 2)
        for _ in range(14):
            ang += rng.uniform(-0.55, 0.55)
            cx += int(np.cos(ang) * rng.uniform(14, 34))
            cy += int(np.sin(ang) * rng.uniform(14, 34))
            pts.append((cx, cy))
        for ox in (-S, 0, S):
            for oy in (-S, 0, S):
                shifted = [(px + ox, py + oy) for px, py in pts]
                cd.line(shifted, fill=200, width=2)
    crack_mask = np.asarray(crack_img.filter(ImageFilter.GaussianBlur(0.8)), dtype=np.float32) / 255.0

    # Tar seal is slightly darker & glossier than surrounding aggregate
    r *= (1.0 - crack_mask * 0.45)
    g *= (1.0 - crack_mask * 0.45)
    b *= (1.0 - crack_mask * 0.42)

    # Organic smooth puddles (ZERO hard edges!): 72% damp charcoal tarmac (rough 0.58-0.84), 28% glossy wet pools (rough 0.08-0.22)
    puddle_field = tileable_fbm(S, [(2, 0.50), (4, 0.32), (8, 0.18)], seed=303)
    # Bias wetness slightly into tire ruts & organic low spots
    wet_signal = puddle_field + tire_wear * 0.14 - 0.56
    # Very smooth feathered transition (zero hard ring edges!)
    puddle_mask = np.clip((wet_signal + 0.10) / 0.24, 0.0, 1.0)
    puddle_mask = puddle_mask * puddle_mask * (3.0 - 2.0 * puddle_mask)

    # Wet puddles darken the underlying porous asphalt realistically (real physics!)
    wet_darken = 1.0 - puddle_mask * 0.34
    alb_rgb = np.stack([r * wet_darken, g * wet_darken, b * wet_darken], axis=-1)
    alb_img = Image.fromarray(np.clip(alb_rgb * 255.0, 0, 255).astype(np.uint8), "RGB")

    # Roughness map: dry/damp aggregate = 0.62..0.86, wet puddle core = 0.07..0.18, tar cracks = 0.26
    rough = 0.72 + (med - 0.5) * 0.16 + (fine - 0.5) * 0.12 - tire_wear * 0.10
    rough = rough * (1.0 - puddle_mask) + (0.09 + (fine - 0.5) * 0.04) * puddle_mask
    rough = rough * (1.0 - crack_mask * 0.6) + 0.24 * (crack_mask * 0.6)
    rough = np.clip(rough, 0.06, 0.92)
    rough_img = Image.fromarray((rough * 255.0).astype(np.uint8), "L").convert("RGB")

    # Normal map: crisp fine tarmac stone grain flattened smoothly inside standing water puddles!
    height = (med * 0.45 + fine * 0.55) * (1.0 - puddle_mask * 0.88) - crack_mask * 0.18
    norm_img = height_to_normal(height, strength=2.6)

    alb_img.save(TEX_DIR / "asphalt_diff.jpg", quality=92, subsampling=0)
    rough_img.save(TEX_DIR / "asphalt_rough.jpg", quality=90, subsampling=0)
    norm_img.save(TEX_DIR / "asphalt_norm.jpg", quality=92, subsampling=0)
    print("WROTE: asphalt_diff.jpg, asphalt_rough.jpg, asphalt_norm.jpg (1024x1024)")


def build_granite_sidewalk():
    """Detailed midnight Shanghai/Tokyo granite sidewalk paving tiles + subtle joints + damp stone grain."""
    S = 1024
    rng = np.random.default_rng(909)
    grain = tileable_fbm(S, [(8, 0.35), (24, 0.35), (64, 0.30)], seed=404)
    fine = rng.normal(0.0, 0.035, (S, S)).astype(np.float32)

    # 8x8 staggered granite flagstones (each tile 128x128px)
    cols, rows = 8, 8
    tw, th = S // cols, S // rows
    base = np.zeros((S, S), dtype=np.float32)
    height = np.ones((S, S), dtype=np.float32) * 0.72

    for r in range(rows):
        row_shift = (tw // 2) if (r % 2 == 1) else 0
        for c in range(cols + 1):
            x0 = (c * tw - row_shift)
            y0 = r * th
            # Per-slab subtle granite tone variation
            tone = 0.26 + rng.uniform(-0.045, 0.045)
            for yy in range(max(0, y0), min(S, y0 + th)):
                for xx_raw in range(x0, x0 + tw):
                    xx = xx_raw % S
                    lx = xx_raw - x0
                    ly = yy - y0
                    # Crisp recessed mortar joint & bevel around every flagstone
                    if lx < 3 or ly < 3 or lx >= tw - 2 or ly >= th - 2:
                        base[yy, xx] = 0.10
                        height[yy, xx] = 0.15
                    elif lx < 6 or ly < 6 or lx >= tw - 5 or ly >= th - 5:
                        base[yy, xx] = tone * 0.86
                        height[yy, xx] = 0.58
                    else:
                        base[yy, xx] = tone

    # Add realistic granite micro-grain & subtle damp patches
    damp = tileable_fbm(S, [(3, 0.6), (6, 0.4)], seed=505)
    damp_mask = np.clip((damp - 0.48) * 2.2, 0.0, 0.5)
    lum = np.clip((base + (grain - 0.5) * 0.08 + fine) * (1.0 - damp_mask * 0.30), 0.05, 0.55)
    rgb = np.stack([lum * 0.92, lum * 0.98, lum * 1.10], axis=-1)
    alb_img = Image.fromarray(np.clip(rgb * 255.0, 0, 255).astype(np.uint8), "RGB")

    # Add subtle recessed cast-iron storm drain cover in 1 corner tile for urban realism
    d = ImageDraw.Draw(alb_img)
    dx, dy = 48, 48
    d.rectangle([dx, dy, dx + 52, dy + 52], fill=(22, 26, 34), outline=(44, 52, 66), width=2)
    for gx in range(dx + 6, dx + 48, 7):
        d.line([(gx, dy + 5), (gx, dy + 47)], fill=(10, 12, 16), width=3)

    h_full = np.clip(height + (grain - 0.5) * 0.12 + fine * 0.6, 0.0, 1.0)
    norm_img = height_to_normal(h_full, strength=3.4)

    alb_img.save(TEX_DIR / "paving_diff.jpg", quality=92, subsampling=0)
    norm_img.save(TEX_DIR / "paving_norm.jpg", quality=90, subsampling=0)
    print("WROTE: paving_diff.jpg, paving_norm.jpg (1024x1024)")


if __name__ == "__main__":
    build_wet_asphalt()
    build_granite_sidewalk()
