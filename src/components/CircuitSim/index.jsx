/**
 * <CircuitSim> — an analog circuit simulator for any lesson.
 *
 * Embeds the self-hosted CircuitJS1 (static/circuitjs/, GPL-2.0). It loads only
 * when the reader asks for it, and pauses while scrolled out of view.
 *
 *   <CircuitSim title="RC low-pass" circuit={`$ 1 ...`}>
 *     - What to try, in Markdown.
 *   </CircuitSim>
 *
 * To author a circuit: build it in any <CircuitSim>, then File → Export As Text,
 * and paste the result into `circuit`. Alternatively `example="lrc.txt"` loads
 * one of the bundled examples (static/circuitjs/circuitjs/circuits/), and with
 * neither prop the reader gets the simulator's default circuit to edit.
 */
import React, {useCallback, useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useHtmlColorMode from '@site/src/components/codeWorkspace/useHtmlColorMode';
import chrome from '@site/src/components/codeWorkspace/chrome.module.css';
import styles from './styles.module.css';

export default function CircuitSim({
    title = 'Circuit',
    circuit,
    example,
    height = 520,
    children,
}) {
    const simUrl = useBaseUrl('/circuitjs/circuitjs.html');
    const colorMode = useHtmlColorMode();
    // The URL is fixed at start: a theme switch must not wipe the reader's edits.
    const [src, setSrc] = useState(null);
    const [runId, setRunId] = useState(0);
    const [fullScreen, setFullScreen] = useState(false);
    const frameRef = useRef(null);
    const pausedByScroll = useRef(false);

    const buildSrc = useCallback(() => {
        const params = new URLSearchParams({
            whiteBackground: String(colorMode !== 'dark'),
            usResistors: 'true',
        });
        if (circuit) params.set('cct', circuit.trim() + '\n');
        else if (example) params.set('startCircuit', example);
        return `${simUrl}?${params}`;
    }, [simUrl, colorMode, circuit, example]);

    const start = () => setSrc(buildSrc());
    const restart = () => {
        setSrc(buildSrc());
        setRunId((n) => n + 1);
    };

    useEffect(() => {
        const frame = frameRef.current;
        if (!frame || typeof IntersectionObserver === 'undefined') return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            const api = frame.contentWindow?.CircuitJS1;
            if (!api) return;
            if (!entry.isIntersecting && api.isRunning()) {
                api.setSimRunning(false);
                pausedByScroll.current = true;
            } else if (entry.isIntersecting && pausedByScroll.current) {
                api.setSimRunning(true);
                pausedByScroll.current = false;
            }
        });
        observer.observe(frame);
        return () => observer.disconnect();
    }, [src, runId]);

    useEffect(() => {
        if (!fullScreen) return undefined;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setFullScreen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [fullScreen]);

    return (
        <div
            className={`${chrome.shell} ${fullScreen ? chrome.shellFullScreen : ''}`}
            data-circuit-full={fullScreen ? '' : undefined}
        >
            <div className={chrome.intro}>
                <div className={chrome.titleRow}>
                    <span className={`${chrome.badge} ${chrome.badgePractice}`}>Simulator</span>
                    <h3 className={chrome.title}>{title}</h3>
                </div>
                {children ? <div className={styles.notes}>{children}</div> : null}
            </div>

            {src ? (
                <>
                    <div className={chrome.toolbar}>
                        <span className={chrome.meta}>
                            Click a switch to flip it · double-click a part to change its value
                        </span>
                        <div className={chrome.actions}>
                            <button
                                type="button"
                                className={chrome.resetBtn}
                                onClick={() => setFullScreen((on) => !on)}
                                aria-pressed={fullScreen}
                            >
                                {fullScreen ? 'ExitFull' : 'Full'}
                            </button>
                            <button type="button" className={chrome.resetBtn} onClick={restart}>
                                Reset
                            </button>
                            <a className={styles.link} href={src} target="_blank" rel="noopener noreferrer">
                                New tab
                            </a>
                        </div>
                    </div>
                    <iframe
                        key={runId}
                        ref={frameRef}
                        className={styles.frame}
                        style={{height: fullScreen ? undefined : height}}
                        src={src}
                        title={`${title} — circuit simulator`}
                    />
                </>
            ) : (
                <div className={styles.poster}>
                    <button type="button" className={chrome.runBtn} onClick={start}>
                        ▶ Start simulation
                    </button>
                    <span className={chrome.meta}>Runs in your browser · CircuitJS1</span>
                </div>
            )}
        </div>
    );
}
