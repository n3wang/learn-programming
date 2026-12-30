# Quiz diagrams

Before/after pictures for `<MultipleChoice>` questions. The reader sees the
scenario with the answer covered by a "?" box, and the full picture with a
memory hook once they answer correctly. The Anki export uses the same drawings.

| What | Where |
|---|---|
| Question, choices, answer, `why` | The lesson `.mdx` (single source of truth) |
| Diagram | `src/data/quizDiagrams/<course>/<lesson>.js` |
| Shared drawing functions and colors | `kit.js` |
| Anki CSV | `exports/anki/<course>.csv`, generated, never edited by hand |

## Add a diagram

1. Add an entry to `<course>/<lesson>.js`:

   ```js
   'list': {
     hook: '-t = Table of contents: read the list, unpack nothing.',
     draw: ({q, back}) => [
       box(20, 80, 160, 80, 'backup.tar'),
       q(300, 80, 200, 80, box(300, 80, 200, 80, 'tar -tf', 'good', {m: 1})),
       back(t(320, 220, 'nothing unpacked')),
     ],
   },
   ```

2. Point the question at it: `diagram: 'redhat/archiving/list'`.
3. Run `npm run anki -- redhat --check`.

The canvas is 640 × 250. `q(x, y, w, h, ...drawing)` is a "?" box before and the
drawing after; `back(...)` only appears after. For common layouts use `cards`,
`chain`, `steps` (for `type: 'order'`, with optional step icons: see
[ICONS.md](ICONS.md)), `rows` (code → result), `cells` (a list
with indexes) and `term`, where `{?|text}` is the
hidden part of a command line.

Rules of thumb: hide what is being asked, show what the question already says,
and do not let colors, arrows or ticks point at the answer early. Keep the hook
under about 75 characters.

## Export to Anki

```bash
npm run anki -- redhat            # writes exports/anki/redhat.csv
npm run anki -- fundamentals/network-ccna   # any docs folder works
```

In Anki: File → Import. Every note has a fixed id, so importing a newer export
updates the cards and keeps their review history. The id is the `diagram` value,
so do not rename one after you have started studying it.
