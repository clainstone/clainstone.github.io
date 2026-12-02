// Drawing helpers for the figures of this post. The figures reproduce the
// lecture's hand drawings: their points are read off the drawings and mapped
// to the page.

/** A map from the coordinates of a drawing to the page: scale k, then shift. */
export function place(x0, y0, k, X0, Y0) {
  return ([x, y]) => [X0 + (x - x0) * k, Y0 + (y - y0) * k];
}

/** The points of a polyline or polygon, as SVG writes them. */
export const points = (list) => list.map((p) => p.join(',')).join(' ');

/**
 * An arrow from `from` towards `to` whose tip stops `gap` before `to`. The
 * segment ends at the base of the head, so that it does not show through it.
 */
export function arrow(from, to, gap = 0, len = 13, half = 5) {
  const d = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const u = [(to[0] - from[0]) / d, (to[1] - from[1]) / d];
  const tip = [to[0] - u[0] * gap, to[1] - u[1] * gap];
  const base = [tip[0] - u[0] * len, tip[1] - u[1] * len];
  const wing = (s) => [base[0] - s * u[1] * half, base[1] + s * u[0] * half];
  return { x1: from[0], y1: from[1], x2: base[0], y2: base[1], head: points([tip, wing(1), wing(-1)]) };
}
