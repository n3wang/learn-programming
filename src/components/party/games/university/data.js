/**
 * Clocktower University: roles, campus and skills.
 * Balance draft: `0-local_docs/university-skills.md` + rarity proposal.
 */

export const ROLES = {
  student: {
    side: 'good',
    emoji: '🎓',
    art: 'clocktower/role-librarian.webp',
    en: 'Student',
    zh: '学生',
    es: 'Estudiante',
    ab: {
      en: 'No night action: you do homework all night and spend Knowledge on skills.',
      zh: '夜晚没有行动：整晚做作业，用知识学习技能。',
      es: 'Sin acción de noche: haces deberes toda la noche y gastas Conocimiento en habilidades.',
    },
    tip: {
      en: 'Draw information and protection skills, then share what you learn.',
      zh: '抽取信息和保护技能，然后分享你知道的。',
      es: 'Saca habilidades de información y protección, y comparte lo que aprendas.',
    },
  },
  exchange: {
    side: 'good',
    emoji: '🌏',
    art: 'clocktower/role-recluse.webp',
    en: 'Exchange Student',
    zh: '交换生',
    es: 'Estudiante de intercambio',
    ab: {
      en: 'Good, but Professors and skills see you as evil. You earn double Knowledge.',
      zh: '善良阵营，但教授和技能会把你看成邪恶。你获得双倍知识。',
      es: 'Eres del bien, pero Profesores y habilidades te ven como malvado. Ganas el doble de Conocimiento.',
    },
    tip: {
      en: 'Spend your extra Knowledge drawing skills that prove you are good.',
      zh: '用多出的知识抽取能证明你善良的技能。',
      es: 'Gasta el Conocimiento extra en habilidades que demuestren que eres bueno.',
    },
  },
  professor: {
    side: 'good',
    emoji: '🧑‍🏫',
    art: 'clocktower/role-investigator.webp',
    en: 'Professor',
    zh: '教授',
    es: 'Profesor',
    ab: {
      en: 'Once per night, investigate one other player in your room: you learn instantly if they are good or evil.',
      zh: '每晚一次，调查你房间里的另一名玩家：立刻得知对方是善良还是邪恶。',
      es: 'Una vez por noche, investiga a otro jugador de tu habitación: al instante sabes si es bueno o malvado.',
    },
    tip: {
      en: 'Sleep near suspects. Demons hunt Professors — share carefully.',
      zh: '睡在可疑的人附近。魔会追杀教授——分享结果要小心。',
      es: 'Duerme cerca de sospechosos. Los Demonios cazan Profesores — comparte con cuidado.',
    },
  },
  demon: {
    side: 'evil',
    emoji: '🕯️',
    art: 'clocktower/role-poisoner.webp',
    en: 'Demon',
    zh: '魔',
    es: 'Demonio',
    ab: {
      en: 'On small tables (at or below the host kill threshold): vote who should die (the Demon King sees your votes; every Demon and Demon King vote kills). On large tables (above the threshold): slay a roommate. You know who the Demon King is (the King does not know you).',
      zh: '小桌（存活人数不超过房主设定的击杀阈值）：投票今晚谁该死（魔王可见；魔与魔王的票都会击倒）。大桌（超过阈值）：击倒一名同房。你知道谁是魔王（魔王不知道你是谁）。',
      es: 'En mesas pequeñas (vivos en o por debajo del umbral del anfitrión): votad quién debe morir (el Rey Demonio ve vuestros votos; cada voto de Demonio y Rey abate). En mesas grandes (por encima del umbral): abate a un compañero de habitación. Sabes quién es el Rey Demonio (él no sabe quién eres).',
    },
    tip: {
      en: 'Coordinate the kill vote early, then do homework. In big games, thin your own dorm.',
      zh: '先投出击杀票，再做作业。大桌时削减自己宿舍的人。',
      es: 'Coordinad el voto de muerte pronto y luego haced deberes. En partidas grandes, adelgazad vuestro dormitorio.',
    },
  },
  demonking: {
    side: 'evil',
    emoji: '😈',
    art: 'clocktower/role-imp.webp',
    en: 'Demon King',
    zh: '魔王',
    es: 'Rey Demonio',
    ab: {
      en: 'You kill like a Demon: roommate slay on large tables, kill vote on small tables (you also see Demon votes). You do not know who the Demons are. Your skill pool is only Sudden Ignition and Night Recall.',
      zh: '你的击杀与魔相同：大桌击倒同房，小桌投出击杀票（你还能看到魔的票）。你不知道谁是魔。技能池只有骤燃与夜召。',
      es: 'Matas como un Demonio: abatimiento en habitación en mesas grandes, voto de muerte en mesas pequeñas (también ves los votos de los Demonios). No sabes quiénes son los Demonios. Tu pool solo tiene Ignición súbita y Llamada nocturna.',
    },
    tip: {
      en: 'Vote or dorm-slay like any Demon, then lean on Ignition and Night Recall.',
      zh: '像魔一样投票或同房击杀，再靠骤燃与夜召。',
      es: 'Vota o abate en habitación como cualquier Demonio, y apóyate en Ignición y Llamada nocturna.',
    },
  },
};

export const ACTORS = ['professor', 'demon', 'demonking'];

/** Rooms: art = the floor plan drawn for it (room-1…room-6; room-7 is spare). */
export const ROOMS = {
  hall: {art: 'room-1.webp', emoji: '🏛️', en: 'Great Hall', zh: '大礼堂', es: 'Gran salón'},
  library: {art: 'room-2.webp', emoji: '📚', en: 'Library', zh: '图书馆', es: 'Biblioteca'},
  common: {art: 'room-3.webp', emoji: '☕', en: 'Common Room', zh: '公共休息室', es: 'Sala común'},
  dorm: {art: 'room-4.webp', emoji: '🛏️', en: 'Dormitory', zh: '宿舍', es: 'Dormitorio'},
  lecture: {art: 'room-5.webp', emoji: '📝', en: 'Lecture Theatre', zh: '阶梯教室', es: 'Aula magna'},
  chapel: {art: 'room-6.webp', emoji: '🔔', en: 'Chapel', zh: '礼拜堂', es: 'Capilla'},
};

/**
 * Dawn crime scenes. Each image belongs to one room; a room may have several.
 * Night n shows `scenes[n % length]` so the same morning does not swap art.
 * Untagged files: crime_scene_1 is the path outside the Great Hall;
 * crime_scene_2 is a second Common Room (armchair).
 */
export const CRIME_SCENES = {
  hall: [
    {
      art: 'crime_scene_7_hall.webp',
      en: 'Dawn opens the Great Hall. Someone who slept here was slain.',
      zh: '天亮了，大礼堂敞开着。睡在这里的人里有一个被击倒了。',
      es: 'El amanecer abre el gran salón. Alguien que durmió aquí fue abatido.',
    },
    {
      art: 'crime_scene_8_hall.webp',
      en: 'The Great Hall is still set from the night. Someone in this room was slain.',
      zh: '大礼堂还保持着夜里的样子。这间房里有人被击倒了。',
      es: 'El gran salón sigue como dejaron la noche. Alguien en esta habitación fue abatido.',
    },
    {
      art: 'crime_scene_1.webp',
      en: 'A hat lies on the path outside the Great Hall. Someone from this room did not come back.',
      zh: '大礼堂外的小路上掉着一顶帽子。这间房里有人没有回来。',
      es: 'Un sombrero yace en el camino junto al gran salón. Alguien de esta habitación no volvió.',
    },
  ],
  library: [
    {
      art: 'crime_scene_5_library.webp',
      en: 'The Library did not stay a reading room. Someone among the shelves was slain.',
      zh: '图书馆不再只是看书的地方。书架之间有人被击倒了。',
      es: 'La biblioteca dejó de ser solo para leer. Entre las estanterías alguien fue abatido.',
    },
  ],
  common: [
    {
      art: 'crime_scene_3_common_room.webp',
      en: 'The Common Room is quiet. Someone who sat here was slain.',
      zh: '公共休息室很安静。坐在这里的人里有一个被击倒了。',
      es: 'La sala común está en silencio. Alguien que se sentó aquí fue abatido.',
    },
    {
      art: 'crime_scene_2.webp',
      en: 'The Common Room door stands open. Someone was found slain in the chair.',
      zh: '公共休息室的门开着。椅子上发现有人被击倒了。',
      es: 'La puerta de la sala común sigue abierta. En la silla encontraron a alguien abatido.',
    },
  ],
  dorm: [
    {
      art: 'crime_scene_4_dormitory.webp',
      en: 'The Dormitory did not all wake. Someone who slept in this room was slain.',
      zh: '宿舍没有全部醒来。睡在这间房的人里有一个被击倒了。',
      es: 'El dormitorio no despertó entero. Alguien que durmió en esta habitación fue abatido.',
    },
  ],
  lecture: [
    {
      art: 'crime_scene_6_theater.webp',
      en: 'The Lecture Theatre is dark. Someone in this room was slain.',
      zh: '阶梯教室一片昏暗。这间房里有人被击倒了。',
      es: 'El aula magna está a oscuras. Alguien en esta habitación fue abatido.',
    },
    {
      art: 'crime_scene_10_theatre.webp',
      en: 'The lecture bench is still laid out. One person in the theatre was slain.',
      zh: '讲台还摆着。阶梯教室里有一个人被击倒了。',
      es: 'El atril sigue dispuesto. En el aula una persona fue abatida.',
    },
  ],
  chapel: [
    {
      art: 'crime_scene_9_chapel.webp',
      en: 'The Chapel is silent at dawn. Someone who slept here was slain.',
      zh: '天亮时礼拜堂一片寂静。睡在这里的人里有一个被击倒了。',
      es: 'La capilla amanece en silencio. Alguien que durmió aquí fue abatido.',
    },
  ],
};

/** Stable crime scene for a room on a given night. */
export function crimeScene(roomId, night) {
  const list = CRIME_SCENES[roomId];
  if (!list || !list.length) return null;
  const n = Math.abs(Number(night) || 0);
  return list[n % list.length];
}

/** Active room ids for a table of `n` players (min 2, max 5). */
export function roomsFor(n) {
  const k = Math.min(5, Math.max(2, Math.floor(n / 3)));
  return Object.keys(ROOMS).slice(0, k);
}

/** Default flat Knowledge cost to draw skills and keep one (host can set 3 / 6 / 8 / progressive). */
export const SPELL_COST = 3;
/** Flat cost choices the host can pick (not progressive). */
export const SPELL_COST_FLAT = [3, 6, 8];
/**
 * Progressive learn costs by how many skills already learned:
 * 1st → 3, 2nd–6th → 6, 7th+ → 9.
 */
export const SPELL_COST_PROGRESSIVE = [3, 6, 6, 6, 6, 6, 9];
/** How many unknown skills the draw shows (pick 1). */
export const SPELL_DRAW = 3;
/** Knowledge to shuffle an open offer and draw again. */
export const REROLL_COST = 1;

/** Pull weights by rarity tier (higher = more common). */
export const RARITY_WEIGHT = {B: 4, A: 2, S: 1};

/**
 * Skills. type: night | day | passive.
 * range: self | player | roomPlayer | randomRoommate | room | move.
 * rarity: B | A | S. uses: charges (0 = unlimited / always-on passive).
 * archetypes: null = any role; else list of role ids that may draw it.
 */
export const SPELLS = {
  // —— existing (all actives 1 use) ——
  lantern: {
    art: 'clocktower/role-empath.webp',
    emoji: '🏮',
    type: 'night',
    range: 'room',
    uses: 1,
    rarity: 'B',
    en: 'Lantern Count',
    zh: '灯笼计数',
    es: 'Recuento de linternas',
    ab: {en: 'Learn how many evil players sleep in your room.', zh: '得知你房间里有几名邪恶玩家。', es: 'Sabe cuántos jugadores malvados duermen en tu habitación.'},
  },
  step: {
    art: 'clocktower/role-acrobat.webp',
    emoji: '👣',
    type: 'night',
    range: 'move',
    uses: 1,
    rarity: 'B',
    en: 'Shadow Step',
    zh: '暗影步',
    es: 'Paso sombrío',
    ab: {
      en: 'Move to another room tonight, after the locks are set (not into a locked room).',
      zh: '今晚在上锁之后换到另一个房间（不能进入上锁的房间）。',
      es: 'Cambia a otra habitación esta noche, después de cerrar con llave (no a una habitación cerrada).',
    },
  },
  gift: {
    art: 'clocktower/role-sage.webp',
    emoji: '🎁',
    type: 'day',
    range: 'player',
    uses: 1,
    rarity: 'B',
    en: 'Gift of Knowledge',
    zh: '知识馈赠',
    es: 'Don del conocimiento',
    ab: {en: 'Give a player 5 of your Knowledge.', zh: '送给一名玩家 5 点知识。', es: 'Dale a un jugador 5 de tu Conocimiento.'},
  },
  flower: {
    art: 'clocktower/role-flowergirl.webp',
    emoji: '🌸',
    type: 'passive',
    range: 'self',
    uses: 0,
    rarity: 'B',
    en: 'Flower Watch',
    zh: '花之守望',
    es: 'Vigilia floral',
    ab: {
      en: 'Every morning, learn whether a Demon King voted yes yesterday.',
      zh: '每天早上得知昨天是否有魔王投了赞成票。',
      es: 'Cada mañana sabes si un Rey Demonio votó sí ayer.',
    },
  },
  protection: {
    art: 'clocktower/role-monk.webp',
    emoji: '🛡️',
    type: 'night',
    range: 'player',
    uses: 1,
    rarity: 'A',
    en: 'Protection',
    zh: '守护',
    es: 'Protección',
    ab: {
      en: 'You or another living player can’t be night-slain tonight (does not stop day expulsion).',
      zh: '你或另一名存活玩家今晚不会被夜晚击倒（不挡白天开除）。',
      es: 'Tú u otro jugador vivo no puede ser abatido de noche esta noche (no evita la expulsión de día).',
    },
  },
  ignition: {
    art: 'clocktower/role-slayer.webp',
    emoji: '🔥',
    type: 'night',
    range: 'roomPlayer',
    uses: 1,
    rarity: 'A',
    en: 'Sudden Ignition',
    zh: '骤燃',
    es: 'Ignición súbita',
    ab: {
      en: 'A player in your room is night-slain tonight (night protection still stops it).',
      zh: '你房间里的一名玩家今晚被夜晚击倒（夜晚守护仍可阻止）。',
      es: 'Un jugador de tu habitación es abatido de noche esta noche (la protección nocturna aún lo detiene).',
    },
  },
  disguise: {
    art: 'clocktower/role-spy.webp',
    emoji: '🎭',
    type: 'night',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'Disguise',
    zh: '伪装',
    es: 'Disfraz',
    ab: {en: 'Tonight you look good to every skill and ability.', zh: '今晚所有技能和能力都会把你看成善良。', es: 'Esta noche pareces bueno ante toda habilidad y acción de rol.'},
  },
  loud: {
    art: 'clocktower/role-towncrier.webp',
    emoji: '📣',
    type: 'day',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'Loud Voice',
    zh: '大嗓门',
    es: 'Voz potente',
    ab: {en: 'Your final expulsion vote counts twice.', zh: '你最终开除票算两票。', es: 'Tu voto final de expulsión cuenta doble.'},
  },
  hush: {
    art: 'clocktower/role-butler.webp',
    emoji: '🤫',
    type: 'day',
    range: 'player',
    uses: 1,
    rarity: 'A',
    en: 'Hush',
    zh: '噤声',
    es: 'Silencio',
    ab: {en: 'They can’t vote on the final expulsion ballot.', zh: '他不能投最终开除票。', es: 'No puede votar en la papeleta final de expulsión.'},
  },
  secondwind: {
    art: 'clocktower/role-fool.webp',
    emoji: '💨',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'Second Wind',
    zh: '回气',
    es: 'Segundo aliento',
    ab: {
      en: 'The first night-slay on you fails (does not stop day expulsion).',
      zh: '第一次夜晚击倒对你失败（不挡白天开除）。',
      es: 'El primer abatimiento nocturno contra ti falla (no evita la expulsión de día).',
    },
  },
  sanctuary: {
    art: 'clocktower/role-tealady.webp',
    emoji: '⛪',
    type: 'night',
    range: 'room',
    uses: 1,
    rarity: 'S',
    en: 'Sanctuary',
    zh: '圣所',
    es: 'Santuario',
    ab: {
      en: 'Up to 4 players in your room can’t be night-slain tonight (not expulsion).',
      zh: '你房间里最多 4 名玩家今晚不会被夜晚击倒（不挡开除）。',
      es: 'Hasta 4 jugadores de tu habitación no pueden ser abatidos de noche esta noche (no es expulsión).',
    },
  },
  reveal: {
    art: 'clocktower/role-seamstress.webp',
    emoji: '🔦',
    type: 'night',
    range: 'room',
    uses: 1,
    rarity: 'S',
    en: 'Reveal Light',
    zh: '显形之光',
    es: 'Luz reveladora',
    ab: {
      en: 'Learn whether each other player in your room is good or evil.',
      zh: '得知你房间里每一名其他玩家是善良还是邪恶。',
      es: 'Sabe si cada otro jugador de tu habitación es bueno o malvado.',
    },
  },

  // —— open pool ——
  chamber: {
    art: 'clocktower/role-chambermaid.webp',
    emoji: '🚪',
    type: 'night',
    range: 'randomRoommate',
    uses: 1,
    rarity: 'B',
    en: 'Same Dorm',
    zh: '同寝',
    es: 'Mismo dormitorio',
    ab: {en: 'Learn the side of a random other player in your room.', zh: '得知你房间里一名随机其他玩家的阵营。', es: 'Conoce el bando de otro jugador al azar en tu habitación.'},
  },
  knight: {
    art: 'clocktower/role-knight.webp',
    emoji: '🗡️',
    type: 'night',
    range: 'roomPlayer',
    uses: 1,
    rarity: 'B',
    en: 'Tainted Wing',
    zh: '污翼',
    es: 'Ala manchada',
    ab: {
      en: 'Pick someone in your room: if they are a Demon, they are slain; otherwise you are slain.',
      zh: '选择同房一人：若是魔则击倒对方，否则击倒你自己。',
      es: 'Elige a alguien de tu habitación: si es Demonio, cae; si no, caes tú.',
    },
  },
  raven: {
    art: 'clocktower/role-ravenkeeper.webp',
    emoji: '🐦‍⬛',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'Last Glimpse',
    zh: '临终一瞥',
    es: 'Última mirada',
    ab: {en: 'When slain: learn the names of others in the killer’s room.', zh: '被击倒时：得知凶手房间里其他人的名字。', es: 'Al ser abatido: conoces los nombres de los demás en la habitación del asesino.'},
  },
  soldier: {
    art: 'clocktower/role-soldier.webp',
    emoji: '🪖',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'Iron Student',
    zh: '铁生',
    es: 'Estudiante de hierro',
    ab: {
      en: 'The first Demon King night-slay on you fails (not day expulsion).',
      zh: '魔王第一次夜晚击倒对你失败（不挡白天开除）。',
      es: 'El primer abatimiento nocturno del Rey Demonio contra ti falla (no es expulsión de día).',
    },
  },
  // Self-protection vs night-slay only (day vote / expulsion is separate — see Devil’s Pardon)
  nightwatch: {
    art: 'clocktower/role-nightwatchman.webp',
    emoji: '🕯️',
    type: 'night',
    range: 'self',
    uses: 1,
    rarity: 'B',
    en: 'Night Watch',
    zh: '守夜',
    es: 'Guardia nocturna',
    ab: {
      en: 'You can’t be night-slain tonight (does not stop day expulsion).',
      zh: '今晚你不会被夜晚击倒（不挡白天开除）。',
      es: 'No puedes ser abatido de noche esta noche (no evita la expulsión de día).',
    },
  },
  dormplate: {
    art: 'clocktower/role-innkeeper.webp',
    emoji: '🛏️',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'B',
    en: 'Dorm Armor',
    zh: '寝甲',
    es: 'Armadura de dormitorio',
    ab: {
      en: 'The first non–Demon King night-slay on you fails (Demon roommate kills, Ignition, etc.). Not expulsion.',
      zh: '第一次非魔王夜晚击倒对你失败（魔同房击杀、骤燃等）。不挡开除。',
      es: 'El primer abatimiento nocturno que no sea del Rey Demonio contra ti falla (muertes de compañero Demonio, Ignición, etc.). No es expulsión.',
    },
  },
  allnighter: {
    art: 'clocktower/role-sailor.webp',
    emoji: '☕',
    type: 'night',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'All-Nighter',
    zh: '通宵',
    es: 'Noche en vela',
    ab: {
      en: 'You can’t be night-slain tonight (not day expulsion).',
      zh: '今晚你不会被夜晚击倒（不挡白天开除）。',
      es: 'No puedes ser abatido de noche esta noche (no es expulsión de día).',
    },
  },
  golemhide: {
    art: 'clocktower/role-golem.webp',
    emoji: '🪨',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'Stone Skin',
    zh: '石肤',
    es: 'Piel de piedra',
    ab: {
      en: 'The first night-slay on you while alone in your room fails (not expulsion).',
      zh: '你独自在房时第一次夜晚击倒失败（不挡开除）。',
      es: 'El primer abatimiento nocturno contra ti mientras estás solo en la habitación falla (no es expulsión).',
    },
  },
  banshee: {
    art: 'clocktower/role-banshee.webp',
    emoji: '👻',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'A',
    en: 'Ghost Ballot',
    zh: '鬼票',
    es: 'Voto fantasma',
    ab: {
      en: 'Once after you die, cast one extra final-ballot vote as a ghost.',
      zh: '你死后可额外投一次最终开除票（幽灵票）。',
      es: 'Una vez tras morir, emites un voto extra en la papeleta final como fantasma.',
    },
  },
  advocate: {
    art: 'clocktower/role-devilsadvocate.webp',
    emoji: '⚖️',
    type: 'day',
    range: 'randomRoommate',
    uses: 1,
    rarity: 'B',
    en: 'Devil’s Pardon',
    zh: '赦免',
    es: 'Perdón del diablo',
    ab: {
      en: 'Day only: a random roommate cannot be expelled by vote today (does not stop night-slays).',
      zh: '仅白天：随机同房一人今天不能被投票开除（不挡夜晚击倒）。',
      es: 'Solo de día: un compañero al azar no puede ser expulsado por voto hoy (no detiene abatimientos nocturnos).',
    },
  },
  fortune: {
    art: 'clocktower/role-fortuneteller.webp',
    emoji: '🔮',
    type: 'night',
    range: 'self',
    uses: 1,
    rarity: 'B',
    en: 'Twin Probe',
    zh: '双探',
    es: 'Sonda gemela',
    ab: {en: 'Need ≥2 other roommates: is either a Demon?', zh: '需要至少 2 名其他同房：其中是否有魔？', es: 'Hacen falta ≥2 compañeros más: ¿hay un Demonio entre ellos?'},
  },

  // —— student ——
  philosopher: {
    art: 'clocktower/role-philosopher.webp',
    emoji: '🪑',
    type: 'night',
    range: 'randomRoommate',
    uses: 1,
    rarity: 'A',
    archetypes: ['student'],
    en: 'Guest Chair',
    zh: '客座',
    es: 'Silla de invitado',
    ab: {en: 'Once act as Professor: learn good/evil of a random roommate.', zh: '一次性扮演教授：得知随机同房的善恶。', es: 'Una vez actúas como Profesor: sabes si un compañero al azar es bueno o malvado.'},
  },

  // —— exchange ——
  drunk: {
    art: 'clocktower/role-drunk.webp',
    emoji: '🍺',
    type: 'night',
    range: 'randomRoommate',
    uses: 1,
    rarity: 'B',
    archetypes: ['exchange'],
    en: 'Tipsy Alibi',
    zh: '醉辩',
    es: 'Coartada borracha',
    ab: {
      en: 'Learn the true side of a random roommate (ignores disguise).',
      zh: '得知随机同房的真实阵营（无视伪装）。',
      es: 'Conoce el bando real de un compañero al azar (ignora disfraz).',
    },
  },
  recluseveil: {
    art: 'clocktower/role-magician.webp',
    emoji: '🪄',
    type: 'night',
    range: 'self',
    uses: 1,
    rarity: 'S',
    archetypes: ['exchange'],
    en: 'Deep Cover',
    zh: '深潜',
    es: 'Cobertura profunda',
    ab: {
      en: 'Tonight role actions treat you as a normal good Student.',
      zh: '今晚角色行动会把你当成普通善良学生。',
      es: 'Esta noche las acciones de rol te tratan como un Estudiante bueno normal.',
    },
  },

  // —— professor ——
  washer: {
    art: 'clocktower/role-washerwoman.webp',
    emoji: '🧼',
    type: 'night',
    range: 'self',
    uses: 1,
    rarity: 'B',
    archetypes: ['professor'],
    en: 'Office Hours',
    zh: '答疑',
    es: 'Horario de consultas',
    ab: {
      en: 'Two names from your room; one is a Demon — or “no Demon here”.',
      zh: '给出同房两个名字，其中一个是魔——或“这里没有魔”。',
      es: 'Dos nombres de tu habitación; uno es Demonio — o «no hay Demonio aquí».',
    },
  },
  exorcist: {
    art: 'clocktower/role-exorcist.webp',
    emoji: '✝️',
    type: 'night',
    range: 'randomRoommate',
    uses: 1,
    rarity: 'S',
    archetypes: ['professor'],
    en: 'Banishing Strike',
    zh: '驱魔一击',
    es: 'Golpe de destierro',
    ab: {
      en: 'If a random roommate is a Demon, they are slain immediately.',
      zh: '若随机同房是魔，立即击倒对方。',
      es: 'Si un compañero al azar es Demonio, cae al instante.',
    },
  },

  // —— demon ——
  poisonroom: {
    art: 'clocktower/role-widow.webp',
    emoji: '☠️',
    type: 'night',
    range: 'randomRoommate',
    uses: 1,
    rarity: 'B',
    archetypes: ['demon'],
    en: 'Tainted Dorm',
    zh: '污寝',
    es: 'Dormitorio corrompido',
    ab: {
      en: 'A random roommate: alignment / Professor reads flip wrong tonight.',
      zh: '随机同房：今晚阵营/教授读取结果颠倒。',
      es: 'Un compañero al azar: las lecturas de alineación / Profesor salen al revés esta noche.',
    },
  },
  godfather: {
    art: 'clocktower/role-godfather.webp',
    emoji: '🕶️',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'S',
    archetypes: ['demon'],
    en: 'Fall Guy',
    zh: '替罪',
    es: 'Chivo expiatorio',
    ab: {
      en: 'The first time a Demon King would be expelled, you die instead.',
      zh: '魔王第一次将被开除时，改为你死。',
      es: 'La primera vez que un Rey Demonio sería expulsado, mueres tú en su lugar.',
    },
  },
  scarlet: {
    art: 'clocktower/role-scarletwoman.webp',
    emoji: '👑',
    type: 'passive',
    range: 'self',
    uses: 1,
    rarity: 'A',
    archetypes: ['demon'],
    en: 'Heir',
    zh: '继位',
    es: 'Heredero',
    ab: {
      en: 'If a Demon King dies and ≥5 live, you become Demon King (still blind to Demons).',
      zh: '若魔王死亡且场上≥5人存活，你成为魔王（仍不知其他魔）。',
      es: 'Si muere un Rey Demonio y quedan ≥5 vivos, te conviertes en Rey Demonio (sigues sin ver a los Demonios).',
    },
  },
  noDashii: {
    art: 'clocktower/role-nodashii.webp',
    emoji: '🐍',
    type: 'night',
    range: 'self',
    uses: 1,
    rarity: 'B',
    archetypes: ['demon'],
    en: 'Hall Poison',
    zh: '廊毒',
    es: 'Veneno del pasillo',
    ab: {
      en: 'Everyone else in your room gets false alignment if read tonight.',
      zh: '今晚读取你房间里其他人的阵营结果全部颠倒。',
      es: 'Si leen a los demás de tu habitación esta noche, obtienen alineaciones falsas.',
    },
  },

  // —— demon king only (pool is exactly these two; see unownedSpells) ——
  // ignition is also in the open pool above; Demon Kings draw only ignition + nightrecall.
  nightrecall: {
    art: 'clocktower/role-zombuul.webp',
    emoji: '🪦',
    type: 'day',
    range: 'deadDemon',
    uses: 1,
    rarity: 'A',
    archetypes: ['demonking'],
    en: 'Night Recall',
    zh: '夜召',
    es: 'Llamada nocturna',
    ab: {
      en: 'Spend one revive from a dead Demon: they return alive until dawn tonight (no Jr rename).',
      zh: '消耗一名已死魔的一次复活：对方活到今晚黎明（不改 Jr 名）。',
      es: 'Gasta un revive de un Demonio muerto: vuelve vivo hasta el amanecer de esta noche (sin renombrar Jr).',
    },
  },
};

export const GIFT_AMOUNT = 5;
/** Max skills held at once (actives + passive). */
export const MAX_SPELLS = 3;
/** Max night skills queued per night. */
export const MAX_NIGHT_CASTS = 2;