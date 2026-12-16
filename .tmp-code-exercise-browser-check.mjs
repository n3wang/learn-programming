import fs from 'node:fs';

const pageUrl = process.argv[2] || 'http://127.0.0.1:7001/java/junior-lessons/ch02-linked-lists';
const targets = await fetch('http://127.0.0.1:9222/json/list').then((response) => response.json());
const target = targets.find((item) => item.type === 'page');
if (!target) throw new Error('No Chrome page target found.');

const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, {once: true});
  socket.addEventListener('error', reject, {once: true});
});

let nextId = 0;
const pending = new Map();
const exceptions = [];
socket.addEventListener('message', ({data}) => {
  const message = JSON.parse(data);
  if (message.id) {
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(JSON.stringify(message.error)));
    else request.resolve(message.result);
  } else if (message.method === 'Runtime.exceptionThrown') {
    exceptions.push(message.params.exceptionDetails);
  }
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, {resolve, reject});
    socket.send(JSON.stringify({id, method, params}));
  });
}

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result.value;
}

async function waitFor(expression, label, timeout = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await evaluate(expression)) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out waiting for ${label}.`);
}

async function chord() {
  await send('Input.dispatchKeyEvent', {
    type: 'rawKeyDown',
    modifiers: 9,
    key: 'F',
    code: 'KeyF',
    windowsVirtualKeyCode: 70,
    nativeVirtualKeyCode: 70,
  });
  await send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    modifiers: 9,
    key: 'F',
    code: 'KeyF',
    windowsVirtualKeyCode: 70,
    nativeVirtualKeyCode: 70,
  });
}

async function screenshot(path) {
  const {data} = await send('Page.captureScreenshot', {format: 'png'});
  fs.writeFileSync(path, Buffer.from(data, 'base64'));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', {url: pageUrl});
  await waitFor(
    `document.readyState === 'complete' && document.querySelectorAll('button[title="Full screen (Alt+Shift+F)"]').length > 0 && Boolean(document.querySelector('.cm-content'))`,
    'rendered coding exercises',
    45000,
  );

  const initial = await evaluate(`(() => {
    const button = document.querySelector('button[title="Full screen (Alt+Shift+F)"]');
    const root = button.closest('div[class*="shell"]');
    return {
      exercises: document.querySelectorAll('button[title="Full screen (Alt+Shift+F)"]').length,
      title: root.querySelector('h3').textContent,
      editorHeight: root.querySelector('.cm-editor').getBoundingClientRect().height,
      source: root.querySelector('.cm-content').textContent,
    };
  })()`);
  assert(initial.title.includes('Remove Dups'), 'The pictured exercise did not render.');
  assert(initial.exercises >= 2, 'Multiple exercises are needed for the shortcut scope check.');

  await evaluate(`document.querySelector('button[title="Full screen (Alt+Shift+F)"]').click()`);
  await waitFor(`document.querySelectorAll('[data-fullscreen="true"]').length === 1`, 'button entry');
  const desktop = await evaluate(`(() => {
    const root = document.querySelector('[data-fullscreen="true"]');
    const rect = root.getBoundingClientRect();
    const editor = root.querySelector('.cm-editor').getBoundingClientRect();
    return {
      rect: {left: rect.left, top: rect.top, width: rect.width, height: rect.height},
      editorHeight: editor.height,
      bodyOverflow: document.body.style.overflow,
      buttonText: root.querySelector('button[aria-pressed="true"]').textContent,
      source: root.querySelector('.cm-content').textContent,
    };
  })()`);
  assert(desktop.rect.left === 0 && desktop.rect.top === 0, 'Full-screen overlay is not anchored to the viewport.');
  assert(desktop.rect.width === 1280 && desktop.rect.height === 800, 'Full-screen overlay does not fill the viewport.');
  assert(desktop.editorHeight > initial.editorHeight, 'The editor did not grow to use the available height.');
  assert(desktop.bodyOverflow === 'hidden', 'Page scrolling was not locked.');
  assert(desktop.buttonText.includes('Exit full screen'), 'The toggle did not change to its exit state.');
  assert(desktop.source === initial.source, 'Editor content changed when entering full screen.');
  await screenshot('.tmp-code-exercise-desktop.png');

  await evaluate(`document.querySelector('[data-fullscreen="true"] .cm-content').focus()`);
  await chord();
  await waitFor(`document.querySelectorAll('[data-fullscreen="true"]').length === 0`, 'shortcut exit');
  assert(await evaluate(`document.body.style.overflow !== 'hidden'`), 'Page scrolling was not restored.');

  await evaluate(`document.querySelector('button[title="Full screen (Alt+Shift+F)"]').closest('div[class*="shell"]').querySelector('.cm-content').focus()`);
  await chord();
  await waitFor(`document.querySelectorAll('[data-fullscreen="true"]').length === 1`, 'shortcut entry from CodeMirror');
  await evaluate(`document.querySelector('[data-fullscreen="true"] button[title="Exit full screen (Alt+Shift+F)"]').click()`);
  await waitFor(`document.querySelectorAll('[data-fullscreen="true"]').length === 0`, 'button exit');

  await evaluate(`document.querySelectorAll('button[title="Full screen (Alt+Shift+F)"]')[1].closest('div[class*="shell"]').querySelector('.cm-content').focus()`);
  await chord();
  await waitFor(`document.querySelectorAll('[data-fullscreen="true"]').length === 1`, 'second exercise shortcut');
  const scoped = await evaluate(`(() => {
    const roots = document.querySelectorAll('[data-fullscreen="true"]');
    return roots.length === 1 && roots[0].querySelector('h3').textContent;
  })()`);
  assert(scoped && !scoped.includes('Remove Dups'), 'The shortcut expanded the wrong exercise.');
  await evaluate(`document.querySelector('[data-fullscreen="true"] .cm-content').focus()`);
  await chord();
  await waitFor(`document.querySelectorAll('[data-fullscreen="true"]').length === 0`, 'second exercise shortcut exit');

  await evaluate(`document.querySelector('button[title="Full screen (Alt+Shift+F)"]').click()`);
  await waitFor(`document.querySelectorAll('[data-fullscreen="true"]').length === 1`, 'split test entry');
  await evaluate(`Array.from(document.querySelector('[data-fullscreen="true"]').querySelectorAll('button')).find((button) => button.textContent.trim() === '▶ Run').click()`);
  await waitFor(`Boolean(document.querySelector('[data-fullscreen="true"] button[aria-label="Resize output pane"]'))`, 'test results pane');
  const splitDesktop = await evaluate(`(() => {
    const root = document.querySelector('[data-fullscreen="true"]');
    const gutter = root.querySelector('button[aria-label="Resize output pane"]');
    const editor = gutter.previousElementSibling.getBoundingClientRect();
    const side = gutter.nextElementSibling.getBoundingClientRect();
    return {editorWidth: editor.width, sideWidth: side.width, editorHeight: editor.height, sideHeight: side.height};
  })()`);
  assert(splitDesktop.editorWidth > 200 && splitDesktop.sideWidth > 200, 'Desktop split panes did not remain side by side.');
  assert(splitDesktop.editorHeight > 150 && splitDesktop.sideHeight > 150, 'Desktop split panes do not have usable heights.');

  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await new Promise((resolve) => setTimeout(resolve, 350));
  const mobile = await evaluate(`(() => {
    const root = document.querySelector('[data-fullscreen="true"]');
    const rootRect = root.getBoundingClientRect();
    const gutter = root.querySelector('button[aria-label="Resize output pane"]');
    const editor = gutter.previousElementSibling.getBoundingClientRect();
    const side = gutter.nextElementSibling.getBoundingClientRect();
    return {
      rootWidth: rootRect.width,
      rootHeight: rootRect.height,
      editorWidth: editor.width,
      sideWidth: side.width,
      editorHeight: editor.height,
      sideHeight: side.height,
      editorBottom: editor.bottom,
      sideTop: side.top,
      pageWidth: document.documentElement.scrollWidth,
    };
  })()`);
  assert(mobile.rootWidth === 390 && mobile.rootHeight === 844, 'Mobile overlay does not fill the viewport.');
  assert(mobile.editorHeight > 80 && mobile.sideHeight > 80, 'Mobile editor or test results collapsed.');
  assert(mobile.editorBottom <= mobile.sideTop + 1, `Mobile panes did not stack vertically: ${JSON.stringify(mobile)}`);
  assert(mobile.pageWidth <= 390, 'Mobile full screen introduced horizontal overflow.');
  await screenshot('.tmp-code-exercise-mobile.png');

  assert(exceptions.length === 0, `Browser exceptions: ${JSON.stringify(exceptions)}`);
  console.log(JSON.stringify({initial, desktop, splitDesktop, mobile, scoped, exceptions}, null, 2));
} finally {
  socket.close();
}
