import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import EditorToolbar from '@site/src/components/codeWorkspace/EditorToolbar';
import useCodeDraft from '@site/src/components/codeWorkspace/useCodeDraft';
import {makeDraftId, markPracticeComplete} from '@site/src/components/codeWorkspace/drafts';
import {noTranslateClass} from '@site/src/components/codeWorkspace/noTranslate';
import chrome from '@site/src/components/codeWorkspace/chrome.module.css';
import {
    fetchPistonExecute,
    resolvePistonExecuteUrl,
} from '@site/src/api/pistonClient';
import styles from './styles.module.css';

function collectOutput(data) {
    const runResult = data.run || {};
    const compile = data.compile || {};
    let text = '';
    if (compile.stderr) text += compile.stderr;
    if (compile.stdout) text += (text ? '\n' : '') + compile.stdout;
    if (runResult.stdout) text += (text ? '\n' : '') + runResult.stdout;
    if (runResult.stderr) text += (text ? '\n' : '') + runResult.stderr;
    const stdout = String(runResult.stdout || '')
        .replace(/\r\n/g, '\n')
        .replace(/\n$/, '');
    return {
        text: text.replace(/\r\n/g, '\n'),
        stdout,
        compileFailed: compile.code != null && compile.code !== 0,
        exitCode: compile.code != null && compile.code !== 0 ? compile.code : runResult.code ?? 0,
    };
}

function normalize(s) {
    return String(s || '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
}

function passesTest(output, test) {
    const source = output.stdout !== undefined ? output.stdout : output.text;
    const hay = test.exact ? source : normalize(source);
    if (test.equals != null) {
        const want = test.exact ? test.equals : normalize(test.equals);
        return hay === want;
    }
    const needles = test.includes || [];
    return needles.every((n) => hay.includes(test.exact ? n : normalize(n)));
}

function expectedDisplay(test) {
    if (test.equals != null && test.equals !== '') return String(test.equals);
    if (Array.isArray(test.includes) && test.includes.length) {
        return test.includes.map(String).join('\n');
    }
    return '(any output)';
}

/**
 * Bidirectional Blockly ↔ Python editor (BlockMirror) with Piston execution.
 *
 * Use for intro algorithm lessons. Prefer CodeExercise / PistonRunner alone
 * when students need libraries (pandas, matplotlib, …).
 */
export default function PythonBlocksEditor({
    title = 'Python blocks',
    prompt = '',
    starter = 'print("Hello")\n',
    height = '420px',
    filename = 'main.py',
    version = '*',
    api,
    storageKey,
    stdin: initialStdin = '',
    showStdin = false,
    wrapPrefix = '',
    wrapSuffix = '',
    tests = [],
}) {
    const {siteConfig} = useDocusaurusContext();
    const {pathname} = useLocation();
    const frameBase = useBaseUrl('/blockmirror/frame.html');
    const iframeRef = useRef(null);
    const requestIdRef = useRef(0);
    const pendingRef = useRef(new Map());
    const editorId = useMemo(
        () =>
            storageKey ||
            `pb-${pathname}-${title}`.replace(/[^\w.-]+/g, '_').slice(0, 120),
        [storageKey, pathname, title]
    );
    const frameSrc = useMemo(
        () => `${frameBase}${frameBase.includes('?') ? '&' : '?'}id=${encodeURIComponent(editorId)}`,
        [frameBase, editorId]
    );

    const draftId = useMemo(
        () => storageKey || makeDraftId('pyblocks', pathname, [title, starter].join('\0')),
        [storageKey, pathname, title, starter]
    );
    const {code, setCode, stdin, setStdin, saveLabel, reset} = useCodeDraft(
        draftId,
        starter,
        initialStdin
    );

    // Run with a blank stdin box falls back to this, so input() gets a real value.
    const sampleStdin = initialStdin || tests.find((t) => t.stdin)?.stdin || '';

    const [ready, setReady] = useState(false);
    const [running, setRunning] = useState(false);
    const [output, setOutput] = useState('');
    const [isError, setIsError] = useState(false);
    const [split, setSplit] = useState(false);
    const [results, setResults] = useState(null);
    const codeRef = useRef(code);
    codeRef.current = code;
    const runFromFrameRef = useRef(null);

    const postToFrame = useCallback((msg) => {
        const win = iframeRef.current?.contentWindow;
        if (!win) return;
        win.postMessage({target: 'python-blocks', editorId, ...msg}, '*');
    }, [editorId]);

    const askCode = useCallback(() => {
        return new Promise((resolve) => {
            const requestId = ++requestIdRef.current;
            pendingRef.current.set(requestId, resolve);
            postToFrame({type: 'getCode', requestId});
            setTimeout(() => {
                if (pendingRef.current.has(requestId)) {
                    pendingRef.current.delete(requestId);
                    resolve(codeRef.current);
                }
            }, 800);
        });
    }, [postToFrame]);

    useEffect(() => {
        function onMessage(event) {
            const data = event.data;
            if (!data || data.source !== 'python-blocks') return;
            // Only handle events from this instance's iframe.
            if (data.editorId !== editorId) return;
            if (iframeRef.current && event.source && event.source !== iframeRef.current.contentWindow) {
                return;
            }

            if (data.type === 'ready') {
                setReady(true);
                postToFrame({type: 'setCode', code: codeRef.current});
                postToFrame({type: 'setHasTests', hasTests: tests.length > 0});
                postToFrame({type: 'setRunning', running: false});
                return;
            }
            if (data.type === 'change' && typeof data.code === 'string') {
                setCode(data.code);
                return;
            }
            if (data.type === 'run') {
                if (typeof data.code === 'string') setCode(data.code);
                runFromFrameRef.current?.(data.code, data.mode === 'check' ? 'check' : 'run');
                return;
            }
            if (data.type === 'code') {
                const resolve = pendingRef.current.get(data.requestId);
                if (resolve) {
                    pendingRef.current.delete(data.requestId);
                    resolve(data.code || '');
                }
            }
        }
        window.addEventListener('message', onMessage);
        return () => window.removeEventListener('message', onMessage);
    }, [postToFrame, setCode, tests.length, editorId]);

    const buildProgram = useCallback(
        (src) => `${wrapPrefix || ''}${src}${wrapSuffix || ''}`,
        [wrapPrefix, wrapSuffix]
    );

    const runOnce = useCallback(
        async (src, testStdin = '') => {
            const endpoint = resolvePistonExecuteUrl(api, siteConfig);
            const res = await fetchPistonExecute(endpoint, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    language: 'python',
                    version,
                    stdin: testStdin,
                    files: [{name: filename, content: buildProgram(src)}],
                    run_timeout: 20000,
                    run_cpu_time: 15000,
                }),
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.message || res.statusText || 'Piston error');
            }
            return collectOutput(await res.json());
        },
        [api, siteConfig, version, filename, buildProgram]
    );

    const execute = useCallback(
        async (presetCode, mode = 'run') => {
            const checking = mode === 'check' && tests.length > 0;
            const action = checking ? 'check' : 'run';
            setSplit(true);
            setRunning(true);
            setIsError(false);
            setResults(null);
            setOutput(checking ? 'Checking…' : 'Running…');
            postToFrame({
                type: 'setRunning',
                running: true,
                active: action,
            });
            try {
                const src =
                    typeof presetCode === 'string' && presetCode.length
                        ? presetCode
                        : await askCode();
                setCode(src);

                if (!checking) {
                    const out = await runOnce(src, stdin.trim() ? stdin : sampleStdin);
                    if (out.compileFailed || out.exitCode) setIsError(true);
                    setOutput(out.text || '(no output)');
                    return;
                }

                const next = [];
                for (const test of tests) {
                    try {
                        const out = await runOnce(src, test.stdin ?? '');
                        if (out.compileFailed) {
                            next.push({
                                name: test.name || 'Test',
                                pass: false,
                                detail: 'Did not compile:\n' + out.text,
                            });
                            continue;
                        }
                        const ok = passesTest(out, test);
                        next.push({
                            name: test.name || 'Test',
                            pass: ok,
                            detail: ok
                                ? 'Output matched.'
                                : `Expected:\n${expectedDisplay(test)}\n\nGot:\n${out.stdout || out.text || '(no output)'}`,
                        });
                    } catch (e) {
                        next.push({
                            name: test.name || 'Test',
                            pass: false,
                            detail: e.message,
                        });
                    }
                }
                setResults(next);
                const allPass = next.length > 0 && next.every((r) => r.pass);
                setIsError(!allPass);
                setOutput(
                    next
                        .map((r) => `${r.pass ? '✓' : '✗'} ${r.name}\n${r.detail}`)
                        .join('\n\n')
                );
                if (allPass) {
                    markPracticeComplete(draftId, {
                        code: src,
                        title,
                        pathname,
                        lang: 'python',
                        starter,
                    }).catch(() => {});
                }
            } catch (e) {
                setIsError(true);
                setOutput('Could not reach Piston: ' + e.message);
            } finally {
                setRunning(false);
                postToFrame({type: 'setRunning', running: false});
            }
        },
        [askCode, setCode, tests, stdin, sampleStdin, runOnce, draftId, title, pathname, starter, postToFrame]
    );

    runFromFrameRef.current = execute;

    const handleReset = useCallback(() => {
        reset();
        setResults(null);
        setOutput('');
        setIsError(false);
        setSplit(false);
        postToFrame({type: 'setCode', code: starter});
    }, [reset, postToFrame, starter]);

    const stdinVisible = showStdin || initialStdin.length > 0;
    const passed = results?.filter((r) => r.pass).length ?? 0;
    const planned = tests.length;

    return (
        <div className={chrome.shell}>
            <div className={chrome.intro}>
                {title ? (
                    <div className={chrome.titleRow}>
                        <span className={`${chrome.badge} ${chrome.badgePractice}`}>Blocks</span>
                        <h3 className={chrome.title}>{title}</h3>
                    </div>
                ) : null}
                {prompt ? <p className={chrome.prompt}>{prompt}</p> : null}
            </div>

            <EditorToolbar
                badge="Python"
                practice
                filename={filename}
                saveLabel={saveLabel}
                meta={ready ? null : 'Loading editor…'}
                running={running}
                onReset={handleReset}
                hideRun
            />

            {stdinVisible ? (
                <label className={styles.stdinRow}>
                    <span>stdin</span>
                    <textarea
                        className={`${styles.stdin} ${noTranslateClass}`}
                        value={stdin}
                        placeholder={sampleStdin ? `If blank, Run uses:\n${sampleStdin}` : undefined}
                        onChange={(e) => setStdin(e.target.value)}
                        rows={sampleStdin.includes('\n') ? 3 : 2}
                        spellCheck={false}
                    />
                </label>
            ) : null}

            <div className={chrome.editorPane}>
                <iframe
                    ref={iframeRef}
                    className={`${styles.frame} ${noTranslateClass}`}
                    title={title || 'Python blocks editor'}
                    src={frameSrc}
                    style={{height, border: 0, width: '100%'}}
                    sandbox="allow-scripts allow-same-origin"
                />
            </div>

            {split ? (
                <div className={styles.console}>
                    <div className={styles.consoleHead}>
                        {results
                            ? `${passed}/${planned} passed`
                            : 'Output'}
                        <button
                            type="button"
                            className={styles.consoleHide}
                            onClick={() => setSplit(false)}
                        >
                            Hide
                        </button>
                    </div>
                    <pre
                        className={`${styles.consoleBody} ${isError ? styles.consoleError : ''} ${noTranslateClass}`}
                        translate="no"
                    >
                        {output || ' '}
                    </pre>
                </div>
            ) : null}
        </div>
    );
}
