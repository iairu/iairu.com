#!/usr/bin/env python3
"""Renders the Open Mincho Mono Pixel samples on the homepage (src/assets/mincho/<style>-<size>.svg).

Uses FreeType (through Pillow, 1-bit, no anti-aliasing) on the four Pixel fonts of
https://github.com/iairu/open-mincho-mono, exactly as a browser with smoothing off shows them: the font's own
bitmaps where it has them and its hinted one-pixel strokes elsewhere. Every lit pixel becomes a rect run
in currentColor, so the SVGs follow the site theme and are drawn at 1 CSS px per font pixel.
Needs Pillow with raqm (Hindi shaping). Usage: python3 scripts/make-mincho-samples.py /path/to/open-mincho-mono
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'mincho')
os.makedirs(OUT, exist_ok=True)
STYLES = {'regular': 'Open Mincho Mono Pixel', 'bold': 'Open Mincho Mono Pixel Bold',
          'italic': 'Open Mincho Mono Pixel Italic', 'bold-italic': 'Open Mincho Mono Pixel Bold Italic'}
SIZES = {
  16: ['Open Mincho Mono, a font for code', 'Príliš žltý kôň úpel ďábelské ódy'],
  22: ['Съешь ещё этих мягких булок', 'Tiếng Việt: đẹp và rõ nét'],
  32: ['नमस्ते दुनिया, यह हिंदी है', '吾輩は猫である。', '天地玄黄，宇宙洪荒。'],
  48: ['Open Mincho', '다람쥐 헌 쳇바퀴'],
}

# the italic fonts only slant Latin and Cyrillic, so other scripts would repeat the upright cards: leave them out
ITALIC = {**SIZES, 32: ['Príliš žltý kôň úpel', 'Съешь ещё этих булок'], 48: ['Open Mincho']}

def render(style, font_file, size, lines):
    f = ImageFont.truetype(os.path.join(SRC, font_file + '.ttf'), size, layout_engine=ImageFont.Layout.RAQM)
    asc, desc = f.getmetrics()
    lh = asc + desc + max(2, size // 8)
    w = max(int(f.getlength(t)) for t in lines) + size // 2 + 2
    im = Image.new('1', (w, lh * len(lines)), 1)
    d = ImageDraw.Draw(im); d.fontmode = '1'
    for i, t in enumerate(lines):
        d.text((2, i * lh), t, font=f, fill=0)
    px = im.load(); path = []
    for y in range(im.height):
        x = 0
        while x < w:
            if px[x, y] == 0:
                s = x
                while x < w and px[x, y] == 0: x += 1
                path.append(f'M{s} {y}h{x - s}v1h-{x - s}z')
            else: x += 1
    label = ' / '.join(lines)
    svg = (f'<svg class="mincho" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {im.height}" width="{w}" height="{im.height}" '
           f'shape-rendering="crispEdges" fill="currentColor" role="img" aria-label="{label}"><path d="{"".join(path)}"/></svg>')
    with open(os.path.join(OUT, f'{style}-{size}.svg'), 'w', encoding='utf-8') as fh: fh.write(svg)
    print(style, size, w, im.height, len(svg))

for style, file in STYLES.items():
    for size, lines in (ITALIC if 'italic' in style else SIZES).items():
        render(style, file, size, lines)
