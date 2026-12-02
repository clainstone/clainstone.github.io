<script>
  // The drawing of the proof of Theorem 20.14, as in the lecture: the closed
  // subspace V = Ker T drawn as a plane seen at a slant (three of its edges, as
  // in the drawing), with an unlabelled point and the point h = P_V(z_0) on it,
  // the point z_0 above h and the vector z = z_0 − h from h to z_0.
  // The points are read off the lecture's drawing.
  import { place, points, arrow } from './geometry.js';

  const P = place(198, 110, 0.72, 135, 14);
  const plane = [[303, 322], [198, 382], [805, 382], [880, 333]].map(P);
  const dot = P([413, 341]), h = P([617, 342]), z0 = P([617, 138]);
  const vec = arrow(h, z0, 7);
  const hLabel = P([656, 351]), zLabel = P([675, 128]), vecLabel = P([645, 228]), VLabel = P([790, 425]);
</script>

<figure class="anim riesz-proof">
  <svg viewBox="0 0 760 262" role="img" aria-label="A plane seen at a slant, labelled V, with an unlabelled point and a point labelled h on it; above h a point labelled z zero, and an arrow labelled z going up from h to z zero">
    <polyline class="plane" points={points(plane)} />
    <line class="vec" x1={vec.x1} y1={vec.y1} x2={vec.x2} y2={vec.y2} />
    <polygon class="head" points={vec.head} />
    <circle class="dot" cx={dot[0]} cy={dot[1]} r="4" />
    <circle class="dot" cx={h[0]} cy={h[1]} r="4.5" />
    <circle class="dot" cx={z0[0]} cy={z0[1]} r="4.5" />
    <text class="it" x={hLabel[0]} y={hLabel[1]}>h</text>
    <text class="it" x={zLabel[0]} y={zLabel[1]}>z<tspan class="sub" dy="6">0</tspan></text>
    <text class="it acc" x={vecLabel[0]} y={vecLabel[1]}>z</text>
    <text class="it" x={VLabel[0]} y={VLabel[1]}>V</text>
  </svg>
</figure>

<style>
  .riesz-proof { margin: 1.5rem 0; }
  svg { font-family: var(--anim-font); }
  .plane { fill: none; stroke: var(--anim-ink); stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
  .vec { stroke: var(--anim-accent); stroke-width: 2.4; stroke-linecap: round; }
  .head { fill: var(--anim-accent); }
  .dot { fill: var(--anim-ink); }
  text { fill: var(--anim-ink); font-size: 19px; text-anchor: middle; dominant-baseline: central; }
  .acc { fill: var(--anim-accent); }
  .it { font-style: italic; }
  .sub { font-size: 14px; font-style: normal; }
</style>
