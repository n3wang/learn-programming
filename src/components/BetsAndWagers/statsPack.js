/**
 * "City ledger" estimation questions for Math and Wagers.
 *
 * Each card is a sales table (name, price, category, sales count, district).
 * Sales counts are mostly 1–2. Every table page has 8 rows. Difficulty is
 * how many tables flip: easy 1, medium 2, medium+ 3, hard 4. Hands deal easy →
 * hard. Each page drips rows in at 500ms each, then a short beat hold.
 * Percentage questions (medium+) double ready / beat / typing countdowns.
 * District names come from City of the Sultan. Answers stay within 5 digits.
 */

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

function shuffle(rng, list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function r(rng, lo, hi) {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

/** District names from City of the Sultan (common + unique). */
const DISTRICTS = [
  {en: 'Temple', zh: '神殿'},
  {en: 'Church', zh: '教堂'},
  {en: 'Monastery', zh: '修道院'},
  {en: 'Cathedral', zh: '大教堂'},
  {en: 'Watchtower', zh: '瞭望塔'},
  {en: 'Prison', zh: '监狱'},
  {en: 'Barracks', zh: '兵营'},
  {en: 'Fortress', zh: '要塞'},
  {en: 'Manor', zh: '庄园'},
  {en: 'Castle', zh: '城堡'},
  {en: 'Palace', zh: '宫殿'},
  {en: 'Tavern', zh: '酒馆'},
  {en: 'Market', zh: '市场'},
  {en: 'Trading Post', zh: '贸易站'},
  {en: 'Docks', zh: '码头'},
  {en: 'Harbor', zh: '港口'},
  {en: 'Town Hall', zh: '市政厅'},
  {en: 'Smithy', zh: '铁匠铺'},
  {en: 'Laboratory', zh: '实验室'},
  {en: 'School of Magic', zh: '魔法学院'},
  {en: 'Keep', zh: '堡垒'},
  {en: 'Dragon Gate', zh: '龙门'},
  {en: 'Haunted Quarter', zh: '鬼街'},
  {en: 'Library', zh: '图书馆'},
  {en: 'Map Room', zh: '地图室'},
  {en: 'Imperial Treasury', zh: '皇家宝库'},
  {en: 'Statue', zh: '雕像'},
];

const CATEGORIES = [
  {id: 'meat', en: 'Meat', zh: '肉类'},
  {id: 'veg', en: 'Vegetable', zh: '蔬菜'},
  {id: 'spice', en: 'Spice', zh: '香料'},
  {id: 'clothing', en: 'Clothing', zh: '服装'},
  {id: 'fruit', en: 'Fruit', zh: '水果'},
  {id: 'grain', en: 'Grain', zh: '粮食'},
];

const ITEMS = [
  {en: 'Lamb', zh: '羊肉', category: 'meat', price: [8, 18]},
  {en: 'Beef', zh: '牛肉', category: 'meat', price: [10, 22]},
  {en: 'Chicken', zh: '鸡肉', category: 'meat', price: [4, 12]},
  {en: 'Fish', zh: '鱼', category: 'meat', price: [5, 14]},
  {en: 'Carrot', zh: '胡萝卜', category: 'veg', price: [1, 4]},
  {en: 'Onion', zh: '洋葱', category: 'veg', price: [1, 5]},
  {en: 'Cabbage', zh: '卷心菜', category: 'veg', price: [2, 6]},
  {en: 'Tomato', zh: '番茄', category: 'veg', price: [2, 7]},
  {en: 'Cinnamon', zh: '肉桂', category: 'spice', price: [6, 16]},
  {en: 'Pepper', zh: '胡椒', category: 'spice', price: [7, 18]},
  {en: 'Saffron', zh: '藏红花', category: 'spice', price: [15, 35]},
  {en: 'Cumin', zh: '孜然', category: 'spice', price: [5, 14]},
  {en: 'Silk robe', zh: '丝绸长袍', category: 'clothing', price: [18, 36]},
  {en: 'Wool coat', zh: '羊毛大衣', category: 'clothing', price: [14, 28]},
  {en: 'Linen shirt', zh: '亚麻衬衫', category: 'clothing', price: [6, 15]},
  {en: 'Leather boots', zh: '皮靴', category: 'clothing', price: [10, 22]},
  {en: 'Dates', zh: '椰枣', category: 'fruit', price: [2, 8]},
  {en: 'Pomegranate', zh: '石榴', category: 'fruit', price: [3, 9]},
  {en: 'Fig', zh: '无花果', category: 'fruit', price: [3, 10]},
  {en: 'Wheat', zh: '小麦', category: 'grain', price: [2, 7]},
  {en: 'Rice', zh: '大米', category: 'grain', price: [3, 9]},
  {en: 'Barley', zh: '大麦', category: 'grain', price: [2, 6]},
];

const COLUMNS = [
  {key: 'name', en: 'Name', zh: '名称'},
  {key: 'price', en: 'Price', zh: '单价'},
  {key: 'category', en: 'Category', zh: '类别'},
  {key: 'count', en: 'Sales', zh: '销量'},
  {key: 'district', en: 'District', zh: '区域'},
];

function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id);
}

function earningsOf(rows, pred) {
  return rows.reduce((sum, row) => (pred(row) ? sum + row.price * row.count : sum), 0);
}

function salesOf(rows, pred) {
  return rows.reduce((sum, row) => (pred(row) ? sum + row.count : sum), 0);
}

/** Most sales are 1 or 2 so the hard part is scanning, not big multiply. */
function salesCount(rng) {
  const roll = rng();
  if (roll < 0.55) return 1;
  if (roll < 0.9) return 2;
  return 3;
}

/** Seconds to read the question with headers only before page 1. */
export const STATS_READY_SECONDS = 7;
/** Milliseconds between each row appearing on a page. */
export const STATS_ROW_MS = 500;
/** Seconds the full page stays up after every row is in (beat counter). */
export const STATS_PAGE_SECONDS = 5;
/** Extra guess time after the last page so phones can still type. */
export const STATS_POST_FLIP_SECONDS = 12;

/** Rows on every table page before the next table starts. */
const ROWS_PER_TABLE = 8;

const KINDS_EASY = ['itemEarnings', 'categorySales', 'categoryEarnings', 'districtEarnings'];
const KINDS_PCT = ['categorySalesPct', 'categoryEarningsPct'];

/**
 * Levels by how many 8-row tables flip before the ledger closes.
 * easy 1 · medium 2 · medium+ 3 · hard 4 — hands deal in this order.
 */
const LEVELS = [
  {id: 'easy', count: 6, tables: 1, difficulty: 1, kinds: KINDS_EASY},
  {id: 'medium', count: 6, tables: 2, difficulty: 2, kinds: [...KINDS_EASY, 'categorySalesPct']},
  {id: 'medium-plus', count: 6, tables: 3, difficulty: 3, kinds: [...KINDS_EASY, ...KINDS_PCT]},
  {id: 'hard', count: 6, tables: 4, difficulty: 4, kinds: [...KINDS_EASY, ...KINDS_PCT]},
].map((level) => ({
  ...level,
  rows: level.tables * ROWS_PER_TABLE,
  rowsPerPage: ROWS_PER_TABLE,
}));

export function statsRowsPerPage(table) {
  const n = table && table.rowsPerPage;
  return Number.isFinite(n) && n > 0 ? n : ROWS_PER_TABLE;
}

export function statsPageCount(table) {
  const n = (table && table.rows && table.rows.length) || 0;
  return Math.max(1, Math.ceil(n / statsRowsPerPage(table)));
}

/** Percentage questions use 2× ready / beat / typing countdowns. */
export function statsTimeScale(table) {
  const s = table && table.timeScale;
  return Number.isFinite(s) && s > 0 ? s : 1;
}

export function statsReadySeconds(table) {
  return STATS_READY_SECONDS * statsTimeScale(table);
}

export function statsPageBeatSeconds(table) {
  return STATS_PAGE_SECONDS * statsTimeScale(table);
}

export function statsPostFlipSeconds(table) {
  return STATS_POST_FLIP_SECONDS * statsTimeScale(table);
}

/** Seconds to drip in `n` rows at STATS_ROW_MS each (not scaled). */
export function statsRowRevealSeconds(rowCount) {
  return (Math.max(0, rowCount) * STATS_ROW_MS) / 1000;
}

/** One page: row drip for that page’s rows + beat hold. */
export function statsPageCycleSeconds(rowCount, table) {
  return statsRowRevealSeconds(rowCount) + statsPageBeatSeconds(table);
}

/** How long the ledger stays closed for flipping (ready + every page cycle). */
export function statsFlipSeconds(table) {
  const pages = statsPageCount(table);
  const perPage = statsRowsPerPage(table);
  const total = (table && table.rows && table.rows.length) || 0;
  let flip = statsReadySeconds(table);
  for (let p = 0; p < pages; p++) {
    const start = p * perPage;
    const n = Math.min(perPage, Math.max(0, total - start));
    flip += statsPageCycleSeconds(n, table);
  }
  return flip;
}

/** Guess deadline length for a ledger question: ready + flips + typing buffer. */
export function statsGuessSeconds(table) {
  return statsFlipSeconds(table) + statsPostFlipSeconds(table);
}

function buildTable(rng, rowCount = 12) {
  const itemCount = r(rng, 3, 5);
  const items = shuffle(rng, ITEMS).slice(0, itemCount);
  const districts = shuffle(rng, DISTRICTS);
  const rows = [];
  for (let i = 0; i < rowCount; i++) {
    const item = items[i % items.length];
    const cat = categoryOf(item.category);
    const [lo, hi] = item.price;
    rows.push({
      name: item.en,
      nameZh: item.zh,
      price: r(rng, lo, hi),
      category: cat.en,
      categoryZh: cat.zh,
      categoryId: cat.id,
      count: salesCount(rng),
      district: districts[i % districts.length].en,
      districtZh: districts[i % districts.length].zh,
    });
  }
  return shuffle(rng, rows);
}

function lineNote(parts) {
  return parts.join(' + ');
}

function withTable(base, rows, rowsPerPage, extra = {}) {
  return {
    ...base,
    difficulty: base.difficulty,
    table: {columns: COLUMNS, rows, rowsPerPage, ...extra},
  };
}

/** Nearest whole percent; null if the share is empty or the whole ledger. */
function percentOf(part, total) {
  if (!total || part <= 0 || part >= total) return null;
  return Math.round((100 * part) / total);
}

function makeQuestion(rng, index, level) {
  const rows = buildTable(rng, level.rows);
  const rowsPerPage = level.rowsPerPage;
  const kinds = level.kinds || KINDS_EASY;
  const kind = kinds[index % kinds.length];
  const diff = level.difficulty + (kind.includes('Pct') ? 0.5 : 0);

  if (kind === 'itemEarnings') {
    const names = [...new Set(rows.map((row) => row.name))];
    const name = pick(rng, names);
    const matched = rows.filter((row) => row.name === name);
    const answer = earningsOf(matched, () => true);
    if (answer < 1 || answer > 99999) return null;
    const nameZh = matched[0].nameZh;
    const parts = matched.map((row) => `${row.price}×${row.count}`);
    const partsZh = matched.map((row) => `${row.price}×${row.count}`);
    return withTable(
      {
        id: `stats-${level.id}-${index + 1}`,
        difficulty: diff,
        text: `From this ledger, what are the total earnings from ${name}?`,
        textZh: `根据这张账本，${nameZh} 的总收入是多少？`,
        answer: String(answer),
        unit: 'coins',
        unitZh: '金币',
        note: `**${name} earnings**\n\n${lineNote(parts)} = **${answer}**`,
        noteZh: `**${nameZh} 收入**\n\n${lineNote(partsZh)} = **${answer}**`,
      },
      rows,
      rowsPerPage,
    );
  }

  if (kind === 'categorySales') {
    const cats = [...new Set(rows.map((row) => row.categoryId))];
    const catId = pick(rng, cats);
    const cat = categoryOf(catId);
    const matched = rows.filter((row) => row.categoryId === catId);
    const answer = salesOf(matched, () => true);
    if (answer < 1 || answer > 99999) return null;
    const parts = matched.map((row) => String(row.count));
    return withTable(
      {
        id: `stats-${level.id}-${index + 1}`,
        difficulty: diff,
        text: `From this ledger, what is the total sales count for the ${cat.en} category?`,
        textZh: `根据这张账本，${cat.zh} 类别的总销量是多少？`,
        answer: String(answer),
        unit: 'sales',
        unitZh: '件',
        note: `**${cat.en} sales**\n\n${lineNote(parts)} = **${answer}**`,
        noteZh: `**${cat.zh} 销量**\n\n${lineNote(parts)} = **${answer}**`,
      },
      rows,
      rowsPerPage,
    );
  }

  if (kind === 'categoryEarnings') {
    const cats = [...new Set(rows.map((row) => row.categoryId))];
    const catId = pick(rng, cats);
    const cat = categoryOf(catId);
    const matched = rows.filter((row) => row.categoryId === catId);
    const answer = earningsOf(matched, () => true);
    if (answer < 1 || answer > 99999) return null;
    const parts = matched.map((row) => `${row.price}×${row.count}`);
    return withTable(
      {
        id: `stats-${level.id}-${index + 1}`,
        difficulty: diff,
        text: `From this ledger, what are the total earnings from the ${cat.en} category?`,
        textZh: `根据这张账本，${cat.zh} 类别的总收入是多少？`,
        answer: String(answer),
        unit: 'coins',
        unitZh: '金币',
        note: `**${cat.en} earnings**\n\n${lineNote(parts)} = **${answer}**`,
        noteZh: `**${cat.zh} 收入**\n\n${lineNote(parts)} = **${answer}**`,
      },
      rows,
      rowsPerPage,
    );
  }

  if (kind === 'categorySalesPct') {
    const total = salesOf(rows, () => true);
    const cats = shuffle(rng, [...new Set(rows.map((row) => row.categoryId))]);
    for (const catId of cats) {
      const cat = categoryOf(catId);
      const matched = rows.filter((row) => row.categoryId === catId);
      const part = salesOf(matched, () => true);
      const answer = percentOf(part, total);
      if (answer == null) continue;
      const parts = matched.map((row) => String(row.count));
      return withTable(
        {
          id: `stats-${level.id}-${index + 1}`,
          difficulty: diff,
          text: `From this ledger, what percentage of total sales is the ${cat.en} category?`,
          textZh: `根据这张账本，${cat.zh} 类别占总销量的百分之几？`,
          answer: String(answer),
          unit: '%',
          unitZh: '%',
          note: `**${cat.en} share of sales**\n\n(${lineNote(parts)}) ÷ ${total} ≈ **${answer}%**`,
          noteZh: `**${cat.zh} 销量占比**\n\n(${lineNote(parts)}) ÷ ${total} ≈ **${answer}%**`,
        },
        rows,
        rowsPerPage,
        {timeScale: 2, sumKind: 'sales'},
      );
    }
    return null;
  }

  if (kind === 'categoryEarningsPct') {
    const total = earningsOf(rows, () => true);
    const cats = shuffle(rng, [...new Set(rows.map((row) => row.categoryId))]);
    for (const catId of cats) {
      const cat = categoryOf(catId);
      const matched = rows.filter((row) => row.categoryId === catId);
      const part = earningsOf(matched, () => true);
      const answer = percentOf(part, total);
      if (answer == null) continue;
      const parts = matched.map((row) => `${row.price}×${row.count}`);
      return withTable(
        {
          id: `stats-${level.id}-${index + 1}`,
          difficulty: diff,
          text: `From this ledger, what percentage of total earnings is the ${cat.en} category?`,
          textZh: `根据这张账本，${cat.zh} 类别占总收入的百分之几？`,
          answer: String(answer),
          unit: '%',
          unitZh: '%',
          note: `**${cat.en} share of earnings**\n\n(${lineNote(parts)}) ÷ ${total} ≈ **${answer}%**`,
          noteZh: `**${cat.zh} 收入占比**\n\n(${lineNote(parts)}) ÷ ${total} ≈ **${answer}%**`,
        },
        rows,
        rowsPerPage,
        {timeScale: 2, sumKind: 'earnings'},
      );
    }
    return null;
  }

  // districtEarnings
  const districts = [...new Set(rows.map((row) => row.district))];
  const district = pick(rng, districts);
  const matched = rows.filter((row) => row.district === district);
  const answer = earningsOf(matched, () => true);
  if (answer < 1 || answer > 99999) return null;
  const districtZh = matched[0].districtZh;
  const parts = matched.map((row) => `${row.price}×${row.count}`);
  return withTable(
    {
      id: `stats-${level.id}-${index + 1}`,
      difficulty: diff,
      text: `From this ledger, what are the total earnings from the ${district} district?`,
      textZh: `根据这张账本，${districtZh} 区域的总收入是多少？`,
      answer: String(answer),
      unit: 'coins',
      unitZh: '金币',
      note: `**${district} earnings**\n\n${lineNote(parts)} = **${answer}**`,
      noteZh: `**${districtZh} 收入**\n\n${lineNote(parts)} = **${answer}**`,
    },
    rows,
    rowsPerPage,
  );
}

function buildQuestions(seed = 4242) {
  const out = [];
  LEVELS.forEach((level, levelIndex) => {
    const rng = mulberry32(seed + levelIndex * 7919);
    let guard = 0;
    const start = out.length;
    while (out.length - start < level.count && guard++ < 400) {
      const q = makeQuestion(rng, out.length, level);
      if (!q) continue;
      out.push(q);
    }
  });
  return out;
}

export const statsPack = {
  id: 'stats',
  title: 'City ledger',
  titleZh: '城市账本',
  questions: buildQuestions(),
};
