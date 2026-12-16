import React, {useId} from 'react';
import {toneForExactLabel} from '../../lesson/varColors';
import styles from './complex.module.css';

const H = 340; // every panel is H units tall, so text is the same size everywhere

const col = (c) => `var(--cx-${c ?? 'ink'})`;

/** A plain black mark labelled with one letter picks up that letter’s colour. */
function withLetterColor(it) {
  if (it.c && it.c !== 'ink') return it;
  const tone = toneForExactLabel(it.label || it.s || '');
  return tone ? {...it, c: tone} : it;
}

/** Split "e^{iθ}" / "c_{1}" into raised and lowered tspans. */
function rich(s) {
  const out = [];
  const re = /([\^_])\{([^}]*)\}/g;
  let last = 0;
  let m;
  let back = 0;
  const push = (text, shift, small) => {
    if (!text) return;
    out.push(
      <tspan key={out.length} dy={shift - back} fontSize={small ? '0.72em' : undefined}>
        {text}
      </tspan>,
    );
    back = shift;
  };
  while ((m = re.exec(s)) !== null) {
    push(s.slice(last, m.index), 0, false);
    push(m[2], m[1] === '^' ? -5 : 4, true);
    last = re.lastIndex;
  }
  push(s.slice(last), 0, false);
  return out;
}

function step(span) {
  const raw = span / 6;
  const mag = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 5, 10].map((k) => k * mag).find((s) => s >= raw);
}

function Label({x, y, s, c, dx = 0, dy = 0, size = 14, anchor}) {
  const a = anchor ?? (dx > 4 ? 'start' : dx < -4 ? 'end' : 'middle');
  return (
    <text x={x + dx} y={y + dy} dy="0.35em" textAnchor={a} fontSize={size} fill={col(c)} className={styles.label}>
      {rich(s)}
    </text>
  );
}

function Head({from, to, c, size = 8}) {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (t) => `${to[0] - size * Math.cos(a + t)},${to[1] - size * Math.sin(a + t)}`;
  return <polygon points={`${to[0]},${to[1]} ${wing(0.42)} ${wing(-0.42)}`} fill={col(c)} />;
}

export const panelRatio = (p) => p.ratio ?? (p.x[1] - p.x[0]) / (p.y[1] - p.y[0]);

/** One plane (or 3-D scene, when axes === false) drawn from a list of items. */
export default function PlaneView({panel, imaginary = true}) {
  const clip = useId();
  const {x, y, items, title, axes = true} = panel;
  const W = H * panelRatio(panel);
  const sx = W / (x[1] - x[0]);
  const sy = H / (y[1] - y[0]);
  const px = ([a, b]) => [(a - x[0]) * sx, (y[1] - b) * sy];
  const centre = [W / 2, H / 2];
  const origin = px([0, 0]);

  const ticks = [];
  if (axes) {
    const gx = step(x[1] - x[0]);
    const gy = panel.ratio ? step(y[1] - y[0]) : gx;
    for (let k = Math.ceil(x[0] / gx); k * gx <= x[1]; k++) ticks.push({v: k * gx, axis: 'x'});
    for (let k = Math.ceil(y[0] / gy); k * gy <= y[1]; k++) ticks.push({v: k * gy, axis: 'y'});
  }
  const clampTo = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  const draw = (it, i) => {
    it = withLetterColor(it);
    switch (it.t) {
      case 'line': {
        const pts = it.pts.filter((p) => Number.isFinite(p[0]) && Number.isFinite(p[1])).map(px);
        if (pts.length < 2) return null;
        const d = `M${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('L')}${it.closed ? 'Z' : ''}`;
        return (
          <g key={i}>
            <path
              d={d}
              fill={it.fill ? col(it.c) : 'none'}
              fillOpacity={it.fo}
              stroke={it.w === 0 ? 'none' : col(it.c)}
              strokeWidth={it.w ?? 1.8}
              strokeDasharray={it.dash ? '5 4' : undefined}
              strokeOpacity={it.o}
              strokeLinejoin="round"
            />
            {it.head ? <Head from={pts[pts.length - 2]} to={pts[pts.length - 1]} c={it.c} size={7} /> : null}
          </g>
        );
      }
      case 'segs':
        return (
          <path
            key={i}
            d={it.segs
              .map((s) => s.map(px))
              .map((l) => l.map((p, k) => `${k ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(''))
              .join('')}
            fill="none"
            stroke={col(it.c)}
            strokeWidth={it.w}
            strokeOpacity={it.o}
            strokeLinecap="round"
          />
        );
      case 'patch':
        return (
          <polygon
            key={i}
            points={it.pts.map((p) => px(p).map((v) => v.toFixed(1)).join(',')).join(' ')}
            fill={`color-mix(in srgb, ${col(it.c)} ${Math.round(8 + 72 * clampTo(it.tone, 0, 1))}%, var(--cx-paper))`}
            stroke={col('ink')}
            strokeOpacity={0.28}
            strokeWidth={0.5}
          />
        );
      case 'arrow': {
        const a = px(it.from);
        const b = px(it.to);
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (!(len > 1.5)) return null;
        const u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
        const size = Math.min(10, 3 + len * 0.3);
        // Label sits beside the shaft, on the side facing away from the panel centre.
        const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        let n = [u[1], -u[0]];
        // For a shaft through the centre that test is a tie, so move away from the horizontal axis instead.
        const off = [m[0] - centre[0], m[1] - centre[1]];
        const lean = off[0] * n[0] + off[1] * n[1];
        const tie = Math.abs(lean) < 4;
        const side = it.side ?? ((tie ? off[1] * n[1] : lean) >= 0 ? 1 : -1);
        n = [n[0] * side, n[1] * side];
        return (
          <g key={i} opacity={it.o}>
            <line
              x1={a[0]}
              y1={a[1]}
              x2={b[0] - u[0] * size * 0.7}
              y2={b[1] - u[1] * size * 0.7}
              stroke={col(it.c)}
              strokeWidth={it.w ?? 2}
              strokeDasharray={it.dash ? '5 4' : undefined}
            />
            <Head from={a} to={b} c={it.c} size={size} />
            {it.label ? <Label x={m[0]} y={m[1]} s={it.label} c={it.c} dx={n[0] * 13} dy={n[1] * 13} /> : null}
          </g>
        );
      }
      case 'pt': {
        const p = px(it.z);
        if (!Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
        let d = [p[0] - origin[0], p[1] - origin[1]];
        if (it.at) d = it.at;
        const l = Math.hypot(d[0], d[1]);
        const u = !it.at && l < 3 ? [-0.7, 0.7] : [d[0] / l, d[1] / l];
        return (
          <g key={i}>
            <circle
              cx={p[0]}
              cy={p[1]}
              r={it.r ?? 4}
              fill={it.open ? 'var(--cx-paper)' : col(it.c)}
              stroke={col(it.c)}
              strokeWidth="1.5"
            />
            {it.label ? <Label x={p[0]} y={p[1]} s={it.label} c={it.c} dx={u[0] * 13} dy={u[1] * 14} /> : null}
          </g>
        );
      }
      case 'text': {
        const p = px(it.z);
        const u = it.push === undefined ? [0, 0] : [Math.cos(it.push), -Math.sin(it.push)];
        return (
          <Label key={i} x={p[0]} y={p[1]} s={it.s} c={it.c} dx={u[0] * 13} dy={u[1] * 12} size={it.size} anchor={it.anchor} />
        );
      }
      default:
        return null;
    }
  };

  return (
    <figure className={styles.panel}>
      <figcaption className={styles.panelTitle}>{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={title}>
        <clipPath id={clip}>
          <rect width={W} height={H} rx="6" />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          <rect width={W} height={H} fill="var(--cx-paper)" />
          {ticks.map(({v, axis}) => {
            const [tx, ty] = px(axis === 'x' ? [v, 0] : [0, v]);
            const zero = Math.abs(v) < 1e-9;
            const num = String(Number(v.toPrecision(6))).replace('-', '−');
            return axis === 'x' ? (
              <g key={`x${v}`}>
                <line x1={tx} x2={tx} y1={0} y2={H} stroke={zero ? 'var(--cx-axis)' : 'var(--cx-grid)'} />
                {!zero && tx > 12 && tx < W - 12 ? (
                  <text x={tx} y={clampTo(origin[1] + 12, 12, H - 5)} textAnchor="middle" className={styles.tick}>
                    {num}
                  </text>
                ) : null}
              </g>
            ) : (
              <g key={`y${v}`}>
                <line y1={ty} y2={ty} x1={0} x2={W} stroke={zero ? 'var(--cx-axis)' : 'var(--cx-grid)'} />
                {!zero && ty > 10 && ty < H - 10 ? (
                  <text x={clampTo(origin[0] - 4, 24, W - 4)} y={ty + 3} textAnchor="end" className={styles.tick}>
                    {num}
                    {panel.ratio || !(panel.imaginary ?? imaginary) ? '' : 'i'}
                  </text>
                ) : null}
              </g>
            );
          })}
          {items.map(draw)}
        </g>
        <rect width={W - 1} height={H - 1} x="0.5" y="0.5" rx="6" fill="none" stroke="var(--cx-grid)" />
      </svg>
    </figure>
  );
}
