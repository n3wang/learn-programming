/** Put this attribute on every block that has page-wide keyboard shortcuts. */
export const SHORTCUT_ATTR = 'data-shortcut-target';

let lastUsed = null;

if (typeof window !== 'undefined') {
    const remember = (event) => {
        lastUsed = event.target?.closest?.(`[${SHORTCUT_ATTR}]`) || null;
    };
    window.addEventListener('pointerdown', remember, true);
    window.addEventListener('focusin', remember, true);
}

function visibleHeight(el) {
    const box = el.getBoundingClientRect();
    if (!box.width) return 0;
    return Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
}

/**
 * The one block a shortcut acts on. Focus alone is not enough: it falls back to
 * the page when a clicked button disappears (Start) or plain text is clicked.
 * Order: full screen, focused, last used, then the one filling most of the window.
 */
export function pickShortcutTarget(event) {
    const blocks = [...document.querySelectorAll(`[${SHORTCUT_ATTR}]`)];
    const open = blocks.find((el) => el.dataset.fullscreen === 'true');
    const focused = blocks.find((el) => el.contains(event.target));
    // Typing somewhere else, such as a note or the site search.
    if (!focused && event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) {
        return null;
    }
    if (open) return open;
    if (focused && visibleHeight(focused) > 0) return focused;
    if (blocks.includes(lastUsed) && visibleHeight(lastUsed) > 0) return lastUsed;

    let best = null;
    let bestHeight = 0;
    for (const el of blocks) {
        const height = visibleHeight(el);
        if (height > bestHeight) {
            best = el;
            bestHeight = height;
        }
    }
    return best;
}

/** True when nothing is focused and the block is the one in use. */
export function isIdleOwner(event, root) {
    return (
        event.target === document.body &&
        (root.dataset.fullscreen === 'true' || lastUsed === root)
    );
}
