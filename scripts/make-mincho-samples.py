#!/usr/bin/env python3
"""Renders the Open Mincho Mono Pixel samples on the homepage (src/assets/mincho/*.svg).

Reads the embedded one-pixel bitmaps of the four Pixel fonts (regular, bold, italic, bold italic)
from a clone of https://github.com/iairu/OpenMinchoFont and writes one SVG per style: every lit
pixel is a rect run in currentColor, so the samples follow the site theme. Needs fonttools and uharfbuzz.
Usage: python3 scripts/make-mincho-samples.py /path/to/OpenMinchoFont [ppem]
"""
import os, sys, json
import uharfbuzz as hb
from fontTools.ttLib import TTFont

SRC = sys.argv[1]
PPEM = int(sys.argv[2]) if len(sys.argv) > 2 else 16
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'mincho')
os.makedirs(OUT, exist_ok=True)

STYLES = {'regular': 'Open Mincho Mono Pixel', 'bold': 'Open Mincho Mono Pixel Bold',
          'italic': 'Open Mincho Mono Pixel Italic', 'bold-italic': 'Open Mincho Mono Pixel Bold Italic'}
# (language, text); a style shows the lines listed in LINES
TEXT = {
  'en': 'Open Mincho Mono',
  'sk': 'Príliš žltý kôň úpel ďábelské ódy',
  'cs': 'Příliš žluťoučký kůň úpěl',
  'ru': 'Съешь ещё этих мягких булок',
  'vi': 'Tiếng Việt: đẹp và rõ nét',
  'hi': 'नमस्ते दुनिया, यह हिंदी है',
  'ja': '吾輩は猫である。名前はまだ無い。',
  'zh': '天地玄黄，宇宙洪荒。',
  'ko': '다람쥐 헌 쳇바퀴에 타고파',
}
ORDER = ['en', 'sk', 'ru', 'vi', 'hi', 'ja', 'zh', 'ko']
meta = {}

def render(style, path):
    tt = TTFont(path)
    order = tt.getGlyphOrder()
    strike = next(i for i, s in enumerate(tt['EBLC'].strikes) if s.bitmapSizeTable.ppemX == PPEM)
    data = tt['EBDT'].strikeData[strike]
    hbfont = hb.Font(hb.Face(hb.Blob.from_file_path(path)))
    asc = tt['EBLC'].strikes[strike].bitmapSizeTable.hori.ascender
    desc = tt['EBLC'].strikes[strike].bitmapSizeTable.hori.descender
    subs = tt['EBLC'].strikes[strike].indexSubTables
    for t in subs: t.names = set(t.names)
    lh = asc - desc + 2
    rows, width = [], 0
    for li, lang in enumerate(ORDER):
        buf = hb.Buffer(); buf.add_str(TEXT[lang]); buf.guess_segment_properties()
        hb.shape(hbfont, buf, {'kern': False})
        x, runs = 0, []
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            g = order[info.codepoint]
            adv = round(pos.x_advance * PPEM / tt['head'].unitsPerEm)
            bm = data.get(g)
            sub = next((t for t in subs if g in t.names), None)
            if bm is not None and sub is not None:
                m = sub.metrics
                ox = x + m.horiBearingX + round(pos.x_offset * PPEM / tt['head'].unitsPerEm)
                oy = li * lh + asc - m.horiBearingY
                bd = 1
                for r in range(m.height):
                    rb = bm.getRow(r, bd, m); row = [(rb[c >> 3] >> (7 - (c & 7))) & 1 for c in range(m.width)]
                    c = 0
                    while c < m.width:
                        if row[c]:
                            s = c
                            while c < m.width and row[c]: c += 1
                            runs.append((ox + s, oy + r, c - s))
                        else: c += 1
            x += adv
        rows.append(runs); width = max(width, x)
    h = lh * len(ORDER)
    d = ''.join(f'M{a} {b}h{w}v1h-{w}z' for runs in rows for a, b, w in runs)
    label = ' / '.join(TEXT[l] for l in ORDER)
    svg = (f'<svg class="mincho" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {h}" width="{width}" height="{h}" '
           f'shape-rendering="crispEdges" fill="currentColor" role="img" aria-label="{label}"><path d="{d}"/></svg>')
    with open(os.path.join(OUT, f'{style}.svg'), 'w', encoding='utf-8') as f: f.write(svg)
    meta[style] = {'w': width, 'h': h, 'bytes': len(svg)}
    print(style, width, h, len(svg))

for k, v in STYLES.items():
    render(k, os.path.join(SRC, v + '.ttf'))
