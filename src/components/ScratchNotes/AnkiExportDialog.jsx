import React, {useEffect, useMemo, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {CARDS} from '@site/src/data/cards';
import {buildLevels, findDoc} from '@site/src/data/anki/levels';
import {exportToAnki, lessonQuizzes, loadQuizIndex} from './ankiExport';
import styles from './styles.module.css';

/** Rough size of the file: a question carries two drawings, a card is only text. */
const sizeLabel = (questions, cards) => {
  const mb = (questions * 7.2 + cards * 0.3) / 1024;
  return mb < 1 ? 'under 1 MB' : `about ${Math.round(mb)} MB`;
};

/** Asks how far up from the open lesson to export, then downloads the Anki file. */
export default function AnkiExportDialog({onClose, localize}) {
  const dialog = useRef(null);
  const pathname = useLocation().pathname;
  const {baseUrl} = useDocusaurusContext().siteConfig;
  const [index, setIndex] = useState(null);
  const [picked, setPicked] = useState('');
  const [withChoice, setWithChoice] = useState(true);
  const [withOrder, setWithOrder] = useState(false);
  const [withCards, setWithCards] = useState(false);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
    let live = true;
    loadQuizIndex().then(
      (loaded) => live && setIndex(loaded),
      (error) => live && setStatus(`Could not load the lesson list: ${error.message}`),
    );
    return () => {
      live = false;
    };
  }, []);

  const levels = useMemo(() => {
    const doc = index && findDoc(index.docs, pathname);
    return doc ? buildLevels(index, doc, CARDS, baseUrl) : [];
  }, [index, pathname, baseUrl]);

  // Start at the course, three folders deep (fundamentals / area / course), when there is one.
  const course = levels.find((l) => !l.lesson && l.dir.split('/').length <= 3);
  const level = levels.find((l) => l.key === picked) || course || levels[0];
  const kinds = [withChoice && 'choice', withOrder && 'order'].filter(Boolean);
  const questions = level ? kinds.reduce((n, kind) => n + level[kind], 0) : 0;
  const cards = level && withCards ? level.cards.length : 0;

  async function run() {
    setBusy(true);
    setStatus('Preparing the file…');
    try {
      const {name, count} = await exportToAnki({
        deck: level.label,
        lessons: kinds.length ? await lessonQuizzes(index, level) : [],
        kinds,
        cards: withCards ? localize(level.cards) : [],
        onProgress: (done, total) => setStatus(`Drawing question ${done} of ${total}…`),
      });
      setStatus(`Downloaded ${name} (${count} notes). In Anki: File → Import.`);
    } catch (error) {
      setStatus(`Export failed: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      className={styles.exportDialog}
      aria-label="Export to Anki"
      onClose={onClose}
      // Escape closes this dialog only, not the panel behind it.
      onKeyDown={(e) => e.key === 'Escape' && e.stopPropagation()}>
      <h3 className={styles.wikiTitle}>Export to Anki</h3>
      {!index && !status ? <p className={styles.empty}>Loading the lesson list…</p> : null}
      {index && !levels.length ? (
        <p className={styles.empty}>Open any lesson of the course you want, then export.</p>
      ) : null}
      {levels.length ? (
        <>
          <fieldset className={styles.exportLevels} disabled={busy}>
            <legend className={styles.sectionLabel}>How far up</legend>
            {levels.map((l) => (
              <label key={l.key} className={styles.exportLevel}>
                <input type="radio" name="anki-level" checked={l.key === level.key} onChange={() => setPicked(l.key)} />
                <span>
                  {l.lesson ? `This lesson: ${l.label}` : l.label}
                  <span className={styles.rowDate}> {l.choice} multiple choice with diagrams</span>
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset className={styles.exportLevels} disabled={busy}>
            <legend className={styles.sectionLabel}>Include</legend>
            <label className={styles.exportLevel}>
              <input type="checkbox" checked={withChoice} onChange={(e) => setWithChoice(e.target.checked)} />
              <span>
                Multiple choice with diagrams <span className={styles.rowDate}>{level.choice}</span>
              </span>
            </label>
            <label className={styles.exportLevel}>
              <input type="checkbox" checked={withOrder} onChange={(e) => setWithOrder(e.target.checked)} />
              <span>
                Ordering questions with diagrams <span className={styles.rowDate}>{level.order}</span>
              </span>
            </label>
            <label className={styles.exportLevel}>
              <input type="checkbox" checked={withCards} onChange={(e) => setWithCards(e.target.checked)} />
              <span>
                Term cards <span className={styles.rowDate}>{level.cards.length}</span>
              </span>
            </label>
          </fieldset>
        </>
      ) : null}
      {status ? (
        <p className={styles.empty} role="status">
          {status}
        </p>
      ) : null}
      <div className={styles.exportActions}>
        <button type="button" className={styles.wikiPracticeBtn} onClick={() => dialog.current?.close()}>
          Close
        </button>
        {levels.length ? (
          <button type="button" className={styles.wikiPracticeBtn} disabled={busy || !(questions + cards)} onClick={run}>
            Export {questions + cards} notes ({sizeLabel(questions, cards)})
          </button>
        ) : null}
      </div>
    </dialog>
  );
}
