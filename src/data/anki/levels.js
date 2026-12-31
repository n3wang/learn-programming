/** The export choices for a lesson: the lesson itself, then each folder above it. */

const trim = (url) => String(url).split(/[?#]/)[0].replace(/\/$/, '');

export function findDoc(docs, pathname) {
  const path = trim(pathname);
  return docs.find((doc) => trim(doc.p) === path) || null;
}

/** Where each card belongs, as a lesson key or, for links to a folder page, a folder key. */
function placeCards(docs, cards, baseUrl) {
  const byUrl = new Map();
  docs.forEach((doc) => {
    byUrl.set(`/${doc.s}`, doc.s);
    byUrl.set(`/${trim(doc.p).slice(baseUrl.length)}`, doc.s);
  });
  return cards
    .filter((card) => card.link)
    .map((card) => {
      const link = trim(card.link);
      return {card, key: byUrl.get(link) || link.slice(1)};
    });
}

/**
 * [{key, label, lesson, dir, docs, choice, order, cards}], narrowest first.
 * `index` is the generated quiz index, `doc` the lesson being read.
 */
export function buildLevels({docs, folders}, doc, cards, baseUrl = '/') {
  const placed = placeCards(docs, cards, baseUrl);
  const level = (key, label, members, holds) => ({
    key,
    label,
    docs: members,
    // Questions with a diagram, by kind.
    choice: members.reduce((n, d) => n + d.choice, 0),
    order: members.reduce((n, d) => n + d.order, 0),
    cards: placed.filter((p) => holds(p.key)).map((p) => p.card),
  });

  const parts = doc.s.split('/').slice(0, -1);
  const levels = [{...level(doc.s, doc.t, [doc], (key) => key === doc.s), lesson: true, dir: parts.join('/')}];
  for (let i = parts.length; i > 0; i -= 1) {
    const dir = parts.slice(0, i).join('/');
    const inside = (key) => key === dir || key.startsWith(`${dir}/`);
    levels.push({...level(dir, folders[dir] || parts[i - 1], docs.filter((d) => d.s.startsWith(`${dir}/`)), inside), dir});
  }
  return levels;
}
