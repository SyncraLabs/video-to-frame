"""Build all favicon/icon sizes from the chosen Gemini master PNG.

Master: logo-v3-violet.png — dark background with violet/magenta play dissolving into pixels.
We auto-crop the white padding, then resample to every size Next.js needs.
"""
from PIL import Image
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public"
SRC = ROOT / "logo-v3-violet.png"


def autocrop_to_icon(img: Image.Image) -> Image.Image:
    """Find the dark icon bounds inside a white-padded canvas, crop to a square."""
    rgb = img.convert("RGB")
    w, h = rgb.size
    px = rgb.load()

    # The icon is dark (~black). Any pixel that is clearly not near-white belongs to it.
    def is_icon(r, g, b):
        return (r + g + b) < 3 * 230

    left, right, top, bottom = w, 0, h, 0
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if is_icon(r, g, b):
                if x < left:
                    left = x
                if x > right:
                    right = x
                if y < top:
                    top = y
                if y > bottom:
                    bottom = y

    # Small inset to avoid clipping outer glow
    pad = max(2, (right - left) // 80)
    left = max(0, left - pad)
    top = max(0, top - pad)
    right = min(w - 1, right + pad)
    bottom = min(h - 1, bottom + pad)

    # Square it up
    bw = right - left
    bh = bottom - top
    side = max(bw, bh)
    cx = (left + right) // 2
    cy = (top + bottom) // 2
    half = side // 2
    l = max(0, cx - half)
    t = max(0, cy - half)
    r = min(w, l + side)
    b = min(h, t + side)
    return img.crop((l, t, r, b))


def save_png(img, size, path):
    img.resize((size, size), Image.LANCZOS).save(path, "PNG")
    print(f"  {path.name} ({size}x{size})")


def main():
    src = Image.open(SRC).convert("RGBA")
    icon = autocrop_to_icon(src)
    icon = icon.resize((1024, 1024), Image.LANCZOS)
    icon.save(OUT / "icon-1024.png", "PNG")
    print(f"master: icon-1024.png (cropped from {SRC.name})")

    save_png(icon, 512, OUT / "icon-512.png")
    save_png(icon, 192, OUT / "icon-192.png")
    save_png(icon, 180, OUT / "apple-touch-icon.png")
    save_png(icon, 32, OUT / "favicon-32x32.png")
    save_png(icon, 16, OUT / "favicon-16x16.png")

    ico_sizes = [(16, 16), (32, 32), (48, 48)]
    icon.save(OUT / "favicon.ico", format="ICO", sizes=ico_sizes)
    print(f"  favicon.ico (multi-size 16/32/48)")


if __name__ == "__main__":
    main()
