import React, {useEffect, useMemo, useRef, useState} from 'react';
import MathText from '@site/src/components/ProblemSet/MathText';
import {colorTex, toneForParam} from '@site/src/components/lesson/varColors';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import PlaneView, {panelRatio} from './complexExplorer/PlaneView';
import {getComplexPreset} from './complexExplorer/presets';
import shared from './formulaExplorer/explorer.module.css';
import styles from './complexExplorer/complex.module.css';

const SWEEP_MS = 7000;

const defaultsOf = (preset) => Object.fromEntries(preset.params.map((p) => [p.key, p.default]));

/**
 * Sweep one slider with requestAnimationFrame. `loop` params wrap round
 * (angles, full journeys); the others bounce between their ends.
 */
function useSweep(params, values, setValues) {
  const [playing, setPlaying] = useState(null);
  const latest = useRef(values);
  latest.current = values;

  useEffect(() => {
    const p = params.find((q) => q.key === playing);
    if (!p) return undefined;
    let pos = (latest.current[p.key] - p.min) / (p.max - p.min);
    let dir = 1;
    if (pos >= 1) {
      if (p.loop) pos = 0;
      else dir = -1;
    }
    let last = performance.now();
    let frame;
    const tick = (now) => {
      pos += (dir * Math.min(now - last, 100)) / (p.ms ?? SWEEP_MS);
      last = now;
      if (p.loop) pos %= 1;
      else if (pos >= 1) [pos, dir] = [1, -1];
      else if (pos <= 0) [pos, dir] = [0, 1];
      const raw = p.min + pos * (p.max - p.min);
      const snapped = p.min + Math.round((raw - p.min) / p.step) * p.step;
      setValues((v) => (v[p.key] === snapped ? v : {...v, [p.key]: Number(snapped.toFixed(6))}));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, params, setValues]);

  return [playing, setPlaying];
}

function Param({p, value, playing, onPlay, onChange}) {
  const decimals = p.step >= 1 ? 0 : p.step >= 0.1 ? 1 : 2;
  const tone = toneForParam(p);
  const ink = tone ? {'--slider-ink': `var(--cx-${tone})`} : undefined;
  return (
    <div style={ink}>
      <div className={styles.paramHead}>
        {p.options ? null : (
          <button
            type="button"
            className={`${styles.play} ${playing ? styles.on : ''}`}
            onClick={onPlay}
            aria-label={`${playing ? 'Pause' : 'Animate'} ${p.label}`}
            title={playing ? 'Pause' : 'Animate this slider'}
          >
            {playing ? '❚❚' : '▶\uFE0E'}
          </button>
        )}
        <span className={styles.paramLabel} style={ink ? {color: 'var(--slider-ink)'} : undefined}>
          {p.label}
        </span>
        {p.options ? null : (
          <span className={styles.paramValue}>
            {value.toFixed(decimals).replace('-', '−')}
            {p.unit ?? ''}
          </span>
        )}
      </div>
      {p.meaning ? <span className={styles.meaning}>{p.meaning}</span> : null}
      {p.options ? (
        <div className={styles.options} role="group" aria-label={p.label}>
          {p.options.map((o) => (
            <button
              key={o.value}
              type="button"
              className={`${styles.option} ${o.value === value ? styles.on : ''}`}
              aria-pressed={o.value === value}
              onClick={() => onChange(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>
      ) : (
        <input
          className={shared.slider}
          type="range"
          min={p.min}
          max={p.max}
          step={p.step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={p.label}
        />
      )}
    </div>
  );
}

/**
 * Interactive complex-plane figure: one or more planes driven by sliders,
 * each of which can be animated. Presets live in complexExplorer/.
 */
export default function ComplexExplorer({preset: id}) {
  const preset = getComplexPreset(id);
  if (!preset) {
    return <CEBlock title="Complex explorer" subtitle={`Unknown preset: ${id}`} />;
  }
  return <Explorer key={id} preset={preset} />;
}

function Explorer({preset}) {
  const [values, setValues] = useState(() => defaultsOf(preset));
  const [playing, setPlaying] = useSweep(preset.params, values, setValues);
  const {panels, stats = [], note} = useMemo(() => preset.compute(values), [preset, values]);

  const ratios = panels.map(panelRatio);
  const wide = panels.length > 1 || ratios[0] > 1.7;

  return (
    <CEBlock
      title={preset.title}
      subtitle={preset.subtitle}
      headerAction={
        <button
          type="button"
          className={styles.reset}
          onClick={() => {
            setPlaying(null);
            setValues(defaultsOf(preset));
          }}
        >
          Reset
        </button>
      }
    >
      <div className={styles.root}>
        {preset.formula ? (
          <div className={styles.formula}>
            <MathText text={colorTex(preset.formula)} />
          </div>
        ) : null}
        <div className={wide ? styles.wide : shared.layout}>
          <div
            className={styles.panels}
            style={{gridTemplateColumns: ratios.map((r) => `minmax(0, ${r.toFixed(3)}fr)`).join(' ')}}
          >
            {panels.map((p, i) => (
              <PlaneView key={i} panel={p} />
            ))}
          </div>
          <div>
            <div className={styles.controls}>
              {preset.params.map((p) => (
                <Param
                  key={p.key}
                  p={p}
                  value={values[p.key]}
                  playing={playing === p.key}
                  onPlay={() => setPlaying(playing === p.key ? null : p.key)}
                  onChange={(v) => {
                    if (playing === p.key) setPlaying(null);
                    setValues((prev) => ({...prev, [p.key]: v}));
                  }}
                />
              ))}
            </div>
            <div className={shared.stats}>
              {stats.map(([label, value]) => (
                <div key={label} className={shared.stat}>
                  <span className={shared.statLabel}>{label}</span>
                  <div className={shared.statValue}>{value}</div>
                </div>
              ))}
            </div>
            {note ? <span className={shared.note}>{note}</span> : null}
          </div>
        </div>
        {preset.fig ? <p className={styles.source}>Our own redrawing of the idea behind book figure {preset.fig}.</p> : null}
      </div>
    </CEBlock>
  );
}
