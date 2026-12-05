import React, {useEffect, useState} from 'react';
import {
  STATS_ROW_MS,
  statsPageBeatSeconds,
  statsPageCount,
  statsReadySeconds,
  statsRowsPerPage,
} from './statsPack';
import styles from './styles.module.css';

/**
 * Sales ledger for City ledger questions — big-screen only (phones look up).
 *
 * Guess flip: headers-only ready beat → each 8-row table drips in one-by-one
 * (500ms each) → beat counter → next table (1–4 by difficulty) / close.
 * Bet/reveal (`mode="full"`) shows the whole table.
 */
export default function StatsTable({table, lang = 'en', mode = 'full', roundKey = '0', closedMessage}) {
  const rows = (table && table.rows) || [];
  const columns = (table && table.columns) || [];
  const zh = lang === 'zh';
  const perPage = statsRowsPerPage(table);
  const pages = statsPageCount(table);
  const flipping = mode === 'flip' && rows.length > 0;

  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!flipping) {
      setTick(0);
      return undefined;
    }
    setTick(0);
    const started = Date.now();
    const id = setInterval(() => setTick(Date.now() - started), 50);
    return () => clearInterval(id);
  }, [flipping, pages, roundKey]);

  if (!rows.length) return null;

  function cell(row, key) {
    if (key === 'name') return zh ? row.nameZh || row.name : row.name;
    if (key === 'category') return zh ? row.categoryZh || row.category : row.category;
    if (key === 'district') return zh ? row.districtZh || row.district : row.district;
    if (key === 'price' || key === 'count') return row[key];
    return row[key] ?? '';
  }

  const elapsedMs = tick;
  let phase = 'full'; // full | ready | reveal | beat | closed
  let pageIndex = 0;
  let visibleCount = rows.length;
  let timerLeft = 0;
  let pageRows = rows;

  if (flipping) {
    const readyMs = statsReadySeconds(table) * 1000;
    const beatMs = statsPageBeatSeconds(table) * 1000;
    if (elapsedMs < readyMs) {
      phase = 'ready';
      visibleCount = 0;
      timerLeft = (readyMs - elapsedMs) / 1000;
    } else {
      let t = elapsedMs - readyMs;
      let found = false;
      for (let p = 0; p < pages; p++) {
        const start = p * perPage;
        const page = rows.slice(start, start + perPage);
        const n = page.length;
        // Each row owns a full STATS_ROW_MS slot; beat starts only after the last slot ends.
        const revealMs = n * STATS_ROW_MS;
        const cycleMs = revealMs + beatMs;
        if (t < cycleMs) {
          found = true;
          pageIndex = p;
          pageRows = page;
          if (t < revealMs) {
            phase = 'reveal';
            visibleCount = Math.min(n, Math.floor(t / STATS_ROW_MS) + 1);
            timerLeft = 0; // no beat countdown while rows are still dripping
          } else {
            phase = 'beat';
            visibleCount = n;
            timerLeft = (beatMs - (t - revealMs)) / 1000;
          }
          break;
        }
        t -= cycleMs;
      }
      if (!found) {
        phase = 'closed';
        visibleCount = 0;
        pageRows = [];
      }
    }
  }

  const slice = flipping ? pageRows.slice(0, visibleCount) : rows;
  const showTimer = phase === 'ready' || phase === 'beat';
  const salesTotal = slice.reduce((sum, row) => sum + (row.count || 0), 0);
  const earningsTotal = slice.reduce((sum, row) => sum + (row.price || 0) * (row.count || 0), 0);
  const showTotals = phase !== 'ready' && phase !== 'closed' && slice.length > 0;

  const pageLabel =
    phase === 'ready'
      ? zh
        ? `准备 · 共 ${pages} 页`
        : `Get ready · ${pages} pages`
      : phase === 'closed'
        ? zh
          ? `账本已合上 · 共 ${pages} 页`
          : `Ledger closed · ${pages} pages`
        : phase === 'reveal'
          ? zh
            ? `第 ${pageIndex + 1} / ${pages} 页 · 逐行 ${visibleCount}/${pageRows.length}`
            : `Page ${pageIndex + 1} / ${pages} · row ${visibleCount}/${pageRows.length}`
          : zh
            ? `第 ${pageIndex + 1} / ${pages} 页 · 计时`
            : `Page ${pageIndex + 1} / ${pages} · beat`;

  const headerRow = (
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col.key} scope="col">
            {zh ? col.zh : col.en}
          </th>
        ))}
      </tr>
    </thead>
  );

  return (
    <div className={styles.statsTableWrap} data-mode={mode} data-phase={flipping ? phase : 'full'}>
      {flipping && (
        <div className={styles.statsPageBar} aria-live="polite">
          <span className={styles.statsPageCount}>{pageLabel}</span>
          {showTimer && (
            <span className={styles.statsPageTimer} aria-hidden="true">
              {Math.ceil(Math.max(0, timerLeft))}s
            </span>
          )}
        </div>
      )}
      {phase === 'closed' ? (
        <p className={styles.statsClosed}>
          {closedMessage ||
            (zh ? '记住数字，在手机上作答。' : 'Remember the numbers — type your guess on your phone.')}
        </p>
      ) : (
        <table className={styles.statsTable}>
          {headerRow}
          <tbody>
            {phase === 'ready' ? (
              <tr className={styles.statsReadyRow}>
                <td colSpan={columns.length}>
                  {zh ? '先看清题目，账本马上翻开。' : 'Read the question — the ledger opens next.'}
                </td>
              </tr>
            ) : (
              slice.map((row, i) => (
                <tr
                  key={`${row.name}-${row.district}-${pageIndex}-${i}`}
                  className={flipping ? styles.statsRowIn : undefined}>
                  {columns.map((col) => (
                    <td key={col.key} data-col={col.key}>
                      {cell(row, col.key)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
          {showTotals && (
            <tfoot>
              <tr className={styles.statsTotalRow}>
                <td colSpan={3}>{zh ? '本表合计' : 'Table total'}</td>
                <td data-col="count">{salesTotal}</td>
                <td data-col="district">
                  {earningsTotal}
                  {zh ? ' 金币' : ' coins'}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      )}
    </div>
  );
}
