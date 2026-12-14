"""Build both texture-only static fallbacks from the photo's alpha."""
from math import hypot
from pathlib import Path
from random import Random
from PIL import Image, ImageChops, ImageDraw

assets = Path(__file__).resolve().parents[1] / 'src/assets/hero'
with Image.open(assets / 'jxck-portrait.webp') as source:
    silhouette = source.convert('RGBA').getchannel('A')
width, height = silhouette.size
cell = 3
cols, rows = (width + cell - 1) // cell, (height + cell - 1) // cell
density = .13
for theme, rgb in [('light', (118, 92, 77)), ('dark', (201, 174, 152))]:
    rng = Random(164)
    stipple = Image.new('L', (cols, rows))
    stipple.putdata([
        171 if rng.random() < 0.17 + 0.12 * max(0, 1 - hypot(x / cols - .5, y / rows - .50) * 2.2) + density
        else 0
        for y in range(rows)
        for x in range(cols)
    ])
    # Rasterize within each cell before downsampling to leave a real gap.
    ss = 4
    tile = cell * ss
    high = Image.new('L', (cols * tile, rows * tile))
    draw = ImageDraw.Draw(high)
    pad = tile * .13
    for y in range(rows):
        for x in range(cols):
            if stipple.getpixel((x, y)):
                draw.ellipse((x * tile + pad, y * tile + pad,
                              (x + 1) * tile - pad - 1, (y + 1) * tile - pad - 1), fill=171)
    mask = high.resize((width, height), Image.Resampling.BOX)
    alpha = ImageChops.multiply(silhouette, mask)
    portrait = Image.new('RGBA', (width, height), (*rgb, 0))
    portrait.putalpha(alpha)
    portrait.save(assets / f'jxck-portrait-{theme}.webp', lossless=True, method=6)
