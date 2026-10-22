#!/usr/bin/env python3
"""
Generate the Plannorium logo files from one definition of the mark.

    python3 scripts/generatePlannoriumIcons.py                       # web files
    python3 scripts/generatePlannoriumIcons.py --mobile ../Mobile\\ APP  # and the app's copy

SOURCE
------
`scripts/brand/plannorium_mark.py`: a capital P sliced into three rounded bars,
the middle one emerald. Every file below is drawn from it; never hand-edit them.

OUTPUT
------
  public/plannorium-mark.svg   the mark alone, limestone and emerald, transparent
  public/plannorium-icon.png   512 px tile: the mark on obsidian. Used wherever
                               Curenium shows "Plannorium" (sign-in buttons,
                               footer, account linking), usually cropped to a
                               circle, so the mark stays inside the inscribed circle.
  <mobile>/assets/plannorium-icon.png   1024 px, the same tile, for the app.
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts" / "brand"))
import plannorium_mark as mark  # noqa: E402

SS = 4                 # supersampling factor
COVERAGE = 0.52        # mark height as a share of the tile; fits the inscribed circle


def hex_rgba(h: str) -> tuple[int, int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 255)


def tile(size: int) -> Image.Image:
    big = size * SS
    scale = big * COVERAGE / mark.HEIGHT
    ox = (big - mark.WIDTH * scale) / 2
    oy = (big - mark.HEIGHT * scale) / 2
    px = lambda v: v * scale  # noqa: E731

    # The P silhouette: the stem column plus the bowl (a rectangle up to the
    # centre line, then a half disc).
    clip = Image.new("L", (big, big), 0)
    d = ImageDraw.Draw(clip)
    d.rectangle([ox, oy, ox + px(mark.BARS[0][1]), oy + px(mark.HEIGHT)], fill=255)
    d.rectangle([ox, oy, ox + px(mark.BOWL_CX), oy + px(2 * mark.BOWL_R)], fill=255)
    cx, cy, r = ox + px(mark.BOWL_CX), oy + px(mark.BOWL_CY), px(mark.BOWL_R)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)

    image = Image.new("RGBA", (big, big), hex_rgba(mark.OBSIDIAN))
    for x, w, h, part in mark.BARS:
        bar = Image.new("L", (big, big), 0)
        ImageDraw.Draw(bar).rounded_rectangle(
            [ox + px(x), oy, ox + px(x + w), oy + px(h)], radius=px(mark.RADIUS), fill=255
        )
        colour = mark.EMERALD if part == "key" else mark.LIMESTONE
        image.paste(Image.new("RGBA", (big, big), hex_rgba(colour)), (0, 0), ImageChops.multiply(bar, clip))
    return image.resize((size, size), Image.LANCZOS).convert("RGB")


def main() -> None:
    public = ROOT / "public"
    if "--sign" in sys.argv:
        import bar_nib_mark
        (public / "sign-mark.svg").write_text(bar_nib_mark.svg())
        return
    (public / "plannorium-mark.svg").write_text(mark.svg())
    tile(512).save(public / "plannorium-icon.png", optimize=True)
    print("wrote public/plannorium-mark.svg, public/plannorium-icon.png")

    if "--mobile" in sys.argv:
        app = Path(sys.argv[sys.argv.index("--mobile") + 1]).resolve()
        tile(1024).save(app / "assets" / "plannorium-icon.png", optimize=True)
        print(f"wrote {app / 'assets' / 'plannorium-icon.png'}")


if __name__ == "__main__":
    main()
