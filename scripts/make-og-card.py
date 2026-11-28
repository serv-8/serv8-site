#!/usr/bin/env python3
# SPDX-FileCopyrightText: Copyright Logically Magic Inc. <hello@logicallymagic.com>
# SPDX-FileCopyrightText: Copyright Hamid Jahanzad <Hamid@Jahanzad.com>
# SPDX-FileCopyrightText: Copyright Contributors to the Serv8:Site
# SPDX-License-Identifier: Apache-2.0

"""Render the 1200x630 social card from the site's own logo and site.json.

Why this exists rather than the engine's `scripts/og-images.mjs`: that script
resolves `sharp` from the engine package's own node_modules, and the engine
installs as a git dependency with devDependencies omitted - so on a clean
checkout sharp is not there and the card cannot be regenerated. The card is the
og:image of the site, so it has to be rebuildable by whoever clones the repo.

The layout reproduces the family card exactly: deep-navy diagonal gradient, an
accent radial glow behind the mark, a glass panel with an accent hairline, the
mark centred in that panel, and the vertical's name and domain beneath.

Usage, from the site root: `python3 scripts/make-og-card.py`
"""

import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SITE = json.loads((ROOT / "site.json").read_text())
IMG = ROOT / "static" / "img"
LOGO = IMG / "serv8-logo.png"
OUT = IMG / "og-card.png"

W, H = 1200, 630

# Panel and mark placement, in card coordinates.
PANEL = (330, 88, 870, 468)  # x0, y0, x1, y1
PANEL_RADIUS = 28
MARK_BOX = (440, 300)  # the mark fits inside this, aspect preserved
MARK_CENTRE = (600, 278)

NAME_BASELINE = 545
DOMAIN_BASELINE = 590

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
FONT_NAME = FONT_DIR / "DejaVuSans-Bold.ttf"
FONT_DOMAIN = FONT_DIR / "DejaVuSans.ttf"


def hex_rgb(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return tuple(int(value[i : i + 2], 16) for i in (0, 2, 4))


def diagonal_gradient(top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    """Top-left to bottom-right gradient, as a tiny image scaled up.

    Scaling a 2x2 gradient through BILINEAR is what the SVG's linearGradient
    does with its two stops, and it costs one resize instead of a per-pixel
    loop over 756000 pixels.
    """
    seed = Image.new("RGB", (2, 2))
    seed.putpixel((0, 0), top)
    seed.putpixel((1, 1), bottom)
    seed.putpixel((1, 0), tuple(round((a + b) / 2) for a, b in zip(top, bottom)))
    seed.putpixel((0, 1), tuple(round((a + b) / 2) for a, b in zip(top, bottom)))
    return seed.resize((W, H), Image.BILINEAR)


def radial_glow(accent: tuple[int, int, int], strength: float = 0.28) -> tuple[Image.Image, Image.Image]:
    """A circular glow centred at (50%, 42%), radius 55% of the card WIDTH.

    The engine draws this as an SVG radialGradient with r="55%" in
    objectBoundingBox units, and those units resolve the radius against the
    width on BOTH axes - so the glow is a circle, not an ellipse matching the
    card's aspect. Reproducing it as an ellipse would make this card visibly
    different from the rest of the family.

    Rendered small and upscaled: the falloff is smooth, and the interpolation
    hides at this size.
    """
    sw, sh = 300, 158
    cx, cy = 0.50 * sw, 0.42 * sh
    rx = ry = 0.55 * sw
    layer = Image.new("L", (sw, sh), 0)
    px = layer.load()
    for y in range(sh):
        for x in range(sw):
            d = math.hypot((x - cx) / rx, (y - cy) / ry)
            if d < 1.0:
                px[x, y] = round(255 * strength * (1.0 - d))
    glow = Image.new("RGB", (sw, sh), accent)
    return glow.resize((W, H), Image.BILINEAR), layer.resize((W, H), Image.BILINEAR)


def draw_panel(base: Image.Image, accent: tuple[int, int, int]) -> None:
    """Composite the glass panel straight onto the card.

    Drawn at 4x and downscaled so the 2px hairline is antialiased - PIL's
    rounded_rectangle has no antialiasing of its own.
    """
    scale = 4
    layer = Image.new("RGBA", (W * scale, H * scale), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    x0, y0, x1, y1 = (v * scale for v in PANEL)
    draw.rounded_rectangle(
        (x0, y0, x1, y1),
        radius=PANEL_RADIUS * scale,
        fill=(255, 255, 255, round(255 * 0.045)),
        outline=(*accent, round(255 * 0.55)),
        width=2 * scale,
    )
    base.alpha_composite(layer.resize((W, H), Image.LANCZOS))


def place_mark(base: Image.Image, logo: Image.Image) -> None:
    mark = logo.copy()
    mark.thumbnail(MARK_BOX, Image.LANCZOS)
    left = MARK_CENTRE[0] - mark.width // 2
    top = MARK_CENTRE[1] - mark.height // 2
    base.alpha_composite(mark, (left, top))


def centred_text(
    draw: ImageDraw.ImageDraw,
    text: str,
    font: ImageFont.FreeTypeFont,
    baseline: int,
    fill: tuple[int, int, int],
) -> None:
    draw.text((W // 2, baseline), text, font=font, fill=fill, anchor="ms")


def main() -> None:
    if not LOGO.exists():
        raise SystemExit(f"make-og-card: {LOGO} is missing")

    accent_hex = SITE.get("accent", "#D4AF37")
    accent = hex_rgb(accent_hex)
    name = SITE.get("name") or SITE["vertical"]
    domain = SITE.get("domain", "")

    base = diagonal_gradient(hex_rgb("#0a0e1a"), hex_rgb("#141a2e")).convert("RGBA")

    glow_rgb, glow_alpha = radial_glow(accent)
    base.paste(glow_rgb, (0, 0), glow_alpha)

    draw_panel(base, accent)
    place_mark(base, Image.open(LOGO).convert("RGBA"))

    draw = ImageDraw.Draw(base)
    centred_text(draw, name, ImageFont.truetype(str(FONT_NAME), 64), NAME_BASELINE, hex_rgb("#f5f5f5"))
    centred_text(draw, domain, ImageFont.truetype(str(FONT_DOMAIN), 26), DOMAIN_BASELINE, accent)

    # Palette mode keeps the card near 60KB, which matters because every social
    # scraper fetches it on first share.
    base.convert("RGB").convert("P", palette=Image.ADAPTIVE, colors=256).save(
        OUT, optimize=True
    )
    print(f"make-og-card: {OUT.relative_to(ROOT)} {W}x{H} {OUT.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()
