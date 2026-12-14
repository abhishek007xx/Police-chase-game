"""
Phase 8 Cyberpunk Mega-Poster Atlas Packer (2048x2048 x 2 atlases -> 2 batched draw calls for 160+ posters!)
Outputs:
  - public/textures/posters/poster_atlas_wide.jpg  (2 cols x 3 rows = 6 wide 16:9 / Shibuya corner mega-posters)
  - public/textures/posters/poster_atlas_tall.jpg  (4 cols x 1 row  = 4 towering multi-story vertical banners)
"""

import glob
import os
from PIL import Image, ImageDraw, ImageFont

BRAIN = r"C:\Users\mrabh\.gemini\antigravity\brain\b29bde27-6873-44ca-922c-65f87e244aaa"
HOLO_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "textures", "holograms"))
OUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "textures", "posters"))


def find_latest(prefix):
    hits = sorted(glob.glob(os.path.join(BRAIN, f"{prefix}_*.jpg")))
    if not hits:
        raise FileNotFoundError(f"Missing generated image for {prefix}")
    return hits[-1]


def fit_contain(im, w, h, bg=(6, 9, 20)):
    """Fit full poster inside (w, h) with ZERO text/edge cropping, matching dark LED bezel."""
    sw, sh = im.size
    scale = min(w / sw, h / sh)
    nw, nh = int(round(sw * scale)), int(round(sh * scale))
    r = im.resize((nw, nh), Image.Resampling.LANCZOS)
    out = Image.new("RGB", (w, h), bg)
    out.paste(r, ((w - nw) // 2, (h - nh) // 2))
    return out


def load_font(size, bold=True):
    candidates = [
        r"C:\Windows\Fonts\bahnschrift.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def draw_zero_g_drink_poster(w, h):
    """Vivid cyan/magenta/gold cyber energy drink commercial LED poster."""
    im = Image.new("RGB", (w, h), (7, 10, 26))
    d = ImageDraw.Draw(im)
    # Rich electric gradient & diagonal graphic slashes
    for y in range(h):
        t = y / h
        r = int(10 + 38 * t)
        g = int(14 + 28 * (1 - t))
        b = int(34 + 62 * (1 - abs(t - 0.5) * 1.4))
        d.line([(0, y), (w, y)], fill=(r, g, b))
    # Bold geometric diagonal neon beams
    d.polygon([(0, h), (int(w * 0.36), 0), (int(w * 0.54), 0), (int(w * 0.18), h)], fill=(255, 32, 184))
    d.polygon([(int(w * 0.42), h), (int(w * 0.78), 0), (int(w * 0.85), 0), (int(w * 0.49), h)], fill=(0, 224, 255))
    # Dark inner glass overlay panel for razor-sharp contrast
    d.rounded_rectangle([38, 38, w - 38, h - 38], radius=18, fill=(8, 12, 28), outline=(0, 240, 255), width=5)
    # Stylized glowing cyber-can silhouette on right
    cx, cy = int(w * 0.78), int(h * 0.50)
    d.rounded_rectangle([cx - 88, cy - 190, cx + 88, cy + 190], radius=28, fill=(18, 28, 56), outline=(0, 244, 255), width=6)
    d.rectangle([cx - 82, cy - 55, cx + 82, cy + 55], fill=(255, 40, 195))
    d.polygon([(cx - 10, cy - 125), (cx + 38, cy - 18), (cx + 6, cy - 18), (cx + 22, cy + 115), (cx - 38, cy + 8), (cx - 6, cy + 8)], fill=(255, 232, 72))
    # Bold typography on left
    f_kicker = load_font(34)
    f_big = load_font(108)
    f_sub = load_font(48)
    d.text((78, 78), "HYPER-TONIC // SERIES 09", fill=(0, 240, 255), font=f_kicker)
    d.text((74, 140), "ZERO-G", fill=(255, 255, 255), font=f_big)
    d.text((74, 258), "CYBER COLA", fill=(255, 68, 212), font=f_big)
    d.rectangle([78, 398, 540, 412], fill=(255, 212, 54))
    d.text((78, 434), "OVERDRIVE ENERGY  ·  2099", fill=(210, 242, 255), font=f_sub)
    # Tech barcode stripes
    for i in range(28):
        bx = 78 + i * 16
        bw = 4 if i % 3 else 10
        d.rectangle([bx, h - 110, bx + bw, h - 66], fill=(0, 230, 255) if i % 4 else (255, 52, 200))
    return im


def draw_lockdown_warning_poster(w, h):
    """Intimidating District F Crimson Lockdown Containment Mega-Poster."""
    im = Image.new("RGB", (w, h), (16, 4, 8))
    d = ImageDraw.Draw(im)
    # Diagonal crimson/black hazard chevron stripes top & bottom
    for sx in range(-h, w + h, 72):
        d.polygon([(sx, 0), (sx + 36, 0), (sx - 28, 74), (sx - 64, 74)], fill=(235, 28, 48))
        d.polygon([(sx, h - 74), (sx + 36, h - 74), (sx - 28, h), (sx - 64, h)], fill=(235, 28, 48))
    d.rectangle([32, 92, w - 32, h - 92], fill=(22, 6, 12), outline=(255, 36, 62), width=6)
    # Giant warning triangle icon on left
    tx, ty = 210, h // 2
    d.polygon([(tx, ty - 140), (tx + 148, ty + 120), (tx - 148, ty + 120)], outline=(255, 42, 66), width=14)
    d.rectangle([tx - 14, ty - 62, tx + 14, ty + 38], fill=(255, 58, 78))
    d.ellipse([tx - 16, ty + 62, tx + 16, ty + 94], fill=(255, 58, 78))
    # Bold authoritarian typography
    f_top = load_font(40)
    f_big = load_font(104)
    f_sub = load_font(44)
    d.text((400, 126), "MUNICIPAL DEFENSE AUTHORITY", fill=(255, 118, 132), font=f_top)
    d.text((396, 186), "LOCKDOWN", fill=(255, 255, 255), font=f_big)
    d.text((396, 304), "SECTOR 09", fill=(255, 42, 68), font=f_big)
    d.text((396, 444), "RESTRICTED ACCESS · LETHAL FORCE", fill=(255, 200, 120), font=load_font(33))
    return im


def draw_nightlife_vertical_banner(w, h):
    """Tall warm-amber & hot-magenta Cyber-Nightlife / Club Shibuya-X skyscraper banner."""
    im = Image.new("RGB", (w, h), (16, 6, 24))
    d = ImageDraw.Draw(im)
    for y in range(h):
        t = y / h
        r = int(28 + 80 * (1 - abs(t - 0.5) * 1.5))
        g = int(8 + 26 * t)
        b = int(38 + 46 * (1 - t))
        d.line([(0, y), (w, y)], fill=(max(0, r), max(0, g), max(0, b)))
    d.rectangle([18, 18, w - 18, h - 18], outline=(255, 172, 48), width=6)
    d.rectangle([32, 32, w - 32, h - 32], outline=(255, 44, 204), width=3)
    # Glowing lantern/sun emblem top
    d.ellipse([w // 2 - 140, 100, w // 2 + 140, 380], fill=(255, 120, 32), outline=(255, 224, 110), width=8)
    for k in range(5):
        sy = 240 + k * 28
        d.rectangle([w // 2 - 145, sy, w // 2 + 145, sy + 10], fill=(24, 8, 30))
    f_hdr = load_font(62)
    f_mid = load_font(78)
    f_sub = load_font(42)
    d.text((58, 430), "SHIBUYA-X", fill=(255, 226, 128), font=f_hdr)
    d.text((58, 520), "MIDNIGHT", fill=(255, 62, 214), font=f_mid)
    d.text((58, 616), "LOUNGE", fill=(255, 255, 255), font=f_mid)
    # Neon equalizer bars
    for i in range(14):
        ey = 780 + i * 54
        ew = int((w - 110) * (0.35 + 0.65 * abs(((i * 37) % 100) / 100.0 - 0.5) * 2.0))
        col = (0, 240, 255) if i % 3 == 0 else (255, 48, 200) if i % 2 == 0 else (255, 180, 48)
        d.rectangle([55, ey, 55 + ew, ey + 28], fill=col)
    d.text((58, 1590), "OPEN 24 / 7", fill=(0, 244, 255), font=f_hdr)
    d.text((58, 1685), "ROOFTOP DECK LVL 88", fill=(255, 215, 160), font=load_font(36))
    d.text((58, 1775), "NO ESCAPE DISTRICT", fill=(255, 78, 218), font=f_sub)
    return im


def draw_cyber_girl_vertical_banner(w, h):
    """Tall stacked Cyber-Girl + Neon Samurai skyscraper LED banner."""
    im = Image.new("RGB", (w, h), (7, 10, 24))
    d = ImageDraw.Draw(im)
    girl = fit_contain(Image.open(os.path.join(HOLO_DIR, "holo_cyber_girl.jpg")).convert("RGB"), w - 36, 760, (7, 10, 24))
    sam  = fit_contain(Image.open(os.path.join(HOLO_DIR, "holo_neon_samurai.jpg")).convert("RGB"), w - 36, 760, (7, 10, 24))
    im.paste(girl, (18, 24))
    im.paste(sam,  (18, 1220))
    d.rectangle([18, 24, w - 18, h - 24], outline=(0, 240, 255), width=5)
    d.rectangle([18, 810, w - 18, 1190], fill=(10, 14, 34), outline=(255, 42, 205), width=5)
    f_big = load_font(76)
    f_sm  = load_font(44)
    d.text((48, 860), "NEO-2099", fill=(0, 244, 255), font=f_big)
    d.text((48, 965), "CYBERNETIC", fill=(255, 255, 255), font=f_sm)
    d.text((48, 1030), "EVOLUTION", fill=(255, 58, 214), font=f_sm)
    d.text((48, 1105), "KAZE BIO-SYSTEMS", fill=(160, 224, 255), font=load_font(34))
    return im


def main():
    os.makedirs(OUT_DIR, exist_ok=True)

    # ---- 1. WIDE MEGA-POSTER ATLAS (2048x2048 -> 2 cols x 3 rows, each 1024x682!) ----
    cw, ch = 1024, 682
    wide = Image.new("RGB", (2048, 2048), (6, 9, 20))
    slots_wide = [
        (0, 0, fit_contain(Image.open(find_latest("poster_midnight_gp")).convert("RGB"), cw, ch)),
        (1, 0, fit_contain(Image.open(find_latest("poster_synth_idol")).convert("RGB"), cw, ch)),
        (0, 1, fit_contain(Image.open(find_latest("poster_synapse_bionic")).convert("RGB"), cw, ch)),
        (1, 1, fit_contain(Image.open(os.path.join(HOLO_DIR, "holo_kaze_corp.jpg")).convert("RGB"), cw, ch)),
        (0, 2, draw_zero_g_drink_poster(cw, ch)),
        (1, 2, draw_lockdown_warning_poster(cw, ch)),
    ]
    for col, row, tile in slots_wide:
        wide.paste(tile, (col * cw, row * ch))
    wide_path = os.path.join(OUT_DIR, "poster_atlas_wide.jpg")
    wide.save(wide_path, "JPEG", quality=91, optimize=True)
    print(f"[OK] {wide_path} ({os.path.getsize(wide_path)/1024:.1f} KB)")

    # ---- 2. TALL VERTICAL BANNER ATLAS (2048x2048 -> 4 cols x 1 row, each 512x2048!) ----
    tw, th = 512, 2048
    tall = Image.new("RGB", (2048, 2048), (6, 9, 20))
    dragon_bg = Image.new("RGB", (tw, th), (10, 8, 28))
    dr = fit_contain(Image.open(os.path.join(HOLO_DIR, "holo_dragon_mural.jpg")).convert("RGB"), tw - 24, th - 24, (10, 8, 28))
    dragon_bg.paste(dr, (12, 12))
    ImageDraw.Draw(dragon_bg).rectangle([10, 10, tw - 10, th - 10], outline=(255, 42, 212), width=5)

    mecha_bg = Image.new("RGB", (tw, th), (8, 12, 26))
    mc = fit_contain(Image.open(find_latest("poster_mecha_vertical")).convert("RGB"), tw - 20, th - 48, (8, 12, 26))
    mecha_bg.paste(mc, (10, 24))
    ImageDraw.Draw(mecha_bg).rectangle([8, 16, tw - 8, th - 16], outline=(0, 238, 255), width=5)

    slots_tall = [
        mecha_bg,
        dragon_bg,
        draw_cyber_girl_vertical_banner(tw, th),
        draw_nightlife_vertical_banner(tw, th),
    ]
    for idx, tile in enumerate(slots_tall):
        tall.paste(tile, (idx * tw, 0))
    tall_path = os.path.join(OUT_DIR, "poster_atlas_tall.jpg")
    tall.save(tall_path, "JPEG", quality=91, optimize=True)
    print(f"[OK] {tall_path} ({os.path.getsize(tall_path)/1024:.1f} KB)")


if __name__ == "__main__":
    main()
