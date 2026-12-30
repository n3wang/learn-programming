import React, {useState} from 'react';
import styles from './styles.module.css';

const round = (n) => Math.round(n * 10) / 10;

/**
 * Image cloze: boxes hide parts of a picture until clicked.
 *
 *   boxes={[[x, y, width, height], ...]}   in % of the image
 *   boxes="draw"                           drag on the image to make that list
 */
export default function ClozeImage({src, alt, boxes}) {
  const drawing = boxes === 'draw';
  const [shown, setShown] = useState([]); // indexes of revealed boxes
  const [drawn, setDrawn] = useState([]);
  const [drag, setDrag] = useState(null); // [from, to] while dragging

  const point = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const pct = (v, size) => Math.min(100, Math.max(0, (v / size) * 100));
    return [pct(e.clientX - r.left, r.width), pct(e.clientY - r.top, r.height)];
  };
  const toBox = ([a, b]) =>
    [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])].map(round);

  const handlers = drawing
    ? {
        onPointerDown: (e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrag([point(e), point(e)]);
        },
        onPointerMove: (e) => drag && setDrag([drag[0], point(e)]),
        onPointerUp: (e) => {
          if (!drag) return;
          const box = toBox([drag[0], point(e)]);
          if (box[2] > 1 && box[3] > 1) setDrawn([...drawn, box]); // ignore stray clicks
          setDrag(null);
        },
      }
    : {};

  const list = drawing ? [...drawn, ...(drag ? [toBox(drag)] : [])] : boxes;
  const allShown = shown.length === list.length;
  const toggle = (i) => setShown(shown.includes(i) ? shown.filter((n) => n !== i) : [...shown, i]);

  return (
    <>
      <div className={`${styles.cloze} ${drawing ? styles.drawing : ''}`} {...handlers}>
        <img src={src} alt={alt} draggable={false} />
        {list.map(([x, y, width, height], i) => {
          const open = shown.includes(i);
          return (
            <button
              key={i}
              type="button"
              className={open ? styles.open : styles.hidden}
              style={{left: `${x}%`, top: `${y}%`, width: `${width}%`, height: `${height}%`}}
              onClick={drawing ? undefined : () => toggle(i)}
              aria-label={`${open ? 'Hide' : 'Reveal'} label ${i + 1} of ${list.length}`}
              aria-pressed={open}
            >
              {open ? '' : '?'}
            </button>
          );
        })}
      </div>

      <div className={styles.clozeBar}>
        {drawing ? (
          <>
            <code>{`cloze={${JSON.stringify(drawn)}}`}</code>
            <button type="button" onClick={() => setDrawn(drawn.slice(0, -1))}>
              Undo
            </button>
          </>
        ) : (
          <>
            <span>
              {shown.length} / {list.length} revealed
            </span>
            <button type="button" onClick={() => setShown(allShown ? [] : list.map((_, i) => i))}>
              {allShown ? 'Hide all' : 'Show all'}
            </button>
          </>
        )}
      </div>
    </>
  );
}
