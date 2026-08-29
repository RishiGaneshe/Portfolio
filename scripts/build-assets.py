"""Generate optimised web assets for the portfolio.

Reads the two selected source photographs from images/ and emits:
  - src/assets/portrait-primary-{480,800}.webp  (hero, black tee / amber key light)
  - src/assets/portrait-suit-{400,687}.webp     (profile, navy suit headshot)
  - public/og.jpg                               (1200x630 social preview)

Run:  python scripts/build-assets.py
"""

import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "images")
ASSETS = os.path.join(ROOT, "src", "assets")
PUBLIC = os.path.join(ROOT, "public")

INK = (8, 8, 10)
TEXT = (237, 237, 239)
DIM = (161, 161, 168)
ACCENT = (228, 168, 83)

FONT_BOLD = "C:/Windows/Fonts/segoeuib.ttf"
FONT_SEMI = "C:/Windows/Fonts/seguisb.ttf"
FONT_REG = "C:/Windows/Fonts/segoeui.ttf"


def variants(src_name, out_stem, widths):
    src = Image.open(os.path.join(SRC, src_name)).convert("RGB")
    for w in widths:
        h = round(src.height * (w / src.width))
        im = src.resize((w, h), Image.LANCZOS)
        out = os.path.join(ASSETS, f"{out_stem}-{w}.webp")
        im.save(out, "WEBP", quality=82, method=6)
        print(f"{os.path.relpath(out, ROOT)}  {w}x{h}  {os.path.getsize(out) // 1024} KB")


def og_image():
    W, H = 1200, 630
    card = Image.new("RGB", (W, H), INK)
    draw = ImageDraw.Draw(card)

    # portrait, right third, cover-cropped to a 460x630 plate
    p = Image.open(os.path.join(SRC, "me-black-t-gpt_1.png")).convert("RGB")
    plate_w, plate_h = 460, H
    scale = max(plate_w / p.width, plate_h / p.height)
    p = p.resize((round(p.width * scale), round(p.height * scale)), Image.LANCZOS)
    left = (p.width - plate_w) // 2
    top = max(0, round(p.height * 0.02))
    p = p.crop((left, top, left + plate_w, top + plate_h))
    card.paste(p, (W - plate_w, 0))

    # feather the portrait into the ink background
    fade = Image.new("L", (170, H), 0)
    fd = ImageDraw.Draw(fade)
    for x in range(170):
        fd.line([(x, 0), (x, H)], fill=int(255 * (1 - x / 169) ** 1.4))
    card.paste(Image.new("RGB", (170, H), INK), (W - plate_w, 0), fade)

    f_name = ImageFont.truetype(FONT_BOLD, 78)
    f_role = ImageFont.truetype(FONT_SEMI, 27)
    f_line = ImageFont.truetype(FONT_REG, 25)

    draw.text((72, 150), "BACKEND ENGINEER", font=f_role, fill=ACCENT)
    draw.text((72, 205), "Abhishek", font=f_name, fill=TEXT)
    draw.text((72, 290), "Ganeshe", font=f_name, fill=TEXT)
    draw.line([(72, 412), (640, 412)], fill=(48, 48, 54), width=1)
    draw.text((72, 440), "Backend systems that stay correct", font=f_line, fill=DIM)
    draw.text((72, 474), "when things go wrong.", font=f_line, fill=DIM)
    draw.text(
        (72, 534),
        "Node.js  ·  PostgreSQL  ·  Redis  ·  AWS",
        font=ImageFont.truetype(FONT_SEMI, 22),
        fill=(138, 138, 147),
    )

    out = os.path.join(PUBLIC, "og.jpg")
    card.save(out, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"{os.path.relpath(out, ROOT)}  {W}x{H}  {os.path.getsize(out) // 1024} KB")


if __name__ == "__main__":
    os.makedirs(ASSETS, exist_ok=True)
    variants("me-black-t-gpt_1.png", "portrait-primary", (480, 800))
    variants("me-in-suit-gpt-2.png", "portrait-suit", (400, 687))
    og_image()
