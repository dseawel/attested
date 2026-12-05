"""The uncial Alpha: EB Garamond's capital Alpha with its straight crossbar swapped for the bent,
dipping crossbar of the early Greek majuscule hands (Codex Sinaiticus, Codex Vaticanus).

Starting from the real glyph keeps the thick and thin legs and the serifs in step with the
wordmark. Works in font units (y up); make_logo.py places the result. Needs shapely.
"""
from fontTools.pens.basePen import BasePen
from shapely.geometry import Polygon, LineString, Point
from shapely.ops import unary_union

class _Rings(BasePen):
    """Flattens a glyph into closed rings of points."""
    def __init__(self, gs, steps=16):
        super().__init__(gs); self.rings, self.cur, self.steps = [], [], steps
    def _moveTo(self, p): self.cur = [p]
    def _lineTo(self, p): self.cur.append(p)
    def _curveToOne(self, a, b, c):
        p0 = self.cur[-1]
        for i in range(1, self.steps + 1):
            t = i / self.steps; u = 1 - t
            self.cur.append(tuple(u**3 * p0[k] + 3*u*u*t * a[k] + 3*u*t*t * b[k] + t**3 * c[k] for k in (0, 1)))
    def _qCurveToOne(self, a, b):
        p0 = self.cur[-1]
        for i in range(1, self.steps + 1):
            t = i / self.steps; u = 1 - t
            self.cur.append(tuple(u*u * p0[k] + 2*u*t * a[k] + t*t * b[k] for k in (0, 1)))
    def _closePath(self):
        if len(self.cur) > 2: self.rings.append(self.cur)
        self.cur = []
    _endPath = _closePath

def _shape(gs, name):
    pen = _Rings(gs); gs[name].draw(pen)
    shape = Polygon()
    for r in pen.rings:                      # even-odd: the counter is a ring inside the outline
        shape = shape.symmetric_difference(Polygon(r).buffer(0))
    return shape, pen.rings

def _line_x(p, q, y):
    """x where the line through p and q crosses height y."""
    return p[0] + (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1])

def uncial_alpha(gs, name):
    """Returns the new Alpha as a shapely geometry in font units."""
    glyph, rings = _shape(gs, name)
    x0, y0, x1, y1 = glyph.bounds
    # The counter (the triangle above the crossbar) is the smallest ring.
    counter = min(rings, key=lambda r: Polygon(r).area)
    cpoly = Polygon(counter)
    top = max(counter, key=lambda p: p[1])
    bar_top = min(p[1] for p in counter)
    left = min((p for p in counter if p[1] < bar_top + 5), key=lambda p: p[0])
    right = max((p for p in counter if p[1] < bar_top + 5), key=lambda p: p[0])
    # Where the crossbar ends below: scan up the middle until we hit ink.
    mid = (left[0] + right[0]) / 2
    bar_bot = next(y for y in range(int(y0) + 1, int(bar_top)) if glyph.contains(Point(mid, y)))
    bar = bar_top - bar_bot
    # Cut the straight crossbar out: the space between the legs' inner edges, crossbar band only.
    lo, hi = bar_bot - 4, bar_top + 4
    gap = Polygon([(_line_x(left, top, lo), lo), (_line_x(right, top, lo), lo),
                   (_line_x(right, top, hi), hi), (_line_x(left, top, hi), hi)])
    legs = glyph.difference(gap)
    # Smooth away the stubs the crossbar's joins leave on the legs: open (shrink, then grow) only a
    # band around where it was, overlapping the untouched rest so no seam shows.
    k = bar * 0.55
    band = Polygon([(x0 - 50, lo - 3 * k), (x1 + 50, lo - 3 * k), (x1 + 50, hi + 3 * k), (x0 - 50, hi + 3 * k)])
    core = Polygon([(x0 - 50, lo - k), (x1 + 50, lo - k), (x1 + 50, hi + k), (x0 - 50, hi + k)])
    legs = unary_union([legs.difference(core), legs.intersection(band).buffer(-k).buffer(k)])
    # The new crossbar leaves the thin left leg low, dips, and rises into the thick right leg.
    h = y1 - y0
    ya, yb = y0 + h * 0.20, y0 + h * 0.50                     # start and end heights
    xa = _line_x(left, top, ya) - bar * 0.6                   # run a little into each leg
    xb = _line_x(right, top, yb) + bar * 0.6
    cx, cy = xa + (xb - xa) * 0.42, ya - h * 0.05             # control point: the dip
    pts = []
    for i in range(41):
        t = i / 40; u = 1 - t
        pts.append((u*u*xa + 2*u*t*cx + t*t*xb, u*u*ya + 2*u*t*cy + t*t*yb))
    stroke = LineString(pts).buffer(bar * 0.62, cap_style=1, join_style=1)
    stroke = stroke.intersection(glyph.convex_hull)          # nothing past the legs' outer edges
    return unary_union([legs, stroke]).simplify(0.6, preserve_topology=True)

def to_svg_path(geom, scale, dx, dy, fmt=lambda v: ('%.2f' % v).rstrip('0').rstrip('.')):
    """SVG path for a geometry in font units: x*scale + dx, y flipped about dy."""
    polys = getattr(geom, 'geoms', [geom])
    out = []
    for poly in polys:
        for ring in [poly.exterior, *poly.interiors]:
            pts = list(ring.coords)[:-1]
            out.append('M' + 'L'.join(f'{fmt(x*scale + dx)} {fmt(dy - y*scale)}' for x, y in pts) + 'Z')
    return ''.join(out)
