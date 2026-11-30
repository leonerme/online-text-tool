from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

PUBLIC_DIR = Path(__file__).resolve().parent.parent / "public"
PUBLIC_DIR.mkdir(parents=True, exist_ok=True)


def load_font(size: int, bold: bool = False):
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def draw_icon(size: int, filename: str):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Diagonal Slate -> Deep Teal gradient across rounded icon tile
    mask = Image.new("L", (size, size), 0)
    mask_draw = ImageDraw.Draw(mask)
    radius = max(4, int(size * 0.22))
    mask_draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)

    grad = Image.new("RGBA", (size, size))
    px = grad.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2 * max(1, size - 1))
            r = int(15 + (19 - 15) * t)
            g = int(23 + (78 - 23) * t)
            b = int(42 + (74 - 42) * t)
            px[x, y] = (r, g, b, 255)

    img.paste(grad, (0, 0), mask)
    draw = ImageDraw.Draw(img)

    font_big = load_font(int(size * 0.48), bold=True)
    font_small = load_font(int(size * 0.44), bold=True)
    draw.text((int(size * 0.17), int(size * 0.22)), "T", fill=(45, 212, 191, 255), font=font_big)
    draw.text((int(size * 0.50), int(size * 0.25)), "t", fill=(248, 250, 252, 255), font=font_small)

    dot_r = max(2, int(size * 0.07))
    cx, cy = int(size * 0.75), int(size * 0.28)
    draw.ellipse([cx - dot_r, cy - dot_r, cx + dot_r, cy + dot_r], fill=(129, 140, 248, 255))

    img.save(PUBLIC_DIR / filename, format="PNG")
    return img


def draw_ico(img_32):
    img_32.save(PUBLIC_DIR / "favicon.ico", format="ICO", sizes=[(32, 32), (16, 16)])


def draw_og_image():
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), (11, 17, 32))
    px = img.load()

    # Smooth Obsidian Slate gradient with subtle teal glow on top-right
    for y in range(h):
        for x in range(w):
            dx = (x - w * 0.85) / w
            dy = (y - h * 0.18) / h
            dist2 = dx * dx + dy * dy
            glow = max(0.0, 1.0 - dist2 * 2.4)
            r = int(11 + 10 * glow)
            g = int(18 + 64 * glow)
            b = int(32 + 66 * glow)
            px[x, y] = (r, g, b)

    draw = ImageDraw.Draw(img)

    # Outer border frame
    draw.rounded_rectangle([36, 36, w - 36, h - 36], radius=24, outline=(30, 48, 72), width=2)

    # Brand mark tile on top-left inside frame
    tile_x, tile_y, tile_s = 82, 86, 68
    draw.rounded_rectangle(
        [tile_x, tile_y, tile_x + tile_s, tile_y + tile_s],
        radius=16,
        fill=(19, 78, 74),
        outline=(45, 212, 191),
        width=2,
    )
    font_mark = load_font(34, bold=True)
    draw.text((tile_x + 12, tile_y + 14), "Tt", fill=(248, 250, 252), font=font_mark)

    font_brand = load_font(34, bold=True)
    font_domain = load_font(24, bold=True)
    draw.text((168, 92), "Online Text Tool", fill=(248, 250, 252), font=font_brand)
    draw.text((168, 134), "onlinetexttool.net", fill=(45, 212, 191), font=font_domain)

    # Headline
    font_h1 = load_font(56, bold=True)
    draw.text((82, 206), "Instant Case Converter &", fill=(248, 250, 252), font=font_h1)
    draw.text((82, 272), "115 Browser Text Utilities", fill=(45, 212, 191), font=font_h1)

    # Subtitle
    font_sub = load_font(27, bold=False)
    draw.text(
        (82, 366),
        "Sentence Case · Title Case (8 Guides) · JSON/YAML/Code Formatters",
        fill=(186, 200, 220),
        font=font_sub,
    )
    draw.text(
        (82, 408),
        "65+ Unicode Fonts · QR Codes · OCR · Diff Checker · 100% Client-Side",
        fill=(186, 200, 220),
        font=font_sub,
    )

    # Bottom category pills
    pills = ["Text Tools (36)", "Code & Data (37)", "Font Styles (32)", "Generators (10)"]
    font_pill = load_font(22, bold=True)
    px_cursor = 82
    py = 498
    for label in pills:
        bbox = draw.textbbox((0, 0), label, font=font_pill)
        tw = bbox[2] - bbox[0]
        pw = tw + 36
        draw.rounded_rectangle(
            [px_cursor, py, px_cursor + pw, py + 48],
            radius=24,
            fill=(17, 29, 50),
            outline=(45, 212, 191),
            width=1,
        )
        draw.text((px_cursor + 18, py + 11), label, fill=(226, 244, 242), font=font_pill)
        px_cursor += pw + 16

    img.save(PUBLIC_DIR / "og-image.png", format="PNG", optimize=True)


if __name__ == "__main__":
    fav32 = draw_icon(32, "favicon-32x32.png")
    draw_ico(fav32)
    draw_icon(180, "apple-touch-icon.png")
    draw_og_image()
    print("Generated favicon.ico, favicon-32x32.png, apple-touch-icon.png, and og-image.png cleanly.")
