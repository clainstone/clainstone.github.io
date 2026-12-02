<script>
  // The drawing of convexity in Remark 20.12, as in the lecture: the set C, the
  // region bounded by a closed curve, tilted as in the drawing, and two of its
  // points x and y joined by a dotted segment. The points are read off the
  // lecture's drawing.
  import { place } from './geometry.js';

  const k = 0.9;
  const P = place(1090, 40, k, 380, 16);
  const c = P([1090, 182]);
  const [rx, ry] = [158 * k, 104 * k];
  const x = P([992, 192]), y = P([1140, 132]);
  const cLabel = P([1196, 46]), xLabel = P([976, 226]), yLabel = P([1158, 160]);
</script>

<figure class="anim convex">
  <svg viewBox="0 0 760 250" role="img" aria-label="A closed curve labelled C, and inside it two points labelled x and y joined by a dotted segment">
    <ellipse class="set" cx={c[0]} cy={c[1]} {rx} {ry} transform="rotate(-9 {c[0]} {c[1]})" />
    <line class="seg" x1={x[0]} y1={x[1]} x2={y[0]} y2={y[1]} />
    <circle class="dot" cx={x[0]} cy={x[1]} r="4.5" />
    <circle class="dot" cx={y[0]} cy={y[1]} r="4.5" />
    <text class="it" x={cLabel[0]} y={cLabel[1]}>C</text>
    <text class="it" x={xLabel[0]} y={xLabel[1]}>x</text>
    <text class="it" x={yLabel[0]} y={yLabel[1]}>y</text>
  </svg>
</figure>

<style>
  .convex { margin: 1.5rem 0; }
  svg { font-family: var(--anim-font); }
  .set { fill: var(--anim-ink); fill-opacity: 0.04; stroke: var(--anim-ink); stroke-width: 1.8; }
  .seg { stroke: var(--anim-ink); stroke-width: 2.4; stroke-linecap: round; stroke-dasharray: 0.1 7; }
  .dot { fill: var(--anim-ink); }
  text { fill: var(--anim-ink); font-size: 19px; text-anchor: middle; dominant-baseline: central; }
  .it { font-style: italic; }
</style>
