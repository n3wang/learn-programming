import React, {useEffect, useMemo, useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import CodeMirror from '@uiw/react-codemirror';
import {autocompletion} from '@codemirror/autocomplete';
import {Prec} from '@codemirror/state';
import {indentUnit} from '@codemirror/language';
import {EditorView, keymap} from '@codemirror/view';
import {disablePasteExtensions} from '@site/src/components/codeWorkspace/disablePaste';
import {githubLight} from '@uiw/codemirror-theme-github';
import {oneDark} from '@codemirror/theme-one-dark';
import useHtmlColorMode from '@site/src/components/codeWorkspace/useHtmlColorMode';
import {noTranslateClass} from '@site/src/components/codeWorkspace/noTranslate';
import styles from './styles.module.css';

const LANG_LOADERS = {
  'c++': () => import('@codemirror/lang-cpp').then((m) => m.cpp()),
  cpp: () => import('@codemirror/lang-cpp').then((m) => m.cpp()),
  c: () => import('@codemirror/lang-cpp').then((m) => m.cpp()),
  java: () => import('@codemirror/lang-java').then((m) => m.java()),
  python: () => import('@codemirror/lang-python').then((m) => m.python()),
  py: () => import('@codemirror/lang-python').then((m) => m.python()),
  // GDScript is close enough to Python for highlighting.
  godot: () => import('@codemirror/lang-python').then((m) => m.python()),
  gdscript: () => import('@codemirror/lang-python').then((m) => m.python()),
  gd: () => import('@codemirror/lang-python').then((m) => m.python()),
  javascript: () => import('@codemirror/lang-javascript').then((m) => m.javascript()),
  js: () => import('@codemirror/lang-javascript').then((m) => m.javascript()),
  yaml: () => import('@codemirror/lang-yaml').then((m) => m.yaml()),
  yml: () => import('@codemirror/lang-yaml').then((m) => m.yaml()),
  sql: () => import('@codemirror/lang-sql').then((m) => m.sql()),
  sqlite3: () => import('@codemirror/lang-sql').then((m) => m.sql()),
  sqlite: () => import('@codemirror/lang-sql').then((m) => m.sql()),
};

const KEYWORDS = {
  'c++': [
    'alignas', 'alignof', 'and', 'auto', 'bool', 'break', 'case', 'catch', 'char',
    'class', 'const', 'constexpr', 'continue', 'default', 'delete', 'do', 'double',
    'else', 'enum', 'false', 'float', 'for', 'friend', 'goto', 'if', 'inline', 'int',
    'long', 'namespace', 'new', 'nullptr', 'operator', 'or', 'private', 'protected',
    'public', 'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch',
    'template', 'this', 'throw', 'true', 'try', 'typedef', 'typename', 'union',
    'unsigned', 'using', 'virtual', 'void', 'while', 'string', 'vector', 'cout',
    'cin', 'endl', 'std', 'include', 'iostream',
  ],
  cpp: null,
  c: [
    'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double',
    'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'inline', 'int', 'long',
    'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef',
    'union', 'unsigned', 'void', 'volatile', 'while', 'printf', 'scanf', 'NULL',
  ],
  python: [
    'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def',
    'del', 'elif', 'else', 'except', 'False', 'finally', 'for', 'from', 'global',
    'if', 'import', 'in', 'is', 'lambda', 'None', 'nonlocal', 'not', 'or', 'pass',
    'raise', 'return', 'True', 'try', 'while', 'with', 'yield', 'print', 'range',
    'len', 'list', 'dict', 'str', 'int', 'float',
  ],
  java: [
    'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char',
    'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum',
    'extends', 'final', 'finally', 'float', 'for', 'if', 'implements', 'import',
    'instanceof', 'int', 'interface', 'long', 'new', 'package', 'private',
    'protected', 'public', 'return', 'short', 'static', 'super', 'switch',
    'this', 'throw', 'throws', 'try', 'void', 'while', 'true', 'false', 'null',
    'String', 'System', 'out', 'println',
  ],
  javascript: [
    'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
    'debugger', 'default', 'delete', 'do', 'else', 'export', 'extends', 'false',
    'finally', 'for', 'function', 'if', 'import', 'in', 'instanceof', 'let',
    'new', 'null', 'return', 'static', 'super', 'switch', 'this', 'throw',
    'true', 'try', 'typeof', 'undefined', 'var', 'void', 'while', 'yield',
    'console', 'log',
  ],
  sql: [
    'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'BETWEEN', 'LIKE',
    'IS', 'NULL', 'AS', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'OUTER', 'ON',
    'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'DISTINCT', 'UNION',
    'ALL', 'LIMIT', 'OFFSET', 'WITH', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END',
    'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND', 'LENGTH', 'CAST',
    'OVER', 'PARTITION', 'ROWS', 'BETWEEN', 'UNBOUNDED', 'PRECEDING',
    'FOLLOWING', 'CURRENT', 'ROW', 'LAG', 'LEAD', 'RANK', 'DENSE_RANK',
    'ROW_NUMBER', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
    'CREATE', 'TABLE', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES',
  ],
};
KEYWORDS.cpp = KEYWORDS['c++'];
KEYWORDS.sqlite3 = KEYWORDS.sql;
KEYWORDS.sqlite = KEYWORDS.sql;
KEYWORDS.godot = [
  'and', 'as', 'assert', 'await', 'break', 'class', 'class_name', 'const',
  'continue', 'elif', 'else', 'enum', 'extends', 'for', 'func', 'if', 'in',
  'is', 'match', 'not', 'or', 'pass', 'preload', 'return', 'self', 'signal',
  'static', 'super', 'true', 'false', 'null', 'var', 'void', 'while', 'yield',
  'print', 'push_error', 'push_warning', 'range', 'len', 'str', 'int', 'float',
  'bool', 'String', 'Array', 'Dictionary', 'Vector2', 'Vector3', 'Color',
  'SceneTree', 'Node', 'quit',
];
KEYWORDS.gdscript = KEYWORDS.godot;
KEYWORDS.gd = KEYWORDS.godot;

async function loadLanguageExt(lang) {
  const key = String(lang || '').toLowerCase();
  const loader = LANG_LOADERS[key];
  if (!loader) {
    return [];
  }
  try {
    return await loader();
  } catch {
    return [];
  }
}

function keywordList(lang) {
  const key = String(lang || '').toLowerCase();
  return KEYWORDS[key] || KEYWORDS.cpp || [];
}

function completionsFor(lang) {
  const keywords = keywordList(lang);
  return (context) => {
    const word = context.matchBefore(/[A-Za-z_]\w*/);
    if (!word || (word.from === word.to && !context.explicit)) {
      return null;
    }
    const text = context.state.doc.toString();
    const found = text.match(/\b[A-Za-z_]\w*\b/g) || [];
    const seen = new Set();
    const options = [];
    for (const kw of keywords) {
      if (!seen.has(kw)) {
        seen.add(kw);
        options.push({label: kw, type: 'keyword'});
      }
    }
    for (const id of found) {
      if (!seen.has(id)) {
        seen.add(id);
        options.push({label: id, type: 'variable'});
      }
    }
    return {from: word.from, options};
  };
}

function EditorInner({value, onChange, lang, readOnly, disablePaste, onEnter, copyAlign, autoFocus}) {
  const colorMode = useHtmlColorMode();
  const [languageExtension, setLanguageExtension] = useState([]);

  useEffect(() => {
    let cancelled = false;
    loadLanguageExt(lang).then((ext) => {
      if (!cancelled) {
        setLanguageExtension(ext ? [ext] : []);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const extensions = useMemo(
    () => [
      ...languageExtension,
      ...(copyAlign ? [indentUnit.of('    ')] : []),
      autocompletion({override: [completionsFor(lang)]}),
      EditorView.theme({
        '&': {height: '100%', fontSize: copyAlign ? '0.92rem' : '13px'},
        '.cm-scroller': {
          fontFamily: copyAlign
            ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
            : "'Fira Code', 'Cascadia Code', Consolas, monospace",
          lineHeight: '1.55',
        },
        '.cm-gutters': copyAlign ? {display: 'none'} : {minWidth: '36px'},
        '.cm-content': copyAlign ? {padding: '6px 8px 6px 14px'} : {},
      }),
      EditorView.lineWrapping,
      ...(disablePaste ? disablePasteExtensions() : []),
      ...(onEnter
        ? [
            Prec.high(
              keymap.of([
                {
                  key: 'Enter',
                  run: () => {
                    onEnter();
                    return true;
                  },
                },
              ]),
            ),
          ]
        : []),
    ],
    [lang, languageExtension, disablePaste, onEnter, copyAlign]
  );

  return (
    <CodeMirror
      value={value}
      height="100%"
      theme={colorMode === 'dark' ? oneDark : githubLight}
      extensions={extensions}
      editable={!readOnly}
      autoFocus={autoFocus}
      basicSetup={{
        lineNumbers: !copyAlign,
        highlightActiveLine: true,
        highlightActiveLineGutter: !copyAlign,
        foldGutter: !copyAlign,
        autocompletion: true,
        bracketMatching: true,
        closeBrackets: true,
        indentOnInput: true,
        tabSize: 4,
      }}
      onChange={(next) => onChange(next)}
    />
  );
}

export default function CodeEditor({
  value,
  onChange,
  lang = 'c++',
  height = '280px',
  readOnly = false,
  disablePaste = false,
  onEnter,
  copyAlign = false,
  autoFocus = false,
}) {
  return (
    <div
      className={noTranslateClass(styles.fill)}
      translate="no"
      style={{minHeight: height}}
    >
      <BrowserOnly
        fallback={
          <textarea
            value={value}
            readOnly={readOnly}
            className={noTranslateClass(styles.fallback)}
            translate="no"
            style={{minHeight: height}}
            onPaste={disablePaste ? (e) => e.preventDefault() : undefined}
            onDrop={disablePaste ? (e) => e.preventDefault() : undefined}
          />
        }
      >
        {() => (
          <EditorInner
            value={value}
            onChange={onChange}
            lang={lang}
            readOnly={readOnly}
            disablePaste={disablePaste}
            onEnter={onEnter}
            copyAlign={copyAlign}
            autoFocus={autoFocus}
          />
        )}
      </BrowserOnly>
    </div>
  );
}
