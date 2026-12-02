<script>
  // The drawing of Remark 20.12 (ii), as in the lecture: the set C bounded by an
  // ellipse, a point x outside it, the point h on the boundary with the tangent
  // line there, a point v of C, and the vectors x − h and v − h from h.
  // The ellipse, the direction of x − h and the point v are read off the
  // lecture's drawing; h is the point of the ellipse where the outward normal
  // has the direction of x − h, so that the tangent line is perpendicular to it.
  import { place, points, arrow } from './geometry.js';

  const P = place(376, 985, 0.95, 380, 18);
  const [cx, cy, a, b] = [308, 1151, 165, 126];
  const len = Math.hypot(120, -72);
  const n = [120 / len, -72 / len];
  const s = Math.sqrt(a * a * n[0] * n[0] + b * b * n[1] * n[1]);
  const hs = [cx + (a * a * n[0]) / s, cy + (b * b * n[1]) / s];
  const xs = [hs[0] + 140 * n[0], hs[1] + 140 * n[1]];
  const t = [-n[1], n[0]];
  const line = [[hs[0] - 132 * t[0], hs[1] - 132 * t[1]], [hs[0] + 132 * t[0], hs[1] + 132 * t[1]]].map(P);
  const c = P([cx, cy]), h = P(hs), x = P(xs), v = P([342, 1190]);
  const toX = arrow(h, x, 7), toV = arrow(h, v, 6);
  const cLabel = P([213, 1135]), hLabel = P([hs[0] + 10, hs[1] - 42]), xLabel = P([xs[0] + 26, xs[1] + 28]);
  const xhLabel = P([(hs[0] + xs[0]) / 2 + 22, (hs[1] + xs[1]) / 2 + 30]), vhLabel = P([322, 1140]), vLabel = P([297, 1230]);
</script>

<figure class="anim convex-projection">
  <svg viewBox="0 0 760 305" role="img" aria-label="An ellipse labelled C with a straight line touching it at a point h of its boundary; a point x outside, joined to h by an arrow labelled x minus h, and a point v inside, joined to h by an arrow labelled v minus h">
    <ellipse class="set" cx={c[0]} cy={c[1]} rx={a * 0.95} ry={b * 0.95} />
    <polyline class="line" points={points(line)} />
    <line class="vec" x1={toX.x1} y1={toX.y1} x2={toX.x2} y2={toX.y2} />
    <polygon class="head" points={toX.head} />
    <line class="vec" x1={toV.x1} y1={toV.y1} x2={toV.x2} y2={toV.y2} />
    <polygon class="head" points={toV.head} />
    <circle class="dot" cx={h[0]} cy={h[1]} r="4.5" />
    <circle class="dot" cx={x[0]} cy={x[1]} r="4.5" />
    <circle class="dot" cx={v[0]} cy={v[1]} r="4.5" />
    <text class="it" x={cLabel[0]} y={cLabel[1]}>C</text>
    <text class="it" x={hLabel[0]} y={hLabel[1]}>h</text>
    <text class="it" x={xLabel[0]} y={xLabel[1]}>x</text>
    <text class="it" x={vLabel[0]} y={vLabel[1]}>v</text>
    <text class="acc" x={xhLabel[0]} y={xhLabel[1]}><tspan class="it">x</tspan> − <tspan class="it">h</tspan></text>
    <text class="acc" x={vhLabel[0]} y={vhLabel[1]}><tspan class="it">v</tspan> − <tspan class="it">h</tspan></text>
  </svg>
</figure>

<style>
  .convex-projection { margin: 1.5rem 0; }
  svg { font-family: var(--anim-font); }
  .set { fill: var(--anim-ink); fill-opacity: 0.04; stroke: var(--anim-ink); stroke-width: 1.8; }
  .line { fill: none; stroke: var(--anim-ink); stroke-width: 1.8; stroke-linecap: round; }
  .vec { stroke: var(--anim-accent); stroke-width: 2.4; stroke-linecap: round; }
  .head { fill: var(--anim-accent); }
  .dot { fill: var(--anim-ink); }
  text { fill: var(--anim-ink); font-size: 19px; text-anchor: middle; dominant-baseline: central; }
  .acc { fill: var(--anim-accent); }
  .it { font-style: italic; }
</style>
