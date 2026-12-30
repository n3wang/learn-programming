/**
 * City of the Sultan, variant edition: the 20 characters, the districts and
 * the event cards. Rules are in the "City of the Sultan: Variant Rules Plan"
 * doc; card art comes from static/img/party/sultan/ (see assets/party/art.csv).
 *
 * Character: n = call number (null = never called: the Weaver), frame colour
 * (brown=Stone | green=Bronze | blue=Silver | gold=Gold; gold = Noble),
 * combat and charisma stats. Keys stay brown/green/blue/gold for art paths.
 */

export const FRAMES = {
  brown: {tint: '#a47a52', en: 'Stone', zh: '石', es: 'Piedra', price: 1},
  green: {tint: '#5fa055', en: 'Bronze', zh: '铜', es: 'Bronce', price: 2},
  blue: {tint: '#5a86b8', en: 'Silver', zh: '银', es: 'Plata', price: 3},
  gold: {tint: '#d9a520', en: 'Gold', zh: '金', es: 'Oro', price: 4},
};

/**
 * How many copies of each frame go into the command pool per event kind.
 * One "pack" per 8 players (ceil): a pyramid heavy on Stone —
 *   4× Stone, 3× Bronze, 2× Silver, 1× Gold
 * e.g. 20 players → 3 packs → 12 / 9 / 6 / 3; 64 → 8 packs → 32 / 24 / 16 / 8.
 */
export function commandTierCounts(n) {
  const packs = Math.max(1, Math.ceil(Math.max(2, n | 0) / 8));
  return {brown: 4 * packs, green: 3 * packs, blue: 2 * packs, gold: 1 * packs};
}

/** `gender` is 'm' | 'f' — used when host keeps dates to male↔female only. */
const C = (n, frame, combat, charisma, art, en, zh, es, ab, gender = 'm') => ({
  n,
  frame,
  combat,
  charisma,
  art: `sultan/char-${art}.webp`,
  en,
  zh,
  es,
  ab,
  gender,
});

export const CHARS = {
  citizenA: C(0, 'brown', 2, 0, '00-citizen-a', 'Citizen', '民', 'Ciudadana', {en: 'Gain 1 coin.', zh: '获得 1 金币。', es: 'Gana 1 moneda.'}, 'f'),
  citizenB: C(0, 'brown', 0, 1, '00-citizen-b', 'Citizen', '民', 'Ciudadana', {en: 'Gain 1 coin.', zh: '获得 1 金币。', es: 'Gana 1 moneda.'}, 'f'),
  citizenC: C(0, 'brown', 0, 1, '00-citizen-c', 'Citizen', '民', 'Ciudadano', {en: 'Gain 1 coin.', zh: '获得 1 金币。', es: 'Gana 1 moneda.'}, 'm'),
  citizenD: C(0, 'brown', 0, 1, '00-citizen-d', 'Citizen', '民', 'Ciudadana', {en: 'Gain 1 coin.', zh: '获得 1 金币。', es: 'Gana 1 moneda.'}, 'f'),
  banditA: C(1, 'brown', 3, 1, '01-bandit-a', 'Bandit', '匪', 'Bandido', {en: 'Name a number: those characters skip their turn.', zh: '叫出一个号码：这些角色跳过回合。', es: 'Di un número: esos personajes se saltan su turno.'}, 'm'),
  banditB: C(1, 'brown', 4, 0, '01-bandit-b', 'Bandit', '匪', 'Bandido', {en: 'Name a number to silence. With both Bandits, take 1 coin from each character that skips.', zh: '叫出一个号码静音。同时控制两个匪时，每个跳过回合的角色给你 1 金币。', es: 'Di un número para silenciar. Con los dos bandidos, quítale 1 moneda a cada personaje que se salte el turno.'}, 'm'),
  fighter: C(2, 'blue', 5, 1, '02-fighter', 'Fighter', '斗', 'Luchadora', {en: 'Name a character a player still hides; if right, take 1 of their districts.', zh: '指定仍有隐藏角色的玩家并宣言角色；猜中则夺取其一个区域。', es: 'Nombra un personaje que otro jugador aún oculta; si aciertas, toma uno de sus distritos.'}, 'f'),
  thief: C(3, 'brown', 2, 3, '03-thief', 'Swindler', '骗', 'Estafador', {en: 'Name a number: on its turn, take all the coins its owner has.', zh: '叫出一个号码：轮到它时拿走其所有金币。', es: 'Di un número: en su turno, toma todas las monedas de su dueño.'}, 'm'),
  king: C(4, 'gold', 4, 5, '04-king', 'King', '王', 'Rey', {en: 'Take the crown — you break ties and act first in crown order. +1 coin per Noble district. With Extravagance, hand out double Charisma.', zh: '夺取王冠——平局优先，并按王冠顺序最先行动。每个贵族区 +1 金币。发动丰裕时送出双倍魅力金币。', es: 'Toma la corona: desempatas y actúas primero por orden de corona. +1 moneda por distrito noble. Con Esplendor, reparte el doble de Carisma.'}, 'm'),
  mage: C(5, 'green', 2, 4, '05-mage', 'Mage', '法', 'Maga', {en: 'Swap non-agent cards with a player, or discard cards and draw that many +1.', zh: '与玩家交换非角色牌，或弃任意张牌并抽相同数量 +1。', es: 'Cambia cartas que no sean personajes con un jugador, o descarta las que quieras y roba esa cantidad +1.'}, 'f'),
  princess: C(6, 'gold', 1, 6, '06-duchess', 'Princess', '公', 'Princesa', {en: '+1 coin per character you control. Reserve an unpicked character for next round, free.', zh: '每控制 1 个角色 +1 金币。指定 1 个未选角色，下轮免费加入手牌。', es: '+1 moneda por personaje que controles. Reserva un personaje no elegido para la próxima ronda, gratis.'}, 'f'),
  official: C(7, 'gold', 2, 5, '07-official', 'Official', '官', 'Oficial', {en: 'You and neighbours with a Noble character gain 1 coin. Buy a district for its value +1.', zh: '你与拥有贵族角色的相邻玩家各 +1 金币。可付价值 +1 购买他人区域。', es: 'Tú y los vecinos con personaje noble ganan 1 moneda. Compra un distrito por su valor +1.'}, 'm'),
  merchant: C(8, 'green', 0, 5, '08-merchant', 'Merchant', '商', 'Comerciante', {en: '+1 coin, +1 per Noble character you or neighbours have, +1 per Trade district.', zh: '+1 金币；你与相邻玩家每个贵族角色 +1；每个贸易区 +1。', es: '+1 moneda, +1 por personaje noble tuyo o de vecinos, +1 por distrito de comercio.'}, 'f'),
  priest: C(9, 'blue', 2, 4, '09-priest', 'Priest', '教', 'Sacerdote', {en: 'Once per round, cancel an effect that targets you. +1 coin per Religious district.', zh: '每轮一次，取消针对你的效果。每个宗教区 +1 金币。', es: 'Una vez por ronda, anula un efecto dirigido a ti. +1 moneda por distrito religioso.'}, 'm'),
  general: C(10, 'blue', 4, 2, '10-general', 'General', '将', 'General', {en: 'Destroy a district for its value −1. +1 coin per Military district.', zh: '付价值 −1 摧毁一个区域。每个军事区 +1 金币。', es: 'Destruye un distrito por su valor −1. +1 moneda por distrito militar.'}, 'm'),
  scholar: C(11, 'green', 2, 1, '11-scholar', 'Scholar', '研', 'Erudita', {en: 'Invest up to 2 coins in a district (+value). Earn your total investment each turn.', zh: '向一个区域投入最多 2 金币（增加价值）。每回合获得投资总额的金币。', es: 'Invierte hasta 2 monedas en un distrito (+valor). Cada turno ganas el total invertido.'}, 'f'),
  builder: C(12, 'green', 2, 3, '12-builder', 'Builder', '建', 'Constructora', {en: 'Draw 2 extra cards. Build up to 2 districts.', zh: '额外抽 2 张牌。最多建造 2 个区域。', es: 'Roba 2 cartas extra. Construye hasta 2 distritos.'}, 'f'),
  twins: C(12, 'blue', 3, 3, '12-twins', 'Twins', '双', 'Gemelos', {en: 'Takes two turns in a row within allotted turn time.', zh: '在限定回合时间内连续进行两次回合。', es: 'Hace dos turnos seguidos dentro del tiempo de turno.'}, 'm'),
  lucky: C(13, 'green', 2, 3, '13-lucky', 'Lucky', '幸', 'Suertudo', {en: 'Pay 1 coin: roll a die (tap early for +1), gain the result −1. With the Twins, roll twice and sum.', zh: '付 1 金币掷骰（限时内点掷 +1），获得点数 −1。同时控制双则掷两次相加。', es: 'Paga 1 moneda: tira el dado (toca pronto por +1) y gana el resultado −1. Con los Gemelos, tira dos veces y súmalos.'}, 'm'),
  weaver: C(null, 'green', 1, 4, 'weaver', 'Weaver', '织', 'Tejedora', {en: 'Revealed with your other character: your abilities work twice this round.', zh: '与你的其他角色一同揭示：本轮你的能力生效两次。', es: 'Revelada con tu otro personaje: tus habilidades se aplican dos veces esta ronda.'}, 'f'),
};

/**
 * Extra ability lines shown only in Sultan's Madness (command-break shortcuts).
 * Base `ab` stays classic; help / card inspect append these when mode is madness.
 */
export const MADNESS_ABILITY = {
  fighter: {
    en: 'A correct guess also breaks your Pyrrhic command (any tier).',
    zh: '猜中也会打破你的惨烈敕令（任意品阶）。',
    es: 'Un acierto también rompe tu mandato Pírrico (cualquier rango).',
  },
  mage: {
    en: 'Swapping hands with a player also trades your Sultan’s commands.',
    zh: '与玩家交换手牌时，双方的苏丹敕令也会一并交换。',
    es: 'Al cambiar la mano con un jugador, también intercambiáis los mandatos del Sultán.',
  },
  king: {
    en: 'When you resolve Extravagance, you also lose all your own coins.',
    zh: '发动丰裕时，你也会失去自己全部金币。',
    es: 'Al resolver Esplendor, también pierdes todas tus monedas.',
  },
  thief: {
    en: 'The poorest half of the players each gain the same amount. Also breaks your Extravagance (any tier).',
    zh: '较穷的半数玩家各获得相同数量。并打破你的丰裕敕令（任意品阶）。',
    es: 'La mitad más pobre gana la misma cantidad. También rompe tu Esplendor (cualquier rango).',
  },
  general: {
    en: 'Destroying a district breaks your Conquest if its value is high enough (1–2 Stone, 3+ Bronze, 4+ Silver, 5+ Gold).',
    zh: '摧毁区域可打破征服敕令，视区域价值：1–2 石、3+ 铜、4+ 银、5+ 金。',
    es: 'Destruir un distrito rompe tu Conquista si su valor basta (1–2 Piedra, 3+ Bronce, 4+ Plata, 5+ Oro).',
  },
  official: {
    en: 'Buying a district (if not blocked) breaks your Conquest if its value is high enough (1–2 Stone, 3+ Bronze, 4+ Silver, 5+ Gold).',
    zh: '购买区域（未被护盾挡下）可打破征服敕令，视区域价值：1–2 石、3+ 铜、4+ 银、5+ 金。',
    es: 'Comprar un distrito (si no está bloqueado) rompe tu Conquista si su valor basta (1–2 Piedra, 3+ Bronce, 4+ Plata, 5+ Oro).',
  },
  twins: {
    en: 'May marry twice: both spouses travel with the Twins when picked. Couples count as one lot when bidding.',
    zh: '可结婚两次：被选中时两位配偶一同入手。一对在竞拍中算同一标的。',
    es: 'Puede casarse dos veces: ambos cónyuges van con los Gemelos al elegirlos. Las parejas cuentan como un solo lote en la subasta.',
  },
  princess: {
    en: 'Couples count as one lot when bidding. You may reserve a married character — next round you receive the whole couple for free (Twins with both spouses too), then still take your usual picks.',
    zh: '一对在竞拍中算同一标的。可预留已婚角色——下轮免费获得整对（含双子两位配偶），且仍照常选取角色。',
    es: 'Las parejas cuentan como un lote. Puedes reservar un personaje casado: la próxima ronda recibes la pareja entera gratis (Gemelos con ambos cónyuges incluido) y aún eliges lo de siempre.',
  },
  weaver: {
    en: 'Your other character also gains +4 Charisma this round.',
    zh: '你的另一名角色本轮魅力 +4。',
    es: 'Tu otro personaje también gana +4 de Carisma esta ronda.',
  },
  lucky: {
    en: 'In any dice contest that involves you, roll twice: keep the higher — or sum them if doubles.',
    zh: '任何涉及你的掷骰：掷两次，取较高；若相同则两数相加。',
    es: 'En cualquier tirada que te involucre, tira dos veces: quédate con la mayor; si empatan, súmalas.',
  },
  merchant: {
    en: 'While you hold the Merchant, any coins you earn from Sultan commands are doubled.',
    zh: '持有商人时，凡因苏丹敕令到手的金币翻倍。',
    es: 'Mientras tengas a la Comerciante, las monedas que ganes por mandatos del Sultán se duplican.',
  },
  /** Shared by banditA / banditB via charAbility. */
  bandit: {
    en: 'With both Bandits, silencing a number also breaks your Pyrrhic command if that number’s character tier is high enough (Stone < Bronze < Silver < Gold).',
    zh: '同时控制两个匪时，静音一个号码若该号码角色品阶足够高，也可打破你的惨烈敕令（石 < 铜 < 银 < 金）。',
    es: 'Con los dos bandidos, silenciar un número también rompe tu mandato Pírrico si el rango de ese personaje basta (Piedra < Bronce < Plata < Oro).',
  },
};

/** Extra Citizens for very big tables reuse the four Citizen cards' art and stats. */
export function charOf(key) {
  if (CHARS[key]) return CHARS[key];
  const m = /^citizen(\d+)$/.exec(key);
  return m ? CHARS[['citizenA', 'citizenB', 'citizenC', 'citizenD'][Number(m[1]) % 4]] : null;
}

export const NOBLE_CHARS = ['king', 'official', 'princess'];

/** Character pool by table size (plan: "Characters by player count"). */
const CLASSIC = ['banditA', 'thief', 'mage', 'king', 'priest', 'merchant', 'builder', 'general'];
const STEPS = [
  [6, ['fighter', 'official']],
  [8, ['princess', 'scholar']],
  [10, ['twins', 'lucky']],
  [13, ['banditB', 'citizenA', 'citizenB', 'citizenC', 'citizenD']],
];

export function basePool(n, mode, picks) {
  let list;
  if (mode === 'classic') list = [...CLASSIC];
  else if (mode === 'all') list = Object.keys(CHARS).filter((k) => k !== 'weaver');
  else list = [...CLASSIC, ...STEPS.filter(([min]) => n >= min).flatMap(([, keys]) => keys)];
  // The Weaver only does something next to a second character.
  if (picks >= 2) list.push('weaver');
  return list;
}

export const TYPES = {
  noble: {tint: '#f4c542', en: 'Noble', zh: '贵族', es: 'Noble'},
  religious: {tint: '#5dade2', en: 'Religious', zh: '宗教', es: 'Religioso'},
  trade: {tint: '#58d68d', en: 'Trade', zh: '贸易', es: 'Comercio'},
  military: {tint: '#ec7063', en: 'Military', zh: '军事', es: 'Militar'},
  unique: {tint: '#af7ac5', en: 'Unique', zh: '独特', es: 'Único'},
};

/** [key, type, cost, copies, en, zh, es, note?] — art: sultan/district-<key>.webp */
const DISTRICT_LIST = [
  ['temple', 'religious', 1, 3, 'Temple', '神殿', 'Templo'],
  ['church', 'religious', 2, 3, 'Church', '教堂', 'Iglesia'],
  ['monastery', 'religious', 3, 3, 'Monastery', '修道院', 'Monasterio'],
  ['cathedral', 'religious', 5, 2, 'Cathedral', '大教堂', 'Catedral'],
  ['watchtower', 'military', 1, 3, 'Watchtower', '瞭望塔', 'Torre de vigilancia'],
  ['prison', 'military', 2, 3, 'Prison', '监狱', 'Prisión'],
  ['barracks', 'military', 3, 3, 'Barracks', '兵营', 'Cuartel'],
  ['fortress', 'military', 5, 2, 'Fortress', '要塞', 'Fortaleza'],
  ['manor', 'noble', 3, 5, 'Manor', '庄园', 'Mansión'],
  ['castle', 'noble', 4, 4, 'Castle', '城堡', 'Castillo'],
  ['palace', 'noble', 5, 3, 'Palace', '宫殿', 'Palacio'],
  ['tavern', 'trade', 1, 5, 'Tavern', '酒馆', 'Taberna'],
  ['market', 'trade', 2, 4, 'Market', '市场', 'Mercado'],
  ['trading-post', 'trade', 2, 3, 'Trading Post', '贸易站', 'Puesto comercial'],
  ['docks', 'trade', 3, 3, 'Docks', '码头', 'Muelles'],
  ['harbor', 'trade', 4, 3, 'Harbor', '港口', 'Puerto'],
  ['town-hall', 'trade', 5, 2, 'Town Hall', '市政厅', 'Ayuntamiento'],
  [
    'smithy',
    'unique',
    5,
    1,
    'Smithy',
    '铁匠铺',
    'Herrería',
    {en: 'Once per turn: pay 2 coins to draw 3 cards.', zh: '每回合一次：付 2 金币抽 3 张牌。', es: 'Una vez por turno: paga 2 monedas y roba 3 cartas.'},
  ],
  [
    'laboratory',
    'unique',
    5,
    1,
    'Laboratory',
    '实验室',
    'Laboratorio',
    {en: 'Once per turn: discard 1 card to gain 2 coins.', zh: '每回合一次：弃 1 张牌获得 2 金币。', es: 'Una vez por turno: descarta 1 carta y gana 2 monedas.'},
  ],
  [
    'school-of-magic',
    'unique',
    6,
    1,
    'School of Magic',
    '魔法学院',
    'Escuela de magia',
    {en: 'Counts as every type when characters earn coins.', zh: '角色按类型获得金币时，视为任意类型。', es: 'Cuenta como todos los tipos cuando los personajes ganan monedas.'},
  ],
  [
    'keep',
    'unique',
    3,
    1,
    'Keep',
    '堡垒',
    'Torreón',
    {en: 'Cannot be destroyed.', zh: '不能被摧毁。', es: 'No se puede destruir.'},
  ],
  [
    'dragon-gate',
    'unique',
    6,
    1,
    'Dragon Gate',
    '龙门',
    'Puerta del dragón',
    {en: '+2 points at the end of the game.', zh: '游戏结束时额外 +2 分。', es: '+2 puntos al final de la partida.'},
  ],
  [
    'haunted-quarter',
    'unique',
    2,
    1,
    'Haunted Quarter',
    '鬼街',
    'Barrio encantado',
    {en: 'Counts as any one type for the all-types bonus.', zh: '计算五种类型奖励时可视为任意一种类型。', es: 'Cuenta como cualquier tipo para el bonus de los cinco tipos.'},
  ],
  [
    'library',
    'unique',
    6,
    1,
    'Library',
    '图书馆',
    'Biblioteca',
    {en: 'When you draw cards to gather, keep them all.', zh: '抽牌收集资源时，全部保留。', es: 'Al robar para recolectar, te quedas con todas.'},
  ],
  [
    'map-room',
    'unique',
    5,
    1,
    'Map Room',
    '地图室',
    'Sala de mapas',
    {en: '+1 point per card in your hand at the end.', zh: '游戏结束时手中每张牌 +1 分。', es: '+1 punto por cada carta en la mano al final.'},
  ],
  [
    'imperial-treasury',
    'unique',
    5,
    1,
    'Imperial Treasury',
    '皇家宝库',
    'Tesoro imperial',
    {en: '+1 point per coin you have at the end.', zh: '游戏结束时每枚金币 +1 分。', es: '+1 punto por cada moneda al final.'},
  ],
  [
    'statue',
    'unique',
    3,
    1,
    'Statue',
    '雕像',
    'Estatua',
    {en: '+5 points if you hold the crown at the end.', zh: '游戏结束时若持有王冠 +5 分。', es: '+5 puntos si tienes la corona al final.'},
  ],
];

export const DISTRICTS = DISTRICT_LIST;
export const DISTRICT = Object.fromEntries(
  DISTRICT_LIST.map((row) => {
    const [key, type, cost, , en, zh, es, note] = row;
    const noteObj = note && typeof note === 'object' ? note : null;
    return [key, {key, type, cost, en, zh, es, note: noteObj, art: `sultan/district-${key}.webp`}];
  }),
);

export const EVENTS = {
  marriage: {
    en: 'Date',
    zh: '约会',
    es: 'Cita',
    stat: 'charisma',
    ab: {
      en: 'Your turn: two revealed characters (one yours) each roll die + Charisma. If yours is higher, they are a couple and are always picked together. Finish within 4 rounds (or be executed).',
      zh: '你的回合：两个已揭示角色（至少一个是你的）各掷骰 + 魅力。你更高则他们在一起，之后必须一起被选。4 轮内完成（否则被处决）。',
      es: 'Tu turno: dos personajes revelados (uno tuyo) tiran dado + Carisma. Si el tuyo gana, forman pareja y siempre se eligen juntos. Completa en 4 rondas (o serás ejecutado).',
    },
  },
  conquest: {
    en: 'Conquest',
    zh: '征服',
    es: 'Conquista',
    stat: 'combat',
    ab: {
      en: 'Your turn: attack a district (resolved at round end). Both sides roll: die + Combat (+ ally) vs die + Combat + the district’s value + 1 per Military district in the defender’s city. Finish within 4 rounds (or be executed).',
      zh: '你的回合：进攻一个区域（回合结束时结算）。双方掷骰：骰子 + 战斗力（+ 盟友）对比 骰子 + 战斗力 + 区域价值 + 防守方每个军事区 +1。4 轮内完成（否则被处决）。',
      es: 'Tu turno: ataca un distrito (se resuelve al fin de ronda). Ambos tiran: dado + Combate (+ aliado) contra dado + Combate + valor del distrito + 1 por distrito militar en la ciudad defensora. Completa en 4 rondas (o serás ejecutado).',
    },
  },
  pyrrhic: {
    en: 'Pyrrhic',
    zh: '惨烈',
    es: 'Pírrica',
    stat: 'combat',
    ab: {
      en: 'During math/auction or before the turns: challenge a player. They may refuse for coins by your tier (that gold goes to you). If they accept: bet 1–5 coins, pick champions, both roll die + Combat. The loser’s character is executed. A challenged player who also holds Pyrrhic breaks theirs too if a character in the duel meets their tier. Finish within 4 rounds (or be executed).',
      zh: '答题/拍卖或回合开始前：挑战一名玩家。对方可按你的敕令品阶花金币拒绝（金币归你）。若接受：下注 1–5 金币，各选冠军，双方掷骰 + 战斗力。输方角色被处决。被挑战方若也持有惨烈，且决斗场上有足够品阶的角色，其敕令一并打破。4 轮内完成（否则被处决）。',
      es: 'Durante mates/subasta o antes de los turnos: desafía a un jugador. Puede negarse pagando según tu rango (el oro es tuyo). Si acepta: apuesta 1–5 monedas, elegid campeones, ambos tiran dado + Combate. El perdedor ejecuta su personaje. Si el retado también tiene Pírrica y en el duelo hay un personaje de rango suficiente, rompe la suya. Completa en 4 rondas (o serás ejecutado).',
    },
  },
  extravagance: {
    en: 'Extravagance',
    zh: '丰裕',
    es: 'Esplendor',
    stat: 'charisma',
    ab: {
      en: 'Your turn: take coins equal to your characters’ Charisma from the bank and hand them to other players. Finish within 4 rounds (or be executed).',
      zh: '你的回合：从银行拿等同于你角色魅力总和的金币，分给其他玩家。4 轮内完成（否则被处决）。',
      es: 'Tu turno: toma del banco monedas iguales al Carisma total de tus personajes y repártelas a otros jugadores. Completa en 4 rondas (o serás ejecutado).',
    },
  },
};

export const EVENT_ART = {marriage: 'event-marriage', conquest: 'event-conquest', pyrrhic: 'event-tragedy', extravagance: 'event-plenty'};

// ------------------------------------------------------------------ 64 px isometric art
// Exported by `npm run party-iso` from assets/asetsprite/64x64_party.aseprite
// (frames named in party_64.csv) to static/img/party/iso/.

/** Temple, church and monastery borrow frames from the building set (see party_64.csv). */
const ISO_BORROWED = {temple: 'building/district-temple', church: 'building/district-church', monastery: 'building/district-monastery'};
export const isoDistrict = (key) => `iso/${ISO_BORROWED[key] || `sultan/district-${key}`}.png`;
export const isoTile = (name) => `iso/tile/${name}.png`;

/** Every built plot is paved; an empty one is bare earth (the type shows on the card, not the floor). */
export const BUILT_TILE = 'cobblestone';
export const EMPTY_TILE = 'bare-earth';
/** Decorative non-buildable fillers on the 3×3 city grid (parks / green). */
export const ROAD_TILE = 'leafy-grass';

/** Each stat event has its own arena floor (none of these is a district type's floor). */
export const ARENA_TILE = {pyrrhic: 'red-brick', marriage: 'leafy-grass', conquest: 'cobblestone-dark', extravagance: 'sandstone', lucky: 'leafy-grass'};
export const ARENA_EDGE = {marriage: 'meadow'};
