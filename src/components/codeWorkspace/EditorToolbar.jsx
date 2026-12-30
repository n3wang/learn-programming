import React from 'react';
import chrome from './chrome.module.css';
import ShortcutHelp from './ShortcutHelp';

export default function EditorToolbar({
    badge,
    practice,
    exam, // deprecated alias
    filename,
    saveLabel,
    meta,
    running,
    onRun,
    onReset,
    runLabel = '▶ Run',
    runningLabel = 'Running…',
    hideRun = false,
    // Optional second action: grade the code, while Run only shows its output.
    onRunTests,
    testing = false,
    testsLabel = '> Tests',
    testingLabel = 'Testing…',
    shortcuts,
    fullScreen = false,
    onToggleFullScreen,
    children,
}) {
    const isPractice = practice || exam;
    const busy = running || testing;
    return (
        <div className={chrome.toolbar}>
            <span className={`${chrome.badge} ${isPractice ? chrome.badgePractice : ''}`}>{badge}</span>
            <span className={chrome.fileTab}>{filename}</span>
            <span className={chrome.saveHint}>{saveLabel}</span>
            {meta ? <span className={chrome.meta}>{meta}</span> : null}
            <div className={chrome.actions}>
                {children}
                {shortcuts?.length ? <ShortcutHelp items={shortcuts} /> : null}
                {onToggleFullScreen ? (
                    <button
                        type="button"
                        className={`${chrome.resetBtn} ${chrome.fullScreenBtn}`}
                        onClick={onToggleFullScreen}
                        aria-pressed={fullScreen}
                        aria-keyshortcuts="Alt+Shift+F"
                    >
                        {fullScreen ? 'ExitFull' : 'Full'}
                    </button>
                ) : null}
                <button type="button" className={chrome.resetBtn} onClick={onReset} disabled={busy}>
                    Reset
                </button>
                {onRunTests ? (
                    <button type="button" className={chrome.testsBtn} onClick={onRunTests} disabled={busy}>
                        {testing ? testingLabel : testsLabel}
                    </button>
                ) : null}
                {!hideRun && onRun ? (
                    <button type="button" className={chrome.runBtn} onClick={onRun} disabled={busy}>
                        {running ? runningLabel : runLabel}
                    </button>
                ) : null}
            </div>
        </div>
    );
}
