"""
Generates public/textures/police_livery.jpg (1024x1024) — high-contrast automotive
police striping, unit stencils, panel seams & hazard chevrons UV-mapped onto the
upgraded Blender police fleet so every tier looks unmistakably distinct at night!
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "textures" / "police_livery.jpg"
OUT.parent.mkdir(parents=True, exist_ok=True)


def load_font(size: int):
    for p in [
        r"C:\Windows\Fonts\bahnschrift.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
    ]:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def draw_panel(img: Image.Image, row: int, base_rgb, stripe_rgb, accent_rgb, label: str, sub: str, chevrons=False, panda=False):
    # Each row is 1024 x 170 (6 rows total in 1024x1024)
    y0 = row * 170
    y1 = y0 + 170
    d = ImageDraw.Draw(img)
    d.rectangle([0, y0, 1024, y1], fill=base_rgb)

    if panda:
        # Classic low-level Black-and-White Beat Cruiser panda doors!
        d.rectangle([0, y0, 290, y1], fill=(24, 28, 38))
        d.rectangle([734, y0, 1024, y1], fill=(24, 28, 38))
        d.rectangle([290, y0, 734, y1], fill=(238, 244, 252))

    # Crisp horizontal racing/patrol livery band
    d.rectangle([0, y0 + 62, 1024, y0 + 114], fill=stripe_rgb)
    d.rectangle([0, y0 + 56, 1024, y0 + 62], fill=accent_rgb)
    d.rectangle([0, y0 + 114, 1024, y0 + 120], fill=accent_rgb)

    # Diagonal hazard chevrons on nose/rear quarters for heavy/tactical units
    if chevrons:
        for sx in list(range(0, 210, 26)) + list(range(814, 1024, 26)):
            d.polygon([
                (sx, y0 + 62), (sx + 14, y0 + 62),
                (sx + 34, y0 + 114), (sx + 20, y0 + 114),
            ], fill=accent_rgb)

    # Subtle door & hood panel seam lines for crisp close-up automotive realism
    seam = (18, 22, 32)
    for px in [288, 512, 736]:
        d.line([(px, y0 + 8), (px, y1 - 8)], fill=seam, width=3)
    d.line([(0, y0 + 150), (1024, y0 + 150)], fill=(20, 24, 34), width=4)

    # High-contrast readable unit stencil
    f_big = load_font(38)
    f_sm = load_font(20)
    txt_col = (248, 252, 255) if sum(stripe_rgb) < 420 else (16, 22, 34)
    d.text((512, y0 + 88), label, fill=txt_col, font=f_big, anchor="mm")
    d.text((512, y0 + 134), sub, fill=accent_rgb, font=f_sm, anchor="mm")


def main():
    img = Image.new("RGB", (1024, 1024), (20, 24, 34))
    # Row 0: SEDAN (Low-level Beat Patrol Panda Cruiser)
    draw_panel(img, 0, (236, 242, 250), (26, 56, 128), (90, 175, 255), "POLICE  911", "METRO PATROL UNIT", panda=True)
    # Row 1: INTERCEPTOR (Smart High-Speed Pursuit Coupe)
    draw_panel(img, 1, (198, 210, 228), (185, 24, 48), (0, 232, 255), "INTERCEPTOR", "RAPID RESPONSE // AI-PURSUIT", chevrons=True)
    # Row 2: SUV (Heavy Armored Tactical SWAT Enforcer)
    draw_panel(img, 2, (48, 66, 98), (22, 34, 58), (0, 210, 255), "S.W.A.T.", "HEAVY TACTICAL ENFORCER", chevrons=True)
    # Row 3: SUPER (Elite Cyber Apex Hyper-Interceptor)
    draw_panel(img, 3, (34, 38, 56), (20, 22, 34), (255, 206, 58), "APEX  ZERO", "ELITE HYPER-INTERCEPTOR", chevrons=True)
    # Row 4: TRUCK (Juggernaut 6x6 Armored Rhino Rig)
    draw_panel(img, 4, (64, 74, 88), (34, 40, 48), (255, 162, 28), "RHINO  6x6", "ARMORED BREACH UNIT", chevrons=True)
    # Row 5: BIKE (Agile Cyber Patrol Superbike)
    draw_panel(img, 5, (238, 244, 255), (20, 92, 210), (0, 238, 255), "MOTO UNIT", "HIGH-SPEED SCOUT")

    img.save(OUT, quality=94, subsampling=0)
    print("WROTE_POLICE_LIVERY:", OUT)


if __name__ == "__main__":
    main()
