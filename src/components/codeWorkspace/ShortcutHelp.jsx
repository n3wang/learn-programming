import React, {useEffect, useRef, useState} from 'react';
import chrome from './chrome.module.css';

/**
 * "?" button listing a block's keyboard shortcuts. Shows on hover or focus;
 * a click keeps it open until another click, Escape or a click elsewhere.
 * `items`: [{label, mac: [keys], other: [keys]}]
 */
export default function ShortcutHelp({items}) {
    const [hover, setHover] = useState(false);
    const [pinned, setPinned] = useState(false);
    // Known only in the browser; the server renders the Windows / Linux keys.
    const [isMac, setIsMac] = useState(false);
    const rootRef = useRef(null);
    const open = hover || pinned;

    useEffect(() => {
        setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || ''));
    }, []);

    const close = () => {
        setHover(false);
        setPinned(false);
    };

    useEffect(() => {
        if (!open) return undefined;
        const onPointerDown = (event) => {
            if (!rootRef.current?.contains(event.target)) close();
        };
        const onKeyDown = (event) => {
            if (event.key === 'Escape') close();
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown, true);
            document.removeEventListener('keydown', onKeyDown, true);
        };
    }, [open]);

    return (
        <span
            ref={rootRef}
            className={chrome.shortcutHelp}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onBlur={close}
        >
            <button
                type="button"
                className={chrome.shortcutHelpBtn}
                aria-label="Keyboard shortcuts"
                aria-expanded={open}
                onFocus={() => setHover(true)}
                onClick={() => (pinned ? close() : setPinned(true))}
            >
                ?
            </button>
            {open ? (
                <div className={chrome.shortcutPopover} role="tooltip">
                    <div className={chrome.shortcutTitle}>Keyboard shortcuts</div>
                    <dl className={chrome.shortcutList}>
                        {items.map((item) => (
                            <div key={item.label} className={chrome.shortcutRow}>
                                <dt>{item.label}</dt>
                                <dd className="notranslate" translate="no">
                                    {(isMac ? item.mac : item.other).map((key) => (
                                        <kbd key={key}>{key}</kbd>
                                    ))}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            ) : null}
        </span>
    );
}
