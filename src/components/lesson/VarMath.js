import React, {useEffect, useState} from 'react';
import {createPortal} from 'react-dom';
import katex from 'katex';
import {katexRenderOptions} from '@site/src/utils/katexOptions';
import {BOOK_NOTES, VAR_LETTERS, colorTex} from './varColors';

function renderTex(tex, display) {
  return katex.renderToString(colorTex(tex), katexRenderOptions({displayMode: display}));
}

/** A formula whose `\v{name}` letters are coloured. `display` sets a display equation. */
export function VarMath({tex, display = false}) {
  const html = renderTex(tex, display);
  if (display) {
    return <div className="cx-var-math" dangerouslySetInnerHTML={{__html: html}} />;
  }
  return <span dangerouslySetInnerHTML={{__html: html}} />;
}

/** Prose with `$...$` / `$$...$$` snippets; `\v{name}` inside the math is coloured. */
export function VarText({text, block = false}) {
  if (!text) return null;
  const parts = [];
  let last = 0;
  let match;
  let key = 0;
  const MATH_RE = /\$\$([^$]+)\$\$|\$([^$]+)\$/g;
  while ((match = MATH_RE.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const display = match[1] !== undefined;
    const expr = (display ? match[1] : match[2]).trim();
    const Tag = display ? 'div' : 'span';
    parts.push(
      <Tag key={key++} className={display ? 'cx-var-math' : undefined} dangerouslySetInnerHTML={{__html: renderTex(expr, display)}} />,
    );
    last = MATH_RE.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return block ? <p>{parts}</p> : <>{parts}</>;
}

function useTocSlot() {
  const [host, setHost] = useState(undefined);

  useEffect(() => {
    let slot = null;
    const place = () => {
      const toc = document.querySelector('.theme-doc-toc-desktop');
      const visible = toc && getComputedStyle(toc).display !== 'none' && toc.getBoundingClientRect().width > 40;
      if (!visible) {
        setHost(null);
        return;
      }
      slot = toc.querySelector(':scope > .cx-var-key-slot');
      if (!slot) {
        slot = document.createElement('div');
        slot.className = 'cx-var-key-slot';
        toc.insertBefore(slot, toc.firstChild);
      }
      setHost(slot);
    };
    place();
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('resize', place);
      slot?.remove();
    };
  }, []);

  return host;
}

const LETTER_KEY_OPEN = 'lp.letterKeyOpen';

function listIds(ids) {
  if (typeof ids === 'string') return ids.split(/\s+/).filter(Boolean);
  return ids || [];
}

/** Colour key for the letters named in `ids`. On a wide page it sits in the right-hand column. */
export function VarKey({ids, notes: own, book}) {
  const notes = own ?? BOOK_NOTES[book];
  const rows = listIds(ids)
    .map((id) => {
      const row = VAR_LETTERS[id];
      if (!row) return null;
      const what = notes && notes[id] ? notes[id] : row.what;
      return {...row, id, what};
    })
    .filter(Boolean);
  const host = useTocSlot();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(LETTER_KEY_OPEN) === '0') setOpen(false);
    } catch {
      // Private mode: the list stays open for this visit.
    }
  }, []);

  if (!rows.length || host === undefined) return null;

  const toggle = () => {
    setOpen((value) => {
      const next = !value;
      try {
        window.localStorage.setItem(LETTER_KEY_OPEN, next ? '1' : '0');
      } catch {
        // The toggle still works until the next page load.
      }
      return next;
    });
  };

  const list = (
    <div className={`${host ? 'cx-var-key-side' : 'cx-var-key-block'}${open ? '' : ' is-collapsed'}`}>
      <button type="button" className="cx-var-key-title" aria-expanded={open} onClick={toggle}>
        <span className="cx-var-key-caret" aria-hidden="true" />
        Letters
      </button>
      {open ? (
      <ul className="cx-var-key">
        {rows.map((row) => (
          <li key={row.id}>
            <span className={`cx-var-swatch cx-var-${row.tone}`}>
              {row.read ? <span className="cx-var-read">{row.read}</span> : null}
              <span className="cx-var-glyph" aria-hidden={row.read ? 'true' : undefined}>
                {row.say}
              </span>
            </span>
            <span className="cx-var-what">{row.what}</span>
          </li>
        ))}
      </ul>
      ) : null}
    </div>
  );
  return host ? createPortal(list, host) : list;
}
