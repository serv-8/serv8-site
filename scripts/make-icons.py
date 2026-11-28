#!/usr/bin/env python3
# SPDX-FileCopyrightText: Copyright Logically Magic Inc. <hello@logicallymagic.com>
# SPDX-FileCopyrightText: Copyright Hamid Jahanzad <Hamid@Jahanzad.com>
# SPDX-FileCopyrightText: Copyright Contributors to the Serv8:Site
# SPDX-License-Identifier: Apache-2.0

"""Derive the browser/OS icon set from the one logo PNG.

The logo exists once, at `static/img/serv8-logo.png`, and is byte-identical to
`serv8/logo/serv8-logo.png`. Every icon below is a resize or a composite of
that file - no second drawing of the mark, so a logo change is one copy plus
this script.

Two shapes are produced because the platforms disagree about transparency:

  transparent  browser tabs. The gold shield reads on light and dark chrome,
               so no plate is baked in.
  plated       iOS home screen and maskable PWA icons. iOS renders a
               transparent touch icon on black and ignores a dark mark, and
               Android crops maskable icons to a circle - so those get the
               card's navy plate and the mark inside the safe zone.

Usage, from the site root: `python3 scripts/make-icons.py`
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "static" / "img"
LOGO = IMG / "serv8-logo.png"

# The og-card generator's base colour: the icon plate and the social card must
# not disagree about what the brand's background is.
PLATE = (10, 14, 26, 255)

TRANSPARENT_SIZES = (16, 32)
PLATED_SIZES = {"favicon-48x48.png": 48, "apple-touch-icon.png": 180}
MANIFEST_SIZES = {"icon-192.png": 192, "icon-512.png": 512}

# The mark occupies about 0.85 of its source PNG's box, so a maskable icon
# scaled to 0.64 of the tile leaves the artwork inside roughly 0.55 of the edge
# - comfortably inside the 0.80 safe circle Android crops to, while still
# filling the tile when it is not masked. Measured with the check below rather
# than eyeballed.
MASKABLE_COVERAGE = 0.64


def load() -> Image.Image:
    if not LOGO.exists():
        raise SystemExit(f"make-icons: {LOGO} is missing")
    return Image.open(LOGO).convert("RGBA")


def fit(logo: Image.Image, box: int) -> Image.Image:
    """Scale the mark to fit a square box, preserving aspect and alpha."""
    scaled = logo.copy()
    scaled.thumbnail((box, box), Image.LANCZOS)
    return scaled


def transparent(logo: Image.Image, size: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    mark = fit(logo, size)
    canvas.paste(mark, ((size - mark.width) // 2, (size - mark.height) // 2), mark)
    return canvas


def plated(logo: Image.Image, size: int, coverage: float) -> Image.Image:
    """Navy plate with the mark centred inside `coverage` of the square.

    Maskable icons are cropped to a circle of diameter 0.8 * size by Android,
    so the mark must sit inside 0.8 of the edge - hence the caller picks the
    coverage and the safe ones use 0.72.
    """
    canvas = Image.new("RGBA", (size, size), PLATE)
    mark = fit(logo, max(1, int(size * coverage)))
    canvas.paste(mark, ((size - mark.width) // 2, (size - mark.height) // 2), mark)
    return canvas


def main() -> None:
    logo = load()

    for size in TRANSPARENT_SIZES:
        out = IMG / f"favicon-{size}x{size}.png"
        transparent(logo, size).save(out)
        print(f"make-icons: {out.relative_to(ROOT)} {size}x{size}")

    for name, size in PLATED_SIZES.items():
        out = IMG / name
        plated(logo, size, 0.86).save(out)
        print(f"make-icons: {out.relative_to(ROOT)} {size}x{size}")

    for name, size in MANIFEST_SIZES.items():
        out = IMG / name
        plated(logo, size, MASKABLE_COVERAGE).save(out)
        print(f"make-icons: {out.relative_to(ROOT)} {size}x{size}")

    # Multi-resolution .ico for the legacy path (`/favicon.ico` is requested by
    # browsers and by some crawlers even when a <link rel="icon"> is present).
    ico = IMG / "favicon.ico"
    largest = transparent(logo, 64)
    largest.save(ico, sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print(f"make-icons: {ico.relative_to(ROOT)} 16/32/48/64")

    check_safe_zone(IMG / "icon-512.png")


def check_safe_zone(path: Path) -> None:
    """Assert the mark fits inside the maskable safe circle.

    Android crops a maskable icon to a circle of diameter 0.80 * size and may
    crop further to its own shape, so artwork that reaches the corners loses
    its edges on a home screen. Measuring beats trusting the coverage constant.
    """
    im = Image.open(path).convert("RGBA")
    size = im.width
    plate = im.getpixel((0, 0))
    px = im.load()
    worst = 0.0
    for y in range(size):
        for x in range(size):
            r, g, b, a = px[x, y]
            if a and (r, g, b, a) != plate:
                worst = max(worst, ((x - size / 2) ** 2 + (y - size / 2) ** 2) ** 0.5)
    fraction = worst / (size / 2)
    limit = 0.80
    verdict = "ok" if fraction <= limit else "TOO CLOSE TO THE EDGE"
    print(f"make-icons: maskable safe zone - mark reaches {fraction:.2f} of the half-tile, limit {limit:.2f} [{verdict}]")
    if fraction > limit:
        raise SystemExit("make-icons: icon is cropped by a maskable launcher")


if __name__ == "__main__":
    main()
