"""
Phase 2 Texture Generator for NO ESCAPE: HEAT ∞
Generates:
  1. public/textures/room_interiors.jpg (1024x1024, 4x4 atlas of 16 1-point-perspective
     cyberpunk 3D room interiors for Spider-Man-style ray-box Interior Mapping)
  2. public/textures/tunnel_concrete_diff.jpg (1024x1024 seamless Shutokou concrete wall
     panels with expansion joints, reflective tile wainscoting, hazard stripes & grime)
  3. public/textures/tunnel_concrete_norm.jpg (1024x1024 matching normal map)
"""

import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PUB_TEX = ROOT / "public" / "textures"
PUB_TEX.mkdir(parents=True, exist_ok=True)


def tileable_noise(size: int, freq: int, seed: int) -> np.ndarray:
    rng = np.random.default_rng(seed)
    grid = rng.random((freq, freq), dtype=np.float32)
    coords = np.linspace(0, freq, size, endpoint=False, dtype=np.float32)
    x0 = np.floor(coords).astype(np.int32) % freq
    x1 = (x0 + 1) % freq
    fx = coords - np.floor(coords)
    u = fx * fx * (3.0 - 2.0 * fx)
    g00 = grid[x0[:, None], x0[None, :]]
    g10 = grid[x0[:, None], x1[None, :]]
    g01 = grid[x1[:, None], x0[None, :]]
    g11 = grid[x1[:, None], x1[None, :]]
    top = g00 * (1.0 - u[None, :]) + g10 * u[None, :]
    bot = g01 * (1.0 - u[None, :]) + g11 * u[None, :]
    return top * (1.0 - u[:, None]) + bot * u[:, None]


def tileable_fbm(size: int, base_freq: int, octaves: int, seed: int) -> np.ndarray:
    acc = np.zeros((size, size), dtype=np.float32)
    amp = 1.0
    norm = 0.0
    for i in range(octaves):
        acc += tileable_noise(size, base_freq * (2 ** i), seed + i * 37) * amp
        norm += amp
        amp *= 0.5
    return acc / norm


def build_room_interior_atlas():
    """
    Creates a 1024x1024 4x4 atlas (256x256 per room) formatted for exact 1-point
    perspective Interior Mapping:
      - Inner square [0.25..0.75, 0.25..0.75] = Back wall
      - Top trapezoid    [y < 0.25]           = Ceiling (LED strip panels & beams)
      - Bottom trapezoid [y > 0.75]           = Floor (glossy dark tile + bounced light)
      - Left trapezoid   [x < 0.25]           = Left wall (shelves, art, pillars)
      - Right trapezoid  [x > 0.75]           = Right wall (monitors, cabinets, doors)
    """
    S = 1024
    CELL = 256
    img = Image.new("RGB", (S, S), (12, 16, 26))
    draw = ImageDraw.Draw(img)

    # 16 varied room themes (4 corporate cyan, 4 cyber magenta/violet, 4 warm penthouse/bar, 4 high-tech server/lab)
    themes = [
        # (wall_back, wall_side, ceil_col, floor_col, light_col, accent_col, style)
        ((34, 52, 76),  (24, 38, 58),  (48, 66, 92),  (18, 26, 40),  (195, 240, 255), (0, 225, 255),  "office"),
        ((38, 48, 72),  (26, 35, 54),  (54, 66, 90),  (20, 28, 42),  (210, 232, 255), (64, 170, 255), "office"),
        ((46, 32, 62),  (32, 22, 46),  (62, 40, 78),  (22, 14, 34),  (255, 168, 242), (255, 52, 208), "lounge"),
        ((58, 44, 34),  (42, 32, 24),  (74, 58, 44),  (26, 18, 14),  (255, 224, 168), (255, 155, 58), "loft"),

        ((24, 44, 58),  (16, 32, 44),  (36, 58, 72),  (14, 24, 34),  (155, 250, 255), (0, 245, 210),  "server"),
        ((52, 30, 56),  (36, 20, 40),  (68, 38, 72),  (24, 14, 28),  (255, 145, 225), (175, 76, 255), "studio"),
        ((32, 46, 70),  (22, 34, 52),  (46, 62, 88),  (16, 24, 38),  (190, 228, 255), (0, 210, 255),  "office"),
        ((62, 46, 36),  (44, 32, 24),  (80, 62, 46),  (28, 20, 14),  (255, 216, 154), (255, 128, 56), "bar"),

        ((28, 38, 66),  (18, 26, 48),  (42, 54, 86),  (14, 20, 36),  (175, 212, 255), (96, 130, 255), "server"),
        ((58, 34, 68),  (40, 22, 48),  (74, 42, 86),  (26, 16, 34),  (245, 170, 255), (255, 62, 186), "lounge"),
        ((36, 54, 74),  (24, 40, 56),  (50, 72, 94),  (18, 28, 40),  (200, 244, 255), (36, 232, 255), "office"),
        ((54, 40, 32),  (38, 28, 22),  (68, 52, 40),  (24, 18, 14),  (255, 220, 162), (255, 178, 68), "loft"),

        ((48, 24, 36),  (34, 16, 26),  (60, 30, 44),  (20, 10, 16),  (255, 138, 162), (255, 42, 82),  "server"),
        ((30, 48, 68),  (20, 34, 50),  (44, 64, 86),  (16, 24, 36),  (185, 236, 255), (0, 225, 255),  "studio"),
        ((46, 34, 66),  (32, 24, 48),  (62, 46, 84),  (20, 16, 32),  (228, 178, 255), (156, 86, 255), "bar"),
        ((56, 46, 38),  (40, 32, 26),  (72, 60, 48),  (24, 20, 16),  (255, 230, 182), (255, 145, 72), "loft"),
    ]

    for idx, (w_back, w_side, c_col, f_col, l_col, acc, style) in enumerate(themes):
        gx = (idx % 4) * CELL
        gy = (idx // 4) * CELL
        rng = np.random.default_rng(700 + idx * 53)

        # Back wall inner box [64..192, 64..192]
        x0, y0 = gx, gy
        x1, y1 = gx + CELL, gy + CELL
        bx0, by0 = gx + 64, gy + 64
        bx1, by1 = gx + 192, gy + 192

        # 4 trapezoids (ceiling, floor, left wall, right wall)
        draw.polygon([(x0, y0), (x1, y0), (bx1, by0), (bx0, by0)], fill=c_col)
        draw.polygon([(x0, y1), (x1, y1), (bx1, by1), (bx0, by1)], fill=f_col)
        draw.polygon([(x0, y0), (bx0, by0), (bx0, by1), (x0, y1)], fill=w_side)
        draw.polygon([(x1, y0), (x1, y1), (bx1, by1), (bx1, by0)], fill=w_side)
        draw.rectangle([bx0, by0, bx1, by1], fill=w_back)

        # Ceiling recessed LED light panels (strong realistic overhead ceiling fixture!)
        for strip_i in range(2):
            t0 = 0.22 + strip_i * 0.38
            t1 = t0 + 0.20
            sy0 = int(y0 + t0 * 64)
            sy1 = int(y0 + t1 * 64)
            inset0 = int(t0 * 64) + 18
            inset1 = int(t1 * 64) + 18
            draw.polygon([
                (x0 + inset0, sy0), (x1 - inset0, sy0),
                (x1 - inset1, sy1), (x0 + inset1, sy1),
            ], fill=l_col)

        # Floor glossy light bounce directly under ceiling strips
        bounce = tuple(min(255, int(f_col[c] * 0.55 + l_col[c] * 0.45)) for c in range(3))
        draw.polygon([
            (bx0 + 18, by1 + 4), (bx1 - 18, by1 + 4),
            (x1 - 48, y1 - 8), (x0 + 48, y1 - 8),
        ], fill=bounce)

        # Corner AO lines separating ceiling/walls/floor for unmistakable 3D box depth!
        ao = (10, 12, 20)
        draw.line([(x0, y0), (bx0, by0)], fill=ao, width=3)
        draw.line([(x1, y0), (bx1, by0)], fill=ao, width=3)
        draw.line([(x0, y1), (bx0, by1)], fill=ao, width=3)
        draw.line([(x1, y1), (bx1, by1)], fill=ao, width=3)
        draw.rectangle([bx0, by0, bx1, by1], outline=ao, width=3)

        # Furnish the back wall according to room style
        dark_furn = (14, 18, 28)
        mid_furn = (26, 34, 48)
        if style == "office":
            # Desk silhouette + dual glowing cyan monitors + wall shelving
            draw.rectangle([bx0 + 10, by1 - 36, bx1 - 10, by1 - 2], fill=dark_furn)
            for mx in [bx0 + 22, bx0 + 58, bx0 + 92]:
                draw.rectangle([mx, by1 - 56, mx + 22, by1 - 38], fill=acc)
                draw.rectangle([mx + 2, by1 - 54, mx + 20, by1 - 40], fill=l_col)
            # Back wall whiteboard / glass partition
            draw.rectangle([bx0 + 16, by0 + 16, bx1 - 16, by0 + 54], fill=mid_furn, outline=acc, width=2)
        elif style == "server":
            # Tall dark server racks with glowing cyan/red status LEDs
            for rx in range(bx0 + 10, bx1 - 18, 28):
                draw.rectangle([rx, by0 + 14, rx + 22, by1 - 2], fill=dark_furn, outline=(36, 46, 62), width=1)
                for ly in range(by0 + 22, by1 - 10, 10):
                    col_led = acc if rng.random() > 0.25 else l_col
                    draw.rectangle([rx + 4, ly, rx + 18, ly + 3], fill=col_led)
        elif style in ("lounge", "bar"):
            # Neon wall bar sign + dark booth / bar counter + glowing bottle shelves
            draw.rectangle([bx0 + 18, by0 + 18, bx1 - 18, by0 + 42], fill=acc)
            draw.rectangle([bx0 + 24, by0 + 23, bx1 - 24, by0 + 37], fill=l_col)
            draw.rectangle([bx0 + 8, by1 - 40, bx1 - 8, by1 - 2], fill=dark_furn)
            draw.line([(bx0 + 8, by1 - 40), (bx1 - 8, by1 - 40)], fill=acc, width=3)
        elif style == "studio":
            # Large holographic display wall + studio desk
            draw.rectangle([bx0 + 16, by0 + 16, bx1 - 16, by1 - 42], fill=(18, 24, 40), outline=acc, width=3)
            draw.line([(bx0 + 24, by0 + 46), (bx1 - 24, by0 + 46)], fill=acc, width=3)
            draw.line([(bx0 + 24, by0 + 62), (bx1 - 48, by0 + 62)], fill=l_col, width=2)
            draw.rectangle([bx0 + 12, by1 - 32, bx1 - 12, by1 - 2], fill=dark_furn)
        else:  # loft
            # Warm apartment bookcase, framed glowing wall art, sofa silhouette, floor lamp
            draw.rectangle([bx0 + 18, by0 + 20, bx0 + 72, by0 + 60], fill=mid_furn, outline=acc, width=2)
            draw.rectangle([bx0 + 82, by0 + 16, bx1 - 14, by1 - 4], fill=dark_furn)
            for sy in range(by0 + 28, by1 - 12, 16):
                draw.line([(bx0 + 84, sy), (bx1 - 16, sy)], fill=acc, width=2)
            draw.rectangle([bx0 + 10, by1 - 34, bx0 + 76, by1 - 2], fill=mid_furn)

        # Side wall architectural details (doorframes, pillars, glowing wall sconces)
        draw.polygon([
            (x0 + 18, y0 + 46), (bx0 - 10, by0 + 22),
            (bx0 - 10, by1 - 8), (x0 + 18, y1 - 26),
        ], fill=dark_furn)
        draw.line([(x0 + 28, y0 + 78), (bx0 - 14, by0 + 48)], fill=acc, width=3)
        draw.polygon([
            (bx1 + 10, by0 + 24), (x1 - 18, y0 + 50),
            (x1 - 18, y1 - 28), (bx1 + 10, by1 - 8),
        ], fill=mid_furn)
        draw.line([(bx1 + 14, by0 + 52), (x1 - 28, y0 + 84)], fill=l_col, width=2)

    img = img.filter(ImageFilter.GaussianBlur(radius=0.45))
    out = PUB_TEX / "room_interiors.jpg"
    img.save(out, quality=92, subsampling=0)
    print("WROTE_ROOM_INTERIORS:", out)


def build_shutokou_tunnel_concrete():
    """
    Creates seamless 1024x1024 Shutokou-style concrete tunnel wall diffuse & normal maps:
      - Upper grime-weathered poured concrete panels with expansion seams & bolt dimples
      - Lower tiled reflective wainscoting + amber/dark safety hazard trim strip
      - Exhaust soot & vertical water-seepage staining
    """
    S = 1024
    fine = tileable_fbm(S, 24, 4, seed=811)
    med = tileable_fbm(S, 6, 3, seed=822)
    streak = tileable_fbm(S, 16, 3, seed=833)

    # Vertical seepage grime streaks (stretch vertically)
    streak_v = np.mean(streak.reshape(S // 4, 4, S), axis=1)
    streak_v = np.repeat(streak_v, 4, axis=0)

    ys = np.linspace(0, 1, S, endpoint=False)[:, None]
    xs = np.linspace(0, 1, S, endpoint=False)[None, :]

    # Concrete panel grid (4 horizontal panels x 2 upper rows + lower tiled wainscoting)
    seam_x = np.minimum(np.mod(xs * 4.0, 1.0), 1.0 - np.mod(xs * 4.0, 1.0))
    seam_y = np.minimum(np.mod(ys * 4.0, 1.0), 1.0 - np.mod(ys * 4.0, 1.0))
    grooves = (np.clip((0.014 - seam_x) / 0.014, 0.0, 1.0) +
               np.clip((0.014 - seam_y) / 0.014, 0.0, 1.0))
    grooves = np.clip(grooves, 0.0, 1.0)

    # Lower ceramic tile zone (bottom 38% of wall: y in 0.62..1.0)
    tile_zone = (ys > 0.62).astype(np.float32)
    tile_gx = np.minimum(np.mod(xs * 16.0, 1.0), 1.0 - np.mod(xs * 16.0, 1.0))
    tile_gy = np.minimum(np.mod(ys * 16.0, 1.0), 1.0 - np.mod(ys * 16.0, 1.0))
    tile_grout = np.clip(
        (np.clip((0.04 - tile_gx) / 0.04, 0.0, 1.0) + np.clip((0.04 - tile_gy) / 0.04, 0.0, 1.0)),
        0.0, 1.0
    ) * tile_zone

    # Soot darkening near ceiling (top 22%) and road splash near base (bottom 14%)
    soot = np.clip((0.24 - ys) / 0.24, 0.0, 1.0) * 0.42 + np.clip((ys - 0.86) / 0.14, 0.0, 1.0) * 0.48

    # Base concrete luminance
    conc = 0.24 + fine * 0.10 + med * 0.08 - streak_v * 0.09 - grooves * 0.14 - soot * 0.16
    tile = 0.34 + fine * 0.05 - tile_grout * 0.16 - soot * 0.20
    lum = conc * (1.0 - tile_zone) + tile * tile_zone

    r = lum * 0.90
    g = lum * 0.95
    b = lum * 1.06

    # Shutokou safety reflector band at y in 0.585..0.620 (amber/slate striped trim!)
    band = ((ys >= 0.585) & (ys <= 0.620)).astype(np.float32)
    diag = (np.mod(xs * 18.0 + ys * 6.0, 1.0) < 0.5).astype(np.float32)
    r = r * (1.0 - band) + band * (0.78 * diag + 0.12 * (1.0 - diag))
    g = g * (1.0 - band) + band * (0.50 * diag + 0.14 * (1.0 - diag))
    b = b * (1.0 - band) + band * (0.14 * diag + 0.18 * (1.0 - diag))

    diff = np.stack([r, g, b], axis=-1)
    diff = np.clip(diff * 255.0, 6, 245).astype(np.uint8)
    out_diff = PUB_TEX / "tunnel_concrete_diff.jpg"
    Image.fromarray(diff, "RGB").save(out_diff, quality=92, subsampling=0)

    # Matching normal map (concrete grain + expansion grooves + lower ceramic tile grout)
    h = fine * 0.45 + med * 0.25 - grooves * 0.95 - tile_grout * 0.65 - band * 0.25
    dx = (np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)) * 2.2
    dy = (np.roll(h, -1, axis=0) - np.roll(h, 1, axis=0)) * 2.2
    nx = -dx
    ny = -dy
    nz = np.ones_like(nx)
    inv = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz)
    norm_rgb = np.stack([(nx * inv * 0.5 + 0.5), (ny * inv * 0.5 + 0.5), (nz * inv * 0.5 + 0.5)], axis=-1)
    norm_rgb = np.clip(norm_rgb * 255.0, 0, 255).astype(np.uint8)
    out_norm = PUB_TEX / "tunnel_concrete_norm.jpg"
    Image.fromarray(norm_rgb, "RGB").save(out_norm, quality=92, subsampling=0)
    print("WROTE_TUNNEL_CONCRETE:", out_diff, out_norm)


if __name__ == "__main__":
    build_room_interior_atlas()
    build_shutokou_tunnel_concrete()
