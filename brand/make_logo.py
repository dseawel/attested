"""Build the Attested logo as outlined SVG paths (no font needed to display it).

Design: EB Garamond Medium (500).
  Mark      Greek capital Alpha under a spaced overline (the scribes' line over sacred names). The Alpha
            is EB Garamond's, with its straight crossbar swapped for the bent crossbar of the early
            majuscule hands (Codex Sinaiticus, Vaticanus): see brand/uncial.py. Needs shapely.
  Wordmark  ATTESTED, tracked +0.36em.
Usage: python3 brand/make_logo.py /path/to/EBGaramond[wght].ttf
Writes brand/*.svg (the app header imports brand/attested-lockup.svg) and public/favicon.svg. Icons (PNG) are rendered separately by brand/render_icons.py.
"""
import os, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = sys.argv[1]
TRACK = 0.36          # letter spacing, em
WORD_SIZE = 38        # px at design size
MARK_SIZE = 60
GAP = 26              # between mark and word

vf = TTFont(FONT)
font = instantiateVariableFont(vf, {"wght": 500})
tmp = os.path.join(HERE, ".garamond-500.ttf")
font.save(tmp)
font = TTFont(tmp)
upm = font["head"].unitsPerEm
gs = font.getGlyphSet()
cmap = font.getBestCmap()

def shape(text):
    blob = hb.Blob.from_file_path(tmp)
    hbf = hb.Font(hb.Face(blob))
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(hbf, buf, {"kern": True, "liga": False})
    names = [font.getGlyphName(i.codepoint) for i in buf.glyph_infos]
    return list(zip(names, [p.x_advance for p in buf.glyph_positions]))

def glyph_path(name, x, size, baseline):
    """SVG path for a glyph at pen x (px), font size `size`, baseline y (px)."""
    s = size / upm
    pen = SVGPathPen(gs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
    gs[name].draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
    return pen.getCommands()

def bounds(name):
    bp = BoundsPen(gs); gs[name].draw(bp); return bp.bounds  # xMin, yMin, xMax, yMax (font units)

cap = bounds(cmap[ord("T")])[3]                    # cap height in font units

# ---- mark: Alpha + overline -------------------------------------------------
alpha = cmap[0x0391]
ax0, ay0, ax1, ay1 = bounds(alpha)
ms = MARK_SIZE / upm
mark_w = (ax1 - ax0) * ms
mark_cap = ay1 * ms
bar_w, bar_h, bar_gap = mark_cap * 0.92, mark_cap * 0.10, mark_cap * 0.23
base = bar_h + bar_gap + mark_cap          # alpha baseline
mark_h = base + max(0, -ay0) * ms          # include serif overshoot below baseline
from uncial import uncial_alpha, to_svg_path
alpha_path = to_svg_path(uncial_alpha(gs, alpha), ms, -ax0 * ms, base)
bar_x = (mark_w - bar_w) / 2
bar = f'<rect x="{bar_x:.2f}" y="0" width="{bar_w:.2f}" height="{bar_h:.2f}" rx="{bar_h/2:.2f}"/>'

def mark_svg(extra=""):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {mark_w:.2f} {mark_h:.2f}" fill="currentColor"{extra}>{bar}<path d="{alpha_path}"/></svg>'

# ---- wordmark: ATTESTED, tracked ---------------------------------------------
ws = WORD_SIZE / upm
glyphs = shape("ATTESTED")
x, parts = 0.0, []
first_lsb = bounds(glyphs[0][0])[0] * ws
for i, (name, adv) in enumerate(glyphs):
    parts.append(glyph_path(name, x - first_lsb, WORD_SIZE, cap * ws))
    x += adv * ws + (TRACK * WORD_SIZE if i < len(glyphs) - 1 else 0)
last = glyphs[-1]
word_w = x - first_lsb - (gs[last[0]].width - bounds(last[0])[2]) * ws
word_h = cap * ws
word_d = "".join(parts)

def word_svg():
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {word_w:.2f} {word_h:.2f}" fill="currentColor"><path d="{word_d}"/></svg>'

# ---- lockup (superseded below by the top-aligned version) ----------------------
lock_w = mark_w + GAP + word_w
lock = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lock_w:.2f} {mark_h:.2f}" fill="currentColor" role="img" aria-label="Attested">'
        f'{bar}<path d="{alpha_path}"/><g transform="translate({mark_w + GAP:.2f} {base - word_h:.2f})"><path d="{word_d}"/></g></svg>')


# ---- lockup variants: same sizes, word centred on the mark / aligned to the Alpha's top
def lockup_at(word_y):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lock_w:.2f} {mark_h:.2f}" fill="currentColor" role="img" aria-label="Attested">'
            f'{bar}<path d="{alpha_path}"/><g transform="translate({mark_w + GAP:.2f} {word_y:.2f})"><path d="{word_d}"/></g></svg>')
lock = lockup_at(base - mark_cap)   # chosen: word hangs from the top of the Alpha

# ---- favicon: mark centred in a tile, adapts to dark mode ----------------------
pad = 64 * 0.2
scale = min((64 - 2 * pad) / mark_w, (64 - 2 * pad) / mark_h)
fx = (64 - mark_w * scale) / 2
fy = (64 - mark_h * scale) / 2
def tile(rounded=True, dark_aware=True, size_box=64):
    style = ('<style>.t{fill:#1b1d22}.m{fill:#fff}@media (prefers-color-scheme:dark){.t{fill:#e9e9ec}.m{fill:#15171b}}</style>'
             if dark_aware else '<style>.t{fill:#1b1d22}.m{fill:#fff}</style>')
    rx = ' rx="14"' if rounded else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{style}<rect class="t" width="64" height="64"{rx}/>'
            f'<g class="m" transform="translate({fx:.2f} {fy:.2f}) scale({scale:.4f})">{bar}<path d="{alpha_path}"/></g></svg>')

out = {
    "brand/attested-mark.svg": mark_svg(),
    "brand/attested-wordmark.svg": word_svg(),
    "brand/attested-lockup.svg": lock,
    "brand/attested-icon.svg": tile(True, False),
    "brand/attested-icon-square.svg": tile(False, False),
    "public/favicon.svg": tile(True, True),
}
root = os.path.dirname(HERE)
for path, svg in out.items():
    with open(os.path.join(root, path), "w") as f:
        f.write(svg + "\n")
os.remove(tmp)
print(f"lockup {lock_w:.1f} x {mark_h:.1f}px at design size; word {word_w:.1f}px")
