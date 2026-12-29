import React, {useEffect, useState} from 'react';
import {loadDiagram} from '@site/src/data/quizDiagrams';
import styles from './styles.module.css';

const toSrc = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

/** Before the answer: scenario with "?" boxes. After: the full picture and hook. */
export default function QuizDiagram({id, revealed}) {
  const [diagram, setDiagram] = useState(null);

  useEffect(() => {
    let live = true;
    setDiagram(null);
    loadDiagram(id)
      .then((d) => {
        if (!live) {
          return;
        }
        if (!d) {
          console.warn(`Quiz diagram not found: ${id}`);
        }
        setDiagram(d || {missing: true});
      })
      .catch((err) => {
        console.warn(`Quiz diagram failed to load: ${id}`, err);
        if (live) {
          setDiagram({missing: true});
        }
      });
    return () => {
      live = false;
    };
  }, [id]);

  if (diagram?.missing) {
    return null;
  }
  return (
    <div className={`${styles.diagram} ${revealed ? styles.diagramRevealed : ''}`}>
      {diagram ? (
        <img
          src={toSrc(revealed ? diagram.after : diagram.before)}
          alt={revealed ? diagram.hook : 'Diagram of the question with the answer hidden'}
        />
      ) : null}
    </div>
  );
}
