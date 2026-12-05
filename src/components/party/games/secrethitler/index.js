import React, {useState} from 'react';
import {pick} from '../../core/partyCore';
import {L, makeT} from '../../core/strings';
import SeatRing from '../../core/SeatRing';
import Sprite from '../../core/Sprite';
import MathPad, {PoolPicker} from '../../core/MathPad';
import {Avatar} from '@site/src/components/BetsAndWagers/ui';
import {
  FAS_TRACK,
  LIB_TRACK,
  alive,
  answerQuiz,
  answerVeto,
  discardCard,
  eligible,
  enactCard,
  knownTo,
  mathOn,
  markReady,
  nominate,
  party,
  powerTargets,
  proposeVeto,
  setupSecretHitler,
  timeout,
  useJournalist,
  usePower,
  vote,
} from './rules';
import shell from '../../core/party.module.css';
import styles from './secrethitler.module.css';

const ROLE_ART = {
  liberal: {emoji: '🕊️', tint: '#7fb3e6', en: 'Liberal', zh: '自由党', es: 'Liberal'},
  fascist: {emoji: '🐍', tint: '#e8735a', en: 'Fascist', zh: '法西斯党', es: 'Fascista'},
  hitler: {emoji: '🧑‍🏫', tint: '#b3261e', en: 'Math Teacher', zh: '数学老师', es: 'Profe de mates'},
  journalist: {emoji: '📰', tint: '#9ec5ea', en: 'Journalist (Liberal)', zh: '记者（自由党）', es: 'Periodista (Liberal)'},
  bodyguard: {emoji: '🛡️', tint: '#9ec5ea', en: 'Bodyguard (Liberal)', zh: '保镖（自由党）', es: 'Guardaespaldas (Liberal)'},
  infiltrator: {emoji: '🎭', tint: '#f0a08c', en: 'Infiltrator (Fascist)', zh: '潜伏者（法西斯党）', es: 'Infiltrado (Fascista)'},
};

const POWER_ICON = {investigate: '🔍', special: '🗳️', peek: '👁️', execute: '🔫', audit: '📋'};
/** Power card art (audit shares the investigate card). */
const POWER_ART = {investigate: 'investigate', special: 'special', peek: 'peek', execute: 'execute', audit: 'investigate'};

function PowerCard({kind, size = 40}) {
  return kind ? <Sprite path={`secrethitler/power-${POWER_ART[kind] || kind}.webp`} emoji={POWER_ICON[kind] || '✋'} label="" tint="#f6e7c8" size={`${size}px`} /> : null;
}

const tg = makeT({
  en: {
    holdRole: 'Hold to see your secret role',
    ready: 'I’ve seen it',
    yourTeam: 'Your fellow fascists',
    hitlerIs: 'The Math Teacher is',
    noInfo: 'You don’t know anyone else’s role.',
    lookRole: 'Everyone: look at your secret role on your phone.',
    president: 'President',
    chancellor: 'Chancellor',
    clerk: 'Clerk',
    nominateQ: 'You are President. Nominate a Chancellor.',
    nominateClerk: 'Now nominate a Clerk.',
    voteQ: 'Vote on this government',
    ja: 'Ja!',
    nein: 'Nein',
    voted: 'Vote cast.',
    mathQ: 'Math check: answer to unlock your vote',
    mathOne: 'One try. A wrong answer means no vote this round.',
    mathSend: 'Check',
    mathOut: 'Wrong answer: you sit this vote out.',
    mathRight: 'Correct! Now vote.',
    math: 'Math check before each vote',
    math_off: 'Off',
    math_on: 'On',
    mathPools: 'Question types',
    mathHelp: 'Each vote, every player answers a question first. Wrong answer = no vote that round.',
    discardQ: 'Discard one policy (secretly).',
    enactQ: 'Enact one policy.',
    veto: 'Propose veto',
    vetoQ: 'The Chancellor proposes a veto. Agree?',
    agree: 'Agree',
    refuse: 'Refuse',
    investigateQ: 'Investigate a player’s party.',
    specialQ: 'Choose the next President.',
    executeQ: 'Execute a player.',
    peekQ: 'The next three policies:',
    auditQ: 'Audit: a discarded policy is shown to everyone.',
    ok: 'OK',
    isParty: '{name} is a {party}.',
    waiting: 'Waiting…',
    dead: 'You have been executed. Stay silent!',
    tracker: 'Election tracker',
    deck: 'Deck {n} · Discard {d}',
    phase_roles: 'Look at your roles',
    phase_nominate: '{name} is nominating',
    phase_vote: 'Vote now!',
    phase_president: 'The President is choosing…',
    phase_clerk: 'The Clerk is choosing…',
    phase_chancellor: 'The Chancellor is choosing…',
    phase_veto: 'Veto proposed…',
    phase_power: 'Presidential power: {power}',
    phase_powerWait: 'President {name} is using a power…',
    passed: 'Elected!',
    failed: 'Rejected',
    liberalWin: 'The Liberals win!',
    fascistWin: 'The Fascists win!',
    why_policies: 'Their policy track is full.',
    why_hitlerElected: 'The Math Teacher was elected Chancellor.',
    why_hitlerShot: 'The Math Teacher was executed.',
    pw_investigate: 'Investigate',
    pw_special: 'Special election',
    pw_peek: 'Policy peek',
    pw_execute: 'Execution',
    pw_audit: 'Public audit',
    policyL: 'Liberal',
    policyF: 'Fascist',
    journalistUse: 'Use press pass (once)',
    journalistSaw: 'The last Chancellor was handed:',
    roleWas: 'Roles',
    dangerZone: '3+ fascist policies: electing the Math Teacher as Chancellor wins for the Fascists.',
  },
  zh: {
    holdRole: '按住查看你的秘密身份',
    ready: '我看好了',
    yourTeam: '你的法西斯同伴',
    hitlerIs: '数学老师是',
    noInfo: '你不知道其他人的身份。',
    lookRole: '所有人：在手机上查看你的秘密身份。',
    president: '总统',
    chancellor: '总理',
    clerk: '书记',
    nominateQ: '你是总统。提名一位总理。',
    nominateClerk: '再提名一位书记。',
    voteQ: '为这届政府投票',
    ja: 'Ja!（同意）',
    nein: 'Nein（反对）',
    voted: '已投票。',
    mathQ: '数学检查：答对才能投票',
    mathOne: '只有一次机会。答错本轮不能投票。',
    mathSend: '提交',
    mathOut: '答错了：本轮你不能投票。',
    mathRight: '答对了！现在投票。',
    math: '每次投票前的数学检查',
    math_off: '关闭',
    math_on: '开启',
    mathPools: '题型',
    mathHelp: '每次投票前，所有玩家先答一道题。答错本轮不能投票。',
    discardQ: '秘密弃掉一张法案。',
    enactQ: '颁布一张法案。',
    veto: '提议否决',
    vetoQ: '总理提议否决。同意吗？',
    agree: '同意',
    refuse: '拒绝',
    investigateQ: '调查一名玩家的党派。',
    specialQ: '指定下一任总统。',
    executeQ: '处决一名玩家。',
    peekQ: '接下来的三张法案：',
    auditQ: '公开审计：一张被弃掉的法案公开给所有人。',
    ok: '好的',
    isParty: '{name} 是 {party}。',
    waiting: '等待中……',
    dead: '你已被处决。请保持沉默！',
    tracker: '选举失败计数',
    deck: '牌堆 {n} · 弃牌 {d}',
    phase_roles: '查看身份',
    phase_nominate: '{name} 正在提名',
    phase_vote: '现在投票！',
    phase_president: '总统正在选择……',
    phase_clerk: '书记正在选择……',
    phase_chancellor: '总理正在选择……',
    phase_veto: '有人提议否决……',
    phase_power: '总统权力：{power}',
    phase_powerWait: '{name} 总统正在使用权力……',
    passed: '当选！',
    failed: '被否决',
    liberalWin: '自由党获胜！',
    fascistWin: '法西斯党获胜！',
    why_policies: '他们的法案轨道已满。',
    why_hitlerElected: '数学老师当选了总理。',
    why_hitlerShot: '数学老师被处决了。',
    pw_investigate: '调查',
    pw_special: '特别选举',
    pw_peek: '查看法案',
    pw_execute: '处决',
    pw_audit: '公开审计',
    policyL: '自由党法案',
    policyF: '法西斯法案',
    journalistUse: '使用记者证（一次）',
    journalistSaw: '上一任总理拿到的是：',
    roleWas: '身份',
    dangerZone: '已有 3 张法西斯法案：若数学老师当选总理，法西斯党获胜。',
  },
  es: {
    holdRole: 'Mantén pulsado para ver tu rol secreto',
    ready: 'Ya lo he visto',
    yourTeam: 'Tus compañeros fascistas',
    hitlerIs: 'El profe de mates es',
    noInfo: 'No conoces el rol de nadie más.',
    lookRole: 'Todos: mirad vuestro rol secreto en el móvil.',
    president: 'Presidente',
    chancellor: 'Canciller',
    clerk: 'Secretario',
    nominateQ: 'Eres Presidente. Nombra un Canciller.',
    nominateClerk: 'Ahora nombra un Secretario.',
    voteQ: 'Vota este gobierno',
    ja: '¡Ja!',
    nein: 'Nein',
    voted: 'Voto emitido.',
    mathQ: 'Prueba de mates: responde para desbloquear tu voto',
    mathOne: 'Un intento. Si fallas, no votas esta ronda.',
    mathSend: 'Comprobar',
    mathOut: 'Respuesta incorrecta: no votas esta ronda.',
    mathRight: '¡Correcto! Ahora vota.',
    math: 'Prueba de mates antes de cada voto',
    math_off: 'Apagado',
    math_on: 'Encendido',
    mathPools: 'Tipos de pregunta',
    mathHelp: 'Antes de cada voto, todos responden una pregunta. Mal = sin voto esa ronda.',
    discardQ: 'Descarta una ley (en secreto).',
    enactQ: 'Promulga una ley.',
    veto: 'Proponer veto',
    vetoQ: 'El Canciller propone un veto. ¿Aceptas?',
    agree: 'Aceptar',
    refuse: 'Rechazar',
    investigateQ: 'Investiga el partido de un jugador.',
    specialQ: 'Elige al próximo Presidente.',
    executeQ: 'Ejecuta a un jugador.',
    peekQ: 'Las tres leyes siguientes:',
    auditQ: 'Auditoría: una ley descartada se muestra a todos.',
    ok: 'OK',
    isParty: '{name} es del {party}.',
    waiting: 'Esperando…',
    dead: 'Te han ejecutado. ¡Silencio!',
    tracker: 'Contador de elecciones fallidas',
    deck: 'Mazo {n} · Descarte {d}',
    phase_roles: 'Mirad vuestros roles',
    phase_nominate: '{name} está nominando',
    phase_vote: '¡Voten ahora!',
    phase_president: 'El Presidente está eligiendo…',
    phase_clerk: 'El Secretario está eligiendo…',
    phase_chancellor: 'El Canciller está eligiendo…',
    phase_veto: 'Veto propuesto…',
    phase_power: 'Poder presidencial: {power}',
    phase_powerWait: 'El presidente {name} usa un poder…',
    passed: '¡Elegidos!',
    failed: 'Rechazados',
    liberalWin: '¡Ganan los Liberales!',
    fascistWin: '¡Ganan los Fascistas!',
    why_policies: 'Su pista de leyes está llena.',
    why_hitlerElected: 'El profe de mates fue elegido Canciller.',
    why_hitlerShot: 'El profe de mates fue ejecutado.',
    pw_investigate: 'Investigar',
    pw_special: 'Elección especial',
    pw_peek: 'Vista del mazo',
    pw_execute: 'Ejecución',
    pw_audit: 'Auditoría pública',
    policyL: 'Liberal',
    policyF: 'Fascista',
    journalistUse: 'Usar pase de prensa (una vez)',
    journalistSaw: 'Al último Canciller le entregaron:',
    roleWas: 'Roles',
    dangerZone: '3+ leyes fascistas: si el profe de mates es Canciller, ganan los Fascistas.',
  },
});

const VOICE = {
  welcome: {en: 'Parliament is in session.', zh: '议会开会！', es: '¡El parlamento está en sesión!'},
  role_reveal: {en: 'Pick up your phone and hold to see your role. Let no one see.', zh: '请拿起手机，按住查看身份。别让邻座看到。', es: 'Coge el móvil y mantén pulsado para ver tu rol. Que nadie mire.'},
  nominate: {en: 'President {seat}: nominate your Chancellor.', zh: '{seat}总统，请提名总理。', es: 'Presidente {seat}: nombra a tu Canciller.'},
  vote_open: {en: 'All members, vote!', zh: '全体表决！', es: '¡Todos a votar!'},
  vote_pass: {en: 'The government is elected.', zh: '表决通过。', es: 'Gobierno elegido.'},
  vote_fail: {en: 'The government is rejected.', zh: '表决否决。', es: 'Gobierno rechazado.'},
  deadlock: {en: 'Parliament is deadlocked again…', zh: '议会再次陷入僵局……', es: 'El parlamento vuelve a estar bloqueado…'},
  chaos: {en: 'Chaos! The people force a policy through!', zh: '混乱！民众强行通过了一项法案！', es: '¡Caos! ¡El pueblo fuerza una ley!'},
  law_liberal: {en: 'A Liberal policy is enacted.', zh: '一项自由党法案生效。', es: 'Se promulga una ley liberal.'},
  law_fascist: {en: 'A Fascist policy… has been enacted.', zh: '一项法西斯法案……生效了。', es: 'Una ley fascista… ha sido promulgada.'},
  power_investigate: {en: 'The President may investigate one player’s loyalty.', zh: '总统可以调查一名玩家的党派。', es: 'El Presidente puede investigar la lealtad de un jugador.'},
  power_peek: {en: 'The President may look at the next three policies.', zh: '总统可以查看接下来的三张法案。', es: 'El Presidente puede ver las tres leyes siguientes.'},
  power_special: {en: 'The President will choose the next President.', zh: '总统将亲自指定下一任总统。', es: 'El Presidente elegirá al próximo Presidente.'},
  power_execute: {en: 'The President must execute a player.', zh: '总统必须处决一名玩家。', es: 'El Presidente debe ejecutar a un jugador.'},
  executed: {en: '{seat} has been executed.', zh: '{seat}被处决了。', es: '{seat} ha sido ejecutado.'},
  guarded: {en: 'The Bodyguard steps in! Nobody dies.', zh: '保镖挡下了子弹！没有人死去。', es: '¡El guardaespaldas interviene! Nadie muere.'},
  audit: {en: 'Public audit: one discarded policy is revealed.', zh: '公开审计：一张被弃掉的法案公开了。', es: 'Auditoría pública: se revela una ley descartada.'},
  danger_zone: {en: 'Warning: from now on, if the Math Teacher is elected Chancellor, the Fascists win.', zh: '警告：从现在起，若数学老师当选总理，法西斯党获胜。', es: 'Aviso: si el profe de mates es Canciller, ganan los Fascistas.'},
  veto: {en: 'The Chancellor proposes a veto.', zh: '总理提议否决本次法案。', es: 'El Canciller propone un veto.'},
  win_liberal: {en: 'The Liberals have saved the republic!', zh: '自由党拯救了共和国！', es: '¡Los Liberales han salvado la república!'},
  win_fascist: {en: 'The Fascists have seized power.', zh: '法西斯党夺取了政权。', es: 'Los Fascistas se han hecho con el poder.'},
};

/** A role card: the player's own portrait when known (games saved before portraits fall back to the first face). */
function RoleCard({role, portrait, lang, size = 80}) {
  const r = ROLE_ART[role];
  const art = portrait || (role === 'hitler' ? 'hitler' : `${party(role)}-a`);
  return <Sprite path={`secrethitler/role-${art}.webp`} emoji={r.emoji} label={L(r, lang)} tint={r.tint} size={`${size}px`} />;
}

function Policy({card, lang, size = 52}) {
  return card === 'L' ? (
    <Sprite path="secrethitler/policy-liberal.webp" emoji="🕊️" label={tg(lang, 'policyL')} tint="#7fb3e6" size={`${size}px`} />
  ) : (
    <Sprite path="secrethitler/policy-fascist.webp" emoji="🦅" label={tg(lang, 'policyF')} tint="#e8735a" size={`${size}px`} />
  );
}

// ------------------------------------------------------------------ bots

function botMove(s, g, id, ctx) {
  const rng = ctx.rng;
  if (s.dead[id]) return null;
  const fas = party(s.role[id]) === 'fascist';
  if (s.phase === 'roles' && !s.ready[id]) return {action: 'ready'};
  if (s.phase === 'nominate' && s.gov.president === id) {
    const ok = eligible(s);
    const friends = ok.filter((o) => party(s.role[o]) === 'fascist');
    const c = fas && friends.length && rng() < 0.7 ? pick(friends, rng) : pick(ok, rng);
    const k = pick(ok.filter((o) => o !== c), rng);
    return {action: 'nominate', chancellor: c, clerk: k};
  }
  if (s.phase === 'vote' && s.votes[id] == null) {
    const quiz = mathOn(s) && s.quiz[id];
    if (quiz && !quiz.state) return {action: 'answer', value: rng() < 0.85 ? quiz.a : `${quiz.a}1`};
    const govFas = [s.gov.president, s.gov.chancellor, s.gov.clerk].filter(Boolean).some((o) => party(s.role[o]) === 'fascist');
    const ja = fas ? govFas || rng() < 0.5 : rng() < 0.6;
    return {action: 'vote', ja};
  }
  if ((s.phase === 'president' && s.gov.president === id) || (s.phase === 'clerk' && s.gov.clerk === id)) {
    const throwAway = fas && rng() > 0.25 ? 'L' : 'F';
    const i = s.hand.indexOf(throwAway);
    return {action: 'discard', index: i >= 0 ? i : 0};
  }
  if (s.phase === 'chancellor' && s.gov.chancellor === id) {
    const want = fas && (s.fas >= 2 || rng() > 0.25) ? 'F' : 'L';
    const i = s.hand.indexOf(want);
    return {action: 'enact', index: i >= 0 ? i : 0};
  }
  if (s.phase === 'veto' && s.gov.president === id) return {action: 'veto', agree: rng() < 0.5};
  if (s.phase === 'power' && s.power && s.power.president === id) {
    if (s.power.result || s.power.kind === 'peek' || s.power.kind === 'audit') return {action: 'power'};
    const targets = powerTargets(s);
    return {action: 'power', target: targets.length ? pick(targets, rng) : null};
  }
  return null;
}

// ------------------------------------------------------------------ module

const secrethitler = {
  id: 'secrethitler',
  logo: 'secrethitler/role-hitler.webp',
  title: {en: 'The Secret Math Teacher', zh: '秘密数学老师', es: 'El profesor de mates secreto'},
  blurb: {
    en: 'Liberals vs hidden Fascists in 1930s parliament. Elect governments, pass policies, find the secret Math Teacher.',
    zh: '1930 年代议会：自由党对抗隐藏的法西斯党。选举政府、通过法案、找出秘密数学老师。',
    es: 'Liberales contra fascistas ocultos en el parlamento de los años 30. Elige gobiernos, aprueba leyes y encuentra al profe de mates secreto.',
  },
  howTo: {
    en: [
      'Hold your phone to see your secret role. Liberals are the majority; Fascists know each other and secretly help the Math Teacher.',
      'Each round the President nominates a Chancellor (and a Clerk with 11+ players). Everyone votes Ja or Nein.',
      'An elected government passes one policy: the President discards one card, the Chancellor enacts one. Anyone can lie about what they saw.',
      'Fascist policies give the President powers: investigate, peek, choose the next President, or execute.',
      'Liberals win with 5 Liberal policies or by executing the Math Teacher. Fascists win with 6 Fascist policies, or by electing the Math Teacher Chancellor after 3.',
      'Three failed votes in a row: the top policy is passed automatically.',
      'Optional math check: before each vote you answer a question on your phone. Wrong answer = no vote that round.',
    ],
    es: [
      'Mantén el móvil para ver tu rol secreto. Los Liberales son mayoría; los Fascistas se conocen y ayudan al profe de mates en secreto.',
      'Cada ronda el Presidente nombra Canciller (y Secretario con 11+). Todos votan Ja o Nein.',
      'Un gobierno elegido aprueba una ley: el Presidente descarta una carta y el Canciller promulga otra. Cualquiera puede mentir sobre lo que vio.',
      'Las leyes fascistas dan poderes al Presidente: investigar, mirar el mazo, elegir al próximo Presidente o ejecutar.',
      'Liberales: 5 leyes liberales o ejecutar al profe de mates. Fascistas: 6 fascistas, o que el profe de mates sea Canciller tras 3.',
      'Tres votos fallidos seguidos: la ley superior del mazo se aprueba sola.',
      'Prueba de mates opcional: antes de cada voto respondes en el móvil. Mal = sin voto esa ronda.',
    ],
    zh: [
      '按住手机查看你的秘密身份。自由党占多数；法西斯党互相认识，暗中帮助数学老师。',
      '每轮总统提名一位总理（11 人以上还要提名书记），所有人投 Ja（同意）或 Nein（反对）。',
      '当选的政府通过一项法案：总统弃一张，总理颁布一张。任何人都可以对自己看到的牌撒谎。',
      '法西斯法案会给总统权力：调查、查看法案、指定下一任总统、处决。',
      '自由党：5 张自由党法案，或处决数学老师。法西斯党：6 张法西斯法案，或在 3 张之后让数学老师当选总理。',
      '连续三次投票失败：牌堆顶的法案自动通过。',
      '可选数学检查：每次投票前在手机上答一道题。答错本轮不能投票。',
    ],
  },
  reference(lang) {
    const r = (k, text) => ({emoji: <RoleCard role={k} lang={lang} size={26} />, tint: ROLE_ART[k].tint, title: L(ROLE_ART[k], lang), text});
    return [
      r('liberal', {en: 'Find the Fascists. Pass Liberal policies.', zh: '找出法西斯党，通过自由党法案。', es: 'Encuentra a los Fascistas. Aprueba leyes liberales.'}),
      r('fascist', {en: 'You know your team. Pass Fascist policies, protect the Math Teacher.', zh: '你认识队友。通过法西斯法案，保护数学老师。', es: 'Conoces a tu equipo. Aprueba leyes fascistas y protege al profe de mates.'}),
      r('hitler', {en: 'Stay hidden. With 7+ players you don’t know your team.', zh: '隐藏好自己。7 人以上时你不认识队友。', es: 'Quédate oculto. Con 7+ jugadores no conoces a tu equipo.'}),
      r('journalist', {en: '11+ players. Once: see the two policies the last Chancellor was handed.', zh: '11 人以上。一次：看到上一任总理拿到的两张法案。', es: '11+ jugadores. Una vez: ve las dos leyes que recibió el último Canciller.'}),
      r('bodyguard', {en: '13+ players. Survive the first execution.', zh: '13 人以上。第一次被处决时活下来。', es: '13+ jugadores. Sobrevive a la primera ejecución.'}),
      r('infiltrator', {en: '15+ players. Fascist who shows as Liberal when investigated.', zh: '15 人以上。被调查时显示为自由党的法西斯。', es: '15+ jugadores. Fascista que aparece como Liberal al investigarle.'}),
      {
        emoji: <PowerCard kind="investigate" size={26} />,
        title: L({en: 'Investigate / Audit', zh: '调查 / 审计', es: 'Investigar / Auditoría'}, lang),
        text: {en: 'See a player’s party. Audit (14+): a discarded policy is shown to all.', zh: '查看一名玩家的党派。审计（14 人以上）：公开一张弃牌。', es: 'Mira el partido de un jugador. Auditoría (14+): una ley descartada se muestra a todos.'},
      },
      {
        emoji: <PowerCard kind="execute" size={26} />,
        title: L({en: 'Execute', zh: '处决', es: 'Ejecutar'}, lang),
        text: {en: 'Remove a player. If it’s the Math Teacher, Liberals win.', zh: '处决一名玩家。如果是数学老师，自由党获胜。', es: 'Elimina a un jugador. Si es el profe de mates, ganan los Liberales.'},
      },
    ];
  },
  inspiredBy: 'Secret Hitler (CC BY-NC-SA 4.0)',
  players: {min: 5, max: 16},
  minutes: 30,
  coverTint: '#f08a24',
  themeClass: shell.themeReich,
  voiceLines: VOICE,

  defaultSettings: {math: 'off', mathPools: ['basic']},

  setup(g, seats, ctx) {
    return setupSecretHitler(seats, ctx, g.settings || {});
  },

  SettingsView({settings, set, lang}) {
    return (
      <>
        <div className={shell.buttonRow}>
          <span>{tg(lang, 'math')}</span>
          {['off', 'on'].map((m) => (
            <button key={m} type="button" role="radio" aria-checked={(settings.math === 'on' ? 'on' : 'off') === m} className="button button--sm button--secondary" onClick={() => set({math: m})}>
              {tg(lang, `math_${m}`)}
            </button>
          ))}
        </div>
        {settings.math === 'on' && (
          <div className={shell.buttonRow}>
            <span>{tg(lang, 'mathPools')}</span>
            <PoolPicker value={settings.mathPools} onChange={(mathPools) => set({mathPools})} lang={lang} />
          </div>
        )}
        <p className={shell.muted}>{tg(lang, 'mathHelp')}</p>
      </>
    );
  },

  input(s, g, id, msg, ctx) {
    switch (msg.action) {
      case 'ready':
        return markReady(s, ctx, id);
      case 'nominate':
        return nominate(s, ctx, id, msg.chancellor, msg.clerk);
      case 'vote':
        return vote(s, ctx, id, Boolean(msg.ja));
      case 'answer':
        return answerQuiz(s, ctx, id, msg.value);
      case 'discard':
        return discardCard(s, ctx, id, Number(msg.index));
      case 'enact':
        return enactCard(s, ctx, id, Number(msg.index));
      case 'proposeVeto':
        return proposeVeto(s, ctx, id);
      case 'veto':
        return answerVeto(s, ctx, id, Boolean(msg.agree));
      case 'power':
        return usePower(s, ctx, id, msg.target);
      case 'journalist':
        return useJournalist(s, id);
      default:
        return false;
    }
  },

  tick(s, g, ctx) {
    return Boolean(timeout(s, ctx));
  },

  /** The phone view plus `urgent` (this phone must act now), which drives the banner and buzz. */
  view(s, g, id, ctx) {
    const v = this.baseView(s, g, id, ctx);
    return {...v, urgent: ['roles', 'nominate', 'vote', 'discard', 'enact', 'veto', 'power'].includes(v.kind)};
  },

  baseView(s, g, id) {
    const player = (p) => ({id: p, name: g.players[p] ? g.players[p].name : '?', avatar: g.players[p] && g.players[p].avatar, color: g.players[p] && g.players[p].color, dead: Boolean(s.dead[p])});
    const role = s.role[id];
    const gov = s.gov || {};
    let task = 'wait';
    if (s.over) task = 'over';
    else if (s.dead[id]) task = 'dead';
    else if (s.phase === 'roles' && !s.ready[id]) task = 'roles';
    else if (s.phase === 'nominate' && gov.president === id) task = 'nominate';
    else if (s.phase === 'vote' && s.votes[id] == null) task = 'vote';
    else if ((s.phase === 'president' && gov.president === id) || (s.phase === 'clerk' && gov.clerk === id)) task = 'discard';
    else if (s.phase === 'chancellor' && gov.chancellor === id) task = 'enact';
    else if (s.phase === 'veto' && gov.president === id) task = 'veto';
    else if (s.phase === 'power' && s.power && s.power.president === id) task = 'power';
    const v = {
      task: `${task}-${s.phase}-${s.lib}-${s.fas}-${s.tracker}-${gov.president || ''}`,
      phase: s.phase,
      lib: s.lib,
      kind: task,
      role,
      portrait: s.portrait ? s.portrait[id] : null,
      team: knownTo(s, id).map((p) => ({...player(p), hitler: s.role[p] === 'hitler'})),
      gov: {president: gov.president && player(gov.president), chancellor: gov.chancellor && player(gov.chancellor), clerk: gov.clerk && player(gov.clerk)},
      clerkSeat: s.clerkSeat,
      fas: s.fas,
      winner: s.winner,
      winWhy: s.winWhy,
      note: s.privateNote[id] || null,
      mathOut: Boolean(s.quiz && s.quiz[id] && s.quiz[id].state === 'wrong'),
      canJournal: role === 'journalist' && !s.used.journalist && Boolean(s.lastHand) && !s.dead[id],
    };
    if (task === 'nominate') v.eligible = eligible(s).map(player);
    // The question only, never its answer: the host checks it.
    if (task === 'vote' && mathOn(s) && s.quiz[id]) v.quiz = {pool: s.quiz[id].pool, lines: s.quiz[id].lines, hint: s.quiz[id].hint, ok: s.quiz[id].state === 'ok'};
    if (task === 'discard' || task === 'enact') {
      v.hand = s.hand;
      v.canVeto = task === 'enact' && s.fas >= 5 && !s.vetoRefused;
    }
    if (task === 'power') {
      v.power = {kind: s.power.kind, result: s.power.result && (s.power.result.target ? {...s.power.result, name: player(s.power.result.target).name} : s.power.result)};
      v.targets = powerTargets(s).map(player);
    }
    if (s.over) v.roles = s.seats.map((p) => ({...player(p), role: s.role[p]}));
    return v;
  },

  bot: botMove,

  HostView({g, state: s, lang}) {
    const name = (id) => (g.players[id] ? g.players[id].name : '?');
    const gov = s.gov || {};
    const plaque = (id) => {
      if (id === gov.president) return <Sprite path="secrethitler/plaque-president.webp" emoji="🎩" label={tg(lang, 'president')} tint="#b3261e" size="34px" />;
      if (id === gov.chancellor) return <Sprite path="secrethitler/plaque-chancellor.webp" emoji="📜" label={tg(lang, 'chancellor')} tint="#1d4e89" size="34px" />;
      if (id === gov.clerk) return <span className={styles.plaque}>{tg(lang, 'clerk')}</span>;
      return null;
    };
    let prompt = '';
    if (s.phase === 'roles') prompt = tg(lang, 'lookRole');
    else if (s.phase === 'nominate') prompt = tg(lang, 'phase_nominate', {name: name(gov.president)});
    else if (s.phase === 'voteShow') prompt = s.voteResult ? tg(lang, 'passed') : tg(lang, 'failed');
    else if (s.phase === 'power' && s.power) prompt = tg(lang, 'phase_power', {power: tg(lang, `pw_${s.power.kind}`)});
    else if (s.phase !== 'enacted' && s.phase !== 'over') prompt = tg(lang, `phase_${s.phase}`);
    return (
      <SeatRing
        g={g}
        ids={s.seats}
        dim={(id) => s.dead[id]}
        highlight={(id) => !s.over && (id === gov.president || id === gov.chancellor || id === gov.clerk)}
        badge={(id) => (
          <>
            {plaque(id)}
            {(s.phase === 'voteShow' || (s.phase === 'vote' && s.votes[id] != null)) && (
              <span className={styles.vote} data-vote={s.phase === 'voteShow' ? s.votes[id] || 'none' : 'hidden'}>
                {s.phase === 'voteShow' ? (s.votes[id] === 'ja' ? 'JA' : s.votes[id] === 'nein' ? 'NEIN' : '—') : '✓'}
              </span>
            )}
            {s.over && <span className={styles.roleTag} data-party={party(s.role[id])}>{L(ROLE_ART[s.role[id]], lang)}</span>}
          </>
        )}>
        {s.over ? (
          <div className={shell.bigText}>
            {tg(lang, s.winner === 'liberal' ? 'liberalWin' : 'fascistWin')}
            <p className={shell.muted}>{tg(lang, `why_${s.winWhy}`)}</p>
          </div>
        ) : (
          <>
            <div className={styles.track} data-kind="liberal">
              {Array.from({length: LIB_TRACK}, (_, i) => (
                <span key={i} className={styles.slot}>
                  {i < s.lib ? <Policy card="L" lang={lang} size={40} /> : i === LIB_TRACK - 1 ? <Sprite path="secrethitler/party-liberal.webp" emoji="" label="" tint="#1d4e89" shape="token" size="34px" /> : ''}
                </span>
              ))}
            </div>
            <div className={styles.track} data-kind="fascist">
              {Array.from({length: FAS_TRACK}, (_, i) => (
                <span key={i} className={styles.slot}>
                  {i < s.fas ? <Policy card="F" lang={lang} size={40} /> : i === FAS_TRACK - 1 ? <Sprite path="secrethitler/token-star.webp" emoji="⭐" label="" tint="#5a1a1a" size="34px" /> : <PowerCard kind={s.powers[i]} />}
                </span>
              ))}
            </div>
            <div className={styles.trackerRow}>
              {tg(lang, 'tracker')}
              {[0, 1, 2].map((i) => (
                <span key={i} className={styles.trackerDot} data-on={i < s.tracker} />
              ))}
              <span className={shell.muted}>{tg(lang, 'deck', {n: s.deck.length, d: s.discard.length})}</span>
            </div>
            {prompt && <p className={styles.prompt}>{prompt}</p>}
            {s.phase === 'enacted' && <Policy card={s.lastPolicy} lang={lang} size={90} />}
            {s.phase === 'power' && s.power && s.power.kind === 'audit' && s.power.result && <Policy card={s.power.result} lang={lang} size={70} />}
            {s.fas >= 3 && <p className={styles.danger}>{tg(lang, 'dangerZone')}</p>}
          </>
        )}
      </SeatRing>
    );
  },

  PhoneView({view, lang, send}) {
    return <SHPhone key={view.task} view={view} lang={lang} send={send} />;
  },
};

function PlayerButtons({list, onPick, selected}) {
  return (
    <div className={shell.choiceGrid}>
      {list.map((p) => (
        <button key={p.id} type="button" className="button button--sm" aria-pressed={selected === p.id} onClick={() => onPick(p.id)}>
          <Avatar avatar={p.avatar} color={p.color} size="xs" /> {p.name}
        </button>
      ))}
    </div>
  );
}

/** Math check before voting: one try, the host marks it. */
function MathCheck({question, lang, send}) {
  return (
    <div className={shell.card}>
      <b>{tg(lang, 'mathQ')}</b>
      <MathPad question={question} lang={lang} onAnswer={(value) => send({action: 'answer', value})} okLabel={tg(lang, 'mathSend')} />
      <p className={shell.muted}>{tg(lang, 'mathOne')}</p>
    </div>
  );
}

/** What the table is doing while this phone waits. */
function WaitLine({view, lang}) {
  const pres = view.gov.president ? view.gov.president.name : '';
  let text = tg(lang, 'waiting');
  if (view.phase === 'roles') text = tg(lang, 'lookRole');
  else if (view.phase === 'nominate') text = tg(lang, 'phase_nominate', {name: pres});
  else if (view.phase === 'power') text = tg(lang, 'phase_powerWait', {name: pres});
  else if (view.phase === 'vote') text = tg(lang, view.mathOut ? 'mathOut' : 'voted');
  else if (['president', 'clerk', 'chancellor', 'veto'].includes(view.phase)) text = tg(lang, `phase_${view.phase}`);
  return (
    <div className={shell.card}>
      <p className={shell.kicker}>
        <Policy card="L" lang={lang} size={18} /> {view.lib} / 5 · <Policy card="F" lang={lang} size={18} /> {view.fas} / 6
      </p>
      <b>{text}</b>
    </div>
  );
}

function SHPhone({view, lang, send}) {
  const [showRole, setShowRole] = useState(false);
  const [chancellor, setChancellor] = useState(null);

  const roleBox = (
    <div
      className={`${shell.card} ${styles.roleBox}`}
      onPointerDown={() => setShowRole(true)}
      onPointerUp={() => setShowRole(false)}
      onPointerLeave={() => setShowRole(false)}
      onContextMenu={(e) => e.preventDefault()}>
      {showRole ? (
        <>
          <RoleCard role={view.role} portrait={view.portrait} lang={lang} size={110} />
          {view.team.length > 0 ? (
            <div>
              <b>{tg(lang, 'yourTeam')}</b>
              <div className={shell.chipRow}>
                {view.team.map((p) => (
                  <span key={p.id} className={shell.chip}>
                    {p.name}
                    {p.hitler && ` · ${L(ROLE_ART.hitler, lang)}`}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className={shell.muted}>{tg(lang, 'noInfo')}</p>
          )}
        </>
      ) : (
        <p className={styles.holdHint}>{tg(lang, 'holdRole')}</p>
      )}
    </div>
  );

  const journal = (
    <>
      {view.canJournal && (
        <button type="button" className="button button--sm button--secondary" onClick={() => send({action: 'journalist'})}>
          {tg(lang, 'journalistUse')}
        </button>
      )}
      {view.note && view.note.kind === 'journalist' && (
        <div className={shell.card}>
          {tg(lang, 'journalistSaw')}
          <div className={shell.chipRow}>
            {view.note.cards.map((c, i) => (
              <Policy key={i} card={c} lang={lang} size={40} />
            ))}
          </div>
        </div>
      )}
    </>
  );

  switch (view.kind) {
    case 'over':
      return (
        <>
          <p className={shell.bigText}>{tg(lang, view.winner === 'liberal' ? 'liberalWin' : 'fascistWin')}</p>
          <div className={shell.card}>
            <b>{tg(lang, 'roleWas')}</b>
            <ul className={shell.logList}>
              {view.roles.map((p) => (
                <li key={p.id}>
                  {p.name}: {L(ROLE_ART[p.role], lang)}
                </li>
              ))}
            </ul>
          </div>
        </>
      );
    case 'dead':
      return <p className={shell.notice}>{tg(lang, 'dead')}</p>;
    case 'roles':
      return (
        <>
          {roleBox}
          <button type="button" className="button button--block" onClick={() => send({action: 'ready'})}>
            {tg(lang, 'ready')}
          </button>
        </>
      );
    case 'nominate':
      return (
        <>
          <p className={shell.bigText}>{chancellor && view.clerkSeat ? tg(lang, 'nominateClerk') : tg(lang, 'nominateQ')}</p>
          <PlayerButtons
            list={chancellor ? view.eligible.filter((p) => p.id !== chancellor) : view.eligible}
            onPick={(id) => {
              if (!view.clerkSeat) send({action: 'nominate', chancellor: id});
              else if (!chancellor) setChancellor(id);
              else send({action: 'nominate', chancellor, clerk: id});
            }}
          />
          {chancellor && (
            <button type="button" className="button button--sm button--secondary" onClick={() => setChancellor(null)}>
              ↶
            </button>
          )}
          {roleBox}
        </>
      );
    case 'vote':
      return (
        <>
          <p className={shell.bigText}>{tg(lang, 'voteQ')}</p>
          <div className={shell.card}>
            <Sprite path="secrethitler/plaque-president.webp" emoji="" label="" tint="#b3261e" size="24px" /> {tg(lang, 'president')}: <b>{view.gov.president && view.gov.president.name}</b>
            <br />
            <Sprite path="secrethitler/plaque-chancellor.webp" emoji="" label="" tint="#1d4e89" size="24px" /> {tg(lang, 'chancellor')}: <b>{view.gov.chancellor && view.gov.chancellor.name}</b>
            {view.gov.clerk && (
              <>
                <br />
                {tg(lang, 'clerk')}: <b>{view.gov.clerk.name}</b>
              </>
            )}
          </div>
          {view.quiz && !view.quiz.ok ? (
            <MathCheck question={view.quiz} lang={lang} send={send} />
          ) : (
          <div className={styles.voteRow}>
            <button type="button" className={`button button--lg ${styles.ja}`} onClick={() => send({action: 'vote', ja: true})}>
              <Sprite path="secrethitler/vote-ja.webp" emoji="" label={tg(lang, 'ja')} tint="#ffffff" size="70px" />
            </button>
            <button type="button" className={`button button--lg ${styles.nein}`} onClick={() => send({action: 'vote', ja: false})}>
              <Sprite path="secrethitler/vote-nein.webp" emoji="" label={tg(lang, 'nein')} tint="#333333" size="70px" />
            </button>
          </div>
          )}
          {view.quiz && view.quiz.ok && <p className={shell.muted}>{tg(lang, 'mathRight')}</p>}
          {roleBox}
        </>
      );
    case 'discard':
    case 'enact':
      return (
        <>
          <p className={shell.bigText}>{tg(lang, view.kind === 'discard' ? 'discardQ' : 'enactQ')}</p>
          <div className={styles.handRow}>
            {view.hand.map((c, i) => (
              <button key={i} type="button" className={styles.pickCard} onClick={() => send({action: view.kind, index: i})}>
                <Policy card={c} lang={lang} size={84} />
              </button>
            ))}
          </div>
          {view.canVeto && (
            <button type="button" className="button button--secondary" onClick={() => send({action: 'proposeVeto'})}>
              {tg(lang, 'veto')}
            </button>
          )}
        </>
      );
    case 'veto':
      return (
        <>
          <Sprite path="secrethitler/power-veto.webp" emoji="✋" label="" tint="#f6e7c8" size="90px" />
          <p className={shell.bigText}>{tg(lang, 'vetoQ')}</p>
          <div className={shell.choiceGrid}>
            <button type="button" className="button" onClick={() => send({action: 'veto', agree: true})}>
              {tg(lang, 'agree')}
            </button>
            <button type="button" className="button button--secondary" onClick={() => send({action: 'veto', agree: false})}>
              {tg(lang, 'refuse')}
            </button>
          </div>
        </>
      );
    case 'power': {
      const {kind, result} = view.power;
      const card = <PowerCard kind={kind} size={90} />;
      if (kind === 'peek' || kind === 'audit') {
        return (
          <>
            {card}
            <p className={shell.bigText}>{tg(lang, kind === 'peek' ? 'peekQ' : 'auditQ')}</p>
            <div className={styles.handRow}>
              {(Array.isArray(result) ? result : result ? [result] : []).map((c, i) => (
                <Policy key={i} card={c} lang={lang} size={70} />
              ))}
            </div>
            <button type="button" className="button button--block" onClick={() => send({action: 'power'})}>
              {tg(lang, 'ok')}
            </button>
          </>
        );
      }
      if (kind === 'investigate' && result) {
        return (
          <>
            <p className={shell.bigText}>{tg(lang, 'isParty', {name: result.name, party: tg(lang, result.party === 'liberal' ? 'policyL' : 'policyF')})}</p>
            <Sprite path={`secrethitler/party-${result.party}.webp`} emoji={result.party === 'liberal' ? '🕊️' : '🐍'} label="" tint={result.party === 'liberal' ? '#7fb3e6' : '#e8735a'} size="110px" />
            <button type="button" className="button button--block" onClick={() => send({action: 'power'})}>
              {tg(lang, 'ok')}
            </button>
          </>
        );
      }
      return (
        <>
          {card}
          <p className={shell.bigText}>{tg(lang, `${kind}Q`)}</p>
          <PlayerButtons list={view.targets} onPick={(id) => send({action: 'power', target: id})} />
        </>
      );
    }
    default:
      return (
        <>
          <WaitLine view={view} lang={lang} />
          {roleBox}
          {journal}
        </>
      );
  }
}

export default secrethitler;
