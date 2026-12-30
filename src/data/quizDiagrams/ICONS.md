# Icons in rank-order diagrams

A rank-order question (`type: 'order'`) can show a miniature in each step of its
diagram: a picture of **what you have once that step is done**. It gives the
memory a second hook next to the words.

The icons appear only after the correct answer, together with the text, so they
never give the order away. The Anki export includes them.

## Add icons to a diagram

In `src/data/quizDiagrams/<course>/<lesson>.js`, turn each step into a
`[text, icon]` pair:

```js
// before
draw: (p) => p.steps(['Create a key pair\nssh-keygen', 'Copy the public key\nssh-copy-id']),

// after
draw: (p) => p.steps([
  ['Create a key pair\nssh-keygen', 'key'],
  ['Copy the public key\nssh-copy-id', 'upload'],
]),
```

Nothing changes in the `.mdx` question. Diagrams written as plain strings look
exactly as before.

A new order question needs both parts:

```mdx
{type: 'order', prompt: '…', items: ['…', '…'], diagram: 'redhat/openssh/key-only-order'}
```

## Pick an icon

![All icons with their names](./icons-catalog.svg)

Ask "what is true after this step?" and draw that:

| The step ends with… | Use |
|---|---|
| something new exists | `file`, `key`, `computer`, `database`, `package` |
| something moved | `upload`, `download`, `copy`, `unpack`, `mail` |
| access changed | `lock`, `unlock`, `shield`, `login`, `user`, `users` |
| something is running | `play`, `reload`, `power`, `gear`, `plug` (mounted, connected) |
| something was written down | `edit`, `save`, `tag`, `table`, `list` |
| a check finished | `search`, `check`, `deny`, `question`, `warning` |

Rules of thumb:

- Give **every** step an icon, or none. A gap looks like a mistake.
- Prefer different icons within one diagram. Two equal ones blur the steps.
- When nothing fits, add an icon instead of forcing a wrong one.

## Draw your own

Add an entry to `ICONS` in `icons.js`. An icon is a few SVG elements on a
24 × 24 grid, **lines only**: color, stroke width and fill are applied for you.

```js
bell: '<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
```

- Keep about 3 units of margin inside the grid.
- It is shown at about 30 px, so use few, large shapes.
- A dot is a very short line: `M8 8h.2`.
- Draw your own art, or check the license before copying an icon set.

For a one-off, pass the elements directly in place of a name:

```js
['Ring the bell', '<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4z"/>'],
```

Then redraw the catalog above:

```bash
node scripts/icon-catalog.mjs
```

## Other layouts

Any `box` takes the same option, so icons are not limited to `steps`:

```js
box(20, 80, 200, 90, 'Snapshot', 'info', {icon: 'camera'})   // icon above the text
box(20, 80, 240, 48, 'Snapshot', 'info', {icon: 'camera'})   // under 64 high: icon left
chain([['build', 'gray', false, {icon: 'gear'}], ['ship', 'good', true, {icon: 'package'}]])
```

`icon(name, x, y, size, color)`, exported by `kit.js`, places one anywhere. Wrap
it in `q(...)` or `back(...)` if it would reveal the answer.

## Limits

- Box text shrinks to fit. With icons, keep steps to three short lines.
- `steps` has room for two rows: at most 6 steps in 3 columns, or 8 in 4.

## Check your work

```bash
npm run anki -- redhat --check
```

It draws every diagram of the course and reports a misspelled icon name. Then
open the lesson and answer the question to see the result.
