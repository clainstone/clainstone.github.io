<script>
  // The drawing of Theorem 20.10, as in the lecture: the closed subspace V drawn
  // as a plane seen at a slant (three of its edges, as in the drawing), the
  // points 0 and h on it, the point x above h and the vector x − h from h to x.
  // The points are read off the lecture's drawing.
  import { place, points, arrow } from './geometry.js';

  const P = place(110, 120, 0.62, 62, 12);
  const plane = [[275, 238], [110, 337], [990, 330], [1137, 232]].map(P);
  const origin = P([604, 273]), h = P([800, 282]), x = P([800, 160]);
  const vec = arrow(h, x, 7);
  const oLabel = P([568, 292]), hLabel = P([834, 294]), xLabel = P([846, 150]);
  const vLabel = P([826, 210]), VLabel = P([1012, 291]);
</script>

<figure class="anim projection">
  <svg viewBox="0 0 760 160" role="img" aria-label="A plane seen at a slant, labelled V, with a point labelled 0 and a point labelled h on it; above h a point labelled x, and an arrow labelled x minus h going up from h to x">
    <polyline class="plane" points={points(plane)} />
    <line class="vec" x1={vec.x1} y1={vec.y1} x2={vec.x2} y2={vec.y2} />
    <polygon class="head" points={vec.head} />
    <circle class="dot" cx={origin[0]} cy={origin[1]} r="4" />
    <circle class="dot" cx={h[0]} cy={h[1]} r="4.5" />
    <circle class="dot" cx={x[0]} cy={x[1]} r="4.5" />
    <text x={oLabel[0]} y={oLabel[1]}>0</text>
    <text class="it" x={hLabel[0]} y={hLabel[1]}>h</text>
    <text class="it" x={xLabel[0]} y={xLabel[1]}>x</text>
    <text class="acc start" x={vLabel[0]} y={vLabel[1]}><tspan class="it">x</tspan> − <tspan class="it">h</tspan></text>
    <text class="it" x={VLabel[0]} y={VLabel[1]}>V</text>
  </svg>
</figure>

<style>
  .projection { margin: 1.5rem 0; }
  svg { font-family: var(--anim-font); }
  .plane { fill: none; stroke: var(--anim-ink); stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
  .vec { stroke: var(--anim-accent); stroke-width: 2.4; stroke-linecap: round; }
  .head { fill: var(--anim-accent); }
  .dot { fill: var(--anim-ink); }
  text { fill: var(--anim-ink); font-size: 19px; text-anchor: middle; dominant-baseline: central; }
  .acc { fill: var(--anim-accent); }
  .start { text-anchor: start; }
  .it { font-style: italic; }
</style>
