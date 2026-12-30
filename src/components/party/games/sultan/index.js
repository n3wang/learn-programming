import React, {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {L, makeT} from '../../core/strings';
import SeatRing from '../../core/SeatRing';
import Sprite from '../../core/Sprite';
import {Avatar} from '@site/src/components/BetsAndWagers/ui';
import MathPad, {MathRich, PoolPicker} from '../../core/MathPad';
import MathExplain from '../../core/MathExplain';
import {checkAnswer, lineText} from '../../core/mathQuestions';
import {BUILT_TILE, CHARS, DISTRICT, EMPTY_TILE, EVENTS, EVENT_ART, FRAMES, MADNESS_ABILITY, ROAD_TILE, TYPES, basePool, charOf, isoDistrict, isoTile} from './data';
import {ArenaFloor, CityPlot, IsoGrid} from './IsoCity';
import HowToFilm from './HowToFilm';
import {SULTAN_TG_ES} from './tgEs';
import Dice3D from './Dice3D';
import {
  acting,
  answer,
  answerQuiz,
  bidCap,
  canBid,
  canSoftCommand,
  canSoftReserve,
  canDatePair,
  hasBid,
  joinLate,
  lotsFor,
  isOut,
  kickSeat,
  launchDice,
  pinDiceClock,
  commandFor,
  redrawCommand,
  placeBids,
  planOf,
  setPlan,
  PLAN_MAX_BUILDS,
  QUIZ_PER_COIN,
  quizCount,
  quizLeft,
  allowsDupDistricts,
  canBuild,
  buildLimit,
  canPick,
  canUseEvent,
  charismaOf,
  challenge,
  pyrrhicRefuseCost,
  refuseCostForFrame,
  dateRefuseCostForFrame,
  marriageRefuseCost,
  canChallengeEarly,
  duelBusy,
  activeSeats,
  REWARD,
  draftPick,
  diceHasPlayer,
  DICE_ROLL_MS,
  generalTargets,
  hiddenPlayers,
  neighbours,
  nameableNumbers,
  officialTargets,
  ownerOf,
  picksLeft,
  setupSultan,
  settingsOf,
  softReady,
  commandSnap,
  canFormMarriage,
  conquestValueMeetsFrame,
  extravaganceTotal,
  partnersOf,
  marriageBundle,
  letterOf,
  timeout,
  turnAction,
  valueOf,
  waitingOn,
  canPractice,
  startPractice,
  answerPractice,
  canCivilExam,
  startCivilExam,
  answerCivilExam,
  PRACTICE_MAX,
  COMMAND_ROUNDS,
} from './rules';
import CubeStack from '@site/src/components/BetsAndWagers/CubeStack';
import StatsTable from '@site/src/components/BetsAndWagers/StatsTable';

export {districtLetter} from './rules';
import {autopilotDeadline, autopilotMove, botMove} from './bot';
import shell from '../../core/party.module.css';
import styles from './sultan.module.css';

/** Rules text with coloured keywords: "[coin|2 coins]" → a span coloured by kind (coin, char, district, command, crown, good, bad). */
function richText(text) {
  const parts = String(text).split(/\[(\w+)\|([^\]]+)\]/);
  const out = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) out.push(parts[i]);
    if (parts[i + 1]) {
      out.push(
        <span key={i} className={styles.kw} data-kw={parts[i + 1]}>
          {parts[i + 2]}
        </span>,
      );
    }
  }
  return <>{out}</>;
}

const tg = makeT({
  en: {
    round: 'Round {n}',
    goal: 'Goal: {n} districts',
    lastRound: 'A city is complete. This is the final round!',
    lastRoundShort: 'Final',
    drafting: 'Choosing characters in secret…',
    pickChar: 'Pick a character ({n} left)',
    waitDraft: 'Waiting for your turn to choose…',
    calling: 'Calling number {n}',
    silencedAll: 'Silenced: no turn this round.',
    conquests: 'Conquests…',
    pyrrhicOpen: 'Pyrrhic: challenge during math/auction, or now before turns if you still can.',
    challengeWho: 'Challenge a player to a duel',
    challengeNow: 'Challenge now',
    challengeQueued: 'Challenge set — duel after characters are dealt',
    challengePick: 'Who do you challenge?',
    skip: 'Not this round',
    yourTurn: 'Your turn: {name}',
    income: 'Gather',
    takeGold: 'Take 2 coins',
    takeCards: 'Draw 2, keep 1',
    keepOne: 'Keep one card',
    build: 'Build ({n} left)',
    endTurn: 'End turn',
    softLater: 'Still open until calling ends',
    softReserve: 'Reserve a character (still open)',
    softCommand: 'Command still open',
    endWhileWait: 'End turn — finish the command while you wait',
    endFirst: 'End first turn (the Twins go again)',
    turnQueueNext: 'Up next',
    buildEndsTurn: 'Build — ends turn',
    tapBuildEnds: 'Last action: build ends your turn',
    buildThenTwins: 'Build — Twins go again',
    tapBuildTwins: 'Build, then the Twins take another turn',
    hand: 'Your hand',
    city: 'Your city',
    yourChars: 'Your characters',
    tapPreview: 'Tap a card to preview',
    closePreview: 'Close',
    pickThis: 'Pick this character',
    keepThis: 'Keep this card',
    buildThis: 'Build this district',
    tapBuild: 'Build — tap a highlighted district',
    type: 'Type',
    cost: 'Cost',
    number: 'Number',
    frame: 'Tier',
    gold: '{n} coins',
    goldGainTurn: '+{n} this turn',
    ability: 'Ability',
    abilityLeft: 'Ability ({n} left)',
    nameNumber: 'Name a number',
    guessWho: 'Which player?',
    guessWhat: 'Which character do they hide?',
    stealPick: 'Right! Take one of their districts:',
    swapWith: 'Swap non-agent cards with…',
    redraw: 'Discard and redraw (+1)',
    reserve: 'Reserve for next round',
    buy: 'Buy a district (value +1)',
    neighbors: 'Neighbors: {x}',
    destroy: 'Destroy a district (value −1)',
    invest: 'Invest in a district',
    gamble: 'Pay 1 and roll',
    smithy: 'Smithy: pay 2, draw 3',
    lab: 'Laboratory: discard 1 for 2 coins',
    events: 'Event cards',
    eventNeeds: 'Needs {frame}+ · reward {reward}',
    s_mode: 'Game mode',
    s_classicMode: 'Classic',
    s_says: "Sultan's Madness (co-op)",
    saysNote: "Co-op: the Sultan deals commands every 4 rounds; each must succeed within 4 rounds or everyone loses. Broken commands never return to the pool — empty it to win. Deck size scales with the table (Stone → Bronze → Silver → Gold). Stat events are always on.",
    saysTitle: "Sultan's Madness…",
    saysLeft: '{done} of {total} commands broken · {left} still in the deck',
    brokenCommands: 'Broken commands',
    dueNow: 'due this round!',
    dueNext: 'due next round',
    saysWin: 'The city stands! Every command is broken.',
    saysLose: 'The Sultan is displeased: {x} was not done in time. Everyone loses.',
    mvp: 'MVP: {name}',
    log_command: 'completed {x} (+{n} coins)',
    inspNeeds: 'Who can start it',
    inspNeedsValue: '{frame} tier or higher',
    inspReward: 'Reward on success',
    inspDeadline: 'Deadline',
    inspDone: 'Done ✓',
    commandDeadlineRule: 'Finish within {n} rounds (or be executed)',
    commandDeadlineWarn: '{n} rounds left (or be executed)',
    inspOwner: 'District',
    commandOwner: 'Owner',
    playerHistory: 'History',
    playerHistoryEmpty: 'No actions logged yet.',
    playerSeat: 'Open player',
    historyN: '#',
    historyEvent: 'Event',
    yourDistrict: 'Your district: {x}',
    yourCommand: "Your Sultan's command",
    roundsLeft: '{n} round(s) left',
    redraw: 'Redraw (once)',
    outBadge: 'Executed',
    youAreOut: 'Your command ran out of time: you have been executed.',
    log_out: 'missed their command and was executed.',
    log_kick: 'was kicked from the city.',
    kickPlayer: 'Kick {name}?',
    kickTitle: 'Kick player',
    marry: 'Date',
    conquer: 'Conquest',
    conquerPick: 'Tap a building in their city',
    foldOpen: 'Tap to open',
    foldClose: 'Tap to close',
    ally: 'Ask an ally (optional) — they set their fee',
    noAlly: 'No ally',
    allyFee: 'Join for {n} coins',
    allySitOut: 'Sit out',
    p_ally_fee: '{name} asks for your help in Conquest. Set your fee.',
    p_def_ally_pick: '{name} is attacking your city. Ask someone to help defend? They set their own fee.',
    p_def_ally_fee: '{name} asks you to help defend. Set your fee.',
    offer: 'Offer the ally {n} coins',
    extravagance: 'Extravagance: give away {n} coins',
    extravaganceKing: 'King doubles Charisma: {base} → {n}',
    splitEven: 'Split evenly',
    give: 'Give',
    toGive: '{n} left to give',
    rollDice: 'Tap to roll (+1)',
    rollAuto: 'Auto in {n}s',
    rollWait: 'Waiting for dice…',
    rollSettling: 'Dice are in…',
    scoreParts: 'Score breakdown',
    scoreEffects: 'Special effects',
    scoreTotal: 'Total',
    scoreSkip: 'Skip',
    scoreRank: '#{n}',
    scoreDetail: 'Score details',
    waiting: 'Waiting…',
    nobodyCalled: 'Waiting for your character to be called.',
    turnDone: 'Your turns are done. Watch the others.',
    waitWhenCalled: 'When #{n} · {name} is called, you can:',
    waitIncome: 'Take 2 coins, or draw 2 and keep 1',
    waitSkill: 'Use their skill',
    waitBuild: 'Build up to {n} district{s}',
    waitTurnsLeft: 'Still waiting for your number…',
    revealBids: 'Bids on this character',
    revealWon: 'Won!',
    revealLost: 'Outbid',
    revealLostLong: 'You were outbid',
    revealJoins: 'Joins your hand',
    revealJoinsAfter: 'These join your hand instead',
    revealSkip: 'Continue',
    revealTitle: 'Auction results',
    final: 'Final scores',
    points: '{n} pts',
    value: 'value {n}',
    combat: 'Combat',
    charisma: 'Charisma',
    married: 'couple with {name}',
    inspMarried: 'Married',
    waitFor: 'Waiting for {name}…',
    p_shield: '{name} targets you ({what}). Use the Priest’s shield? (once per round)',
    p_raise: '{name} challenges you to a duel! Accept and set the bet (up to {max}), or pay {n} coins to refuse',
    p_champion: 'Choose your champion',
    refuseDuel: 'Refuse duel (−{n} coins)',
    refuseDuelNeed: 'Need {n} coins to refuse',
    p_date: '{name} asks for a date: {mine} + {other}. Agree (free), or refuse (they pay you {n} coins)?',
    p_ally: '{name} asks you to lend your characters for a Conquest, for {n} coins.',
    yes: 'Yes',
    no: 'No',
    agree: 'Agree',
    refuse: 'Refuse',
    accept: 'Lend them',
    useShield: 'Use the shield',
    noShield: 'Let it happen',
    eff_steal: 'take a district',
    eff_swap: 'swap non-agent cards',
    eff_destroy: 'destroy a district',
    eff_buy: 'buy a district',
    eff_conquest: 'conquer a district',
    eff_pyrrhic: 'a Pyrrhic duel',
    bet: 'Bet {n}',
    lockBet: 'Lock bet',
    raiseHint: 'Tap + to raise. Coins stack on the wager.',
    poolLine: '{n} players: {chars} characters, {picks} pick(s) each',
    s_pool: 'Character pool',
    s_auto: 'Auto',
    s_classic: 'Classic 8',
    s_all: 'All 20',
    s_picks: 'Picks per round',
    s_events: 'Stat events (Combat & Charisma)',
    s_off: 'Off',
    s_on: 'On',
    s_heteroDates: 'Dates',
    s_heteroOnly: 'Male ↔ female only',
    s_anyPair: 'Any pair',
    s_goal: 'City size',
    s_timer: 'Turn timer',
    sec: '{n} sec',
    s_select: 'Choosing characters',
    s_pickTurns: 'Pick in turn',
    s_auction: 'Math + auction',
    s_mathPools: 'Math problems',
    s_math: 'Math round',
    s_civil: 'Civil exam',
    s_civilHint: 'Once per round while waiting: one Count-the-cubes or City-ledger question (easy or medium, random). Exact answer → free district. On by default.',
    quizTitle: 'Solve for coins',
    quizHalf: '1 more for a coin',
    quizRule: 'Every 2 right answers earn 1 coin for this round’s bid purse. One try per problem. Finish fast: the time left is for bidding.',
    quizYours: 'you',
    quizAnswer: 'answer',
    quizDone: 'Moving to bids…',
    practice: 'Practice',
    practiceClose: 'Close practice',
    practiceTitle: 'Practice math',
    practiceRule: 'Up to 10 free questions while you wait — rank pays coins; all 10 correct adds +1.',
    practiceScore: 'Practice: {n} right · {asked}/{max}',
    practiceDone: 'Done for this round',
    practiceRewardPlus: '+{n}',
    practiceRewardRank: 'Rank {rank} in practice',
    practiceRewardPerfect: 'Perfect 10 — bonus coin!',
    practiceRewardOk: 'Got it',
    civil: 'Civil exam',
    civilClose: 'Close exam',
    civilTitle: 'Civil service exam',
    civilRule: 'Once per round: one Count-the-cubes or City-ledger question (easy or medium). Exact answer → one free district card.',
    civilStep: '{level}',
    civilEasy: 'Easy',
    civilMedium: 'Medium',
    civilPackCubes: 'Count the cubes',
    civilPackLedger: 'City ledger',
    civilFail: 'Wrong — exam over for this round.',
    civilWin: 'Passed! Free district card:',
    civilWinGold: 'Passed! Deck empty — take 1 coin instead.',
    civilDone: 'Exam used this round',
    log_civil: 'passed the civil exam (+1 district)',
    log_civil_fail: 'failed the civil exam',
    newsTitle: 'News',
    newsCommand: 'Your command',
    newsHits: 'What happened to you',
    newsHit_bought: '{who} ({role}) bought your {code} {x}',
    newsHit_destroyed: '{who} ({role}) destroyed your {code} {x}',
    newsHit_stole: '{who} ({role}) took your {code} {x}',
    newsHit_conquered: '{who} conquered your {code} {x}',
    newsHit_robbed: '{who} ({role}) robbed you of {n} coins',
    newsHit_swap: '{who} ({role}) swapped hands with you',
    newsWins: 'Your successful moves',
    newsWin_robbed: 'As {role} you robbed {who} of {n} coins',
    newsWin_guessed: 'As {role} you guessed right: {who} had {x}',
    newsWin_stole: 'As {role} you took {who}’s {code} {x}',
    pickPlayerFirst: 'Pick a player first',
    pickDistrictOf: '{who}’s districts',
    showAllPlayers: 'Show all ({n})',
    back: 'Back',
    seeCities: 'See other players',
    myCity: 'Back to my city',
    lastAgents: 'Last characters of {who}',
    inspMadness: "Sultan's Madness",
    otherTiers: 'Other tiers',
    log_practice: 'practiced best (+{n} coins, score {score})',
    auctionHost: 'Math + secret auction',
    auctionHostLine: 'Solve (coins go to your purse), then bid any of your gold. Highest wins.',
    bidTitle: 'Bid for characters',
    rosterLine: 'Your characters: {n} of {total}. 2 more unlock each round.',
    bidRule: 'Bid any of your coins. Highest wins; crown breaks ties. Only winners pay; passing is free. No win → Citizen.',
    bidRuleNoMath: 'Bid any of your {cap} coins. Highest wins; crown breaks ties. Only winners pay; passing is free.',
    purse: '{n} of {cap} coins left to bid',
    noCoins: 'No coins left to bid: you will get a Citizen unless you already won one.',
    placeBids: 'Place bids',
    updateBids: 'Update bids',
    passBid: 'Pass',
    bidsPlaced: 'Bids placed. You can change them until the auction closes.',
    addBid: 'Bid +1 on {x}',
    removeBid: 'Take 1 back from {x}',
    log_joined: 'joined the game.',
    nextRound: 'You are in! You play from the next round.',
    m_won: '{x} falls to {who}!',
    m_held: '{x} holds!',
    m_married: 'They are a couple now',
    m_jilted: 'Turned down…',
    m_lost: '{x} was executed',
    wonChar: 'Won {x} for {n}',
    gotCitizen: 'No win: you are a {x}',
    gotLeftover: 'No win: you drew {x}',
    log_auction: 'The auction closed ({n} bids).',
    arena_pyrrhic: 'Duel in the ring',
    arena_marriage: 'Date',
    arena_conquest: 'Battle at the walls',
    arena_extravagance: 'Gifts in the plaza',
    arena_lucky: 'Fortune roll',
    fortuneKeep: 'Best of two',
    fortuneDoubles: 'Doubles — add them!',
    arenaGave: 'gave {n} coins',
    militaryBonus: '+{n} Military',
    militaryBonusHint: 'Each Military district adds +1 to defense',
    log_built: 'built {x}',
    log_planned: 'played a queued turn as {x}',
    planTitle: 'Queue your turn',
    planLead: 'Weak Wi-Fi? Set your turn now. It plays the moment you are called, even if your phone is offline.',
    planToggle: 'Weak Wi-Fi? Plan your turn',
    revealBeatBy: 'Won by {name} · {n}',
    mathGroupTitle: 'Group math',
    mathGroupTotal: '{n} problems · {ok} right ({pct}%)',
    topChars: '{name}: most chosen characters',
    ownerPickCount: '{n} districts · {m} to pick',
    topCharsCount: '×{n}',
    mathMineTitle: 'Your math',
    mathMineTotal: '{ok} right · {wrong} wrong of {n}',
    mathPerRound: 'Per round',
    mathRoundShort: '{n}',
    mathSrc_quiz: 'Auction',
    mathSrc_practice: 'Practice',
    mathSrc_civil: 'Civil exam',
    mathHistory: 'Your calculations',
    mathNone: 'No problems solved this game.',
    planIncome: 'Income',
    planAsk: 'I’ll choose',
    planBuilds: 'Build, in this order (skipped if you can’t afford it then)',
    planNoHand: 'No district cards in hand yet.',
    planEnd: 'End my turn after building',
    planSave: 'Queue it',
    planUpdate: 'Update queue',
    planClear: 'Clear',
    planSaved: '✓ Queued: it runs as soon as you are called.',
    log_destroyed: 'destroyed {who}’s {x}',
    log_robbed: 'robbed {who}: +{n}',
    log_robin: 'poorest half: {score} gain {n} each',
    log_king_ruin: 'emptied their coffers (−{n})',
    log_silenced: 'was silenced',
    log_swap: 'swapped hands with {who}',
    log_named: 'named {n}',
    log_guess: 'guessed {who}: {x} ({ok})',
    log_stole: 'took {who}’s {x}',
    log_bought: 'bought {who}’s {x}',
    log_shield: 'raised the Priest’s shield',
    log_married: '{x} and {y} are a couple now',
    log_date_failed: '{x}’s date with {y} failed',
    log_date_refused: 'refused {who}’s date (+{n})',
    log_conquer: 'marched on {who}’s {x}',
    log_conquered: 'conquered {who}’s {x}',
    log_held: 'held {x}',
    log_ally_hire: 'joined the fight for {n} coins from {who}',
    log_challenge: 'challenged {who}',
    log_duel: 'won the duel: {x} is gone',
    log_duel_refused: 'refused {who}’s duel (−{n})',
    log_extravagance: 'gave away {n} coins',
    log_reserved: 'reserved a character',
    log_gamble: 'gambled: +{n}',
    right: 'right',
    wrong: 'wrong',
    legacy: 'This game was saved by the old edition. End it and start a new one.',
  },
  zh: {
    round: '第 {n} 轮',
    lastRoundShort: '终局',
    goal: '目标：{n} 个区域',
    lastRound: '有一座城已经建成，这是最后一轮！',
    drafting: '秘密挑选角色中……',
    pickChar: '挑选角色（还剩 {n} 个）',
    waitDraft: '等待轮到你挑选……',
    calling: '传召 {n} 号',
    silencedAll: '被静音：本轮没有回合。',
    conquests: '征服结算……',
    pyrrhicOpen: '惨烈：可在答题/拍卖时挑战，或在回合前仍可发起。',
    challengeWho: '向一名玩家发起决斗',
    challengeNow: '现在挑战',
    challengeQueued: '已发起挑战 — 发完角色后决斗',
    challengePick: '挑战谁？',
    skip: '本轮不用',
    yourTurn: '轮到你：{name}',
    income: '收集资源',
    takeGold: '拿 2 金币',
    takeCards: '抽 2 张留 1 张',
    keepOne: '留下一张',
    build: '建造（还能建 {n} 个）',
    endTurn: '结束回合',
    softLater: '回合调用结束前仍可完成',
    softReserve: '仍可预留角色',
    softCommand: '敕令仍可完成',
    endWhileWait: '结束回合 — 等待时可再完成敕令',
    endFirst: '结束第一回合（双子再来一次）',
    turnQueueNext: '下一个',
    buildEndsTurn: '建造 — 结束回合',
    tapBuildEnds: '最后一步：建造后结束回合',
    buildThenTwins: '建造 — 双子再来一回合',
    tapBuildTwins: '建造后，双子再进行一回合',
    hand: '你的手牌',
    city: '你的城市',
    yourChars: '你的角色',
    tapPreview: '点卡片可预览',
    closePreview: '关闭',
    pickThis: '选择这个角色',
    keepThis: '留下这张牌',
    buildThis: '建造这个区域',
    tapBuild: '建造——点高亮的区域牌',
    type: '类型',
    cost: '费用',
    number: '号码',
    frame: '品阶',
    gold: '{n} 金币',
    goldGainTurn: '+{n} 本回合',
    ability: '能力',
    abilityLeft: '能力（还可用 {n} 次）',
    nameNumber: '叫出一个号码',
    guessWho: '指定哪位玩家？',
    guessWhat: '他藏着哪个角色？',
    stealPick: '猜中了！拿走他的一个区域：',
    swapWith: '和谁交换非角色牌……',
    redraw: '弃牌重抽（+1）',
    reserve: '预留到下一轮',
    buy: '购买区域（价值 +1）',
    neighbors: '相邻玩家：{x}',
    destroy: '摧毁区域（价值 −1）',
    invest: '投资一个区域',
    gamble: '付 1 金币掷骰',
    smithy: '铁匠铺：付 2 抽 3',
    lab: '实验室：弃 1 张得 2 金币',
    events: '事件牌',
    eventNeeds: '需要{frame}阶或更高 · 奖励 {reward}',
    s_mode: '游戏模式',
    s_classicMode: '经典',
    s_says: '苏丹狂令（合作）',
    saysNote: '合作模式：苏丹每 4 轮发一次敕令；每个敕令必须在 4 轮内成功，否则全员失败。已打破的敕令永不回池——清空牌池即胜。牌池随人数扩展（石 → 铜 → 银 → 金）。属性事件始终开启。',
    saysTitle: '苏丹狂令…',
    saysLeft: '已打破 {done} / {total} 个敕令 · 牌堆还剩 {left} 张',
    brokenCommands: '已打破的敕令',
    dueNow: '本轮截止！',
    dueNext: '下轮截止',
    saysWin: '城市屹立不倒！所有敕令都已打破。',
    saysLose: '苏丹不悦：{x}没有按时完成。全员失败。',
    mvp: '最佳玩家：{name}',
    log_command: '完成了{x}（+{n} 金币）',
    inspNeeds: '谁能发起',
    inspNeedsValue: '{frame}阶或更高的角色',
    inspReward: '成功奖励',
    inspDeadline: '截止',
    inspDone: '已完成 ✓',
    commandDeadlineRule: '{n} 轮内完成（否则被处决）',
    commandDeadlineWarn: '还剩 {n} 轮（否则被处决）',
    inspOwner: '区域',
    commandOwner: '持有者',
    playerHistory: '履历',
    playerHistoryEmpty: '还没有记录。',
    playerSeat: '查看玩家',
    historyN: '#',
    historyEvent: '事件',
    yourDistrict: '你的区域：{x}',
    yourCommand: '你的苏丹敕令',
    roundsLeft: '还剩 {n} 轮',
    redraw: '换一张（限一次）',
    outBadge: '已处决',
    youAreOut: '敕令超时：你已被处决。',
    log_out: '没有完成敕令，被处决。',
    log_kick: '被踢出了城市。',
    kickPlayer: '踢出 {name}？',
    kickTitle: '踢出玩家',
    marry: '约会',
    conquer: '征服',
    conquerPick: '点对方城里的一座建筑',
    foldOpen: '点开',
    foldClose: '收起',
    ally: '请求盟友（可选）— 由对方开价',
    noAlly: '不要盟友',
    allyFee: '出战，要价 {n} 金币',
    allySitOut: '不出战',
    p_ally_fee: '{name}请你协助征服。设定你的报酬。',
    p_def_ally_pick: '{name}正在进攻你的城。要请人协防吗？对方自己开价。',
    p_def_ally_fee: '{name}请你协助防守。设定你的报酬。',
    offer: '给盟友 {n} 金币',
    extravagance: '丰裕：送出 {n} 金币',
    extravaganceKing: '王加倍魅力：{base} → {n}',
    splitEven: '平均分配',
    give: '送',
    toGive: '还剩 {n} 金币要送',
    rollDice: '点骰掷出（+1）',
    rollAuto: '{n} 秒后自动',
    rollWait: '等待掷骰……',
    rollSettling: '骰子已出……',
    scoreParts: '得分明细',
    scoreEffects: '特殊效果',
    scoreTotal: '合计',
    scoreSkip: '跳过',
    scoreRank: '第{n}',
    scoreDetail: '得分详情',
    waiting: '等待中……',
    nobodyCalled: '等待你的角色被传召。',
    turnDone: '你的回合结束了，看看其他人。',
    waitWhenCalled: '当传召 #{n} · {name} 时，你可以：',
    waitIncome: '拿 2 金币，或抽 2 留 1',
    waitSkill: '使用角色能力',
    waitBuild: '最多建造 {n} 个区域',
    waitTurnsLeft: '还在等你的号码……',
    revealBids: '此角色的出价',
    revealWon: '拍得！',
    revealLost: '被超过',
    revealLostLong: '你被超过了',
    revealJoins: '加入你的手牌',
    revealJoinsAfter: '这些改为加入你的手牌',
    revealSkip: '继续',
    revealTitle: '拍卖结果',
    final: '最终得分',
    points: '{n} 分',
    value: '价值 {n}',
    combat: '战斗力',
    charisma: '魅力',
    married: '与{name}是一对',
    inspMarried: '已婚',
    waitFor: '等待{name}……',
    p_shield: '{name}针对你（{what}）。使用教的护盾吗？（每轮一次）',
    p_raise: '{name}向你发起决斗！接受并设定赌注（最多 {max}），或花 {n} 金币拒绝',
    p_champion: '选择你的冠军',
    refuseDuel: '拒绝决斗（−{n} 金币）',
    refuseDuelNeed: '拒绝需要 {n} 金币',
    p_date: '{name}要约约会：{mine} + {other}。同意（免费），还是拒绝（对方付你 {n} 金币）？',
    p_ally: '{name}请你借出角色参与征服，报酬 {n} 金币。',
    yes: '是',
    no: '否',
    agree: '同意',
    refuse: '拒绝',
    accept: '借给他',
    useShield: '使用护盾',
    noShield: '不用',
    eff_steal: '夺取区域',
    eff_swap: '交换非角色牌',
    eff_destroy: '摧毁区域',
    eff_buy: '购买区域',
    eff_conquest: '征服区域',
    eff_pyrrhic: '惨烈决斗',
    bet: '下注 {n}',
    lockBet: '锁定赌注',
    raiseHint: '点 + 加注。金币会叠到赌注上。',
    poolLine: '{n} 人：{chars} 个角色，每人选 {picks} 个',
    s_pool: '角色池',
    s_auto: '自动',
    s_classic: '经典 8 个',
    s_all: '全部 20 个',
    s_picks: '每轮选几个',
    s_events: '属性事件（战斗力与魅力）',
    s_off: '关闭',
    s_on: '开启',
    s_heteroDates: '约会',
    s_heteroOnly: '仅男女配对',
    s_anyPair: '任意配对',
    s_goal: '城市规模',
    s_timer: '回合时间',
    sec: '{n} 秒',
    s_select: '选角方式',
    s_pickTurns: '轮流挑选',
    s_auction: '算题 + 拍卖',
    s_mathPools: '数学题',
    s_math: '数学回合',
    s_civil: '科举',
    s_civilHint: '等待时每轮一次：数小正方体或城市账本一题（简单或中等随机）。答对准确数字 → 免费区卡。默认开启。',
    quizTitle: '答题赚金币',
    quizHalf: '再对 1 题得金币',
    quizRule: '每答对两题得 1 枚本轮出价金币（先入出价袋）。每题只能答一次。答得快，出价时间就多。',
    quizYours: '你的',
    quizAnswer: '正解',
    quizDone: '即将开始出价…',
    practice: '练习',
    practiceClose: '关闭练习',
    practiceTitle: '数学练习',
    practiceRule: '等待时最多 10 题——名次给金币；全对再 +1。',
    practiceScore: '练习：对 {n} · {asked}/{max}',
    practiceDone: '本轮练习已完成',
    practiceRewardPlus: '+{n}',
    practiceRewardRank: '练习第 {rank} 名',
    practiceRewardPerfect: '十题全对——额外一枚金币！',
    practiceRewardOk: '好的',
    civil: '科举',
    civilClose: '关闭科举',
    civilTitle: '科举考试',
    civilRule: '每轮一次：数小正方体或城市账本一题（简单或中等）。答对准确数字 → 免费区卡一张。',
    civilStep: '{level}',
    civilEasy: '简单',
    civilMedium: '中等',
    civilPackCubes: '数小正方体',
    civilPackLedger: '城市账本',
    civilFail: '答错——本轮科举结束。',
    civilWin: '通过！免费区卡：',
    civilWinGold: '通过！牌堆空了——改拿 1 金币。',
    civilDone: '本轮已考过',
    log_civil: '科举通过（+1 区卡）',
    log_civil_fail: '科举未过',
    newsTitle: '消息',
    newsCommand: '你的敕令',
    newsHits: '对你发生的事',
    newsHit_bought: '{who}（{role}）买走了你的{code} {x}',
    newsHit_destroyed: '{who}（{role}）摧毁了你的{code} {x}',
    newsHit_stole: '{who}（{role}）夺走了你的{code} {x}',
    newsHit_conquered: '{who}征服了你的{code} {x}',
    newsHit_robbed: '{who}（{role}）抢走了你 {n} 金币',
    newsHit_swap: '{who}（{role}）和你交换了手牌',
    newsWins: '你的成功行动',
    newsWin_robbed: '你作为{role}抢走了{who} {n} 金币',
    newsWin_guessed: '你作为{role}猜中了：{who}持有{x}',
    newsWin_stole: '你作为{role}夺走了{who}的{code} {x}',
    pickPlayerFirst: '先选择一位玩家',
    pickDistrictOf: '{who}的区域',
    showAllPlayers: '显示全部（{n}）',
    back: '返回',
    seeCities: '查看其他玩家',
    myCity: '回到我的城市',
    lastAgents: '{who} 最近的角色',
    inspMadness: '苏丹狂令',
    otherTiers: '其他品阶',
    log_practice: '练习领先（+{n} 金币，得分 {score}）',
    auctionHost: '算题 + 秘密拍卖',
    auctionHostLine: '先答题（金币进钱袋），再用全部金币出价。最高得。',
    bidTitle: '竞拍角色',
    rosterLine: '你的角色：{n} / {total}。每轮再解锁 2 个。',
    bidRule: '可用自己的金币任意出价。最高者得；平局王冠优先。只有赢家付钱，不出价免费。没拍到 → 平民。',
    bidRuleNoMath: '可用自己的 {cap} 枚任意出价。最高者得；平局王冠优先。只有赢家付钱，不出价免费。',
    purse: '还可出价 {n} / {cap} 金币',
    noCoins: '没有可出价的金币：你将成为平民（除非已经拍到）。',
    placeBids: '提交出价',
    updateBids: '更新出价',
    passBid: '不出价',
    bidsPlaced: '已出价。拍卖结束前可以修改。',
    addBid: '给{x}加价 1',
    removeBid: '从{x}收回 1',
    log_joined: '加入了游戏。',
    nextRound: '你已加入！从下一轮开始参与。',
    m_won: '{x}落入{who}之手！',
    m_held: '{x}守住了！',
    m_married: '他们在一起了',
    m_jilted: '被拒绝了…',
    m_lost: '{x}被处决了',
    wonChar: '以 {n} 金币拍得{x}',
    gotCitizen: '没有拍到：你成为{x}',
    gotLeftover: '没有拍到：你抽到{x}',
    log_auction: '拍卖结束（{n} 个出价）。',
    arena_pyrrhic: '擂台决斗',
    arena_marriage: '约会',
    arena_conquest: '城下之战',
    arena_extravagance: '广场赠礼',
    arena_lucky: '幸运掷骰',
    fortuneKeep: '取较高',
    fortuneDoubles: '同点相加！',
    arenaGave: '送出 {n} 金币',
    militaryBonus: '军事 +{n}',
    militaryBonusHint: '防守方每个军事区防御 +1',
    log_built: '建造了{x}',
    log_planned: '以{x}执行了预排回合',
    planTitle: '预排你的回合',
    planLead: '网络不好？现在就排好回合。被传召时立刻执行，手机离线也没关系。',
    planToggle: '网络不好？预排回合',
    revealBeatBy: '{name} 以 {n} 胜出',
    mathGroupTitle: '全组数学',
    mathGroupTotal: '共 {n} 题 · 答对 {ok}（{pct}%）',
    topChars: '{name} 最常选的角色',
    ownerPickCount: '{n} 个区域 · 可选 {m}',
    topCharsCount: '×{n}',
    mathMineTitle: '你的数学',
    mathMineTotal: '共 {n} 题：对 {ok} · 错 {wrong}',
    mathPerRound: '每轮',
    mathRoundShort: '{n}',
    mathSrc_quiz: '竞拍',
    mathSrc_practice: '练习',
    mathSrc_civil: '科举',
    mathHistory: '你的计算',
    mathNone: '本局没有做题。',
    planIncome: '收入',
    planAsk: '到时我自己选',
    planBuilds: '按顺序建造（到时金币不够就跳过）',
    planNoHand: '手里还没有区域牌。',
    planEnd: '建完后结束回合',
    planSave: '排好了',
    planUpdate: '更新预排',
    planClear: '清除',
    planSaved: '✓ 已预排：被传召时立刻执行。',
    log_destroyed: '摧毁了{who}的{x}',
    log_robbed: '洗劫了{who}：+{n}',
    log_robin: '较穷半数：{score} 人各得 {n}',
    log_king_ruin: '倾尽私囊（−{n}）',
    log_silenced: '被静音了',
    log_swap: '和{who}交换了手牌',
    log_named: '叫出了 {n} 号',
    log_guess: '猜{who}藏着{x}（{ok}）',
    log_stole: '夺走了{who}的{x}',
    log_bought: '买下了{who}的{x}',
    log_shield: '举起了教的护盾',
    log_married: '{x}和{y}在一起了',
    log_date_failed: '{x}与{y}的约会失败了',
    log_date_refused: '拒绝了{who}的约会（+{n}）',
    log_conquer: '进军{who}的{x}',
    log_conquered: '征服了{who}的{x}',
    log_held: '守住了{x}',
    log_ally_hire: '以 {n} 金币受雇于{who}参战',
    log_challenge: '向{who}发起决斗',
    log_duel: '赢得决斗：{x}离开了游戏',
    log_duel_refused: '拒绝了{who}的决斗（−{n}）',
    log_extravagance: '送出了 {n} 金币',
    log_reserved: '预留了一个角色',
    log_gamble: '赌了一把：+{n}',
    right: '猜中',
    wrong: '没猜中',
    legacy: '这局游戏来自旧版本。请结束并开始新游戏。',
  },
  es: SULTAN_TG_ES,
});

const sfxFile = (name) => `/audio/party/sultan/sfx/${name}.mp3`;
/** Sound when a character is called. Lucky rolls dice; Citizens borrow the Builder's. */
const CHAR_SFX = {
  banditA: sfxFile('bandit-1'),
  banditB: sfxFile('bandit-2'),
  fighter: sfxFile('fighter'),
  thief: sfxFile('swindler'),
  princess: sfxFile('princess'),
  official: sfxFile('official'),
  merchant: sfxFile('merchant'),
  priest: sfxFile('priest'),
  general: sfxFile('general'),
  scholar: sfxFile('scholar'),
  builder: sfxFile('builder'),
  twins: sfxFile('twins'),
  king: sfxFile('king'),
  mage: sfxFile('mage'),
  lucky: sfxFile('dice'),
};
/** Citizens (including the extra ones at big tables). */
const charSfx = (k) => CHAR_SFX[k] || (/^citizen/.test(k) ? sfxFile('builder') : null);
const CUE_SFX = {destroyed: sfxFile('destroyed'), conquered: sfxFile('conquest'), dice: sfxFile('dice')};
const SFX_FILES = [...new Set([...Object.values(CHAR_SFX), ...Object.values(CUE_SFX)])];
/**
 * Cues this player's phone plays: table events with their own sound, and a call only when it starts
 * this player's own turn (then with just their cards). Silenced characters get no turn, so no sound.
 */
function phoneCues(s, id) {
  return (s.cues || []).flatMap((c) => {
    if (CUE_SFX[c.id]) return [c];
    if (!/^call_/.test(c.id) || !c.vars || c.vars.round !== s.round) return [];
    const cards = (c.vars.cards || []).filter((k) => s.hold[id].includes(k) && !(s.silenced || []).includes(charOf(k).n));
    return cards.length ? [{...c, vars: {...c.vars, cards}}] : [];
  });
}

const VOICE = {
  welcome: {en: 'Welcome to the City of the Sultan, land of gold and dunes.', zh: '欢迎来到苏丹之城，黄金与沙丘之地。', es: 'Bienvenidos a la Ciudad del Sultán, tierra de oro y dunas.'},
  round_start: {en: 'The palace drums sound. A new round begins.', zh: '宫殿的鼓声响起，新的一轮开始了。', es: 'Suenan los tambores del palacio. Empieza una nueva ronda.'},
  draft: {en: 'Choose your characters, in secret.', zh: '请秘密挑选你的角色。', es: 'Elige tus personajes en secreto.'},
  call_0: {en: 'The citizens wake.', zh: '平民醒来。', es: 'Despiertan los ciudadanos.'},
  call_1: {en: 'Number one… the bandits!', zh: '一号……匪！', es: '¡Número uno… los bandidos!'},
  call_2: {en: 'Number two… the fighter!', zh: '二号……斗士！', es: '¡Número dos… la luchadora!'},
  call_3: {en: 'Number three… the swindler!', zh: '三号……骗子！', es: '¡Número tres… el estafador!'},
  call_4: {en: 'Number four… the king!', zh: '四号……国王！', es: '¡Número cuatro… el rey!'},
  call_5: {en: 'Number five… the mage!', zh: '五号……法师！', es: '¡Número cinco… la maga!'},
  call_6: {en: 'Number six… the princess!', zh: '六号……公主！', es: '¡Número seis… la princesa!'},
  call_7: {en: 'Number seven… the official!', zh: '七号……官员！', es: '¡Número siete… el oficial!'},
  call_8: {en: 'Number eight… the merchant!', zh: '八号……商人！', es: '¡Número ocho… la comerciante!'},
  call_9: {en: 'Number nine… the priest!', zh: '九号……教士！', es: '¡Número nueve… el sacerdote!'},
  call_10: {en: 'Number ten… the general!', zh: '十号……将军！', es: '¡Número diez… el general!'},
  call_11: {en: 'Number eleven… the scholar!', zh: '十一号……学者！', es: '¡Número once… la erudita!'},
  call_12: {en: 'Number twelve… the builder, and the twins!', zh: '十二号……建筑师，还有双子！', es: '¡Número doce… la constructora y los gemelos!'},
  call_13: {en: 'Number thirteen… the lucky one!', zh: '十三号……幸运儿！', es: '¡Número trece… el suertudo!'},
  silenced: {en: '…Silence. No one may answer.', zh: '……寂静。无人能应召。', es: '…Silencio. Nadie puede responder.'},
  robbed: {en: 'The purse is empty! The swindler strikes.', zh: '钱袋空了！骗子得手了。', es: '¡La bolsa está vacía! El estafador actúa.'},
  build_noble: {en: 'A noble house rises.', zh: '一座贵族宅邸落成。', es: 'Se alza una casa noble.'},
  build_religious: {en: 'A house of worship rises.', zh: '一座圣殿落成。', es: 'Se alza un templo.'},
  build_trade: {en: 'A market rises.', zh: '一座集市落成。', es: 'Se alza un mercado.'},
  build_military: {en: 'A fortress rises.', zh: '一座堡垒落成。', es: 'Se alza una fortaleza.'},
  build_unique: {en: 'A wonder rises!', zh: '一座奇观落成！', es: '¡Se alza una maravilla!'},
  destroyed: {en: 'The general’s army tears a district down.', zh: '将军的军队推倒了一个区域。', es: 'El ejército del general derriba un distrito.'},
  crown_moves: {en: 'The crown changes hands.', zh: '王冠易主。', es: 'La corona cambia de manos.'},
  last_round: {en: 'The first city is complete! This is the final round.', zh: '第一座城已经建成！这是最后一轮。', es: '¡La primera ciudad está completa! Esta es la ronda final.'},
  winner: {en: 'The legend of the Sultan’s city belongs to {letter}.', zh: '苏丹之城的传奇，属于{letter}。', es: 'La leyenda de la ciudad del Sultán es de {letter}.'},
  says_win: {en: "Sultan's Madness ends: every command is broken, and the city stands!", zh: '苏丹狂令结束：所有敕令都已打破，城市屹立不倒！', es: 'Termina la Locura del Sultán: todos los mandatos rotos, ¡y la ciudad resiste!'},
  says_lose: {en: "Sultan's Madness: a command was left undone, and the city falls.", zh: '苏丹狂令：有敕令没有完成，城市陷落了。', es: 'Locura del Sultán: un mandato quedó sin cumplir, y la ciudad cae.'},
  pyrrhic_open: {en: 'Is there a challenger? Speak now.', zh: '有人要发起挑战吗？现在说。', es: '¿Hay algún retador? Hablad ahora.'},
  pyrrhic: {en: 'A duel! Place your bets.', zh: '决斗！下注吧。', es: '¡Un duelo! Haced vuestras apuestas.'},
  duel_end: {en: 'The duel is over. One was executed.', zh: '决斗结束。有人被处决了。', es: 'El duelo ha terminado. Alguien fue ejecutado.'},
  shield: {en: 'The priest raises a shield!', zh: '教士举起了护盾！', es: '¡El sacerdote alza un escudo!'},
  married: {en: 'They are a couple now.', zh: '他们在一起了。', es: 'Ahora son pareja.'},
  conquered: {en: 'The gates fall. A district changes hands.', zh: '城门失守，一个区域易主。', es: 'Caen las puertas. Un distrito cambia de dueño.'},
  extravagance: {en: 'Coins rain on the city!', zh: '金币如雨洒满全城！', es: '¡Monedas llueven sobre la ciudad!'},
  twins_again: {en: 'The twins go again!', zh: '双子再来一次！', es: '¡Los gemelos van otra vez!'},
};

// ------------------------------------------------------------------ art

const charName = (k, lang) => {
  const c = charOf(k);
  return c ? `${c.n == null ? '–' : c.n} · ${L(c, lang)}` : '?';
};

/** Sort key so agents always show as 1, 2, 3… (null / weaver last). */
const charNum = (k) => {
  const c = charOf(k);
  return c && c.n != null ? c.n : 99;
};
const byCharNum = (a, b) => charNum(a) - charNum(b) || String(a).localeCompare(String(b));

/** "ATK 4 · CHA 5" (Combat, Charisma). */
const statLine = (c, lang) =>
  lang === 'zh' ? `战 ${c.combat} · 魅 ${c.charisma}` : lang === 'es' ? `ATQ ${c.combat} · CAR ${c.charisma}` : `ATK ${c.combat} · CHA ${c.charisma}`;

function CharCard({k, lang, size = 64, stats = false}) {
  const c = charOf(k);
  if (!c) return null;
  return (
    <span className={styles.charWrap}>
      <Sprite path={c.art} emoji={c.zh} label={charName(k, lang)} tint={FRAMES[c.frame].tint} shape="tall" size={`${size}px`} />
      {stats && <span className={styles.statBadge}>{statLine(c, lang)}</span>}
    </span>
  );
}

function DistrictCard({k, lang, size = 60, invest = 0, letter = null}) {
  const d = DISTRICT[k];
  return (
    <span className={styles.charWrap} title={d.note ? L(d.note, lang) : ''}>
      <Sprite path={d.art} label={`${L(d, lang)} · ${d.cost}`} tint={TYPES[d.type].tint} size={`${size}px`} />
      {letter ? <span className={styles.districtCodeBadge}>{letter}</span> : null}
      {invest > 0 && <span className={styles.statBadge}>+{invest}</span>}
    </span>
  );
}

/** Tiny iso building art for pick lists (buy / destroy / invest / conquest…). */
function DistrictMini({k, size = 40}) {
  const src = useBaseUrl(`/img/party/${isoDistrict(k)}`);
  const d = DISTRICT[k];
  return <img src={src} alt="" className={styles.districtMini} style={{width: size, height: size}} data-type={d && d.type} draggable={false} decoding="async" />;
}

/**
 * Shared building-pick rows: iso mini + owner/name + type-tinted value.
 * `items`: [{uid|key, key, owner?, value?|price?|badge?}]. `badge` overrides the right chip.
 */
function DistrictTargetList({items, lang, onPick, badgeOf, players}) {
  const byId = new Map((players || []).map((p) => [p.id, p]));
  return (
    <div className={styles.targetGrid}>
      {(items || []).map((x) => {
        const d = DISTRICT[x.key];
        if (!d) return null;
        const tint = (TYPES[d.type] && TYPES[d.type].tint) || '#ffe566';
        const chip = badgeOf ? badgeOf(x) : x.badge != null ? x.badge : x.price != null ? x.price : x.value;
        const id = x.uid != null ? x.uid : x.key;
        const owner = x.ownerId ? byId.get(x.ownerId) : null;
        return (
          <button key={id} type="button" className={styles.targetPick} onClick={() => onPick(x)}>
            <span className={styles.targetPickArt}>
              <DistrictMini k={x.key} size={44} />
              <span className={styles.targetPickName}>{L(d, lang)}</span>
            </span>
            <span className={styles.targetPickText}>
              {owner ? (
                <span className={styles.targetPickOwnerRow}>
                  <Avatar avatar={owner.avatar} color={owner.color} size="xs" />
                  <span className={styles.targetPickCode}>{owner.letter}</span>
                  <span className={styles.targetPickOwner}>{owner.name}</span>
                </span>
              ) : (
                x.owner && <span className={styles.targetPickOwner}>{x.owner}</span>
              )}
            </span>
            {chip != null && chip !== '' && (
              <span className={styles.targetPickValue} style={{'--value-tint': tint}}>
                {chip}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const OWNER_PICK_TOP = 5;
const OWNER_PICK_ALL_UPTO = 6;

/**
 * Two-step district pick (Official / General / Conquest): first a player by
 * their city thumbnail, then that player's district list.
 */
function OwnerDistrictPicker({items, players, goal, lang, onPick}) {
  const [ownerId, setOwnerId] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const owners = useMemo(() => {
    const ids = [...new Set((items || []).map((x) => x.ownerId).filter(Boolean))];
    const byId = new Map((players || []).map((p) => [p.id, p]));
    return ids
      .map((id) => {
        const p = byId.get(id) || {id, name: '?', city: []};
        return {...p, picks: items.filter((x) => x.ownerId === id)};
      })
      .sort((a, b) => (b.city || []).length - (a.city || []).length);
  }, [items, players]);
  const single = owners.length === 1 ? owners[0].id : null;
  const chosen = owners.find((o) => o.id === (ownerId || single));
  if (chosen) {
    return (
      <>
        {!single && (
          <div className={styles.ownerPickHead}>
            <button type="button" className="button button--sm button--secondary" onClick={() => setOwnerId(null)}>
              ← {tg(lang, 'back')}
            </button>
            <span className={styles.targetPickOwnerRow}>
              <Avatar avatar={chosen.avatar} color={chosen.color} size="xs" />
              <span className={styles.targetPickCode}>{chosen.letter}</span>
              <span>{tg(lang, 'pickDistrictOf', {who: chosen.name})}</span>
            </span>
          </div>
        )}
        <DistrictTargetList items={chosen.picks} players={players} lang={lang} onPick={onPick} />
      </>
    );
  }
  const capped = owners.length > OWNER_PICK_ALL_UPTO && !showAll;
  const shown = capped ? owners.slice(0, OWNER_PICK_TOP) : owners;
  return (
    <>
      <p className={shell.muted}>{tg(lang, 'pickPlayerFirst')}</p>
      <div className={styles.ownerGrid}>
        {shown.map((o) => (
          <button key={o.id} type="button" className={styles.ownerPick} onClick={() => setOwnerId(o.id)}>
            <span className={styles.ownerPickCity}>
              <CityPlot
                city={o.city || []}
                goal={goal}
                color={o.color || '#2a1630'}
                lang={lang}
                hot={o.picks.map((x) => x.uid)}
                showValues={false}
                fit={{width: 120, height: 84}}
                bare
              />
            </span>
            <span className={styles.targetPickOwnerRow}>
              <Avatar avatar={o.avatar} color={o.color} size="xs" />
              <span className={styles.targetPickCode}>{o.letter}</span>
              <span className={styles.targetPickOwner}>{o.name}</span>
            </span>
            <span className={styles.ownerPickCount}>
              {tg(lang, 'ownerPickCount', {n: (o.city || []).length, m: o.picks.length})}
            </span>
          </button>
        ))}
      </div>
      {capped && (
        <button type="button" className="button button--sm button--secondary" onClick={() => setShowAll(true)}>
          {tg(lang, 'showAllPlayers', {n: owners.length})}
        </button>
      )}
    </>
  );
}

function EventCard({ev, lang, size = 56, dueBadge = null, countBadge = null, breakerBadge = null}) {
  return (
    <span className={styles.charWrap}>
      <Sprite path={`sultan/${EVENT_ART[ev.kind]}-${ev.frame}.webp`} label={L(EVENTS[ev.kind], lang)} tint={FRAMES[ev.frame].tint} shape="tall" size={`${size}px`} />
      {dueBadge != null && (
        <span className={styles.commandDueBadge} data-urgent={dueBadge <= 1 || undefined} data-failed={ev.failed || undefined}>
          {ev.failed ? 0 : dueBadge}
        </span>
      )}
      {breakerBadge != null && breakerBadge !== '' && <span className={styles.commandBreakerBadge}>{breakerBadge}</span>}
      {countBadge != null && countBadge > 1 && <span className={styles.commandCountBadge}>{countBadge}</span>}
    </span>
  );
}

/** Broken commands for the host HUD: stack same kind+frame+breaker; letter = who broke it. */
function brokenCommandGroups(s) {
  const list = (s.says && s.says.broken) || s.commandBroken || [];
  const map = new Map();
  for (const b of list) {
    if (!b || !b.kind) continue;
    const frame = b.frame && FRAMES[b.frame] ? b.frame : 'gold';
    const by = b.by || null;
    const key = `${b.kind}:${frame}:${by || ''}`;
    const cur = map.get(key);
    if (cur) cur.count += 1;
    else map.set(key, {kind: b.kind, frame, by, count: 1, letter: by ? letterOf(s, by) : null});
  }
  return [...map.values()];
}

/** Madness-only extra effect text for a character, or null. */
function madnessNote(key, lang) {
  const note = MADNESS_ABILITY[key] || (key.startsWith('bandit') ? MADNESS_ABILITY.bandit : null);
  return note ? L(note, lang) : null;
}

/** Command ability prose with numbers filled in for this card’s tier. */
function commandAbility(key, frame, lang) {
  const pick = (en, zh, es) => (lang === 'es' ? es : lang === 'zh' ? zh : en);
  const reward = REWARD[frame] != null ? REWARD[frame] : REWARD.brown;
  const refuse = refuseCostForFrame(frame || 'brown');
  const deadline = tg(lang, 'commandDeadlineRule', {n: COMMAND_ROUNDS});
  let body = '';
  if (key === 'pyrrhic') {
    body = pick(
      `During math/auction or before the turns: challenge a player. They may refuse for ${refuse} coins; that gold goes to you. If they accept: bet 1–5 coins, pick champions, both roll die + Combat. The loser’s character is executed. Success: +${reward} coins. A challenged player who also holds Pyrrhic breaks theirs too if a character in the duel meets their tier.`,
      `答题/拍卖或回合开始前：挑战一名玩家。对方可花 ${refuse} 金币拒绝，金币归你。若接受：下注 1–5 金币，各选冠军，双方掷骰 + 战斗力。输方角色被处决。成功 +${reward} 金币。被挑战方若也持有惨烈，且决斗场上有足够品阶的角色，其敕令一并打破。`,
      `Durante mates/subasta o antes de los turnos: desafía a un jugador. Puede negarse por ${refuse} monedas; el oro es tuyo. Si acepta: apuesta 1–5 monedas, elegid campeones, ambos tiran dado + Combate. El perdedor ejecuta su personaje. Éxito: +${reward} monedas. Si el retado también tiene Pírrica y en el duelo hay rango suficiente, rompe la suya.`,
    );
  } else if (key === 'marriage') {
    const dateRefuse = dateRefuseCostForFrame(frame || 'brown');
    body = pick(
      `Your turn: two revealed characters (one yours) each roll die + Charisma. If yours is higher, they are a couple and are always picked together — couples count as one lot when bidding. They may refuse the invite: you pay them ${dateRefuse} coins (the date still happens). Success: +${reward} coins.`,
      `你的回合：两个已揭示角色（至少一个是你的）各掷骰 + 魅力。你更高则他们在一起，之后必须一起被选；竞拍时一对算同一标的。对方可拒绝约会，你付其 ${dateRefuse} 金币（约会仍进行）。成功 +${reward} 金币。`,
      `Tu turno: dos personajes revelados (uno tuyo) tiran dado + Carisma. Si el tuyo gana, son pareja y siempre se eligen juntos — en subasta cuentan como un lote. Pueden rechazar la cita: les pagas ${dateRefuse} monedas (la cita sigue). Éxito: +${reward} monedas.`,
    );
  } else if (key === 'conquest') {
    const band =
      frame === 'gold'
        ? pick('value 5+', '价值 5+', 'valor 5+')
        : frame === 'blue'
          ? pick('value 4+', '价值 4+', 'valor 4+')
          : frame === 'green'
            ? pick('value 3+', '价值 3+', 'valor 3+')
            : pick('value 1–2', '价值 1–2', 'valor 1–2');
    body = pick(
      `Your turn: attack a district of ${band} (resolved at round end). You may ask an ally (they set their fee; join is automatic if you can pay); the defender may hire help the same way. Both sides roll: die + Combat (+ ally) vs die + Combat (+ hire) + the district’s value + 1 per Military district in the defender’s city. Success: +${reward} coins.`,
      `你的回合：进攻一个${band}的区域（回合结束时结算）。可请盟友（对方自订报酬，付得起则自动加盟）；防守方也可同样请人协防。双方掷骰：骰子 + 战斗力（+ 盟友）对比 骰子 + 战斗力（+ 协防）+ 区域价值 + 防守方每个军事区 +1。成功 +${reward} 金币。`,
      `Tu turno: ataca un distrito de ${band} (se resuelve al fin de ronda). Puedes pedir aliado (él pone precio; se une si puedes pagar); el defensor puede contratar ayuda igual. Ambos tiran: dado + Combate (+ aliado) contra dado + Combate (+ ayuda) + valor del distrito + 1 por distrito militar en la ciudad defensora. Éxito: +${reward} monedas.`,
    );
  } else if (key === 'extravagance') {
    body = pick(
      `Your turn: take coins equal to your characters’ Charisma from the bank and hand them to other players. Success: +${reward} coins.`,
      `你的回合：从银行拿等同于你角色魅力总和的金币，分给其他玩家。成功 +${reward} 金币。`,
      `Tu turno: toma del banco monedas iguales al Carisma total de tus personajes y repártelas a otros. Éxito: +${reward} monedas.`,
    );
  } else {
    const ev = EVENTS[key];
    body = ev ? L(ev.ab, lang) : '';
  }
  return body ? `${body} ${deadline}` : deadline;
}

/** Character ability text; Madness-only command-break notes when `madness` is set. */
function charAbility(key, lang, madness) {
  const c = charOf(key);
  if (!c) return '';
  const base = L(c.ab, lang);
  if (!madness) return base;
  const extra = madnessNote(key, lang);
  return extra ? `${base} ${extra}` : base;
}

const COMMAND_FRAMES = ['brown', 'green', 'blue', 'gold'];

/** Command inspect with a Stone→Gold miniature gallery to preview each tier. */
function CommandInspect({item, lang, onClose}) {
  const ev = EVENTS[item.key];
  const startFrame = item.frame && FRAMES[item.frame] ? item.frame : 'gold';
  const [frame, setFrame] = useState(startFrame);
  useEffect(() => {
    setFrame(item.frame && FRAMES[item.frame] ? item.frame : 'gold');
  }, [item.key, item.frame]);
  if (!ev) return null;
  const dueBadge = item.roundsLeft != null ? item.roundsLeft : item.due != null && item.round != null ? Math.max(0, item.due - item.round + 1) : null;
  const reward = REWARD[frame] != null ? REWARD[frame] : item.reward;
  const rows = [
    [tg(lang, 'inspNeeds'), tg(lang, 'inspNeedsValue', {frame: L(FRAMES[frame], lang)})],
    [tg(lang, 'ability'), tg(lang, ev.stat === 'combat' ? 'combat' : 'charisma')],
  ];
  if (item.letter) rows.push([tg(lang, 'commandOwner'), item.letter]);
  if (reward != null) rows.push([tg(lang, 'inspReward'), `+${reward}`]);
  if (item.done || item.failed) rows.push([tg(lang, 'inspDone'), '']);
  const ability = commandAbility(item.key, frame, lang);
  const leftRounds =
    item.roundsLeft != null
      ? item.roundsLeft
      : item.due != null && item.round != null
        ? Math.max(0, item.due - item.round + 1)
        : COMMAND_ROUNDS;
  const commandWarn =
    !item.failed && !item.done ? tg(lang, 'commandDeadlineWarn', {n: leftRounds}) : null;
  return (
    <div className={styles.inspectScrim} role="dialog" aria-modal="true" aria-label={L(ev, lang)} onClick={onClose}>
      <div className={styles.inspectPanel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.inspectArt}>
          <EventCard ev={{kind: item.key, frame, failed: item.failed}} lang={lang} size={150} dueBadge={frame === startFrame ? dueBadge : null} />
        </div>
        <div className={styles.inspectText}>
          <h3 className={styles.inspectTitle}>{L(ev, lang)}</h3>
          <dl className={styles.inspectMeta}>
            {rows.map(([label, value], i) =>
              !label ? null : (
                <div key={i} className={styles.inspectRow}>
                  <dt>{label}</dt>
                  {value !== '' && <dd>{value}</dd>}
                </div>
              ),
            )}
          </dl>
          {ability && <p className={styles.inspectAbility}>{ability}</p>}
          {commandWarn && frame === startFrame && <p className={styles.inspectCommandWarn}>{commandWarn}</p>}
          <div className={styles.tierGallery}>
            <p className={styles.tierGalleryLabel}>{tg(lang, 'otherTiers')}</p>
            <div className={styles.tierGalleryRow}>
              {COMMAND_FRAMES.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={styles.tierGalleryBtn}
                  data-active={f === frame || undefined}
                  aria-pressed={f === frame}
                  aria-label={L(FRAMES[f], lang)}
                  onClick={() => setFrame(f)}>
                  <EventCard ev={{kind: item.key, frame: f}} lang={lang} size={44} />
                </button>
              ))}
            </div>
          </div>
          <div className={styles.inspectActions}>
            {item.action && frame === startFrame && (
              <button
                type="button"
                className="button button--primary"
                disabled={item.action.disabled}
                onClick={() => {
                  item.action.onClick();
                  onClose();
                }}>
                {item.action.label}
              </button>
            )}
            <button type="button" className="button button--secondary" onClick={onClose}>
              {tg(lang, 'closePreview')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Full-card peek: large art + side text. Optional `action` runs a pick/build/keep. */
function CardInspect({item, lang, onClose}) {
  if (!item) return null;
  if (item.kind === 'event') return <CommandInspect item={item} lang={lang} onClose={onClose} />;
  let art = null;
  let title = '';
  let rows = [];
  let ability = '';
  let madnessExtra = null;
  if (item.kind === 'char') {
    const c = charOf(item.key);
    if (!c) return null;
    const spouses = (Array.isArray(item.married) ? item.married : item.married ? [item.married] : []).filter((k) => charOf(k));
    art = <CharCard k={item.key} lang={lang} size={168} stats={Boolean(item.madness)} />;
    title = charName(item.key, lang);
    rows = [
      [tg(lang, 'number'), c.n == null ? '–' : String(c.n)],
      [tg(lang, 'frame'), L(FRAMES[c.frame], lang)],
    ];
    // Combat and charisma are only shown in Sultan's Madness.
    if (item.madness) {
      rows.push([tg(lang, 'combat'), String(c.combat)], [tg(lang, 'charisma'), String(c.charisma + (item.chaBonus || 0))]);
    }
    spouses.forEach((sk) => {
      rows.push([
        tg(lang, 'inspMarried'),
        <span className={styles.inspectSpouse}>
          <CharCard k={sk} lang={lang} size={36} />
          <span>{charName(sk, lang)}</span>
        </span>,
      ]);
    });
    ability = L(c.ab, lang);
    // Sultan's Madness extras only when this game (or help context) is Madness/Says.
    if (item.madness) madnessExtra = madnessNote(item.key, lang);
  } else if (item.kind === 'district') {
    const d = DISTRICT[item.key];
    if (!d) return null;
    art = <DistrictCard k={item.key} lang={lang} size={150} invest={item.invest || 0} />;
    title = L(d, lang);
    rows = [
      [tg(lang, 'type'), L(TYPES[d.type], lang)],
      [tg(lang, 'cost'), String(d.cost)],
    ];
    if (item.invest > 0) rows.push([tg(lang, 'value', {n: d.cost + item.invest}), '']);
    if (item.letter) rows.push([tg(lang, 'inspOwner'), item.letter]);
    ability = d.note ? L(d.note, lang) : '';
  } else {
    return null;
  }
  return (
    <div className={styles.inspectScrim} role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className={styles.inspectPanel} onClick={(e) => e.stopPropagation()}>
        {item.gold != null && (
          <div className={styles.inspectGold} aria-label={tg(lang, 'gold', {n: item.gold})}>
            <CoinStack n={item.gold} size="sm" />
            <span className={styles.inspectGoldCount}>{item.gold}</span>
          </div>
        )}
        <div className={styles.inspectArt}>{art}</div>
        <div className={styles.inspectText}>
          <h3 className={styles.inspectTitle}>{title}</h3>
          <dl className={styles.inspectMeta}>
            {rows.map(([label, value], i) =>
              !label ? null : (
                <div key={i} className={styles.inspectRow}>
                  <dt>{label}</dt>
                  {value !== '' && <dd>{value}</dd>}
                </div>
              ),
            )}
          </dl>
          {ability && <p className={styles.inspectAbility}>{ability}</p>}
          {madnessExtra && (
            <div className={styles.inspectMadness}>
              <p className={styles.inspectMadnessLabel}>{tg(lang, 'inspMadness')}</p>
              <p className={styles.inspectMadnessBody}>{madnessExtra}</p>
            </div>
          )}
          <div className={styles.inspectActions}>
            {item.action && (
              <button
                type="button"
                className="button button--primary"
                disabled={item.action.disabled}
                onClick={() => {
                  item.action.onClick();
                  onClose();
                }}>
                {item.action.label}
              </button>
            )}
            <button type="button" className="button button--secondary" onClick={onClose}>
              {tg(lang, 'closePreview')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** District / character / event label for a log `card` field. */
function logCardLabel(key, lang) {
  if (!key) return '';
  if (DISTRICT[key]) return L(DISTRICT[key], lang);
  if (EVENTS[key]) return L(EVENTS[key], lang);
  if (charOf(key)) return charName(key, lang);
  return String(key);
}

function logWho(s, g, id) {
  if (!id) return '?';
  const letter = letterOf(s, id);
  const p = g.players && g.players[id];
  return p && p.name ? `${letter} · ${p.name}` : letter;
}

/** One public log line, localized. */
function formatLogLine(entry, s, g, lang) {
  if (!entry || !entry.kind) return '';
  const key = `log_${entry.kind}`;
  const vars = {
    x: logCardLabel(entry.card, lang),
    y: entry.other ? logCardLabel(entry.other, lang) : logCardLabel(entry.card2, lang),
    who: logWho(s, g, entry.target),
    n: entry.n != null ? entry.n : entry.number != null ? entry.number : '',
    ok: entry.right == null ? '' : tg(lang, entry.right ? 'right' : 'wrong'),
    number: entry.number != null ? entry.number : '',
    score: entry.score != null ? entry.score : '',
  };
  const line = tg(lang, key, vars);
  return line === key ? entry.kind : line;
}

function playerHistoryLines(s, g, id, lang) {
  return (s.log || [])
    .filter((e) => e && (e.actor === id || e.target === id))
    .map((e) => formatLogLine(e, s, g, lang))
    .filter(Boolean);
}

/** Host peek: seat letter → name, avatar, and this player's public history. */
function PlayerHistory({item, lang, onClose}) {
  if (!item) return null;
  const title = `${item.letter} · ${item.name || '?'}`;
  const lines = item.lines || [];
  return (
    <div className={styles.inspectScrim} role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className={`${styles.inspectPanel} ${styles.playerHistoryPanel}`} onClick={(e) => e.stopPropagation()}>
        <div className={styles.playerHistoryHead}>
          <Avatar avatar={item.avatar} color={item.color} size="lg" />
          <div>
            <p className={styles.playerHistoryLetter}>{item.letter}</p>
            <h3 className={styles.inspectTitle}>{item.name || '?'}</h3>
          </div>
        </div>
        <h4 className={styles.playerHistoryLabel}>{tg(lang, 'playerHistory')}</h4>
        {lines.length ? (
          <table className={styles.playerHistoryTable}>
            <thead>
              <tr>
                <th scope="col">{tg(lang, 'historyN')}</th>
                <th scope="col">{tg(lang, 'historyEvent')}</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line, i) => (
                <tr key={`${i}-${line}`}>
                  <td>{i + 1}</td>
                  <td>{line}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className={styles.playerHistoryEmpty}>{tg(lang, 'playerHistoryEmpty')}</p>
        )}
        <div className={styles.inspectActions}>
          <button type="button" className="button button--secondary" onClick={onClose}>
            {tg(lang, 'closePreview')}
          </button>
        </div>
      </div>
    </div>
  );
}

const coin = <Sprite path="sultan/token-coin.webp" label="" tint="#d9a520" shape="token" size="18px" />;
const crown = <Sprite path="sultan/token-crown.webp" label="" tint="#d9a520" shape="icon" size="22px" />;

/** Games saved by the old 8-role edition can't continue: ask for a new game. */
/** Every card, token and building image, warmed in the background from the lobby on (see core/preload.js). */
const PRELOAD = [
  'sultan/token-coin.webp',
  'sultan/token-crown.webp',
  ...Object.values(CHARS).map((c) => c.art),
  ...Object.values(DISTRICT).map((d) => d.art),
  ...Object.values(EVENT_ART).flatMap((art) => Object.keys(FRAMES).map((f) => `sultan/${art}-${f}.webp`)),
  ...[EMPTY_TILE, BUILT_TILE, ROAD_TILE].map((t) => isoTile(t)),
  ...Object.keys(DISTRICT).map(isoDistrict),
];

/** Moves the phone draws at once, before the host confirms them (see localView). */
const LOCAL_ACTIONS = new Set(['quiz', 'bid', 'draft', 'gold', 'build', 'end', 'plan']);

/** Hand flags as the host would set them, after a local gold / build. */
function localHand(v) {
  const cityKeys = new Set(v.city.map((c) => c.key));
  const t = v.turn;
  const handAll = (v.handAll || v.hand).map((c) => {
    const cost = DISTRICT[c.key] ? DISTRICT[c.key].cost : Infinity;
    return {...c, inCity: cityKeys.has(c.key), ok: Boolean(t) && t.step === 'main' && t.buildLeft > 0 && cost <= v.gold && !cityKeys.has(c.key)};
  });
  v.handAll = handAll;
  v.hand = handAll.filter((c) => !c.inCity);
}

/**
 * Offline-first: draw the moves that are still on their way to the host on
 * top of its last view, so a phone on weak Wi-Fi checks its math, bids,
 * picks, takes gold and builds at once. The host's next view replaces all of
 * this; a move the host refused simply disappears.
 */
export function localView(view, pending) {
  if (!pending || !pending.length || !view || view.kind === 'over' || view.legacy) return view;
  const v = {...view};
  for (const m of pending) {
    if (!m || !LOCAL_ACTIONS.has(m.action) || (m.round != null && m.round !== v.round)) continue;
    const onTurn = v.kind === 'turn' && v.turn && v.turn.card === m.card;
    switch (m.action) {
      case 'quiz': {
        const i = Number(m.index);
        const q = v.phase === 'auction' && v.quiz && v.quiz[i];
        if (!q || q.state) break;
        const ok = checkAnswer({pool: q.pool, a: q.a}, m.value);
        v.quiz = v.quiz.map((x, n) => (n === i ? {...x, given: m.value == null ? '' : String(m.value), state: ok ? 'ok' : 'wrong'} : x));
        // Every second right answer is a coin straight into the treasure (bids are paid from it).
        if (ok) {
          v.quizSpare = (v.quizSpare || 0) + 1;
          if (v.quizSpare >= QUIZ_PER_COIN) {
            v.quizSpare = 0;
            v.earned = (v.earned || 0) + 1;
            v.gold = (v.gold || 0) + 1;
          }
        }
        // Last problem done: the bid screen opens on the phone right away.
        if (v.kind === 'quiz' && v.quiz.every((x) => x.state) && v.lots && !v.out) {
          v.kind = 'bid';
          v.bid = {cap: Math.max(0, v.gold || 0), math: true, placed: null, lots: v.lots};
        }
        break;
      }
      case 'bid': {
        if (v.kind !== 'bid' || !v.bid) break;
        const placed = Object.fromEntries(Object.entries(m.bids || {}).filter(([, n]) => Math.floor(Number(n) || 0) > 0));
        v.bid = {...v.bid, placed};
        break;
      }
      case 'draft': {
        const c = v.kind === 'draft' && (v.available || []).find((x) => x.key === m.card && x.ok);
        if (!c) break;
        v.available = v.available.filter((x) => x.key !== m.card);
        v.mine = [...v.mine, {key: m.card, married: c.married || null}].sort((a, b) => byCharNum(a.key, b.key));
        v.picksLeft = (v.picksLeft || 1) - 1;
        if (v.picksLeft <= 0) v.kind = 'wait';
        break;
      }
      case 'gold': {
        if (!onTurn || v.turn.step !== 'income') break;
        v.gold += 2;
        v.turn = {...v.turn, step: 'main'};
        localHand(v);
        break;
      }
      case 'build': {
        if (!onTurn || v.turn.step !== 'main' || v.turn.buildLeft < 1) break;
        const c = (v.handAll || v.hand).find((x) => x.uid === m.uid);
        const d = c && DISTRICT[c.key];
        if (!d || d.cost > v.gold || v.city.some((x) => x.key === c.key)) break;
        v.gold -= d.cost;
        v.handAll = (v.handAll || v.hand).filter((x) => x.uid !== m.uid);
        v.city = [...v.city, {uid: m.uid, key: c.key, invest: 0, pending: true}];
        v.turn = {...v.turn, buildLeft: v.turn.buildLeft - 1};
        localHand(v);
        break;
      }
      case 'plan': {
        v.plan = m.plan ? {income: m.plan.income || null, builds: m.plan.builds || [], end: Boolean(m.plan.end), round: v.round} : null;
        break;
      }
      case 'end': {
        // The Twins' first "end" starts their second turn: let the host say so.
        if (!onTurn || v.turn.step !== 'main' || v.turn.twinsFirst || v.turn.waiting) break;
        v.kind = 'wait';
        v.turn = null;
        break;
      }
      default:
        break;
    }
  }
  return v;
}

const LEGACY_VIEW = {kind: 'wait', task: 'legacy', mine: [], hand: [], city: [], events: [], players: [], round: 0, goal: 7, gold: 0, legacy: true};

// ------------------------------------------------------------------ module

const sultan = {
  id: 'sultan',
  logo: 'sultan/char-04-king.webp',
  title: {en: 'City of the Sultan', zh: '苏丹之城', es: 'Ciudad del Sultán'},
  blurb: {
    en: 'Bloodshed, dates, and conquest — just tools of the trade.',
    zh: '血腥、约会与征服，它们只是交易的工具。',
    es: 'Sangre, citas y conquistas… solo herramientas del oficio.',
  },
  /** Short, colour-coded steps for the mode being played (from the room's settings). */
  howTo(lang, st = {}) {
    const zh = lang === 'zh';
    const es = lang === 'es';
    const pick = (en, zht, est) => (es ? est : zh ? zht : en);
    const madness = st.mode === 'madness' || st.mode === 'says';
    const commands = madness || st.events === 'on';
    const goal = [6, 7, 8, 9, 16].includes(st.goal) ? String(st.goal) : '7';
    const steps = [];
    if (madness) {
      steps.push(
        pick(
          "Co-op [command|Sultan's Madness]: break every [command|command] together. Miss one → [bad|everyone loses].",
          '合作「[command|苏丹狂令]」：一起打破所有[command|敕令]。任何一张超时 → [bad|全员失败]。',
          'Coop [command|Locura del Sultán]: romped todos los [command|mandatos] juntos. Si falláis uno → [bad|todos perdéis].',
        ),
      );
    } else {
      steps.push(
        pick(
          `Goal: the best [district|city]. When one reaches [district|${goal} districts], that round ends the game.`,
          `目标：最好的[district|城市]。有人建满 [district|${goal} 个区域]，该轮结束后游戏结束。`,
          `Meta: la mejor [district|ciudad]. Cuando alguien llega a [district|${goal} distritos], esa ronda termina la partida.`,
        ),
      );
    }
    if (st.select === 'auction' && st.math !== 'off') {
      steps.push(
        pick(
          'Each round: math earns [coin|1 coin] per 2 right answers, then secret bids — up to all your [coin|gold] — on [char|your characters] (4 at first, +2 each round). Highest wins; [crown|crown] breaks ties. Only winners pay. No win → leftover or [char|Citizen].',
          '每轮答题，每对 2 题得 [coin|1 金币]，再暗拍[char|你的角色]（开局 4 个，每轮 +2）——最多可用身上全部 [coin|金币]。最高得，平局 [crown|王冠]优先。只有赢家付钱。没拍到 → 剩余角色或[char|平民]。',
          'Cada ronda: mates dan [coin|1 moneda] por cada 2 aciertos, luego pujas secretas — hasta todo tu [coin|oro] — por [char|tus personajes] (4 al inicio, +2 por ronda). Gana la mayor; la [crown|corona] desempata. Solo pagan los ganadores. Sin victoria → sobrante o [char|Ciudadano].',
        ),
      );
    } else if (st.select === 'auction') {
      steps.push(
        pick(
          'Each round: bid any of your [coin|coins] on [char|your characters] (4 at first, +2 each round). Highest wins; [crown|crown] breaks ties. No win → leftover or [char|Citizen].',
          '每轮用自己的 [coin|金币]任意暗拍[char|你的角色]（开局 4 个，每轮 +2）。最高得，平局 [crown|王冠]优先。没拍到 → 剩余角色或[char|平民]。',
          'Cada ronda: puja con tus [coin|monedas] (cualquier cantidad) por [char|tus personajes] (4 al inicio, +2 por ronda). Gana la mayor; la [crown|corona] desempata. Sin victoria → sobrante o [char|Ciudadano].',
        ),
      );
    } else {
      steps.push(
        pick(
          'Each round, secretly pick [char|1 character]. [crown|Crown] picks first.',
          '每轮秘密挑选 [char|1 个角色]。[crown|王冠]先选。',
          'Cada ronda, elige en secreto [char|1 personaje]. La [crown|corona] elige primero.',
        ),
      );
    }
    steps.push(
      pick(
        '[char|Characters] are called [char|0 → 13]. Your turn: take [coin|2 coins] or draw 2 keep 1 → use the ability → [district|build].',
        '按号码 [char|0 → 13] 传召角色。你的回合：拿 [coin|2 金币]或抽 2 留 1 → 用能力 → [district|建造]。',
        'Llaman a los [char|personajes] del [char|0 al 13]. Tu turno: [coin|2 monedas] o roba 2 y quédate con 1 → habilidad → [district|construir].',
      ),
    );
    if (st.goal === 16) {
      steps.push(
        pick(
          'City size 16: duplicate [district|districts] are allowed (same name more than once).',
          '城市规模 16：允许建造重复的[district|区域]（同名可多张）。',
          'Ciudad de 16: se permiten [district|distritos] repetidos (mismo nombre más de una vez).',
        ),
      );
    } else {
      steps.push(
        pick(
          'No two identical [district|districts] in one city.',
          '同一城市不能有两个相同的[district|区域]。',
          'No puede haber dos [district|distritos] iguales en una ciudad.',
        ),
      );
    }
    if (commands) {
      steps.push(
        pick(
          'Every [command|4 rounds] the Sultan deals a secret [command|command]: start it with a [char|character] of its tier or higher, Stone < Bronze < Silver < Gold. Success → [coin|4 / 8 / 12 / 16 coins]. Broken commands never return to the pool.',
          '苏丹每 [command|4 轮]发一次秘密[command|敕令]：用同阶或更高的[char|角色]发起，石 < 铜 < 银 < 金。成功 → [coin|4 / 8 / 12 / 16 金币]。已打破的敕令永不回池。',
          'Cada [command|4 rondas] el Sultán reparte un [command|mandato] secreto: inícialo con un [char|personaje] de ese rango o superior, Piedra < Bronce < Plata < Oro. Éxito → [coin|4 / 8 / 12 / 16 monedas]. Los mandatos rotos no vuelven al mazo.',
        ),
      );
      steps.push(
        pick(
          'Pulled into someone else’s [command|duel] or [command|date]: if any [char|character] in play meets your colour tier, your matching command succeeds too.',
          '被拉进别人的[command|决斗]或[command|约会]时：若场上任一[char|角色]达到你的色阶，你的同种敕令也算完成。',
          'Si te arrastran a un [command|duelo] o [command|cita]: si algún [char|personaje] en juego alcanza tu rango de color, tu mandato del mismo tipo también se cumple.',
        ),
      );
      steps.push(
        madness
          ? pick(
              '[command|4 rounds] to finish each card; one [command|redraw] per game. Empty the pool → [good|you win].',
              '每张须在 [command|4 轮]内完成；每局可[command|换牌]一次。敕令池清空 → [good|胜利]。',
              '[command|4 rondas] para cada carta; un [command|cambio de carta] por partida. Vacía el mazo → [good|ganáis].',
            )
          : pick(
              '[command|4 rounds] to finish it; one [command|redraw] per game. Miss it → [bad|you are executed].',
              '须在 [command|4 轮]内完成；每局可[command|换牌]一次。超时 → [bad|你被处决]。',
              '[command|4 rondas] para cumplirlo; un [command|cambio de carta] por partida. Si fallas → [bad|te ejecutan].',
            ),
      );
    }
    if (madness) steps.push(pick('Top scorer is [crown|MVP].', '得分最高者为 [crown|最佳玩家]。', 'Quien más puntúe es el [crown|MVP].'));
    else {
      steps.push(
        pick(
          'Score: [district|district values], +3 for all 5 types, +4 first to finish, +2 other finishers, plus Unique bonuses.',
          '得分：[district|区域价值]，五种类型齐全 +3，最先完成 +4，其他完成者 +2，加独特区域奖励。',
          'Puntos: [district|valor de distritos], +3 por los 5 tipos, +4 al primero en terminar, +2 a otros que terminen, más bonos Únicos.',
        ),
      );
    }
    return steps.map(richText);
  },
  howFilm: HowToFilm,
  HelpTop: SultanHelpTop,

  /** Phone help grid reuses in-game card inspect when a reference row has `detail`. */
  CardDetail: CardInspect,
  reference(lang, st = {}, view = null) {
    const group = (en, zh, es) => L({en, zh, es}, lang);
    const madness =
      st.mode === 'madness' || st.mode === 'says' || Boolean(view && view.madness);
    const chars = Object.keys(CHARS)
      .slice()
      .sort(byCharNum)
      .map((k) => ({
        key: k,
        group: group('Characters', '角色', 'Personajes'),
        emoji: <CharCard k={k} lang={lang} size={29} />,
        portrait: true,
        title: charName(k, lang),
        tag: madness ? statLine(CHARS[k], lang) : null,
        text: {
          en: charAbility(k, 'en', madness),
          zh: charAbility(k, 'zh', madness),
          es: charAbility(k, 'es', madness),
        },
        detail: {kind: 'char', key: k, madness},
      }));
    const events = Object.keys(EVENTS).map((k) => ({
      key: `event-${k}`,
      group: group('Stat events', '属性事件', 'Eventos de estadísticas'),
      emoji: <EventCard ev={{kind: k, frame: 'gold'}} lang={lang} size={29} />,
      portrait: true,
      title: L(EVENTS[k], lang),
      text: {
        en: commandAbility(k, 'gold', 'en'),
        zh: commandAbility(k, 'gold', 'zh'),
        es: commandAbility(k, 'gold', 'es'),
      },
      detail: {kind: 'event', key: k, frame: 'gold', reward: REWARD.gold},
    }));
    const uniques = Object.values(DISTRICT)
      .filter((d) => d.note)
      .map((d) => ({
        key: `district-${d.key}`,
        group: group('Unique districts', '独特区域', 'Distritos únicos'),
        emoji: <DistrictCard k={d.key} lang={lang} size={29} />,
        portrait: true,
        title: `${L(d, lang)} · ${d.cost}`,
        text: d.note,
        detail: {kind: 'district', key: d.key},
      }));
    const commandsOn = !st || st.mode === 'madness' || st.mode === 'says' || st.events === 'on' || st.events === undefined;
    return [...chars, ...(commandsOn ? events : []), ...uniques];
  },
  inspiredBy: 'Citadels',
  players: {min: 2, max: 64},
  minutes: 40,
  coverTint: '#f4a62a',
  themeClass: shell.themeSultan,
  voiceLines: VOICE,
  defaultSettings: {pool: 'auto', picks: 'auto', events: 'off', marriage: true, conquest: true, pyrrhic: true, extravagance: true, heteroDates: true, goal: 'auto', turnSeconds: 45, select: 'auction', math: 'on', mathPools: ['basic'], civil: 'on', mode: 'classic'},

  setup(g, seats, ctx) {
    return setupSultan(seats, ctx, g.settings || {});
  },

  SettingsView({settings, set, lang, playerCount: n = 0}) {
    // Rooms saved before a setting existed have no value for it: show its default as chosen.
    const current = (key) => (settings[key] !== undefined ? settings[key] : sultan.defaultSettings[key]);
    const radio = (key, value, label) => (
      <button key={String(value)} type="button" role="radio" aria-checked={current(key) === value} className="button button--sm button--secondary" onClick={() => set({[key]: value})}>
        {label}
      </button>
    );
    const toggle = (key) => (
      <button key={key} type="button" role="checkbox" aria-checked={settings[key] !== false} className="button button--sm button--secondary" onClick={() => set({[key]: settings[key] === false})}>
        {L(EVENTS[key], lang)}
      </button>
    );
    const st = n >= 2 ? settingsOf(n, settings) : null;
    return (
      <>
        <div className={shell.buttonRow}>
          <span>{tg(lang, 's_pool')}</span>
          {radio('pool', 'auto', tg(lang, 's_auto'))}
          {radio('pool', 'classic', tg(lang, 's_classic'))}
          {radio('pool', 'all', tg(lang, 's_all'))}
        </div>
        <div className={shell.buttonRow}>
          <span>{tg(lang, 's_select')}</span>
          {radio('select', 'pick', tg(lang, 's_pickTurns'))}
          {radio('select', 'auction', tg(lang, 's_auction'))}
        </div>
        {current('select') === 'auction' && (
          <div className={shell.buttonRow}>
            <span>{tg(lang, 's_math')}</span>
            {radio('math', 'on', tg(lang, 's_on'))}
            {radio('math', 'off', tg(lang, 's_off'))}
          </div>
        )}
        {current('select') === 'auction' && current('math') !== 'off' && (
          <div className={shell.buttonRow}>
            <span>{tg(lang, 's_mathPools')}</span>
            <PoolPicker value={settings.mathPools || sultan.defaultSettings.mathPools} onChange={(mathPools) => set({mathPools})} lang={lang} />
          </div>
        )}
        <div className={shell.buttonRow}>
          <span>{tg(lang, 's_civil')}</span>
          {radio('civil', 'on', tg(lang, 's_on'))}
          {radio('civil', 'off', tg(lang, 's_off'))}
        </div>
        {current('civil') !== 'off' && <p className={shell.muted}>{tg(lang, 's_civilHint')}</p>}
        <div className={shell.buttonRow}>
          <span>{tg(lang, 's_picks')}</span>
          {radio('picks', 'auto', tg(lang, 's_auto'))}
          {radio('picks', 1, '1')}
          {radio('picks', 2, '2')}
        </div>
        <div className={shell.buttonRow}>
          <span>{tg(lang, 's_mode')}</span>
          {radio('mode', 'classic', tg(lang, 's_classicMode'))}
          {radio('mode', 'madness', tg(lang, 's_says'))}
        </div>
        {(current('mode') === 'madness' || current('mode') === 'says') && <p className={shell.muted}>{tg(lang, 'saysNote')}</p>}
        {current('mode') !== 'madness' && current('mode') !== 'says' && (
          <div className={shell.buttonRow}>
            <span>{tg(lang, 's_events')}</span>
            {radio('events', 'off', tg(lang, 's_off'))}
            {radio('events', 'on', tg(lang, 's_on'))}
          </div>
        )}
        {(settings.events === 'on' || current('mode') === 'madness' || current('mode') === 'says') && <div className={shell.buttonRow}>{Object.keys(EVENTS).map(toggle)}</div>}
        {(settings.events === 'on' || current('mode') === 'madness' || current('mode') === 'says') && (settings.marriage !== false) && (
          <div className={shell.buttonRow}>
            <span>{tg(lang, 's_heteroDates')}</span>
            {radio('heteroDates', true, tg(lang, 's_heteroOnly'))}
            {radio('heteroDates', false, tg(lang, 's_anyPair'))}
          </div>
        )}
        <div className={shell.buttonRow}>
          <span>{tg(lang, 's_goal')}</span>
          {radio('goal', 'auto', tg(lang, 's_auto'))}
          {[6, 7, 8, 9].map((v) => radio('goal', v, String(v)))}
          {radio('goal', 16, '16')}
        </div>
        <div className={shell.buttonRow}>
          <span>{tg(lang, 's_timer')}</span>
          {[30, 45, 60, 90, 120].map((v) => radio('turnSeconds', v, tg(lang, 'sec', {n: v})))}
        </div>
        {st && <p className={shell.muted}>{tg(lang, 'poolLine', {n, chars: Math.max(basePool(n, st.pool, st.picks).length, n * st.picks + 2), picks: st.picks})}</p>}
      </>
    );
  },

  input(s, g, id, msg, ctx) {
    const ok = this.move(s, g, id, msg, ctx);
    if (ok !== false) pinDiceClock(s);
    return ok;
  },

  move(s, g, id, msg, ctx) {
    // A move queued offline in an earlier round must not land in this one.
    if (msg.round != null && msg.round !== s.round) return false;
    switch (msg.action) {
      case 'draft':
        return draftPick(s, ctx, id, msg.card);
      case 'quiz':
        return answerQuiz(s, ctx, id, Number(msg.index), msg.value);
      case 'practice':
        if (msg.start) return startPractice(s, ctx, id);
        return answerPractice(s, ctx, id, msg.value);
      case 'civil':
        if (msg.start) return startCivilExam(s, ctx, id);
        return answerCivilExam(s, ctx, id, msg.value);
      case 'bid':
        return placeBids(s, ctx, id, msg.bids);
      case 'redraw':
        return redrawCommand(s, ctx, id);
      case 'challenge':
        return challenge(s, ctx, id, msg.target);
      case 'answer':
        return answer(s, ctx, id, msg);
      case 'launchDice':
        return launchDice(s, ctx, id);
      case 'plan':
        return setPlan(s, id, msg.plan);
      default: {
        const ok = turnAction(s, ctx, id, msg);
        // The weak Wi-Fi planner is offered once the autopilot had to play a turn for this seat.
        if (ok && msg.auto) s.autoPlayed = {...(s.autoPlayed || {}), [id]: s.round};
        return ok;
      }
    }
  },

  hostInput(s, g, msg) {
    if (msg.action === 'kick') return kickSeat(s, msg.playerId);
    return false;
  },

  tick(s, g, ctx) {
    return Boolean(timeout(s, ctx));
  },

  bot(s, g, id, ctx) {
    if (ctx && ctx.autopilot) {
      const move = autopilotMove(s, id, ctx.rng);
      return move ? {...move, auto: true} : move;
    }
    return botMove(s, id, ctx.rng);
  },

  /** Bots move fast: no one waits on them. */
  botStepMs: 450,

  /** Decoded ahead of time on the host and on phones. */
  sfxFiles: SFX_FILES,

  /** Host sounds (phones play those in `phoneCues`): each called character's own sound (a tap if it has none), dice, and a thud when something lands. */
  cueSfx(id, vars = {}) {
    if (/^call_/.test(id)) {
      const cards = vars.cards || [];
      // A lone Bandit alternates between the two bandit sounds, round by round.
      const lone = cards.length === 1 && /^bandit/.test(cards[0]);
      const own = lone ? [CHAR_SFX[vars.round % 2 ? 'banditA' : 'banditB']] : [...new Set(cards.map(charSfx).filter(Boolean))];
      return own.length ? own : 'tap';
    }
    if (CUE_SFX[id]) return CUE_SFX[id];
    if (/^(winner|last_round|says_win)$/.test(id)) return 'win';
    if (id === 'twins_again') return CHAR_SFX.twins;
    if (/^build_|married|duel_end|says_lose|player_out/.test(id)) return 'place';
    return null;
  },

  /** Phone sounds: a varied nudge when it's time for math (or to pick / duel), a dry tap when someone asks you something. On your turn your character's own sound plays, so only buzz. */
  phoneSfx(view, prev) {
    const mine = (v) => ['turn', 'draft', 'quiz', 'pyrrhic'].includes(v.kind);
    if (mine(view) && (!mine(prev) || (view.turn && prev.turn && view.turn.card !== prev.turn.card))) return view.kind === 'turn' ? 'buzz' : 'nudge';
    if (view.kind === 'prompt' && prev.kind !== 'prompt') return 'tap';
    return null;
  },

  /** A phone that joins mid-game gets a seat (see joinLate in rules.js). */
  lateJoin(s, g, id, ctx) {
    return joinLate(s, ctx, id);
  },

  /** The phone view plus `urgent` (this phone must act now), which drives the banner and buzz. */
  view(s, g, id, ctx) {
    const v = this.baseView(s, g, id, ctx);
    return {...v, cues: s.st ? phoneCues(s, id) : [], cueSeq: s.cueSeq || 0, urgent: ['draft', 'quiz', 'turn', 'prompt', 'pyrrhic', 'dice'].includes(v.kind) || (v.kind === 'bid' && !v.bid.placed)};
  },

  baseView(s, g, id) {
    if (!s.st) return LEGACY_VIEW;
    const name = (p) => (g.players[p] ? g.players[p].name : '?');
    const players = s.seats.map((p) => ({
      id: p,
      name: name(p),
      avatar: g.players[p] && g.players[p].avatar,
      color: g.players[p] && g.players[p].color,
      letter: letterOf(s, p),
      gold: s.gold[p],
      hand: s.hand[p].length,
      city: s.city[p].map((u) => ({uid: u, key: s.cards[u], value: valueOf(s, u)})),
      shown: s.hold[p].filter((k) => s.revealed[k]),
      agents: ((s.agents && s.agents[p]) || []).map((a) => a.key),
    }));
    // Combat / charisma badges only show in Sultan's Madness.
    const statsOn = s.st.mode === 'madness' || s.st.mode === 'says';
    const t = s.turn;
    // Same number, two of yours (e.g. two Citizens): play one, then the next — shared clock.
    const myActingCards = s.phase === 'call' && t ? t.cards.filter((k) => acting(s, id, k)) : [];
    const myTurnCard = myActingCards[0] || null;
    let kind = 'wait';
    if (s.over) kind = 'over';
    else if (diceHasPlayer(s.dice, id)) kind = 'dice';
    // Date / ally invites stay as a banner on your turn so you can still build.
    // Shield / raise / champion still take the whole phone (must answer first).
    else if (s.prompt && s.prompt.to === id && !((s.prompt.kind === 'date' || s.prompt.kind === 'ally') && myTurnCard)) kind = 'prompt';
    else if (s.phase === 'draft' && picksLeft(s, id) > 0) kind = 'draft';
    else if (s.phase === 'auction' && quizLeft(s, id) > 0) kind = 'quiz';
    else if (canBid(s, id)) kind = 'bid';
    else if (s.phase === 'pyrrhic' && !duelBusy(s) && canUseEvent(s, id, commandFor(s, id, 'pyrrhic'))) kind = 'pyrrhic';
    // Same-number seats act in parallel: keep the turn UI even if another
    // seat's dice/prompt is up (rollers / prompt targets matched above).
    else if (myTurnCard) kind = 'turn';
    const v = {
      task: `${kind}-${s.round}-${s.phase}-${s.calling}-${myTurnCard || ''}-${myTurnCard ? t.step[myTurnCard] : ''}-${s.prompt ? s.prompt.kind : ''}-${s.dice ? `${s.dice.kind}-${s.dice.revealed}` : ''}-${softReady(s, id) ? 'soft' : ''}`,
      kind,
      phase: s.phase,
      round: s.round,
      goal: s.st.goal,
      statsOn,
      madness: s.st.mode === 'madness' || s.st.mode === 'says',
      gold: s.gold[id],
      goldGain: (s.turnGain && s.turnGain[id]) || 0,
      crown: s.crown === id,
      lastRound: s.lastRound,
      calling: s.phase === 'call' && t ? t.num : null,
      mine: [...s.hold[id]].sort(byCharNum).map((k) => ({
        key: k,
        married: partnersOf(s, k),
        chaBonus: Math.max(0, charismaOf(s, k) - ((charOf(k) && charOf(k).charisma) || 0)),
      })),
      // Hand strip hides districts you already built (same name) so city vs hand is clear.
      // handAll keeps every card for Laboratory / Mage discard.
      ...(() => {
        const cityKeys = new Set(s.city[id].map((u) => s.cards[u]));
        const allowDup = s.st.goal === 16;
        const handAll = s.hand[id].map((u) => ({
          uid: u,
          key: s.cards[u],
          ok: Boolean(myTurnCard) && canBuild(s, id, myTurnCard, u),
          inCity: cityKeys.has(s.cards[u]),
        }));
        // Goal 16 allows duplicates, so keep same-name cards visible to build again.
        return {hand: allowDup ? handAll : handAll.filter((c) => !c.inCity), handAll};
      })(),
      city: s.city[id].map((u) => ({uid: u, key: s.cards[u], invest: s.invest[u] || 0})),
      // Commands are secret: a phone only ever sees its own card (including a failed one after timeout).
      events: (() => {
        const raw = s.commands && s.commands[id];
        if (!raw || (raw.done && !raw.failed)) return [];
        const live = commandFor(s, id);
        const onCommand = Boolean(live) && canUseEvent(s, id, live);
        // Pulse "can" on your turn, or after your turns while soft window is open.
        const can = onCommand && (Boolean(myTurnCard) || softReady(s, id)) && !s.prompt;
        return [{...raw, can, roundsLeft: Math.max(0, raw.due - s.round + 1)}];
      })(),
      canRedraw: Boolean(commandFor(s, id)) && !(s.redraws && s.redraws[id]) && !isOut(s, id),
      out: isOut(s, id),
      players,
      me: id,
      letter: letterOf(s, id),
      turnDone: s.phase === 'call' && s.hold[id].length > 0 && s.hold[id].every((k) => charOf(k).n == null || charOf(k).n < (s.calling || 0) || (t && t.done[k])),
      score: s.scores ? s.scores[id] : null,
      scoreCard: s.scoreCards ? s.scoreCards[id] : null,
      winner: s.winner || null,
      says: s.says && s.says.result ? s.says.result : null,
      waitFor: s.prompt ? name(s.prompt.to) : null,
      // Queued turn orders (weak Wi-Fi): shown and editable while waiting to be called.
      plan: planOf(s, id),
      canPlan: !s.over && !isOut(s, id) && s.hold[id].length > 0 && !(s.phase === 'call' && s.turn && s.turn.cards.some((k) => acting(s, id, k))),
      autoPlayed: Boolean(s.autoPlayed && s.autoPlayed[id]),
      mathStats: s.over ? (s.mathStats && s.mathStats[id]) || {ok: 0, wrong: 0, rounds: {}, src: {}, history: []} : null,
    };
    // Soft panel: princess reserve + commands after your characters finish.
    if (softReady(s, id)) {
      const conquestCmd = commandFor(s, id, 'conquest');
      const foes = s.seats
        .filter((p) => p !== id)
        .map((p) => ({
          id: p,
          name: name(p),
          letter: letterOf(s, p),
          color: (g.players[p] && g.players[p].color) || '#2a1630',
          city: s.city[p].map((u) => {
            const value = valueOf(s, u);
            return {
              uid: u,
              key: s.cards[u],
              value,
              ok:
                (allowsDupDistricts(s) || !s.city[id].some((m) => s.cards[m] === s.cards[u])) &&
                (!conquestCmd || conquestValueMeetsFrame(value, conquestCmd.frame)),
            };
          }),
        }));
      v.soft = {
        reserve: canSoftReserve(s, id)
          ? (s.unpicked || [])
              .filter((k) => !Object.values(s.reserved).includes(k))
              .map((k) => ({key: k, with: marriageBundle(s, k).filter((x) => x !== k)}))
          : [],
        marry: canSoftCommand(s, id, 'marriage'),
        conquer: canSoftCommand(s, id, 'conquest'),
        extravagance: canSoftCommand(s, id, 'extravagance'),
        heteroDates: s.st.heteroDates !== false,
        suitors: s.hold[id].filter(
          (k) =>
            s.revealed[k] &&
            Object.keys(s.owner).some((o) => o !== k && s.revealed[o] && canFormMarriage(s, k, o) && canDatePair(s, k, o)),
        ),
        dates: Object.keys(s.owner)
          .filter((k) => s.revealed[k] && (partnersOf(s, k).length === 0 || (k === 'twins' && v.madness && partnersOf(s, k).length < 2)))
          .map((k) => ({key: k, owner: name(ownerOf(s, k)), mine: s.hold[id].includes(k)})),
        targets: foes.flatMap((p) => p.city.filter((c) => c.ok).map((c) => ({...c, ownerId: p.id, owner: `${p.letter} · ${p.name}`}))),
        charisma: extravaganceTotal(s, id),
        charismaBase: (s.hold[id] || []).reduce((n, k) => n + charismaOf(s, k), 0),
        kingDouble: (s.hold[id] || []).includes('king'),
      };
    }
    if (s.dice) {
      const meta = s.dice.meta || {};
      const cardFor = (key) => {
        if (s.dice.after === 'duel' && s.duel) return key === 'a' ? s.duel.champA : key === 'b' ? s.duel.champB : null;
        if (s.dice.after === 'marriage') return key === 'a' ? meta.mine : key === 'b' ? meta.other : null;
        if (s.dice.after === 'gamble') return key === 'a' ? 'lucky' : null;
        return null;
      };
      const cardsFor = (key) => {
        if (s.dice.after !== 'conquest') return null;
        const c = s.conquests && s.conquests[meta.index];
        if (!c) return null;
        if (key === 'a') return [...armyOf(s, c.attacker), ...armyOf(s, c.ally)];
        if (key === 'b') return [...armyOf(s, c.defender), ...armyOf(s, c.defAlly)];
        return null;
      };
      const conquest = s.dice.after === 'conquest' && s.conquests ? s.conquests[meta.index] : null;
      const militaryOf = (pid) =>
        (s.city[pid] || []).filter((u) => {
          const key = s.cards[u];
          return key === 'school-of-magic' || (DISTRICT[key] && DISTRICT[key].type === 'military');
        }).length;
      v.dice = {
        kind: s.dice.kind,
        revealed: s.dice.revealed,
        deadline: s.dice.deadline,
        districtValue: conquest ? valueOf(s, conquest.uid) : 0,
        militaryBonus: conquest ? militaryOf(conquest.defender) : 0,
        sides: Object.fromEntries(
          Object.entries(s.dice.sides).map(([key, side]) => [
            key,
            {
              ...side,
              key,
              name: name(side.who),
              letter: letterOf(s, side.who),
              card: cardFor(key),
              cards: cardsFor(key),
              mine: side.who === id,
              baseStat:
                s.dice.after === 'marriage' && cardFor(key)
                  ? charismaOf(s, cardFor(key))
                  : s.dice.after === 'duel' && cardFor(key) && charOf(cardFor(key))
                    ? charOf(cardFor(key)).combat
                    : null,
            },
          ]),
        ),
      };
    }
    // Auction selection: my problems (never the answers), my bid options, and what I won.
    if (s.auction && s.phase === 'auction') {
      v.earned = s.auction.earned[id] || 0;
      v.quizSpare = (s.quizSpare && s.quizSpare[id]) || 0;
      // This player's own lots; sent early so the phone can open bidding offline.
      const mine = lotsFor(s, id);
      const fresh = (s.roster && s.roster[id] && s.roster[id].fresh) || [];
      v.lots = [...mine].sort(byCharNum).map((k) => ({key: k, fresh: fresh.includes(k), married: partnersOf(s, k), bundle: marriageBundle(s, k).filter((x) => mine.includes(x))}));
      // Shown until the whole cast is open to this player.
      v.roster = mine.length < s.auction.lots.length ? {n: mine.length, total: s.auction.lots.length} : null;
      if (s.auction.quiz[id]) {
        v.quiz = s.auction.quiz[id].map((q) => ({
          pool: q.pool,
          lines: q.lines,
          hint: q.hint,
          figure: q.figure || null,
          state: q.state,
          given: q.given,
          a: q.a,
        }));
      }
    }
    if (kind === 'bid') {
      v.bid = {
        cap: bidCap(s, id),
        math: s.st.math !== 'off',
        placed: s.auction.bids[id] || null,
        lots: v.lots,
      };
    }
    if (s.auction && s.auction.won && s.phase !== 'auction') {
      v.won = s.auction.won[id] || [];
      const myBids = s.auction.bids[id] || {};
      const who = (pid) => {
        const p = g.players[pid] || {};
        return {id: pid, name: name(pid), avatar: p.avatar, color: p.color};
      };
      const lots = (s.auction.reveal && s.auction.reveal.lots) || [];
      v.auctionReveal = {
        round: (s.auction.reveal && s.auction.reveal.round) || s.round,
        lots: lots
          .filter((lot) => {
            const keys = lot.take && lot.take.length ? lot.take : [lot.key];
            return keys.some((k) => myBids[k]) || myBids[lot.key] || (s.auction.won[id] || []).some((w) => w.key === lot.key || keys.includes(w.key));
          })
          .map((lot) => {
            const take = lot.take && lot.take.length ? lot.take : [lot.key];
            return {
              key: lot.key,
              myBid: take.reduce((sum, k) => sum + (myBids[k] || 0), 0) || myBids[lot.key] || 0,
              bids: (lot.bids || []).map((b) => ({...who(b.id), n: b.n})),
              winner: lot.winner ? who(lot.winner) : null,
              paid: lot.paid || 0,
              take,
            };
          }),
        got: (s.auction.won[id] || []).map((w) => ({...w})),
      };
    }
    if (kind === 'draft') {
      v.picksLeft = picksLeft(s, id);
      v.available = [...s.draft.available]
        .sort(byCharNum)
        .map((k) => {
          const bundle = marriageBundle(s, k).filter((x) => s.draft.available.includes(x));
          return {key: k, ok: canPick(s, id, k), married: partnersOf(s, k), bundle};
        });
    }
    if (kind === 'pyrrhic') v.targets = s.seats.filter((p) => p !== id && s.hold[p].length).map((p) => ({id: p, name: name(p)}));
    // Prompt payload for exclusive prompt view, or as a banner while you keep your turn.
    if ((kind === 'prompt' || kind === 'turn') && s.prompt && s.prompt.to === id) {
      const p = s.prompt;
      const challengerId = p.from || (p.eff && p.eff.actor) || (s.duel && s.duel.a);
      v.prompt = {
        kind: p.kind,
        from: name(challengerId),
        fromId: challengerId || null,
        max: p.max,
        min: p.kind === 'raise' && s.duel ? Math.max(1, s.duel.bet || 1) : 1,
        mine: p.mine,
        other: p.other,
        what: p.eff ? p.eff.kind : null,
        refuseCost:
          p.kind === 'raise'
            ? pyrrhicRefuseCost(s, challengerId)
            : p.kind === 'date'
              ? marriageRefuseCost(s, challengerId)
              : null,
      };
      if (p.kind === 'champion') v.prompt.cards = s.hold[id];
      if (p.kind === 'ally') {
        const c = s.conquests[p.index];
        const side = p.side === 'defend' ? 'defend' : 'attack';
        const payer = c ? (side === 'defend' ? c.defender : c.attacker) : null;
        v.prompt.side = side;
        v.prompt.payerGold = payer != null ? s.gold[payer] || 0 : 0;
      }
      if (p.kind === 'defAllyPick') {
        const c = s.conquests[p.index];
        v.prompt.candidates = s.seats
          .filter((x) => c && x !== id && x !== c.attacker)
          .map((x) => ({id: x, name: name(x), letter: letterOf(s, x), gold: s.gold[x]}));
      }
    }
    if (kind === 'turn') {
      const key = myTurnCard;
      const twice = s.hold[id].includes('weaver') ? 2 : 1;
      v.turn = {
        card: key,
        step: t.step[key],
        drawn: t.step[key] === 'keep' ? t.drawn[key].map((u) => ({uid: u, key: s.cards[u]})) : null,
        buildLeft: buildLimit(key) - (t.built[key] || 0),
        usesLeft: twice - (t.uses[key] || 0),
        twinsFirst: key === 'twins' && !t.again[key],
        // Other characters you still own this call (queue behind the active card).
        queue: myActingCards.slice(1).map((k) => ({
          key: k,
          married: partnersOf(s, k),
        })),
        // Only you-are-waiting-on-a-reply (you proposed); other people's prompts don't lock you.
        waiting: waitingOn(s, id),
        numbers: nameableNumbers(s, key),
        hiddenPlayers: hiddenPlayers(s, id).map((p) => ({id: p, name: name(p)})),
        guesses: (s.poolKeys || []).filter((k) => !s.hold[id].includes(k) && !s.revealed[k]),
        stealFrom: t.stealFrom[key]
          ? s.city[t.stealFrom[key]]
              .filter((u) => allowsDupDistricts(s) || !s.city[id].some((m) => s.cards[m] === s.cards[u]))
              .map((u) => ({uid: u, key: s.cards[u], ownerId: t.stealFrom[key]}))
          : null,
        unpicked:
          key === 'princess'
            ? (s.unpicked || [])
                .filter((k) => !Object.values(s.reserved).includes(k))
                .map((k) => ({key: k, with: marriageBundle(s, k).filter((x) => x !== k)}))
            : [],
        buys: key === 'official' ? officialTargets(s, id).map((x) => ({...x, key: s.cards[x.uid], ownerId: x.owner, owner: `${letterOf(s, x.owner)} · ${name(x.owner)}`})) : [],
        destroys: key === 'general' ? generalTargets(s, id).map((x) => ({...x, key: s.cards[x.uid], ownerId: x.owner, owner: `${letterOf(s, x.owner)} · ${name(x.owner)}`})) : [],
        smithy: s.city[id].some((u) => s.cards[u] === 'smithy') && !t.smithy[key] && s.gold[id] >= 2,
        lab: s.city[id].some((u) => s.cards[u] === 'laboratory') && !t.lab[key],
        dates:
          !t.dated[key] && (partnersOf(s, key).length === 0 || (key === 'twins' && v.madness && partnersOf(s, key).length < 2))
            ? Object.keys(s.owner)
                .filter((k) => k !== key && s.revealed[k] && canFormMarriage(s, key, k) && canDatePair(s, key, k))
                .map((k) => ({key: k, owner: name(ownerOf(s, k))}))
            : [],
        targets: (() => {
          const conquestCmd = commandFor(s, id, 'conquest');
          return s.seats
            .filter((p) => p !== id)
            .flatMap((p) =>
              s.city[p]
                .filter((u) => {
                  if (!(allowsDupDistricts(s) || !s.city[id].some((m) => s.cards[m] === s.cards[u]))) return false;
                  if (conquestCmd && !conquestValueMeetsFrame(valueOf(s, u), conquestCmd.frame)) return false;
                  return true;
                })
                .map((u) => ({uid: u, key: s.cards[u], ownerId: p, owner: `${letterOf(s, p)} · ${name(p)}`, value: valueOf(s, u)})),
            );
        })(),
        charisma: extravaganceTotal(s, id),
        charismaBase: (s.hold[id] || []).reduce((n, k) => n + charismaOf(s, k), 0),
        kingDouble: (s.hold[id] || []).includes('king'),
        neighbours: neighbours(s, id).map((p) => ({id: p, name: `${letterOf(s, p)} · ${name(p)}`})),
      };
    }
    if (canPractice(s, id)) {
      const p = (s.practice && s.practice[id]) || {score: 0, asked: 0, q: null, last: null};
      const asked = p.asked || 0;
      const done = asked >= PRACTICE_MAX;
      v.practice = {
        can: true,
        score: p.score || 0,
        asked,
        max: PRACTICE_MAX,
        done,
        question:
          !done && p.q
            ? {pool: p.q.pool, lines: p.q.lines, hint: p.q.hint, figure: p.q.figure || null}
            : null,
        last: p.last
          ? {
              ok: p.last.ok,
              given: p.last.given,
              a: p.last.a,
              lines: p.last.lines,
              pool: p.last.pool,
            }
          : null,
      };
    }
    {
      const c = (s.civil && s.civil[id]) || null;
      const can = canCivilExam(s, id);
      if (can || (c && (c.used || c.q))) {
        const q = c && c.q;
        const level = q && Number(q.difficulty) >= 2 ? 'medium' : 'easy';
        v.civil = {
          can,
          used: Boolean(c && c.used),
          won: Boolean(c && c.won),
          pack: (c && c.pack) || null,
          level,
          reward: c && c.reward ? {...c.reward} : null,
          question: q
            ? {
                id: q.id || null,
                text: q.text,
                textZh: q.textZh,
                unit: q.unit,
                unitZh: q.unitZh,
                cubes: q.cubes || null,
                table: q.table || null,
              }
            : null,
          last: c && c.last
            ? {
                ok: c.last.ok,
                given: c.last.given,
                a: c.last.a,
                text: c.last.text,
                textZh: c.last.textZh,
                unit: c.last.unit,
                unitZh: c.last.unitZh,
              }
            : null,
        };
      }
    }
    const payout = s.practicePayout && s.practicePayout[id];
    if (payout && payout.n > 0) v.practiceReward = payout;
    // Early Pyrrhic: challenge during math/auction before characters are dealt.
    if (canChallengeEarly(s, id)) {
      v.pyrrhicEarly = {
        targets: activeSeats(s)
          .filter((p) => p !== id)
          .map((p) => ({id: p, name: name(p)})),
      };
    } else if (s.pendingPyrrhic && s.pendingPyrrhic.a === id) {
      v.pyrrhicQueued = {target: name(s.pendingPyrrhic.b)};
    }
    // News: practice payout, open command, and/or an arena result you were in.
    const rawCmd = s.commands && s.commands[id];
    const openCmd =
      rawCmd && !rawCmd.done && !rawCmd.failed
        ? {
            kind: rawCmd.kind,
            frame: rawCmd.frame,
            reward: rawCmd.reward,
            due: rawCmd.due,
            roundsLeft: Math.max(0, rawCmd.due - s.round + 1),
          }
        : null;
    const arena = arenaNewsForPlayer(s, id, name);
    const rawHits = (s.hitNews && s.hitNews[id]) || [];
    const lastNewsRound = rawHits.reduce((m, h) => Math.max(m, h.round || 0), 0);
    const hits = rawHits
      .filter((h) => (h.round || 0) === lastNewsRound && lastNewsRound >= s.round - 1)
      .map((h) => {
        const other = h.win ? h.target : h.actor;
        return {
          kind: h.kind,
          win: Boolean(h.win),
          at: h.at,
          n: h.n != null ? h.n : null,
          card: h.card || null,
          guess: h.guess || null,
          code: h.code || (h.win ? null : letterOf(s, id)),
          role: h.role || null,
          roles: h.roles && h.roles.length ? h.roles : h.role ? [h.role] : [],
          actor: other,
          actorName: name(other),
          actorLetter: letterOf(s, other),
        };
      });
    if (!s.over && ((payout && payout.n > 0) || openCmd || arena || hits.length)) {
      v.news = {
        round: (payout && payout.round) || s.round,
        practice: payout && payout.n > 0 ? payout : null,
        command: openCmd,
        arena,
        hits,
        canChallenge: Boolean(v.pyrrhicEarly && openCmd && openCmd.kind === 'pyrrhic'),
        challengeTargets: (v.pyrrhicEarly && v.pyrrhicEarly.targets) || [],
        challengeQueued: v.pyrrhicQueued || null,
      };
    }
    return v;
  },

  /** Left of the host timer: broken command miniatures + current round. */
  hostHud(s, lang) {
    if (!s || !s.round) return null;
    const round = s.lastRound ? `${tg(lang, 'round', {n: s.round})} · ${tg(lang, 'lastRoundShort')}` : tg(lang, 'round', {n: s.round});
    const broken = brokenCommandGroups(s);
    return (
      <>
        {broken.length > 0 && (
          <span className={styles.brokenHud} aria-label={tg(lang, 'brokenCommands')}>
            {broken.map((b) => (
              <span key={`${b.kind}-${b.frame}-${b.by || ''}`} className={styles.brokenHudCard}>
                <EventCard
                  ev={{kind: b.kind, frame: b.frame}}
                  lang={lang}
                  size={40}
                  countBadge={b.count}
                  breakerBadge={b.letter}
                />
              </span>
            ))}
          </span>
        )}
        <span className={shell.stageHudMeta}>{round}</span>
      </>
    );
  },

  HostView({g, state: s, lang, hostAct}) {
    if (!s.st) return <div className={shell.bigText}>{tg(lang, 'legacy')}</div>;
    // While playing: the slim bar + the players' cities. The SeatRing below is the final screen.
    if (!s.over) return <SultanBoard s={s} g={g} lang={lang} hostAct={hostAct} />;
    return <SultanFinal g={g} s={s} lang={lang} />;
  },

  PhoneView({view, lang, send, pending, msLeft}) {
    const local = useMemo(() => localView(view, pending), [view, pending && pending.map((m) => m.cid).join('|')]);
    // Every move carries its round, so a stale offline move is never applied (or drawn) later.
    const sendRound = useCallback((msg) => send({...msg, round: view.round}), [send, view.round]);
    return <SultanPhone view={local} lang={lang} send={sendRound} msLeft={msLeft} />;
  },
};

function LogLine({e, lang, name}) {
  const x = e.card ? (DISTRICT[e.card] ? L(DISTRICT[e.card], lang) : EVENTS[e.card] ? L(EVENTS[e.card], lang) : charName(e.card, lang)) : '';
  const y = e.other ? charName(e.other, lang) : '';
  const key = `log_${e.kind}`;
  return (
    <>
      {e.actor && <b>{name(e.actor)}</b>} {tg(lang, key, {x, y, who: name(e.target), n: e.n != null ? e.n : e.number, score: e.score, ok: tg(lang, e.right ? 'right' : 'wrong')})}
    </>
  );
}

/**
 * Stat events as a modal: character cards stand on each side (no sliding),
 * the issuing command sits bottom-left, light FX for the result only.
 */
/** Match rules RESULT_SHOW_S (3s) so the modal drops when the clock resumes. */
const EVENT_SHOW_MS = 3000;

const armyOf = (s, id) => (id && s.hold[id] ? s.hold[id].filter((k) => s.revealed[k]) : []);

/** True when this seat fought, dated, marched, hired, or received extravagance gifts. */
function involvedInArenaRoll(roll, id) {
  if (!roll || !id) return false;
  if (roll.a && (roll.a.who === id || roll.a.ally === id)) return true;
  if (roll.b && (roll.b.who === id || roll.b.ally === id)) return true;
  if (roll.gifts && Object.prototype.hasOwnProperty.call(roll.gifts, id)) return true;
  return false;
}

function packArenaSide(x, s, nameFn) {
  if (!x || !x.who) return null;
  return {
    who: x.who,
    name: nameFn(x.who),
    letter: letterOf(s, x.who),
    card: x.card || null,
    cards: x.cards || null,
    allyCards: x.allyCards || null,
    ally: x.ally || null,
    allyName: x.ally ? nameFn(x.ally) : null,
    allyLetter: x.ally ? letterOf(s, x.ally) : null,
    total: x.total,
    military: x.military || 0,
  };
}

/**
 * Settled arena result for the phone news modal — only while the host is
 * showing it, and only if this player was involved.
 */
function arenaNewsForPlayer(s, id, nameFn) {
  const roll = s.rolls && s.rolls[0];
  if (!roll || !s.resultUntil) return null;
  if (!['pyrrhic', 'marriage', 'conquest', 'extravagance'].includes(roll.kind)) return null;
  if (!involvedInArenaRoll(roll, id)) return null;
  return {
    kind: roll.kind,
    at: roll.at || 0,
    ok: roll.ok,
    won: roll.won,
    lost: roll.lost || null,
    card: roll.card || null,
    a: packArenaSide(roll.a, s, nameFn),
    b: packArenaSide(roll.b, s, nameFn),
    gifts: roll.gifts
      ? Object.entries(roll.gifts)
          .filter(([, n]) => n > 0)
          .map(([p, n]) => ({id: p, name: nameFn(p), letter: letterOf(s, p), n}))
      : null,
    command: roll.command || null,
    total: roll.a && roll.a.total,
  };
}

/** Green / red framing for an arena result (no icons): 'good' | 'bad' | null. */
function arenaTone(arena) {
  if (!arena) return null;
  if (arena.kind === 'conquest') return arena.won ? 'good' : 'bad';
  if (arena.kind === 'marriage') return arena.ok ? 'good' : 'bad';
  if (arena.kind === 'pyrrhic') return arena.lost ? 'bad' : null;
  if (arena.kind === 'extravagance') return 'good';
  return null;
}

function arenaResultLine(arena, lang) {
  if (!arena) return '';
  if (arena.kind === 'conquest') {
    const code = (arena.b && arena.b.letter) || '';
    const name = arena.card && DISTRICT[arena.card] ? L(DISTRICT[arena.card], lang) : '';
    const x = code ? `${code} ${name}` : name;
    const who = arena.a ? `${arena.a.letter} · ${arena.a.name}` : '';
    return arena.won ? `${tg(lang, 'm_won', {x, who})}` : `${tg(lang, 'm_held', {x})}`;
  }
  if (arena.kind === 'marriage') return arena.ok ? tg(lang, 'm_married') : tg(lang, 'm_jilted');
  if (arena.kind === 'pyrrhic' && arena.lost) return `${tg(lang, 'm_lost', {x: charName(arena.lost, lang)})}`;
  if (arena.kind === 'extravagance') return tg(lang, 'arenaGave', {n: arena.total || 0});
  return '';
}

function currentEvent(s) {
  const roll = s.rolls && s.rolls[0];
  const conquest = s.phase === 'conquest' && s.conquests && s.conquests[s.conquestAt];
  if (s.dice) {
    if (s.dice.after === 'duel' && s.duel) {
      return {
        kind: 'pyrrhic',
        pending: true,
        dice: s.dice,
        command: commandSnap(s, s.duel.a, 'pyrrhic'),
        a: {who: s.duel.a, card: s.duel.champA},
        b: {who: s.duel.b, card: s.duel.champB},
      };
    }
    if (s.dice.after === 'conquest' && conquest) {
      return {
        kind: 'conquest',
        pending: true,
        dice: s.dice,
        command: commandSnap(s, conquest.attacker, 'conquest'),
        a: {who: conquest.attacker, ally: conquest.ally, cards: armyOf(s, conquest.attacker), allyCards: armyOf(s, conquest.ally)},
        b: {
          who: conquest.defender,
          ally: conquest.defAlly,
          cards: armyOf(s, conquest.defender),
          allyCards: armyOf(s, conquest.defAlly),
          military: (s.city[conquest.defender] || []).filter((u) => {
            const dk = s.cards[u];
            return dk === 'school-of-magic' || (DISTRICT[dk] && DISTRICT[dk].type === 'military');
          }).length,
        },
        card: s.cards[conquest.uid],
      };
    }
    if (s.dice.after === 'marriage') {
      const {suitor, mine, other} = s.dice.meta || {};
      return {
        kind: 'marriage',
        pending: true,
        dice: s.dice,
        command: commandSnap(s, suitor, 'marriage'),
        a: {who: suitor, card: mine},
        b: {who: ownerOf(s, other), card: other},
      };
    }
    if (s.dice.after === 'gamble') {
      const who = (s.dice.meta && s.dice.meta.gambler) || (s.dice.sides.a && s.dice.sides.a.who);
      return {
        kind: 'lucky',
        pending: true,
        dice: s.dice,
        a: {who, card: 'lucky'},
      };
    }
  }
  if (s.duel) {
    return {
      kind: 'pyrrhic',
      pending: true,
      command: commandSnap(s, s.duel.a, 'pyrrhic'),
      a: {who: s.duel.a, card: s.duel.champA},
      b: {who: s.duel.b, card: s.duel.champB},
    };
  }
  if (conquest && (!roll || roll.kind !== 'conquest' || roll.a.who !== conquest.attacker || Date.now() - (roll.at || 0) > EVENT_SHOW_MS)) {
    return {
      kind: 'conquest',
      pending: true,
      command: commandSnap(s, conquest.attacker, 'conquest'),
      a: {who: conquest.attacker, ally: conquest.ally, cards: armyOf(s, conquest.attacker), allyCards: armyOf(s, conquest.ally)},
      b: {
        who: conquest.defender,
        ally: conquest.defAlly,
        cards: armyOf(s, conquest.defender),
        allyCards: armyOf(s, conquest.defAlly),
        military: (s.city[conquest.defender] || []).filter((u) => {
          const dk = s.cards[u];
          return dk === 'school-of-magic' || (DISTRICT[dk] && DISTRICT[dk].type === 'military');
        }).length,
      },
      card: s.cards[conquest.uid],
    };
  }
  if (roll && ['pyrrhic', 'marriage', 'conquest', 'extravagance', 'lucky'].includes(roll.kind) && roll.at && Date.now() - roll.at < EVENT_SHOW_MS) {
    return {...roll, pending: false};
  }
  return null;
}

/** Text that would give a roll away waits until the dice lie still. */
const AFTER_ROLL = {animationDelay: `${DICE_ROLL_MS}ms`};

/** Madness Lucky / Twins: show both faces; highlight the kept die (or both when summed). */
function FortuneDicePair({fortune, face = null, launched, bonus = 0, base = null, mine = false, onLaunch, label, hint, still = false}) {
  if (!fortune || !fortune.faces || fortune.faces.length < 2 || face == null) {
    return <Dice3D face={face} launched={launched} bonus={bonus} base={base} mine={mine} onLaunch={onLaunch} label={label} hint={hint} still={still} />;
  }
  const [f0, f1] = fortune.faces;
  const summed = Boolean(fortune.doubles || fortune.twinsSum);
  return (
    <div className={styles.fortuneDice} data-doubles={summed || undefined}>
      {label && <p className={styles.dice3dLabel}>{label}</p>}
      <div className={styles.fortuneDiceRow}>
        {[0, 1].map((i) => {
          const best = summed || fortune.best === i;
          return (
            <span key={i} className={styles.fortuneDieSlot} data-best={best ? '1' : undefined} data-dim={!best ? '1' : undefined}>
              <Dice3D face={fortune.faces[i]} launched={launched} bonus={0} still={still} />
            </span>
          );
        })}
      </div>
      {bonus > 0 && <span className={styles.dice3dBonus}>+{bonus}</span>}
      <p className={`${styles.fortuneDiceSum} ${still ? '' : styles.afterRoll}`} style={AFTER_ROLL}>
        {summed ? `${f0}+${f1}=${face}` : `→ ${face}`}
        {bonus > 0 ? ` +${bonus}` : ''}
        {base != null ? ` +${base}` : ''}
      </p>
    </div>
  );
}

function EventModal({s, g, lang, name}) {
  const ev = currentEvent(s);
  const [, setTick] = useState(0);
  const [dismissed, setDismissed] = useState(null);
  // Close the modal on time even if no new state arrives.
  const at = ev && !ev.pending ? ev.at : null;
  const evKey = ev ? `${ev.kind}-${ev.at || 'pending'}-${ev.a?.who || ''}-${ev.b?.who || ''}-${ev.card || ''}` : null;
  React.useEffect(() => {
    if (!at) return undefined;
    const id = setTimeout(() => setTick((n) => n + 1), Math.max(0, at + EVENT_SHOW_MS - Date.now()) + 50);
    return () => clearTimeout(id);
  }, [at]);
  if (!ev || dismissed === evKey) return null;
  const {kind, pending} = ev;
  const aWins = !pending && ev.b && ev.a.total > ev.b.total;
  const cardStack = (keys, size = 48) =>
    (keys || []).length > 0 ? (
      <span className={styles.modalCards}>
        {keys.map((k) => (
          <CharCard key={k} k={k} lang={lang} size={size} stats={s.st.mode === 'madness' || s.st.mode === 'says'} />
        ))}
      </span>
    ) : null;
  const side = (x, which) => {
    if (!x) return null;
    const lost = kind === 'pyrrhic' && !pending && x.card && ev.lost === x.card;
    const cards = x.card ? [x.card] : [...(x.cards || []), ...(x.allyCards || [])];
    return (
      <span className={styles.modalSide} data-side={which} data-lost={lost} data-win={!pending && (which === 'a' ? aWins : !aWins)}>
        {cardStack(cards, x.card ? 84 : 52)}
        <span className={styles.modalSideMeta}>
          <SeatBadge s={s} g={g} id={x.who} />
          <b>{name(x.who)}</b>
          {x.ally && (
            <small>
              + <SeatBadge s={s} g={g} id={x.ally} />
            </small>
          )}
        </span>
        {!pending && x.total != null && kind !== 'extravagance' && <span className={styles.modalTotal}>{x.total}</span>}
        {kind === 'conquest' && which === 'b' && (x.military || 0) > 0 && (
          <span className={styles.militaryBonus} title={tg(lang, 'militaryBonusHint')}>
            {tg(lang, 'militaryBonus', {n: x.military})}
          </span>
        )}
      </span>
    );
  };
  let result = null;
  if (!pending) {
    if (kind === 'conquest') result = ev.won ? `${tg(lang, 'm_won', {x: L(DISTRICT[ev.card], lang), who: `${letterOf(s, ev.a.who)} · ${name(ev.a.who)}`})}` : `${tg(lang, 'm_held', {x: L(DISTRICT[ev.card], lang)})}`;
    if (kind === 'marriage') result = ev.ok ? tg(lang, 'm_married') : tg(lang, 'm_jilted');
    if (kind === 'pyrrhic' && ev.lost) result = `${tg(lang, 'm_lost', {x: charName(ev.lost, lang)})}`;
    if (kind === 'lucky' && ev.a && ev.a.total != null) result = tg(lang, 'log_gamble', {n: ev.a.total});
  }
  const gifts = kind === 'extravagance' && ev.gifts ? Object.entries(ev.gifts) : [];
  const command = ev.command;
  const commandLeft = command && command.due != null ? Math.max(0, command.due - s.round + 1) : null;
  return (
    <div className={styles.modalBackdrop} role="dialog" aria-label={tg(lang, `arena_${kind}`)} onClick={() => setDismissed(evKey)}>
      <div
        className={styles.modal}
        data-kind={kind}
        data-pending={pending}
        data-result={kind === 'conquest' && !pending ? (ev.won ? 'won' : 'held') : kind === 'marriage' && !pending ? (ev.ok ? 'yes' : 'no') : ''}
        data-tone={(!pending && arenaTone({...ev, kind})) || undefined}
        onClick={(e) => e.stopPropagation()}>
        <p className={styles.modalTitle}>{tg(lang, `arena_${kind}`)}</p>
        {ev.dice && (
          <div className={styles.diceDuelRow} data-host="1">
            {Object.entries(ev.dice.sides).map(([key, sideDie]) => {
              const card = kind === 'pyrrhic' || kind === 'marriage' ? (key === 'a' ? ev.a?.card : ev.b?.card) : null;
              const army = (keys) => (keys || []).reduce((n, k) => n + ((charOf(k) && charOf(k).combat) || 0), 0);
              let base = null;
              if ((kind === 'marriage' || kind === 'pyrrhic') && card && charOf(card)) {
                base = kind === 'marriage' ? charismaOf(s, card) : charOf(card).combat;
              } else if (kind === 'conquest') {
                const c = s.conquests && s.conquests[s.conquestAt];
                const wall = c ? valueOf(s, c.uid) : ev.card && DISTRICT[ev.card] ? DISTRICT[ev.card].cost : 0;
                const military =
                  (ev.b && ev.b.military) ||
                  (c
                    ? (s.city[c.defender] || []).filter((u) => {
                        const dk = s.cards[u];
                        return dk === 'school-of-magic' || (DISTRICT[dk] && DISTRICT[dk].type === 'military');
                      }).length
                    : 0);
                base =
                  key === 'a'
                    ? army(ev.a?.cards) + army(ev.a?.allyCards)
                    : army(ev.b?.cards) + army(ev.b?.allyCards) + wall + military;
              }
              const fortune = sideDie.fortune || (ev[key] && ev[key].fortune) || null;
              return (
                <div key={key} className={styles.diceDuelCol}>
                  {card && <CharCard k={card} lang={lang} size={40} />}
                  <FortuneDicePair
                    fortune={fortune}
                    face={sideDie.face}
                    launched={sideDie.launched}
                    bonus={sideDie.bonus}
                    base={base}
                    label={letterOf(s, sideDie.who)}
                  />
                </div>
              );
            })}
          </div>
        )}
        {pending && ev.dice && !ev.dice.revealed && <p className={shell.muted}>{tg(lang, 'rollWait')}</p>}
        {pending && ev.dice && ev.dice.revealed && Object.values(ev.dice.sides || {}).some((x) => x.fortune && x.fortune.doubles) && (
          <p className={`${shell.muted} ${styles.afterRoll}`} style={AFTER_ROLL}>{tg(lang, 'fortuneDoubles')}</p>
        )}
        <div className={styles.modalStage}>
          {side(ev.a, 'a')}
          <span className={styles.modalCenter}>
            <ArenaFloor kind={kind} centerArt={kind === 'conquest' && ev.card ? isoDistrict(ev.card) : undefined} scale={1.5} />
            <span className={styles.modalFx} aria-hidden="true">
              {kind === 'extravagance' && (
                <span className={styles.fxFountain}>
                  {Array.from({length: Math.min(10, ev.a.total || 4)}, (_, i) => (
                    <i key={i} style={{'--i': i}}>
                      {coin}
                    </i>
                  ))}
                </span>
              )}
            </span>
          </span>
          {kind === 'extravagance' ? (
            <span className={styles.modalSide} data-side="b">
              {gifts.map(([p, n]) => (
                <span key={p} className={styles.giftRow}>
                  <SeatBadge s={s} g={g} id={p} />
                  <b>{name(p)}</b> +{n}
                </span>
              ))}
            </span>
          ) : (
            side(ev.b, 'b')
          )}
        </div>
        {command && (
          <span className={styles.modalCommand} title={L(EVENTS[command.kind], lang)}>
            <EventCard ev={command} lang={lang} size={52} dueBadge={command.failed ? 0 : commandLeft} />
            {(command.who || ev.a?.who) && (
              <span className={styles.modalCommandOwner}>
                <SeatBadge s={s} g={g} id={command.who || ev.a.who} />
                <b>{name(command.who || ev.a.who)}</b>
              </span>
            )}
          </span>
        )}
        {kind === 'extravagance' && <p className={styles.modalResult}>{tg(lang, 'arenaGave', {n: ev.a.total})}</p>}
        {kind === 'lucky' && !pending && ev.a && ev.a.fortune && ev.a.fortune.faces && (
          <FortuneDicePair fortune={ev.a.fortune} face={ev.a.die} launched still bonus={ev.a.bonus || 0} />
        )}
        {result && (
          <p className={styles.modalResult} data-tone={arenaTone({...ev, kind}) || undefined}>
            {result}
          </p>
        )}
        {kind === 'conquest' && (ev.b?.military || 0) > 0 && (
          <p className={styles.militaryBonusLine} title={tg(lang, 'militaryBonusHint')}>
            {tg(lang, 'militaryBonus', {n: ev.b.military})} · {tg(lang, 'militaryBonusHint')}
          </p>
        )}
        {pending && s.prompt && (
          <p className={shell.muted}>
            <SeatBadge s={s} g={g} id={s.prompt.to} /> {name(s.prompt.to)}
          </p>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ host board

/**
 * The host's big screen while a game runs: a slim bar on top and every
 * player's city as a large card. No names, avatars or messages; a player is
 * their seat letter and border colour.
 *
 * The bar keeps every character taken this round (call order), including ones
 * already finished — who was selected at the start stays visible. Empty
 * numbers are skipped (nobody holds them). Unpicked leftovers stay visible in
 * order (not dimmed — robber still needs the art). Current call is outlined;
 * finished ones fade. Auction shows lots.
 */
function SultanBoard({s, g, lang, hostAct}) {
  const [inspect, setInspect] = useState(null);
  const stripRef = useRef(null);
  const openChar = (k) =>
    setInspect({
      kind: 'char',
      key: k,
      married: partnersOf(s, k),
      madness: s.st && (s.st.mode === 'madness' || s.st.mode === 'says'),
    });
  const t = s.turn;
  const callOrder = (k) => {
    const c = charOf(k);
    return c && c.n != null ? c.n : 99;
  };
  let strip = [];
  if (s.phase === 'auction' && s.auction) {
    // Only characters that at least one player can bid on this round.
    strip = [...new Set(s.seats.flatMap((id) => lotsFor(s, id)))].sort(byCharNum);
  } else if (s.phase === 'draft' && s.draft) {
    strip = [...(s.draft.available || [])].filter((k) => callOrder(k) < 99).sort(byCharNum);
  } else if (s.phase === 'pyrrhic' || s.phase === 'call' || s.phase === 'conquest') {
    // Full taken set for the round + unpicked leftovers (who was dealt matters).
    const owned = Object.keys(s.owner || {}).filter((k) => callOrder(k) < 99);
    const leftover = (s.unpicked || []).filter((k) => callOrder(k) < 99 && !s.owner[k]);
    strip = [...new Set([...owned, ...leftover])].sort(byCharNum);
  }
  const current = s.phase === 'call' && t ? t.num : null;
  useEffect(() => {
    if (current == null || !stripRef.current) return undefined;
    const el = stripRef.current.querySelector('[data-current="true"]');
    if (el && el.scrollIntoView) el.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'});
    return undefined;
  }, [current, s.round]);
  // Host can drag / wheel-scroll the strip when cards overflow the top bar.
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return undefined;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;
    const onWheel = (e) => {
      if (el.scrollWidth <= el.clientWidth) return;
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!dx) return;
      el.scrollLeft += dx;
      e.preventDefault();
    };
    const onDown = (e) => {
      if (e.button != null && e.button !== 0) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      down = false;
    };
    const onClickCapture = (e) => {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    };
    el.addEventListener('wheel', onWheel, {passive: false});
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClickCapture, true);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClickCapture, true);
    };
  }, [s.round, s.phase, strip.length]);
  const active = (id) => {
    if (s.prompt) return s.prompt.to === id;
    if (s.phase === 'call' && t) return t.cards.some((k) => ownerOf(s, k) === id && !t.done[k]);
    if (s.phase === 'draft') return picksLeft(s, id) > 0;
    if (s.phase === 'auction') return !hasBid(s, id);
    return false;
  };
  const conquest = s.phase === 'conquest' && s.conquests && s.conquests[s.conquestAt];
  const stripDone = (k) => {
    if (current == null) return false;
    const n = callOrder(k);
    if (n < current) return true;
    if (n === current && t && t.done[k]) return true;
    return false;
  };
  return (
    <div className={styles.board} data-seats={s.seats.length > 12 ? 'many' : s.seats.length > 8 ? 'some' : 'few'}>
      <div className={styles.topBar}>
        <div className={styles.callStrip} ref={stripRef} key={`${s.round}-${s.phase}`}>
          {strip.map((k) => {
            const unpicked = Boolean(s.unpicked && s.unpicked.includes(k) && !s.owner[k]);
            const owner = ownerOf(s, k);
            const dead = Boolean(owner && isOut(s, owner));
            const done = !dead && stripDone(k);
            // Unpicked stay full-color (info for thief etc.); their call is still skipped.
            const broken = done || dead;
            const isCurrent = current != null && callOrder(k) === current && !unpicked && !(t && t.done[k]) && !dead;
            return (
              <button
                key={k}
                type="button"
                className={styles.stripCard}
                data-current={isCurrent || undefined}
                data-done={done || undefined}
                data-dead={dead || undefined}
                data-unpicked={unpicked || undefined}
                data-broken={broken || undefined}
                aria-label={charName(k, lang)}
                onClick={() => openChar(k)}>
                <CharCard k={k} lang={lang} size={40} />
              </button>
            );
          })}
        </div>
      </div>
      <div className={styles.cityGrid}>
        {crownFirst(s).map((id) => (
          <PlayerCard
            key={id}
            s={s}
            g={g}
            id={id}
            lang={lang}
            active={active(id)}
            hot={conquest && conquest.defender === id ? [conquest.uid] : []}
            onInspect={setInspect}
            onKick={
              hostAct && s.seats.length > 1
                ? () => hostAct({action: 'kick', playerId: id})
                : null
            }
          />
        ))}
      </div>
      <EventModal s={s} g={g} lang={lang} name={(id) => (g.players[id] ? g.players[id].name : '?')} />
      {inspect && inspect.kind === 'player' ? (
        <PlayerHistory item={inspect} lang={lang} onClose={() => setInspect(null)} />
      ) : (
        <CardInspect item={inspect} lang={lang} onClose={() => setInspect(null)} />
      )}
    </div>
  );
}

/** Seats rotated so the crown holder comes first, the rest in seat order after them (letters stay with their seats). */
function crownFirst(s) {
  const i = Math.max(0, s.seats.indexOf(s.crown));
  return [...s.seats.slice(i), ...s.seats.slice(0, i)];
}

/** A player on the big screen is their district letter in their colour. */
function SeatBadge({s, g, id}) {
  const p = g.players[id] || {};
  return (
    <span className={styles.seatBadge} style={{'--owner': p.color || '#2a1630'}}>
      {letterOf(s, id)}
    </span>
  );
}

/** Remembers last coin counts across remounts (phone view swaps remount the purse). */
const coinPrevByKey = new Map();

/**
 * Coins as stacks of the game's coin token: up to 5 in a column, then a new
 * column to the right. With `animateJoin`, gains fall in and losses fly out,
 * with a floating +N / −N on the purse. Pass `persistKey` on the phone so
 * animations still play when the status card remounts after a gold change.
 */
function CoinStack({n, animateJoin = false, size = 'md', persistKey = null}) {
  const src = useBaseUrl('/img/party/sultan/token-coin.webp');
  const initial = persistKey != null && coinPrevByKey.has(persistKey) ? coinPrevByKey.get(persistKey) : n;
  const prev = useRef(initial);
  const [burst, setBurst] = useState(null); // {dir, count, delta, key}
  const [bounce, setBounce] = useState(''); // 'in' | 'out' | ''
  useLayoutEffect(() => {
    const from = prev.current;
    const d = n - from;
    prev.current = n;
    if (persistKey != null) coinPrevByKey.set(persistKey, n);
    if (!animateJoin || d === 0) return undefined;
    const dir = d > 0 ? 'in' : 'out';
    setBurst({dir, count: Math.min(Math.abs(d), 8), delta: d, key: `${Date.now()}-${d}`});
    setBounce(dir);
    const clearBurst = window.setTimeout(() => setBurst(null), 1100);
    const clearBounce = window.setTimeout(() => setBounce(''), 450);
    return () => {
      window.clearTimeout(clearBurst);
      window.clearTimeout(clearBounce);
    };
  }, [n, animateJoin, persistKey]);
  const shown = Math.min(Math.max(0, n), 30);
  const cols = shown ? Array.from({length: Math.ceil(shown / 5)}, (_, c) => Math.min(5, shown - c * 5)) : [];
  const bounceClass = bounce === 'in' ? styles.coinStackBounce : bounce === 'out' ? styles.coinStackSettle : '';
  return (
    <span className={`${styles.coinStack} ${bounceClass}`} data-size={size} aria-label={`${n}`}>
      {cols.map((h, c) => (
        <span key={c} className={styles.coinCol}>
          {Array.from({length: h}, (_, i) => (
            <img key={i} src={src} alt="" draggable={false} />
          ))}
        </span>
      ))}
      {burst && (
        <span key={burst.key} className={styles.coinJoin} data-dir={burst.dir} aria-hidden="true">
          {Array.from({length: burst.count}, (_, i) => (
            <span key={i} className={styles.coinJoinPiece} style={{animationDelay: `${i * 40}ms`}}>
              <img src={src} alt="" draggable={false} />
            </span>
          ))}
        </span>
      )}
      {burst && (
        <em className={`${styles.coinDelta} ${burst.delta > 0 ? styles.coinDeltaGain : styles.coinDeltaLoss}`}>
          {burst.delta > 0 ? `+${burst.delta}` : `−${-burst.delta}`}
        </em>
      )}
    </span>
  );
}

/** One player on the big screen: the city fills the card; seat number, revealed characters, coins and hand size sit in its corners. */
function PlayerCard({s, g, id, lang, active, hot, onInspect, onKick}) {
  const ref = React.useRef(null);
  const [box, setBox] = useState(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(([e]) => setBox({width: e.contentRect.width, height: e.contentRect.height}));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const p = g.players[id] || {};
  const letter = letterOf(s, id);
  const shown = (s.hold[id] || []).filter((k) => s.revealed[k]).sort(byCharNum);
  const openPlayer = () =>
    onInspect &&
    onInspect({
      kind: 'player',
      id,
      letter,
      name: p.name || letter,
      avatar: p.avatar,
      color: p.color || '#2a1630',
      lines: playerHistoryLines(s, g, id, lang),
    });
  return (
    <div className={styles.pcard} style={{'--owner': p.color || '#2a1630'}} data-hot={active} data-offline={!p.connected && !p.bot} data-out={isOut(s, id)}>
      <button type="button" className={styles.pSeat} aria-label={tg(lang, 'playerSeat')} title={tg(lang, 'playerSeat')} onClick={openPlayer}>
        {letter}
      </button>
      {s.crown === id && <span className={styles.pCrown}>{crown}</span>}
      {shown.length > 0 && (
        <span className={styles.pChars} data-many={shown.length > 1}>
          {shown.map((k) => (
            <button
              key={k}
              type="button"
              className={styles.cardButton}
              aria-label={charName(k, lang)}
              onClick={() =>
                onInspect({
                  kind: 'char',
                  key: k,
                  married: partnersOf(s, k),
                  madness: s.st && (s.st.mode === 'madness' || s.st.mode === 'says'),
                })
              }
            >
              <CharCard k={k} lang={lang} size={shown.length > 1 ? 34 : 40} />
            </button>
          ))}
        </span>
      )}
      <div className={styles.pCity} ref={ref}>
        {box && <CityPlot bare city={(s.city[id] || []).map((u) => ({uid: u, key: s.cards[u], value: valueOf(s, u)}))} goal={s.st.goal} fit={{width: box.width, height: box.height}} lang={lang} hot={hot} onTap={(c) => onInspect({kind: 'district', key: c.key, invest: s.invest[c.uid] || 0, letter})} />}
        {(s.mathMiss || [])
          .filter((m) => m.id === id)
          .slice(-1)
          .map((m) => (
            <MathMissFloat key={m.seq} miss={m} lang={lang} />
          ))}
      </div>
      {onKick && (
        <button type="button" className={styles.pKick} aria-label={tg(lang, 'kickTitle')} title={tg(lang, 'kickTitle')} onClick={onKick}>
          ×
        </button>
      )}
      <span className={styles.pCoins} data-kick={onKick ? '1' : undefined}>
        <CoinStack n={s.gold[id] || 0} animateJoin size="sm" persistKey={`host-${id}`} />
      </span>
      <span className={styles.pCornerRight}>
        {(s.practice && s.practice[id] && (s.practice[id].asked || 0) > 0) && (
          <span
            className={styles.pPractice}
            title={tg(lang, 'practiceScore', {
              n: s.practice[id].score,
              asked: s.practice[id].asked || 0,
              max: PRACTICE_MAX,
            })}>
            {s.practice[id].score}/{s.practice[id].asked || 0}
          </span>
        )}
        <span className={styles.pHand}><HandIcon />{s.hand[id].length}</span>
        {(() => {
          const m = s.commands && s.commands[id];
          if (!m || (m.done && !m.failed)) return null;
          const left = Math.max(0, (m.due || s.round) - s.round + 1);
          return (
            <button
              type="button"
              className={`${styles.cardButton} ${styles.pCommand}`}
              title={tg(lang, 'roundsLeft', {n: left})}
              onClick={() =>
                onInspect({
                  kind: 'event',
                  key: m.kind,
                  frame: m.frame,
                  reward: m.reward,
                  due: m.due,
                  round: s.round,
                  roundsLeft: left,
                  failed: m.failed,
                  letter,
                })
              }>
              <EventCard ev={m} lang={lang} size={48} dueBadge={m.failed ? 0 : left} />
            </button>
          );
        })()}
      </span>
      {isOut(s, id) && <span className={styles.pOut}>{tg(lang, 'outBadge')}</span>}
    </div>
  );
}

// ------------------------------------------------------------------ phone

/** While waiting: what you can do when each of your characters is called. */
function WaitTurnPreview({mine, lang, madness = false}) {
  const upcoming = mine
    .map((c) => ({...c, ch: charOf(c.key)}))
    .filter((c) => c.ch && c.ch.n != null)
    .sort((a, b) => a.ch.n - b.ch.n);
  if (!upcoming.length) return null;
  return (
    <div className={styles.waitPreview}>
      {upcoming.map((c) => {
        const builds = buildLimit(c.key);
        const plural = builds === 1 ? '' : 's';
        return (
          <div key={c.key} className={styles.waitChar}>
            <CharCard k={c.key} lang={lang} size={52} />
            <div>
              <p className={styles.waitTitle}>{tg(lang, 'waitWhenCalled', {n: c.ch.n, name: L(c.ch, lang)})}</p>
              <ul className={styles.waitList}>
                <li>{tg(lang, 'waitIncome')}</li>
                <li>
                  {tg(lang, 'waitSkill')}: {charAbility(c.key, lang, madness)}
                </li>
                <li>{tg(lang, 'waitBuild', {n: builds, s: plural})}</li>
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SultanHelpTop({view, lang, compact}) {
  if (!compact || !view || !view.mine || view.mine.length < 1) return null;
  const upcoming = view.mine
    .map((c) => ({...c, ch: charOf(c.key)}))
    .filter((c) => c.ch && c.ch.n != null)
    .sort((a, b) => a.ch.n - b.ch.n);
  if (!upcoming.length) return null;
  return <WaitTurnPreview mine={upcoming} lang={lang} madness={Boolean(view.madness)} />;
}

/**
 * After the auction closes: show lots you bid on; if you were outbid and still
 * receive leftover / citizen cards, both appear in the same modal (joins animate in).
 */
function AuctionReveal({reveal, me, lang, onDone, openChar, paused = false}) {
  const steps = React.useMemo(() => {
    const lots = reveal.lots || [];
    const got = reveal.got || [];
    const paidKeys = new Set(lots.filter((l) => l.winner && l.winner.id === me && l.paid > 0).flatMap((l) => l.take || [l.key]));
    const joins = got.filter((w) => (w.leftover || w.citizen || w.paid === 0) && !paidKeys.has(w.key));
    const lost = lots.filter((l) => l.myBid > 0 && !(l.winner && l.winner.id === me));
    const won = lots.filter((l) => l.winner && l.winner.id === me);
    const list = [];
    // Outbid + consolation joins: one screen.
    if (lost.length && joins.length) {
      list.push({type: 'outbidJoin', won, lost, joins});
    } else {
      if (won.length > 1) list.push({type: 'wonLots', lots: won});
      else if (won.length === 1) list.push({type: 'lot', lot: won[0]});
      if (lost.length > 1) list.push({type: 'lostLots', lots: lost});
      else if (lost.length === 1) list.push({type: 'lot', lot: lost[0]});
      if (joins.length) list.push({type: 'join', joins});
    }
    // Won nothing interesting to list, but still got characters.
    if (!list.length && got.length) list.push({type: 'join', joins: got});
    return list;
  }, [reveal, me]);
  const [i, setI] = useState(0);
  const step = steps[i];
  useEffect(() => {
    if (paused) return undefined;
    if (!steps.length) {
      onDone();
      return undefined;
    }
    const ms = step && (step.type === 'outbidJoin' || step.type === 'lot' || step.type === 'wonLots' || step.type === 'lostLots') ? 3200 : 2000;
    const t = window.setTimeout(() => {
      if (i + 1 >= steps.length) onDone();
      else setI((n) => n + 1);
    }, ms);
    return () => window.clearTimeout(t);
  }, [i, steps, step, onDone, paused]);
  if (!step) return null;
  const peek = (key) => openChar && openChar(key);
  const agentBtn = (key, size, delay) => (
    <button
      key={key}
      type="button"
      className={`${styles.cardButton} ${styles.revealJoinCard}`}
      style={delay != null ? {animationDelay: `${delay}ms`} : undefined}
      aria-label={charName(key, lang)}
      onClick={() => peek(key)}>
      <CharCard k={key} lang={lang} size={size} />
    </button>
  );
  const bidRow = (lot) => (
    <div className={styles.revealBids}>
      {(lot.bids || []).map((b, bi) => (
        <span key={b.id} className={styles.revealBid} style={{animationDelay: `${bi * 120}ms`}} data-me={b.id === me} data-win={lot.winner && lot.winner.id === b.id}>
          <Avatar avatar={b.avatar} color={b.color} size="sm" />
          <span className={styles.revealBidAmt}>
            {coin}
            {b.n}
          </span>
        </span>
      ))}
    </div>
  );
  const beatBy = (lot) => {
    if (!lot.winner || lot.winner.id === me) return null;
    const top = (lot.bids || []).find((b) => b.id === lot.winner.id);
    return (
      <p className={styles.revealBeatBy}>
        <Avatar avatar={lot.winner.avatar} color={lot.winner.color} size="xs" />
        <span>{tg(lang, 'revealBeatBy', {name: lot.winner.name, n: top ? top.n : lot.paid || 0})}</span>
      </p>
    );
  };
  const lotCard = (lot, size = 88, compact = false) => {
    const keys = lot.take && lot.take.length ? lot.take : [lot.key];
    return (
      <div key={lot.key} className={compact ? styles.revealWonLot : styles.revealLotSingle}>
        <div className={styles.revealTakeRow} data-couple={keys.length > 1 || undefined}>
          {keys.map((k) => agentBtn(k, keys.length > 1 ? Math.max(56, size - 12) : size))}
        </div>
        <p className={shell.muted}>{tg(lang, 'revealBids')}</p>
        {bidRow(lot)}
        <p className={styles.revealResult} data-win={Boolean(lot.winner && lot.winner.id === me)}>
          {lot.winner && lot.winner.id === me ? tg(lang, 'revealWon') : tg(lang, 'revealLostLong')}
        </p>
        {beatBy(lot)}
      </div>
    );
  };
  const joinCards = (joins) => (
    <div className={styles.revealJoins}>
      {joins.map((w, ji) => agentBtn(w.key, 72, 280 + ji * 180))}
    </div>
  );
  return (
    <div className={styles.revealScrim} role="dialog" aria-label={tg(lang, 'revealTitle')} onClick={onDone}>
      <div className={styles.revealCard} onClick={(e) => e.stopPropagation()}>
        <p className={styles.revealHead}>{tg(lang, 'revealTitle')}</p>
        {step.type === 'lot' && (
          <div key={step.lot.key} className={styles.revealLot} data-anim="lot">
            {lotCard(step.lot, 72, true)}
          </div>
        )}
        {step.type === 'wonLots' && (
          <div key={step.lots.map((lot) => lot.key).join('-')} className={styles.revealLot} data-anim="lot">
            <div className={styles.revealWonRow}>
              {step.lots.map((lot) => lotCard(lot, 76, true))}
            </div>
          </div>
        )}
        {step.type === 'lostLots' && (
          <div key={`lost-${step.lots.map((lot) => lot.key).join('-')}`} className={styles.revealLot} data-anim="outbidJoin">
            <p className={styles.revealResult} data-win="false">
              {tg(lang, 'revealLostLong')}
            </p>
            <div className={styles.revealLostRow}>
              {step.lots.map((lot) => {
                const keys = lot.take && lot.take.length ? lot.take : [lot.key];
                return (
                  <div key={lot.key} className={styles.revealLostLot}>
                    <div className={styles.revealTakeRow} data-couple={keys.length > 1 || undefined}>
                      {keys.map((k) => agentBtn(k, keys.length > 1 ? 56 : 64))}
                    </div>
                    {bidRow(lot)}
                    {beatBy(lot)}
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {step.type === 'outbidJoin' && (
          <div key={`out-${step.lost.map((l) => l.key).join('-')}`} className={styles.revealLot} data-anim="outbidJoin">
            {step.won && step.won.length > 0 && (
              <div className={styles.revealWonRow}>
                {step.won.map((lot) => lotCard(lot, 76, true))}
              </div>
            )}
            <p className={styles.revealResult} data-win="false">
              {tg(lang, 'revealLostLong')}
            </p>
            <div className={styles.revealLostRow}>
              {step.lost.map((lot) => (
                <div key={lot.key} className={styles.revealLostLot}>
                  {agentBtn(lot.key, 64)}
                  {bidRow(lot)}
                  {beatBy(lot)}
                </div>
              ))}
            </div>
            <p className={styles.revealJoinLabel}>{tg(lang, 'revealJoinsAfter')}</p>
            {joinCards(step.joins)}
          </div>
        )}
        {step.type === 'join' && (
          <div key={step.joins.map((w) => w.key).join('-')} className={styles.revealLot} data-anim="join">
            <p className={styles.revealResult} data-win="true">
              {tg(lang, 'revealJoins')}
            </p>
            {joinCards(step.joins)}
          </div>
        )}
        <button type="button" className="button button--sm button--secondary" onClick={onDone}>
          {tg(lang, 'revealSkip')}
        </button>
      </div>
    </div>
  );
}

/** Phone city: fill the card width and scale the iso grid to match. */
function PhoneCity({city, goal, color, letter, lang, onTap, others = [], peek = null, onPeek, onChar}) {
  const ref = useRef(null);
  const [box, setBox] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => {
      const w = el.clientWidth;
      if (w < 40) return;
      // Height budget follows width so width usually drives the fit scale.
      setBox({width: w - 16, height: Math.max(140, w * 0.7)});
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={styles.phoneCity} ref={ref}>
      {/* Own city keeps its place (hidden) while peeking, so the panel never changes size. */}
      <div className={styles.phoneCityOwn} data-hidden={Boolean(peek) || undefined} aria-hidden={Boolean(peek) || undefined}>
        <CityPlot city={city} goal={goal} color={color} label={letter || null} lang={lang} fit={box || undefined} scale={1.6} onTap={onTap} />
      </div>
      {peek && <CityPeek others={others} peek={peek} goal={goal} color={color} lang={lang} onPeek={onPeek} onTap={onTap} onChar={onChar} />}
      {others.length > 0 && (
        <button
          type="button"
          className={`${styles.peekButton} ${styles.peekToggle}`}
          aria-expanded={Boolean(peek)}
          aria-label={tg(lang, peek ? 'myCity' : 'seeCities')}
          title={tg(lang, peek ? 'myCity' : 'seeCities')}
          onClick={() => onPeek(peek ? null : {id: others.length === 1 ? others[0].id : null})}>
          {peek ? <PeekIcon name="close" /> : <PeekIcon name="people" />}
        </button>
      )}
    </div>
  );
}

const PEEK_PATHS = {
  people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.4c2.1.8 3.5 2.8 3.5 5.6',
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M15 5l-7 7 7 7',
};
function PeekIcon({name}) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PEEK_PATHS[name]} />
    </svg>
  );
}

/** Other players' cities, inside the phone's own city panel: a thumbnail grid, then one city with its owner's last characters. */
function CityPeek({others, peek, goal, color, lang, onPeek, onTap, onChar}) {
  const ref = useRef(null);
  const [box, setBox] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => setBox({w: el.clientWidth, h: el.clientHeight});
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const who = others.find((p) => p.id === peek.id);
  const agents = (who && who.agents) || [];
  // Three tall cards, tucked behind each other, share the height left under the close button.
  const cardW = box ? Math.max(28, Math.min(60, Math.floor((box.h - 56) / 4))) : 36;
  return (
    <div className={styles.cityPeek} ref={ref} style={{'--owner': (who ? who.color : color) || '#2a1630'}} data-zoom={who ? 'true' : undefined}>
      {who ? (
        <div key={who.id} className={styles.peekZoom}>
          <div className={styles.peekHead}>
            {others.length > 1 && (
              <button type="button" className={styles.peekButton} aria-label={tg(lang, 'back')} title={tg(lang, 'back')} onClick={() => onPeek({id: null})}>
                <PeekIcon name="back" />
              </button>
            )}
            <span className={styles.targetPickCode}>{who.letter}</span>
            <span className={styles.peekName}>{who.name}</span>
          </div>
          <div className={styles.peekCity}>
            {box && <CityPlot bare city={who.city || []} goal={goal} lang={lang} fit={{width: box.w - cardW - 30, height: box.h - 34}} onTap={(c) => onTap(c, who)} />}
          </div>
          {agents.length > 0 && (
            <div className={styles.peekAgents} role="group" aria-label={tg(lang, 'lastAgents', {who: who.name})}>
              {agents.map((k, i) => (
                <button key={`${k}-${i}`} type="button" className={styles.cardButton} style={{zIndex: agents.length - i, height: i ? cardW * 1.05 : cardW * 1.9}} aria-label={charName(k, lang)} onClick={() => onChar(k)}>
                  <CharCard k={k} lang={lang} size={cardW} />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className={styles.peekGrid}>
          {others.map((p) => (
            <button key={p.id} type="button" className={styles.ownerPick} onClick={() => onPeek({id: p.id})}>
              <CityPlot bare city={p.city || []} goal={goal} lang={lang} showValues={false} fit={{width: 88, height: 60}} />
              <span className={styles.targetPickOwnerRow}>
                <span className={styles.targetPickCode}>{p.letter}</span>
                <span className={styles.targetPickOwner}>{p.name}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const QUIZ_TO_BID_PAUSE_MS = 2000;

/** Challenge during math/auction: pick a seat; duel waits until characters are dealt. */
function EarlyPyrrhicBar({view, lang, send}) {
  const [open, setOpen] = useState(false);
  if (view.pyrrhicQueued) {
    return <p className={shell.muted}>{tg(lang, 'challengeQueued')}</p>;
  }
  if (!view.pyrrhicEarly || !view.pyrrhicEarly.targets || !view.pyrrhicEarly.targets.length) return null;
  return (
    <div className={shell.card}>
      {open ? (
        <>
          <p className={shell.bigText}>{tg(lang, 'challengePick')}</p>
          <div className={shell.choiceGrid}>
            {view.pyrrhicEarly.targets.map((p) => (
              <button key={p.id} type="button" className="button button--sm" onClick={() => send({action: 'challenge', target: p.id})}>
                {p.name}
              </button>
            ))}
          </div>
          <button type="button" className="button button--secondary button--sm" onClick={() => setOpen(false)}>
            {tg(lang, 'practiceRewardOk')}
          </button>
        </>
      ) : (
        <button type="button" className="button button--primary button--block" onClick={() => setOpen(true)}>
          {tg(lang, 'challengeNow')}
        </button>
      )}
    </div>
  );
}

/** Practice + civil exam share the idle bar (civil hides once the round chance is spent). */
function IdleStudyBar({view, lang, send, practiceOpen, setPracticeOpen, civilOpen, setCivilOpen}) {
  const practiceCan = view.practice && view.practice.can;
  const civilCan = view.civil && view.civil.can;
  const showCivilPanel = civilOpen && view.civil && (civilCan || view.civil.used || view.civil.question);
  if (practiceOpen && practiceCan) {
    return <PracticePanel view={view} lang={lang} send={send} onClose={() => setPracticeOpen(false)} />;
  }
  if (showCivilPanel) {
    return <CivilExamPanel view={view} lang={lang} send={send} onClose={() => setCivilOpen(false)} />;
  }
  if (!practiceCan && !civilCan) return null;
  return (
    <div className={styles.idleActionRow}>
      {practiceCan && (
        <button
          type="button"
          className={`button button--lg ${styles.idleActionBtn}`}
          onClick={() => {
            setCivilOpen(false);
            setPracticeOpen(true);
          }}
        >
          {tg(lang, 'practice')}
          {view.practice.asked > 0 ? ` · ${view.practice.score}/${view.practice.max || PRACTICE_MAX}` : ''}
        </button>
      )}
      {civilCan && (
        <button
          type="button"
          className={`button button--lg button--primary ${styles.idleActionBtn}`}
          onClick={() => {
            setPracticeOpen(false);
            setCivilOpen(true);
          }}
        >
          {tg(lang, 'civil')}
        </button>
      )}
    </div>
  );
}

function SultanPhone({view, lang, send, msLeft = null}) {
  const [inspect, setInspect] = useState(null);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [civilOpen, setCivilOpen] = useState(false);
  const revealKey = view.auctionReveal ? `${view.auctionReveal.round}` : '';
  const [revealDoneFor, setRevealDoneFor] = useState('');
  const showReveal = Boolean(view.auctionReveal && revealKey && revealDoneFor !== revealKey);
  const finishReveal = useCallback(() => setRevealDoneFor(revealKey), [revealKey]);
  const [seenHitAt, setSeenHitAt] = useState(0);
  const news = useMemo(() => {
    const raw = view.news;
    if (!raw || !raw.hits || !raw.hits.length) return raw;
    return {...raw, hits: raw.hits.filter((h) => (h.at || 0) > seenHitAt)};
  }, [view.news, seenHitAt]);
  const newsKey = news
    ? `news-${news.round}-p${news.practice ? `${news.practice.rank}-${news.practice.n}` : '0'}-c${news.command ? `${news.command.kind}-${news.command.roundsLeft}` : '0'}`
    : '';
  const arenaKey = news && news.arena ? `arena-${news.arena.kind}-${news.arena.at}` : '';
  const [newsDoneFor, setNewsDoneFor] = useState('');
  const [arenaDoneFor, setArenaDoneFor] = useState('');
  const [newsChallengeOpen, setNewsChallengeOpen] = useState(false);
  const unseenHits = Boolean(news && news.hits && news.hits.length);
  const showMetaNews = Boolean(news && ((newsKey && newsDoneFor !== newsKey && (news.practice || news.command)) || unseenHits));
  const showArenaNews = Boolean(news && arenaKey && arenaDoneFor !== arenaKey);
  const showNews = showMetaNews || showArenaNews;
  const finishNews = useCallback(() => {
    setNewsChallengeOpen(false);
    if (showMetaNews) {
      setNewsDoneFor(newsKey);
      const latest = ((news && news.hits) || []).reduce((m, h) => Math.max(m, h.at || 0), 0);
      if (latest) setSeenHitAt((prev) => Math.max(prev, latest));
    }
    if (showArenaNews) setArenaDoneFor(arenaKey);
  }, [showMetaNews, showArenaNews, newsKey, arenaKey, news]);
  useEffect(() => {
    if (!showNews) setNewsChallengeOpen(false);
  }, [showNews]);
  // Match host arena timing: auto-dismiss the result when the show window ends.
  useEffect(() => {
    if (!showArenaNews || !news || !news.arena) return undefined;
    const left = Math.max(0, (news.arena.at || 0) + EVENT_SHOW_MS - Date.now());
    const t = window.setTimeout(() => setArenaDoneFor(arenaKey), left + 50);
    return () => window.clearTimeout(t);
  }, [showArenaNews, arenaKey, news && news.arena && news.arena.at]);
  useEffect(() => {
    if (!showNews || inspect || newsChallengeOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Enter' && e.key !== 'Escape') return;
      e.preventDefault();
      finishNews();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showNews, inspect, newsChallengeOpen, finishNews]);
  // After the last math answer, linger on the review so the result is readable before bids.
  const wasQuiz = useRef(false);
  const [quizHold, setQuizHold] = useState(false);
  useEffect(() => {
    if (!view.practice || !view.practice.can) setPracticeOpen(false);
  }, [view.practice && view.practice.can, view.kind, view.round]);
  useEffect(() => {
    if (!view.civil) setCivilOpen(false);
    else if (view.civil.used && !view.civil.won && !view.civil.last) setCivilOpen(false);
  }, [view.civil && view.civil.can, view.civil && view.civil.used, view.kind, view.round]);
  useLayoutEffect(() => {
    if (view.kind === 'quiz') {
      wasQuiz.current = true;
      setQuizHold(false);
      return;
    }
    if (view.kind === 'bid' && wasQuiz.current && view.quiz && view.quiz.length) {
      wasQuiz.current = false;
      setQuizHold(true);
      return;
    }
    wasQuiz.current = false;
  }, [view.kind, view.round]);
  useEffect(() => {
    if (!quizHold) return undefined;
    const t = window.setTimeout(() => setQuizHold(false), QUIZ_TO_BID_PAUSE_MS);
    return () => window.clearTimeout(t);
  }, [quizHold, view.round]);
  // Looking at someone else's city: null (mine), {id: null} (everyone) or {id}. Back to mine on a new round or when my turn begins.
  const [peek, setPeek] = useState(null);
  const myTurnKey = view.kind === 'turn' && view.turn ? `${view.round}-${view.turn.card}` : null;
  const lastTurnKey = useRef(myTurnKey);
  useEffect(() => setPeek(null), [view.round, view.kind === 'over']);
  useEffect(() => {
    // A question in the middle of my turn comes back to the same turn: only a new one resets.
    if (!myTurnKey || myTurnKey === lastTurnKey.current) return;
    lastTurnKey.current = myTurnKey;
    setPeek(null);
  }, [myTurnKey]);
  const closeInspect = () => setInspect(null);
  const openChar = (key, extra = {}) => {
    const held = (view.mine || []).find((c) => c.key === key);
    setInspect({
      kind: 'char',
      key,
      madness: Boolean(view.madness),
      chaBonus: held && held.chaBonus ? held.chaBonus : 0,
      ...extra,
    });
  };
  const openDistrict = (key, extra = {}) => setInspect({kind: 'district', key, ...extra});
  const openEvent = (ev) =>
    setInspect({
      kind: 'event',
      key: ev.kind,
      frame: ev.frame,
      reward: ev.reward,
      due: ev.due,
      round: view.round,
      roundsLeft: ev.roundsLeft,
      failed: ev.failed,
      letter: view.letter || null,
      action:
        view.canRedraw && !ev.failed
          ? {
              label: tg(lang, 'redraw'),
              onClick: () => send({action: 'redraw'}),
            }
          : undefined,
    });

  const modal = <CardInspect item={inspect} lang={lang} onClose={closeInspect} />;
  const revealModal =
    showReveal && view.auctionReveal && !showNews ? (
      <AuctionReveal
        reveal={view.auctionReveal}
        me={view.me}
        lang={lang}
        onDone={finishReveal}
        paused={Boolean(inspect)}
        openChar={(key) =>
          openChar(key, {
            married: ((view.mine || []).find((c) => c.key === key) || {}).married || null,
          })
        }
      />
    ) : null;
  const newsArena = showArenaNews && news.arena ? news.arena : null;
  const newsArenaResult = newsArena ? arenaResultLine(newsArena, lang) : '';
  const newsArenaSide = (side, which) => {
    if (!side) return null;
    const keys = side.card ? [side.card] : [...(side.cards || []), ...(side.allyCards || [])];
    const lost = newsArena.kind === 'pyrrhic' && side.card && newsArena.lost === side.card;
    const aWins =
      newsArena.kind === 'marriage'
        ? Boolean(newsArena.ok)
        : newsArena.kind === 'conquest'
          ? Boolean(newsArena.won)
          : Boolean(newsArena.a && newsArena.b && newsArena.a.total > newsArena.b.total);
    const win = newsArena.kind !== 'extravagance' && (which === 'a' ? aWins : !aWins);
    return (
      <div className={styles.newsArenaSide} data-side={which} data-lost={lost || undefined} data-win={win || undefined}>
        <div className={styles.newsArenaCards}>
          {keys.slice(0, 4).map((k) => (
            <CharCard key={k} k={k} lang={lang} size={keys.length > 1 ? 40 : 64} stats={view.statsOn} />
          ))}
        </div>
        <span className={styles.newsArenaWho}>
          <b>{side.letter}</b> {side.name}
          {side.allyLetter ? ` + ${side.allyLetter}` : ''}
        </span>
        {side.total != null && newsArena.kind !== 'extravagance' && <span className={styles.newsArenaTotal}>{side.total}</span>}
      </div>
    );
  };
  const newsModal = showNews ? (
    <div className={styles.practiceRewardScrim} role="dialog" aria-label={tg(lang, 'newsTitle')} onClick={finishNews}>
      <div className={styles.practiceRewardCard} onClick={(e) => e.stopPropagation()}>
        <p className={styles.newsTitle}>{newsArena ? tg(lang, `arena_${newsArena.kind}`) : tg(lang, 'newsTitle')}</p>
        {newsArena && (
          <div className={styles.newsArenaBlock}>
            {newsArena.kind === 'extravagance' ? (
              <>
                {newsArenaSide(newsArena.a, 'a')}
                <ul className={styles.newsArenaGifts}>
                  {(newsArena.gifts || []).map((g) => (
                    <li key={g.id}>
                      <b>{g.letter}</b> {g.name} +{g.n}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className={styles.newsArenaRow}>
                {newsArenaSide(newsArena.a, 'a')}
                <span className={styles.newsArenaVs}>vs</span>
                {newsArenaSide(newsArena.b, 'b')}
              </div>
            )}
            {newsArena.kind === 'conquest' && newsArena.card && DISTRICT[newsArena.card] && (
              <div className={styles.newsHitArts}>
                {(newsArena.a && newsArena.a.cards ? newsArena.a.cards : newsArena.a && newsArena.a.card ? [newsArena.a.card] : [])
                  .slice(0, 3)
                  .map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={styles.cardButton}
                      aria-label={charName(k, lang)}
                      onClick={() => openChar(k)}>
                      <CharCard k={k} lang={lang} size={56} stats={view.statsOn} />
                    </button>
                  ))}
                <button
                  type="button"
                  className={styles.cardButton}
                  aria-label={`${(newsArena.b && newsArena.b.letter) || ''} ${L(DISTRICT[newsArena.card], lang)}`.trim()}
                  onClick={() => openDistrict(newsArena.card, {letter: (newsArena.b && newsArena.b.letter) || null})}>
                  <DistrictCard k={newsArena.card} lang={lang} size={56} letter={(newsArena.b && newsArena.b.letter) || null} />
                </button>
              </div>
            )}
            {newsArenaResult && (
              <p className={styles.newsArenaResult} data-tone={arenaTone(newsArena) || undefined}>
                {newsArenaResult}
              </p>
            )}
          </div>
        )}
        {showMetaNews && news.command && (
          <div className={styles.newsCommandBlock}>
            <p className={styles.newsGotLabel}>{tg(lang, 'newsCommand')}</p>
            <button
              type="button"
              className={styles.cardButton}
              aria-label={L(EVENTS[news.command.kind], lang)}
              onClick={() => openEvent(news.command)}>
              <EventCard ev={news.command} lang={lang} size={88} dueBadge={news.command.roundsLeft} />
            </button>
            <p className={styles.newsCommandHint}>{tg(lang, 'commandDeadlineWarn', {n: news.command.roundsLeft})}</p>
            {news.challengeQueued && <p className={styles.newsCommandHint}>{tg(lang, 'challengeQueued')}</p>}
            {news.canChallenge && news.challengeTargets && news.challengeTargets.length > 0 && (
              newsChallengeOpen ? (
                <>
                  <p className={styles.newsGotLabel}>{tg(lang, 'challengePick')}</p>
                  <div className={shell.choiceGrid}>
                    {news.challengeTargets.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className="button button--sm"
                        onClick={() => {
                          send({action: 'challenge', target: p.id});
                          finishNews();
                        }}>
                        {p.name}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <button type="button" className="button button--primary button--block" onClick={() => setNewsChallengeOpen(true)}>
                  {tg(lang, 'challengeNow')}
                </button>
              )
            )}
          </div>
        )}
        {showMetaNews &&
          [
            ['newsWins', (news.hits || []).filter((h) => h.win)],
            ['newsHits', (news.hits || []).filter((h) => !h.win)],
          ].map(([label, list]) => list.length > 0 && (
          <div key={label} className={styles.newsHitsBlock}>
            <p className={styles.newsGotLabel}>{tg(lang, label)}</p>
            <ul className={styles.newsHits}>
              {list.map((h, i) => {
                const roleKeys = h.roles && h.roles.length ? h.roles : h.role ? [h.role] : [];
                const role = roleKeys.map((k) => charName(k, lang)).filter(Boolean).join(' · ');
                const x = h.card && DISTRICT[h.card] ? L(DISTRICT[h.card], lang) : h.guess ? charName(h.guess, lang) : '';
                const code = h.code || '';
                const who = `${h.actorLetter} · ${h.actorName}`;
                return (
                  <li key={`${h.at}-${i}`} className={styles.newsHit}>
                    <div className={styles.newsHitArts}>
                      {roleKeys.slice(0, 3).map((k) =>
                        charOf(k) ? (
                          <button
                            key={k}
                            type="button"
                            className={styles.cardButton}
                            aria-label={charName(k, lang)}
                            onClick={() => openChar(k)}>
                            <CharCard k={k} lang={lang} size={52} stats={view.statsOn} />
                          </button>
                        ) : null,
                      )}
                      {h.card && DISTRICT[h.card] ? (
                        <button
                          type="button"
                          className={styles.cardButton}
                          aria-label={`${code} ${x}`.trim()}
                          onClick={() => openDistrict(h.card, {letter: code || null})}>
                          <DistrictCard k={h.card} lang={lang} size={56} letter={code || null} />
                        </button>
                      ) : null}
                      {h.guess && charOf(h.guess) ? (
                        <button
                          type="button"
                          className={styles.cardButton}
                          aria-label={charName(h.guess, lang)}
                          onClick={() => openChar(h.guess)}>
                          <CharCard k={h.guess} lang={lang} size={52} stats={view.statsOn} />
                        </button>
                      ) : null}
                    </div>
                    <p className={styles.newsHitText}>
                      {tg(lang, `${h.win ? 'newsWin' : 'newsHit'}_${h.kind}`, {who, role, x, n: h.n, code})}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {showMetaNews && news.practice && (
          <>
            <p className={styles.practiceRewardPlus}>
              {tg(lang, 'practiceRewardPlus', {n: news.practice.n})}
              <span className={styles.practiceRewardCoins} aria-hidden="true">
                <CoinStack n={news.practice.n} size="sm" />
              </span>
            </p>
            <p className={styles.practiceRewardRank}>{tg(lang, 'practiceRewardRank', {rank: news.practice.rank})}</p>
            {news.practice.perfect && <p className={styles.practiceRewardRank}>{tg(lang, 'practiceRewardPerfect')}</p>}
          </>
        )}
        <button type="button" className="button" onClick={finishNews}>
          {tg(lang, 'practiceRewardOk')}
        </button>
      </div>
    </div>
  ) : null;

  const status = (
    <div className={shell.card}>
      <div className={styles.roundRow}>
        <p className={shell.kicker}>
          {tg(lang, 'round', {n: view.round})} · {tg(lang, 'gold', {n: view.gold})} {view.crown && crown}
        </p>
        <div className={styles.myTreasure}>
          <CoinStack n={view.gold} animateJoin size="sm" persistKey={view.me ? `treasure-${view.me}` : null} />
          {view.goldGain > 0 && (
            <span className={styles.goldGainThisTurn} title={tg(lang, 'goldGainTurn', {n: view.goldGain})}>
              {tg(lang, 'goldGainTurn', {n: view.goldGain})}
            </span>
          )}
        </div>
      </div>
      {view.out && <p className={styles.last}>{tg(lang, 'youAreOut')}</p>}
      {(view.mine.length > 0 || view.hand.length > 0 || view.events.length > 0) && (
        <div className={styles.heldRow}>
          {view.mine.map((c) => (
            <button key={c.key} type="button" className={styles.cardButton} onClick={() => openChar(c.key, {married: c.married || null})}>
              <CharCard k={c.key} lang={lang} size={52} stats={view.statsOn} />
            </button>
          ))}
          {view.events.map((e) => (
            <button
              key={e.kind}
              type="button"
              className={`${styles.cardButton} ${e.failed ? styles.commandFailed : ''} ${e.can ? styles.commandReady : ''} ${e.can && e.roundsLeft <= 1 ? styles.commandUrgent : ''}`}
              onClick={() => openEvent(e)}>
              <EventCard ev={e} lang={lang} size={52} dueBadge={e.roundsLeft} />
            </button>
          ))}
          {view.hand.map((c) => (
            <button
              key={c.uid}
              type="button"
              className={`${styles.cardButton} ${c.ok ? styles.buildable : ''}`}
              aria-pressed={c.ok || undefined}
              onClick={() =>
                openDistrict(c.key, {
                  gold: view.gold,
                  action: c.ok
                    ? {
                        label: tg(lang, 'buildThis'),
                        onClick: () => send({action: 'build', uid: c.uid, card: view.turn.card}),
                      }
                    : undefined,
                })
              }>
              {/* Card shape is shorter than tall agent art; ~1.9/1.4 keeps heights matched. */}
              <DistrictCard k={c.key} lang={lang} size={70} />
            </button>
          ))}
        </div>
      )}
      <PhoneCity
        city={view.city}
        goal={view.goal}
        color={(view.players.find((p) => p.id === view.me) || {}).color}
        letter={view.letter}
        lang={lang}
        onTap={(c, who) => openDistrict(c.key, {invest: who ? Math.max(0, (c.value || 0) - DISTRICT[c.key].cost) : c.invest, letter: who ? who.letter : undefined})}
        others={view.players.filter((p) => p.id !== view.me)}
        peek={peek}
        onPeek={setPeek}
        onChar={(k) => openChar(k)}
      />
    </div>
  );

  if (view.kind === 'over') {
    const card = view.scoreCard || {total: view.score || 0, lines: [], effects: [], buildings: []};
    return (
      <>
        {view.says && <div className={`${shell.card} ${styles.saysResult}`} data-result={view.says}>{view.says === 'win' ? tg(lang, 'saysWin') : `${tg(lang, 'saysLose', {x: ''})}`}</div>}
        <div className={shell.card}>
          <ScoreReveal
            card={card}
            lang={lang}
            compact
            title={tg(lang, 'scoreParts')}
            onBuilding={(b) => openDistrict(b.key, {invest: b.invest || 0})}
          />
        </div>
        {view.mathStats && <MathMineStats stats={view.mathStats} lang={lang} />}
        {status}
        {newsModal}
        {modal}
      </>
    );
  }
  if (view.kind === 'dice') {
    return (
      <>
        <DiceDuelView view={view} lang={lang} send={send} />
        {status}
        {newsModal}
        {modal}
      </>
    );
  }
  if (view.kind === 'prompt') {
    return (
      <>
        <PromptCard view={view} lang={lang} send={send} openChar={openChar} />
        {status}
        {newsModal}
        {modal}
      </>
    );
  }
  if (view.kind === 'draft') {
    const draftGroups = groupBidLots(view.available);
    return (
      <>
        <p className={shell.bigText}>{tg(lang, 'pickChar', {n: view.picksLeft})}</p>
        <div className={styles.cards}>
          {draftGroups.map((g) => {
            const couple = g.members.length > 1;
            const ok = g.members.some((c) => c.ok);
            const pickKey = (g.members.find((c) => c.ok) || g.members[0]).key;
            const label = couple ? g.members.map((m) => charName(m.key, lang)).join(' + ') : tg(lang, 'pickThis');
            return (
              <button
                key={g.primary}
                type="button"
                className={`${styles.cardButton} ${styles.draftOption}`}
                data-couple={couple || undefined}
                disabled={!ok}
                onClick={() =>
                  openChar(pickKey, {
                    married: couple ? g.keys.filter((k) => k !== pickKey) : null,
                    action: ok
                      ? {
                          label,
                          onClick: () => send({action: 'draft', card: pickKey}),
                        }
                      : {label: tg(lang, 'pickThis'), disabled: true},
                  })
                }>
                <div className={styles.bidArt}>
                  {couple ? (
                    <div className={styles.bidStack} style={{'--stack': g.members.length}}>
                      {g.members.map((c, i) => (
                        <span key={c.key} className={styles.bidCard} style={{'--i': i}}>
                          <CharCard k={c.key} lang={lang} size={64} />
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className={styles.bidCard}>
                      <CharCard k={g.primary} lang={lang} size={70} />
                    </span>
                  )}
                </div>
                {view.statsOn && (
                  <span className={styles.statBadge}>
                    {g.members
                      .map((m) => {
                        const ch = charOf(m.key);
                        return ch ? (couple && ch.n != null ? `${ch.n} ${statLine(ch, lang)}` : statLine(ch, lang)) : '';
                      })
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                )}
                <span className={styles.abilityText}>{charAbility(pickKey, lang, Boolean(view.madness))}</span>
              </button>
            );
          })}
        </div>
        {status}
        {newsModal}
        {modal}
      </>
    );
  }
  if (view.kind === 'quiz' || quizHold) {
    return (
      <>
        <QuizView view={view} lang={lang} send={send} pausing={quizHold} />
        <EarlyPyrrhicBar view={view} lang={lang} send={send} />
        {status}
        {newsModal}
        {modal}
      </>
    );
  }
  if (view.kind === 'bid') {
    const bidStudy =
      view.bid && view.bid.placed ? (
        <IdleStudyBar
          view={view}
          lang={lang}
          send={send}
          practiceOpen={practiceOpen}
          setPracticeOpen={setPracticeOpen}
          civilOpen={civilOpen}
          setCivilOpen={setCivilOpen}
        />
      ) : null;
    return (
      <>
        <BidView view={view} lang={lang} send={send} openChar={openChar} openEvent={openEvent} msLeft={msLeft} />
        <EarlyPyrrhicBar view={view} lang={lang} send={send} />
        {bidStudy}
        {status}
        {newsModal}
        {modal}
      </>
    );
  }
  if (view.kind === 'pyrrhic') {
    const ev = view.events.find((e) => e.kind === 'pyrrhic');
    return (
      <>
        <button type="button" className={styles.cardButton} onClick={() => openEvent(ev)}>
          <EventCard ev={ev} lang={lang} size={70} />
        </button>
        <p className={shell.bigText}>{tg(lang, 'challengeWho')}</p>
        <div className={shell.choiceGrid}>
          {view.targets.map((p) => (
            <button key={p.id} type="button" className="button button--sm" onClick={() => send({action: 'challenge', target: p.id})}>
              {p.name}
            </button>
          ))}
        </div>
        <p className={shell.muted}>{tg(lang, 'skip')}: {tg(lang, 'waiting')}</p>
        {status}
        {newsModal}
        {revealModal}
        {modal}
      </>
    );
  }
  if (view.kind === 'turn') {
    return (
      <>
        {view.prompt && <PromptCard view={view} lang={lang} send={send} openChar={openChar} />}
        <TurnView view={view} lang={lang} send={send} openChar={openChar} openDistrict={openDistrict} openEvent={openEvent} />
        {status}
        {newsModal}
        {revealModal}
        {modal}
      </>
    );
  }
  const softOpen =
    view.soft &&
    (view.soft.reserve.length > 0 || view.soft.marry || view.soft.conquer || view.soft.extravagance);
  return (
    <>
      {view.legacy ? (
        <p className={shell.waiting}>{tg(lang, 'legacy')}</p>
      ) : view.waitFor ? (
        <p className={shell.waiting}>{tg(lang, 'waitFor', {name: view.waitFor})}</p>
      ) : view.phase === 'draft' && !view.mine.length ? (
        <p className={shell.waiting}>{tg(lang, 'waitDraft')}</p>
      ) : view.mine.length === 0 && view.phase !== 'call' ? (
        <p className={shell.waiting}>{tg(lang, 'nextRound')}</p>
      ) : view.turnDone && !softOpen ? (
        <p className={shell.muted}>{tg(lang, 'turnDone')}</p>
      ) : null}
      {softOpen && <SoftPanel view={view} lang={lang} send={send} openChar={openChar} />}
      <IdleStudyBar
        view={view}
        lang={lang}
        send={send}
        practiceOpen={practiceOpen}
        setPracticeOpen={setPracticeOpen}
        civilOpen={civilOpen}
        setCivilOpen={setCivilOpen}
      />
      {status}
      {view.canPlan && (view.autoPlayed || view.plan) && view.mine.length > 0 && !view.turnDone && !view.waitFor && (
        <PlanFold view={view} lang={lang} send={send} />
      )}
      {newsModal}
      {revealModal}
      {modal}
    </>
  );
}

/**
 * End-game tally: district cards slide in (4-up), total top-right; bonuses under.
 * `title` is the player label; `onBuilding` opens a district inspect modal.
 */
function ScoreReveal({card, lang, compact = false, title = null, onBuilding = null}) {
  const buildings = card.buildings || [];
  const bonuses = (card.lines || []).filter((row) => row.id !== 'districts');
  const steps = [
    ...buildings.map((b) => ({type: 'building', ...b})),
    ...bonuses.map((row) => ({type: 'bonus', ...row})),
  ];
  const [step, setStep] = useState(0);
  const [skip, setSkip] = useState(false);
  useEffect(() => {
    setStep(0);
    setSkip(false);
  }, [card]);
  useEffect(() => {
    if (skip || step >= steps.length) return undefined;
    const ms = steps[step]?.type === 'building' ? 280 : 220;
    const t = window.setTimeout(() => setStep((n) => n + 1), ms);
    return () => window.clearTimeout(t);
  }, [step, skip, steps.length]);
  const shown = skip ? steps.length : step;
  const visible = steps.slice(0, shown);
  const total = visible.reduce((n, row) => n + (row.pts || 0), 0);
  const done = shown >= steps.length;
  const latest = visible[visible.length - 1];
  const shownBuildings = visible.filter((row) => row.type === 'building');
  const shownBonuses = visible.filter((row) => row.type === 'bonus');
  return (
    <div className={`${styles.scoreReveal} ${compact ? styles.scoreRevealCompact : ''}`}>
      <div className={styles.scoreRevealHead}>
        <p className={styles.scoreRevealTitle}>{title || tg(lang, 'scoreParts')}</p>
        <p className={styles.scoreRevealTotal} data-bump={latest ? `${shown}-${latest.pts}` : undefined}>
          <span>{tg(lang, 'scoreTotal')}</span>
          <b key={total}>{total}</b>
        </p>
      </div>
      <div className={styles.scoreRevealCards} aria-live="polite">
        {shownBuildings.map((b) => {
          const Tag = onBuilding ? 'button' : 'span';
          return (
            <Tag
              key={b.uid || b.key}
              type={onBuilding ? 'button' : undefined}
              className={styles.scoreRevealCard}
              data-fresh={latest && latest.uid === b.uid ? '1' : undefined}
              onClick={onBuilding ? () => onBuilding(b) : undefined}>
              <DistrictCard k={b.key} lang={lang} size={compact ? 56 : 72} />
              <span className={styles.scoreRevealAdd}>+{b.pts}</span>
            </Tag>
          );
        })}
      </div>
      {shownBonuses.length > 0 && (
        <ul className={styles.scoreRevealLog}>
          {shownBonuses.map((row, i) => (
            <li key={`${row.id || i}`} data-fresh={latest && latest.type === 'bonus' && latest.id === row.id ? '1' : undefined}>
              <span>{L(row, lang)}</span>
              <b>+{row.pts}</b>
            </li>
          ))}
        </ul>
      )}
      {!done && (
        <button type="button" className={`button button--sm button--secondary ${styles.scoreRevealSkip}`} onClick={() => setSkip(true)}>
          {tg(lang, 'scoreSkip')}
        </button>
      )}
      {done && card.effects && card.effects.length > 0 && (
        <div className={styles.scoreRevealEffects}>
          <b>{tg(lang, 'scoreEffects')}</b>
          <ul className={styles.scoreEffects}>
            {card.effects.map((fx, n) => (
              <li key={n}>{L(fx, lang)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const pctOf = (ok, n) => (n ? Math.round((100 * ok) / n) : 0);

/** Small CSS card-back for hand counts (replaces the playing-card emoji). */
function HandIcon({big = false}) {
  return <span className={styles.handIcon} data-big={big || undefined} aria-hidden="true" />;
}

const TOP_CHARS = 3;

/** Host end screen: the table’s math total, plus the focused player’s most chosen characters. */
function FinalStats({s, id, name, lang, onChar}) {
  const stats = Object.values(s.mathStats || {});
  const ok = stats.reduce((sum, m) => sum + (m.ok || 0), 0);
  const n = stats.reduce((sum, m) => sum + (m.ok || 0) + (m.wrong || 0), 0);
  const top = Object.entries((s.charPicks && s.charPicks[id]) || {})
    .filter(([k]) => charOf(k))
    .sort((a, b) => b[1] - a[1] || byCharNum(a[0], b[0]))
    .slice(0, TOP_CHARS);
  if (!n && !top.length) return null;
  return (
    <div className={styles.mathGroup}>
      {n > 0 && (
        <p className={styles.mathGroupHead}>
          {tg(lang, 'mathGroupTitle')} · {tg(lang, 'mathGroupTotal', {n, ok, pct: pctOf(ok, n)})}
        </p>
      )}
      {top.length > 0 && (
        <>
          <p className={styles.mathGroupHead}>{tg(lang, 'topChars', {name})}</p>
          <div className={styles.topChars}>
            {top.map(([k, count], i) => (
              <button key={k} type="button" className={`${styles.cardButton} ${styles.topChar}`} aria-label={charName(k, lang)} onClick={() => onChar(k)}>
                <span className={styles.topCharRank}>{i + 1}</span>
                <CharCard k={k} lang={lang} size={56} />
                <span className={styles.topCharCount}>{tg(lang, 'topCharsCount', {n: count})}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** Phone end screen: your totals, a per-round chart, per-source split, and every calculation. */
function MathMineStats({stats, lang}) {
  const ok = stats.ok || 0;
  const wrong = stats.wrong || 0;
  const n = ok + wrong;
  const rounds = Object.entries(stats.rounds || {})
    .map(([r, v]) => ({r: Number(r), ok: v.ok || 0, wrong: v.wrong || 0}))
    .sort((a, b) => a.r - b.r);
  const max = Math.max(1, ...rounds.map((x) => x.ok + x.wrong));
  const history = [...(stats.history || [])].reverse();
  return (
    <div className={`${shell.card} ${styles.mathMine}`}>
      <p className={shell.kicker}>{tg(lang, 'mathMineTitle')}</p>
      {!n ? (
        <p className={shell.muted}>{tg(lang, 'mathNone')}</p>
      ) : (
        <>
          <p className={styles.mathMineTotal}>
            {tg(lang, 'mathMineTotal', {ok, wrong, n})} · {pctOf(ok, n)}%
          </p>
          <p className={shell.muted}>{tg(lang, 'mathPerRound')}</p>
          <div className={styles.mathChart} role="img" aria-label={tg(lang, 'mathPerRound')}>
            {rounds.map((x) => (
              <span key={x.r} className={styles.mathChartCol}>
                <span className={styles.mathChartStack}>
                  <span className={styles.mathChartWrong} style={{height: `${(100 * x.wrong) / max}%`}} title={`✗ ${x.wrong}`} />
                  <span className={styles.mathChartOk} style={{height: `${(100 * x.ok) / max}%`}} title={`✓ ${x.ok}`} />
                </span>
                <span className={styles.mathChartLabel}>{tg(lang, 'mathRoundShort', {n: x.r})}</span>
              </span>
            ))}
          </div>
          <div className={styles.mathSrcRow}>
            {Object.entries(stats.src || {}).map(([k, v]) => (
              <span key={k} className={styles.mathSrcChip}>
                {tg(lang, `mathSrc_${k}`)} · ✓{v.ok || 0} ✗{v.wrong || 0}
              </span>
            ))}
          </div>
          <p className={shell.muted}>{tg(lang, 'mathHistory')}</p>
          <ul className={styles.mathHistory}>
            {history.map((h, i) => (
              <li key={i} className={styles.mathHistoryItem} data-ok={h.ok || undefined}>
                <span className={styles.mathHistoryMark}>{h.ok ? '✓' : '✗'}</span>
                <span className={styles.mathHistoryQ}>
                  {h.lines ? fillQuizLines(h.lines, h.given === '' ? '—' : h.given, lang) : lang === 'zh' && h.textZh ? h.textZh : h.text}
                  {!h.lines && <> → {h.given === '' ? '—' : h.given}</>}
                </span>
                {!h.ok && (
                  <span className={styles.mathHistoryAns}>
                    = <MathRich text={String(h.a)} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/** Final host screen: pick a city for the left breakdown (default 1st); rank + points on each tile. */
function SultanFinal({g, s, lang}) {
  const name = (id) => (g.players[id] ? g.players[id].name : '?');
  const ranked = React.useMemo(() => [...s.seats].sort((a, b) => (s.scores[b] || 0) - (s.scores[a] || 0) || letterOf(s, a).localeCompare(letterOf(s, b))), [s]);
  const rankOf = (id) => ranked.indexOf(id) + 1;
  const [focus, setFocus] = useState(ranked[0] || s.winner || s.seats[0]);
  const [inspect, setInspect] = useState(null);
  useEffect(() => {
    if (!focus || !s.seats.includes(focus)) setFocus(ranked[0] || s.seats[0]);
  }, [focus, ranked, s.seats]);
  const n = s.seats.length;
  const cityScale = n > 24 ? 0.4 : n > 12 ? 0.62 : n > 6 ? 0.9 : 1.05;
  const focusCard = (s.scoreCards && s.scoreCards[focus]) || {total: s.scores[focus] || 0, lines: [], effects: [], buildings: []};
  const onSeat = (id) => setFocus(id);
  return (
    <>
      <SeatRing
        g={g}
        ids={ranked}
        focus="seats"
        mark={(id) => letterOf(s, id)}
        highlight={(id) => id === focus}
        onSeat={onSeat}
        feature={(id) => (
          <span className={styles.finalCity} data-selected={id === focus || undefined} data-rank={rankOf(id)}>
            <span className={styles.finalRank}>{tg(lang, 'scoreRank', {n: rankOf(id)})}</span>
            <span className={styles.finalPts}>{tg(lang, 'points', {n: s.scores[id] || 0})}</span>
            <CityPlot
              city={s.city[id].map((u) => ({uid: u, key: s.cards[u], value: valueOf(s, u)}))}
              goal={s.st.goal}
              color={g.players[id]?.color}
              scale={cityScale}
              lang={lang}
              onTap={(c) => {
                setFocus(id);
                setInspect({kind: 'district', key: c.key, invest: s.invest[c.uid] || 0, letter: letterOf(s, id)});
              }}
            />
          </span>
        )}
        badge={(id) => (
          <>
            {s.crown === id && crown}
            <span className={styles.stat}>
              {coin}
              {s.gold[id]}
            </span>
            <span className={styles.stat}><HandIcon />{s.hand[id].length}</span>
          </>
        )}>
        <div className={styles.final}>
          {s.says ? (
            <>
              <div className={styles.saysResult} data-result={s.says.result}>
                {s.says.result === 'win' ? tg(lang, 'saysWin') : `${tg(lang, 'saysLose', {x: s.says.missed ? L(EVENTS[s.says.missed.kind], lang) : ''})}`}
              </div>
              <p className={shell.kicker}>{tg(lang, 'mvp', {name: `${letterOf(s, s.winner)} · ${name(s.winner)}`})}</p>
            </>
          ) : (
            <p className={shell.kicker}>{tg(lang, 'final')}</p>
          )}
          <ScoreReveal
            key={focus}
            card={focusCard}
            lang={lang}
            title={`${letterOf(s, focus)} · ${name(focus)}`}
            onBuilding={(b) => setInspect({kind: 'district', key: b.key, invest: b.invest || 0, letter: letterOf(s, focus)})}
          />
          <FinalStats s={s} id={focus} name={name(focus)} lang={lang} onChar={(k) => setInspect({kind: 'char', key: k, madness: s.st.mode === 'madness' || s.st.mode === 'says'})} />
        </div>
      </SeatRing>
      <CardInspect item={inspect} lang={lang} onClose={() => setInspect(null)} />
      <EventModal s={s} g={g} lang={lang} name={name} />
    </>
  );
}

/** Shared contested roll: each side sees a 3D die; tap before auto for +1. */
function DiceDuelView({view, lang, send}) {
  const d = view.dice;
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!d || d.revealed) return undefined;
    const id = window.setInterval(() => setTick((n) => n + 1), 250);
    return () => window.clearInterval(id);
  }, [d, d && d.revealed, d && d.deadline]);
  if (!d) return null;
  const left = Math.max(0, Math.ceil(((d.deadline || 0) - Date.now()) / 1000));
  const sides = Object.values(d.sides);
  const army = (keys) => (keys || []).reduce((n, k) => n + ((charOf(k) && charOf(k).combat) || 0), 0);
  const baseOf = (side) => {
    if (side.baseStat != null) return side.baseStat;
    if (d.kind === 'marriage' && side.card && charOf(side.card)) return charOf(side.card).charisma;
    if (d.kind === 'pyrrhic' && side.card && charOf(side.card)) return charOf(side.card).combat;
    if (d.kind === 'conquest' && side.cards) {
      const combat = army(side.cards);
      return side.key === 'b' ? combat + (d.districtValue || 0) + (d.militaryBonus || 0) : combat;
    }
    return null;
  };
  return (
    <div className={`${shell.card} ${styles.diceDuelPhone}`}>
      <p className={shell.bigText}>{tg(lang, d.revealed ? 'rollSettling' : 'rollDice')}</p>
      {!d.revealed && <p className={shell.muted}>{tg(lang, 'rollAuto', {n: left})}</p>}
      <div className={styles.diceDuelRow}>
        {sides.map((side) => (
          <div key={side.key || `${side.letter}-${side.card || ''}`} className={styles.diceDuelCol}>
            <FortuneDicePair
              fortune={side.fortune}
              face={side.face}
              launched={side.launched}
              bonus={side.bonus}
              base={baseOf(side)}
              mine={side.mine}
              label={side.letter || side.name}
              hint={side.mine && !side.launched ? tg(lang, 'rollDice') : undefined}
              onLaunch={side.mine && !side.launched && !d.revealed ? () => send({action: 'launchDice'}) : undefined}
            />
            {side.card ? (
              <CharCard k={side.card} lang={lang} size={48} stats={view.statsOn} />
            ) : (
              side.cards &&
              side.cards.length > 0 && (
                <span className={styles.modalCards}>
                  {side.cards.slice(0, 3).map((k) => (
                    <CharCard key={k} k={k} lang={lang} size={36} />
                  ))}
                </span>
              )
            )}
            {d.kind === 'conquest' && side.key === 'b' && (d.militaryBonus || 0) > 0 && (
              <span className={styles.militaryBonus} title={tg(lang, 'militaryBonusHint')}>
                {tg(lang, 'militaryBonus', {n: d.militaryBonus})}
              </span>
            )}
            {d.revealed && side.fortune && side.fortune.doubles && <p className={`${shell.muted} ${styles.afterRoll}`} style={AFTER_ROLL}>{tg(lang, 'fortuneDoubles')}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Host float over a seat’s city when that player misses a math question. */
function MathMissFloat({miss, lang}) {
  const promptLines = (miss.lines || []).filter((line) => !/^\s*\?\s*$/.test(lineText(line, lang)));
  return (
    <div className={styles.mathMiss} aria-hidden="true">
      <span className={styles.mathMissPrompt}>{fillQuizLines(promptLines, null, lang)}</span>
      <span className={styles.mathMissGiven}>
        {tg(lang, 'quizYours')}: <s>{miss.given ? <MathRich text={miss.given} /> : '—'}</s>
      </span>
      <span className={styles.mathMissAns}>
        {tg(lang, 'quizAnswer')}: <b>{miss.a ? <MathRich text={miss.a} /> : '—'}</b>
      </span>
    </div>
  );
}

/** Bottom-of-page toggle for the weak Wi-Fi planner (only offered after the autopilot played for you). */
function PlanFold({view, lang, send}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.planFold}>
      <button type="button" className="button button--sm button--secondary" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {tg(lang, 'planToggle')} {view.plan ? '✓' : ''} {open ? '▴' : '▾'}
      </button>
      {open && <PlanPanel view={view} lang={lang} send={send} />}
    </div>
  );
}

/**
 * Queue a turn ahead (weak Wi-Fi): income, districts to build in order, and
 * whether to end the turn. The host keeps it and plays it the moment this
 * player's character is called (rules.js runPlan).
 */
function PlanPanel({view, lang, send}) {
  const saved = view.plan;
  const [income, setIncome] = useState(saved ? saved.income : 'gold');
  const [builds, setBuilds] = useState(saved ? saved.builds : []);
  const [end, setEnd] = useState(saved ? saved.end : true);
  const hand = view.hand || [];
  const toggleBuild = (uid) =>
    setBuilds((list) => (list.includes(uid) ? list.filter((u) => u !== uid) : list.length < PLAN_MAX_BUILDS ? [...list, uid] : list));
  const draft = {income, builds: builds.filter((u) => hand.some((c) => c.uid === u)), end};
  const same = saved && saved.income === draft.income && saved.end === draft.end && JSON.stringify(saved.builds) === JSON.stringify(draft.builds);
  const radio = (value, label) => (
    <button type="button" role="radio" aria-checked={income === value} className="button button--sm button--secondary" onClick={() => setIncome(value)}>
      {label}
    </button>
  );
  return (
    <div className={`${shell.card} ${styles.planPanel}`}>
      <p className={shell.kicker}>{tg(lang, 'planTitle')}</p>
      <p className={shell.muted}>{tg(lang, 'planLead')}</p>
      <div className={shell.buttonRow}>
        <span>{tg(lang, 'planIncome')}</span>
        {radio('gold', tg(lang, 'takeGold'))}
        {radio('cards', tg(lang, 'takeCards'))}
        {radio(null, tg(lang, 'planAsk'))}
      </div>
      <p className={shell.muted}>{tg(lang, 'planBuilds')}</p>
      {hand.length ? (
        <div className={styles.heldRow}>
          {hand.map((c) => {
            const order = draft.builds.indexOf(c.uid);
            return (
              <button key={c.uid} type="button" className={`${styles.cardButton} ${order >= 0 ? styles.buildable : ''}`} aria-pressed={order >= 0} onClick={() => toggleBuild(c.uid)}>
                <DistrictCard k={c.key} lang={lang} size={56} />
                {order >= 0 && <span className={styles.planOrder}>{order + 1}</span>}
              </button>
            );
          })}
        </div>
      ) : (
        <p className={shell.muted}>{tg(lang, 'planNoHand')}</p>
      )}
      <label className={styles.planEnd}>
        <input type="checkbox" checked={end} onChange={(e) => setEnd(e.target.checked)} /> {tg(lang, 'planEnd')}
      </label>
      <div className={shell.buttonRow}>
        <button type="button" className="button button--primary" disabled={Boolean(same)} onClick={() => send({action: 'plan', plan: draft})}>
          {saved ? tg(lang, 'planUpdate') : tg(lang, 'planSave')}
        </button>
        {saved && (
          <button type="button" className="button button--secondary" onClick={() => send({action: 'plan', plan: null})}>
            {tg(lang, 'planClear')}
          </button>
        )}
      </div>
      {saved && <p className={styles.planSaved}>{tg(lang, 'planSaved')}</p>}
    </div>
  );
}

/** Fill "?" slots in question lines with a typed/correct answer for the review list. */
function fillQuizLines(lines, ans, lang = 'en') {
  const nodes = [];
  (lines || []).forEach((raw, i) => {
    if (i) nodes.push('  ');
    const line = lineText(raw, lang);
    const qi = line.indexOf('?');
    if (qi < 0) {
      nodes.push(<MathRich key={`l${i}`} text={line} />);
      return;
    }
    nodes.push(
      <React.Fragment key={`l${i}`}>
        <MathRich text={line.slice(0, qi)} />
        <MathRich text={ans == null || ans === '' ? '?' : ans} />
        <MathRich text={line.slice(qi + 1)} />
      </React.Fragment>,
    );
  });
  return nodes;
}

/** Once-per-round civil exam: one cubes/ledger question (easy or medium), exact → free district. */
function CivilExamPanel({view, lang, send, onClose}) {
  const civil = view.civil;
  useEffect(() => {
    if (!civil || !civil.can || civil.question || civil.used) return;
    send({action: 'civil', start: true});
  }, [civil, send]);
  if (!civil) return null;
  const q = civil.question;
  const last = civil.last;
  const zh = lang === 'zh';
  const packLabel =
    civil.pack === 'stats'
      ? tg(lang, 'civilPackLedger')
      : civil.pack === 'cubes'
        ? tg(lang, 'civilPackCubes')
        : '';
  const levelLabel = civil.level === 'medium' ? tg(lang, 'civilMedium') : tg(lang, 'civilEasy');
  const stem = q ? (zh && q.textZh ? q.textZh : q.text) : '';
  const unit = q ? (zh && q.unitZh ? q.unitZh : q.unit) || '' : '';
  // Keep MathPad short — long ledger stems break .mathQ (nowrap + huge font).
  const padQuestion = q
    ? {
        lines: [unit ? `(${unit}) ?` : '?'],
        hint: null,
        figure: null,
      }
    : null;
  const ledgerClosed = zh ? '记住数字，在下方作答。' : 'Remember the numbers — answer below.';
  return (
    <div className={shell.card}>
      <div className={styles.practiceHead}>
        <p className={shell.bigText}>{tg(lang, 'civilTitle')}</p>
        <button type="button" className="button button--sm button--secondary" onClick={onClose}>
          {tg(lang, 'civilClose')}
        </button>
      </div>
      <p className={shell.muted}>{tg(lang, 'civilRule')}</p>
      {packLabel && (
        <p className={styles.practiceScore}>
          {packLabel}
          {!civil.used && q ? ` · ${tg(lang, 'civilStep', {level: levelLabel})}` : ''}
        </p>
      )}
      {last && (
        <div className={styles.practiceLast} data-ok={last.ok ? '1' : '0'}>
          {last.ok ? (
            <span className={styles.quizReview}>
              <span className={styles.quizMark}>✓</span>
              <span className={styles.quizPrompt}>
                {(zh && last.textZh ? last.textZh : last.text) || ''} = {last.a}
                {zh && last.unitZh ? last.unitZh : last.unit || ''}
              </span>
            </span>
          ) : (
            <span className={styles.quizReview}>
              <span className={styles.quizMark}>✗</span>
              <span className={styles.quizYours}>
                {tg(lang, 'quizYours')}: <s>{last.given || '—'}</s>
              </span>
              <span className={styles.quizActual}>
                {tg(lang, 'quizAnswer')}: <b>{last.a || '—'}</b>
              </span>
            </span>
          )}
        </div>
      )}
      {civil.won && civil.reward && (
        <div className={styles.civilReward}>
          {civil.reward.kind === 'card' ? (
            <>
              <p className={shell.bigText}>{tg(lang, 'civilWin')}</p>
              <DistrictCard k={civil.reward.key} lang={lang} size={90} />
            </>
          ) : (
            <p className={shell.bigText}>{tg(lang, 'civilWinGold')}</p>
          )}
        </div>
      )}
      {civil.used && !civil.won && (
        <p className={shell.muted}>{last && !last.ok ? tg(lang, 'civilFail') : tg(lang, 'civilDone')}</p>
      )}
      {!civil.used && q && (
        <>
          {stem ? <p className={styles.civilStem}>{stem}</p> : null}
          {q.cubes && (
            <div className={styles.civilFigure}>
              <CubeStack cubes={q.cubes} height={220} spin />
            </div>
          )}
          {q.table && (
            <div className={styles.civilFigure}>
              <StatsTable
                table={q.table}
                lang={lang === 'zh' ? 'zh' : 'en'}
                mode="flip"
                roundKey={q.id || q.text}
                closedMessage={ledgerClosed}
              />
            </div>
          )}
          <MathPad
            key={`civil-${q.id || q.text}-${last ? `${last.a}-${last.ok}` : 'start'}`}
            question={padQuestion}
            lang={lang}
            onAnswer={(value) => send({action: 'civil', value})}
            okLabel="OK"
          />
        </>
      )}
    </div>
  );
}

const QUIZ_COIN_FULL_MS = 1100;
const quizCoinSeen = {key: null, earned: 0};

/** The coin being earned: a shadow after the first right answer, the real coin on the second. No words on screen. */
function QuizCoin({spare, earned, lang, persistKey = null}) {
  const src = useBaseUrl('/img/party/sultan/token-coin.webp');
  // The last answer swaps the screen under it, so the count seen so far outlives this component.
  const prev = useRef(persistKey != null && quizCoinSeen.key === persistKey ? quizCoinSeen.earned : earned);
  const [full, setFull] = useState(0); // the count that completed a coin, while it shows
  useLayoutEffect(() => {
    if (earned > prev.current) setFull(earned);
    prev.current = earned;
    if (persistKey != null) {
      quizCoinSeen.key = persistKey;
      quizCoinSeen.earned = earned;
    }
  }, [earned, persistKey]);
  useEffect(() => {
    if (!full) return undefined;
    const t = window.setTimeout(() => setFull(0), QUIZ_COIN_FULL_MS);
    return () => window.clearTimeout(t);
  }, [full]);
  const state = full ? 'full' : spare > 0 ? 'half' : 'empty';
  const label = state === 'full' ? '+1' : state === 'half' ? tg(lang, 'quizHalf') : undefined;
  return (
    <span className={styles.quizCoin} data-state={state} role="img" aria-label={label} aria-hidden={state === 'empty' || undefined}>
      <img src={src} alt="" draggable={false} />
    </span>
  );
}

/** Math round: the problems one at a time on the pad; done ones show your answer and the correct one. */
function PracticePanel({view, lang, send, onClose}) {
  const practice = view.practice;
  useEffect(() => {
    if (!practice || !practice.can || practice.done || practice.question) return;
    send({action: 'practice', start: true});
  }, [practice, send]);
  if (!practice || !practice.can) return null;
  const q = practice.question;
  const last = practice.last;
  return (
    <div className={shell.card}>
      <div className={styles.practiceHead}>
        <p className={shell.bigText}>{tg(lang, 'practiceTitle')}</p>
        <button type="button" className="button button--sm button--secondary" onClick={onClose}>
          {tg(lang, 'practiceClose')}
        </button>
      </div>
      <p className={shell.muted}>{tg(lang, 'practiceRule')}</p>
      <p className={styles.practiceScore}>
        {tg(lang, 'practiceScore', {
          n: practice.score,
          asked: practice.asked || 0,
          max: practice.max || PRACTICE_MAX,
        })}
      </p>
      {last && (
        <div className={styles.practiceLast} data-ok={last.ok ? '1' : '0'}>
          {last.ok ? (
            <span className={styles.quizReview}>
              <span className={styles.quizMark}>✓</span>
              <span className={styles.quizPrompt}>{fillQuizLines(last.lines, last.a, lang)}</span>
            </span>
          ) : (
            <span className={styles.quizReview}>
              <span className={styles.quizMark}>✗</span>
              <span className={styles.quizYours}>
                {tg(lang, 'quizYours')}: <s>{last.given ? <MathRich text={last.given} /> : '—'}</s>
              </span>
              <span className={styles.quizActual}>
                {tg(lang, 'quizAnswer')}: <b>{last.a ? <MathRich text={last.a} /> : '—'}</b>
              </span>
            </span>
          )}
          {!last.ok && <MathExplain key={`${practice.asked}`} question={last} lang={lang} />}
        </div>
      )}
      {practice.done ? (
        <p className={shell.muted}>{tg(lang, 'practiceDone')}</p>
      ) : (
        q && (
          <MathPad
            key={`${practice.asked}-${practice.score}-${last ? last.a : 'start'}`}
            question={q}
            lang={lang}
            onAnswer={(value) => send({action: 'practice', value})}
            okLabel="OK"
          />
        )
      )}
    </div>
  );
}

function QuizView({view, lang, send, pausing = false}) {
  const quiz = view.quiz || [];
  const i = quiz.findIndex((q) => !q.state);
  const q = !pausing && i >= 0 ? quiz[i] : null;
  // Only the problem just answered opens its walkthrough; older ones stay folded.
  const lastDone = (i >= 0 ? i : quiz.length) - 1;
  return (
    <div className={shell.card}>
      <p className={shell.bigText}>{tg(lang, 'quizTitle')}</p>
      <div className={styles.quizPurse}>
        <CoinStack n={view.earned || 0} animateJoin size="sm" persistKey={view.me ? `quiz-${view.me}-${view.round}` : null} />
        <QuizCoin spare={view.quizSpare || 0} earned={view.earned || 0} lang={lang} persistKey={view.me ? `${view.me}-${view.round}` : null} />
      </div>
      <ol className={styles.quizList}>
        {quiz.map((x, n) => {
          const mark = x.state === 'ok' ? '✓' : x.state === 'wrong' ? '✗' : n === i ? '›' : '·';
          if (!x.state) {
            return (
              <li key={n} className={styles.quizItem} data-state={n === i ? 'now' : 'todo'}>
                {mark}
              </li>
            );
          }
          const promptLines = (x.lines || []).filter((line) => !/^\s*\?\s*$/.test(lineText(line, lang)));
          if (x.state === 'ok') {
            return (
              <li key={n} className={styles.quizItem} data-state="ok">
                <span className={styles.quizMark}>{mark}</span>
                <span className={styles.quizReview}>
                  <span className={styles.quizPrompt}>{fillQuizLines(x.lines, x.a, lang)}</span>
                </span>
              </li>
            );
          }
          return (
            <li key={n} className={styles.quizItem} data-state="wrong">
              <span className={styles.quizMark}>{mark}</span>
              <span className={styles.quizReview}>
                {promptLines.length > 0 && (
                  <span className={styles.quizPrompt}>{fillQuizLines(promptLines, null, lang)}</span>
                )}
                <span className={styles.quizYours}>
                  {tg(lang, 'quizYours')}: <s>{x.given ? <MathRich text={x.given} /> : '—'}</s>
                </span>
                <span className={styles.quizActual}>
                  {tg(lang, 'quizAnswer')}: <b>{x.a ? <MathRich text={x.a} /> : '—'}</b>
                </span>
              </span>
              <MathExplain question={x} lang={lang} defaultOpen={n === lastDone} />
            </li>
          );
        })}
      </ol>
      {pausing && <p className={shell.muted}>{tg(lang, 'quizDone')}</p>}
      {q && <MathPad key={i} question={q} lang={lang} onAnswer={(value) => send({action: 'quiz', index: i, value})} okLabel="OK" />}
    </div>
  );
}

/** Fly a coin from `fromEl` into `toEl` (fixed-position animation overlay). */
function useCoinFlights() {
  const [flights, setFlights] = useState([]);
  const fly = (fromEl, toEl) => {
    const from = fromEl && fromEl.getBoundingClientRect();
    const to = toEl && toEl.getBoundingClientRect();
    if (!from || !to) return;
    const id = `${Date.now()}-${Math.random()}`;
    const f = {id, x: from.left + from.width / 2, y: from.top + from.height / 2, dx: to.left + to.width / 2 - (from.left + from.width / 2), dy: to.top + to.height / 2 - (from.top + from.height / 2)};
    setFlights((list) => [...list, f]);
    setTimeout(() => setFlights((list) => list.filter((x) => x.id !== id)), 650);
  };
  const layer = flights.map((f) => (
    <span key={f.id} className={styles.flyingCoin} style={{left: f.x, top: f.y, '--dx': `${f.dx}px`, '--dy': `${f.dy}px`}}>
      {coin}
    </span>
  ));
  return {fly, layer};
}

/** Group auction lots so married partners (incl. Twins ×2) share one tile / one bid. */
function groupBidLots(lots) {
  const byKey = Object.fromEntries((lots || []).map((c) => [c.key, c]));
  const seen = new Set();
  const groups = [];
  for (const c of lots || []) {
    if (seen.has(c.key)) continue;
    const fromBundle = Array.isArray(c.bundle) ? c.bundle : null;
    const partners = fromBundle || (Array.isArray(c.married) ? c.married : c.married ? [c.married] : []);
    const uniq = [...new Set([c.key, ...partners.filter((k) => byKey[k])])].sort(byCharNum);
    uniq.forEach((k) => seen.add(k));
    groups.push({
      keys: uniq,
      primary: uniq[0],
      members: uniq.map((k) => byKey[k]).filter(Boolean),
    });
  }
  return groups;
}

/** Collapse partner bids onto each group’s primary key. */
function normalizeCoupleBids(raw, groups) {
  const next = {};
  for (const g of groups) {
    let n = 0;
    for (const k of g.keys) n += Number(raw[k]) || 0;
    if (n > 0) next[g.primary] = n;
  }
  return next;
}

/**
 * Secret auction: purse of bid coins, + under each card (no −). Every + flies a
 * coin from the purse onto that card. Married lots stack and share one +.
 * Confirm when ready; change until close.
 */
/** Bid draft kept on the phone: a reload or a reconnect mid-auction keeps the coins you stacked. */
const BID_DRAFT_KEY = 'sultan-bid-draft-v1';
const BID_AUTOSEND_MS = 8000;
const bidKey = (bids) => JSON.stringify(Object.entries(bids || {}).filter(([, n]) => n > 0).sort());

function readBidDraft(tag) {
  try {
    const d = JSON.parse(window.sessionStorage.getItem(BID_DRAFT_KEY) || 'null');
    return d && d.tag === tag ? d.bids : null;
  } catch {
    return null;
  }
}

function writeBidDraft(tag, bids) {
  try {
    window.sessionStorage.setItem(BID_DRAFT_KEY, JSON.stringify({tag, bids}));
  } catch {
    // blocked storage
  }
}

/**
 * Bidding is local: + stacks coins on this phone only. Nothing goes out until
 * "Place bids" (or, if the clock is about to run out with unsent coins, the
 * phone sends them itself). The draft is only replaced when the confirmed bid
 * really changes or a new auction starts, never by an unrelated host update.
 */
function BidView({view, lang, send, openChar, openEvent, msLeft = null}) {
  const {cap, lots, placed} = view.bid;
  // The host sends a new copy of the lots with every update: key on content, not identity.
  const lotsKey = (lots || []).map((l) => `${l.key}:${(l.bundle || []).join('+')}:${[].concat(l.married || []).join('+')}`).join('|');
  const groups = React.useMemo(() => groupBidLots(lots), [lotsKey]);
  const tag = `${view.me}-${view.round}-${lotsKey}`;
  const placedNorm = normalizeCoupleBids(placed || {}, groups);
  const placedKey = bidKey(placedNorm);
  const [bids, setBidsState] = useState(() => readBidDraft(tag) || placedNorm);
  const setBids = (update) =>
    setBidsState((b) => {
      const next = typeof update === 'function' ? update(b) : update;
      writeBidDraft(tag, next);
      return next;
    });
  const {fly, layer} = useCoinFlights();
  const purseRef = useRef(null);
  const spent = Object.values(bids).reduce((a, b) => a + b, 0);
  const left = Math.max(0, cap - spent);
  const command = view.events && view.events[0];
  // A new auction: start from what the host has (or this phone's saved draft).
  const lastTag = useRef(tag);
  useEffect(() => {
    if (lastTag.current === tag) return;
    lastTag.current = tag;
    setBids(readBidDraft(tag) || normalizeCoupleBids(placed || {}, groups));
  }, [tag]);
  // The confirmed bid changed (e.g. sent from before a reload): show it, unless it is what we already have.
  const lastPlaced = useRef(placedKey);
  useEffect(() => {
    if (lastPlaced.current === placedKey) return;
    lastPlaced.current = placedKey;
    if (placed) setBids((b) => (bidKey(b) === placedKey ? b : normalizeCoupleBids(placed, groups)));
  }, [placedKey]);
  // Coins stacked but never sent, and the clock is nearly out: send them so they still count.
  const autoSent = useRef('');
  useEffect(() => {
    if (msLeft == null || msLeft <= 0 || msLeft > BID_AUTOSEND_MS) return;
    const draft = bidKey(bids);
    if (!spent || draft === placedKey || autoSent.current === draft) return;
    autoSent.current = draft;
    send({action: 'bid', bids: normalizeCoupleBids(bids, groups)});
  }, [msLeft != null && msLeft <= BID_AUTOSEND_MS, bidKey(bids), placedKey]);
  const add = (primary, keys, e) => {
    if (left < 1) return;
    const tile = e.currentTarget.closest(`.${styles.bidTile}`);
    fly(purseRef.current, tile && (tile.querySelector(`.${styles.bidArt}`) || tile.querySelector(`.${styles.bidCard}`)));
    setBids((b) => {
      const next = {...b, [primary]: (b[primary] || 0) + 1};
      for (const k of keys) if (k !== primary) delete next[k];
      return next;
    });
  };
  const same = bidKey(bids) === placedKey;
  return (
    <>
      <div className={shell.card}>
        <div className={styles.bidHead}>
          <div className={styles.bidHeadMain}>
            <p className={shell.bigText}>{tg(lang, 'bidTitle')}</p>
            <div className={styles.purse} ref={purseRef} aria-live="polite" aria-label={tg(lang, 'purse', {n: left, cap})}>
              <CoinStack n={left} size="sm" persistKey={view.me ? `bid-purse-${view.me}-${view.round}` : null} />
              <span className={styles.purseCount}>{tg(lang, 'purse', {n: left, cap})}</span>
            </div>
            {view.roster && <p className={shell.muted}>{tg(lang, 'rosterLine', view.roster)}</p>}
          </div>
          {command && (
            <button type="button" className={`${styles.cardButton} ${styles.bidCommand}`} onClick={() => openEvent(command)}>
              <EventCard ev={command} lang={lang} size={64} dueBadge={command.roundsLeft} />
            </button>
          )}
        </div>
      </div>
      <div className={styles.bidGrid}>
        {groups.map((g) => {
          const n = bids[g.primary] || 0;
          const label = g.members.map((m) => charName(m.key, lang)).join(' + ');
          const couple = g.members.length > 1;
          return (
            <div key={g.primary} className={styles.bidTile} data-bid={n > 0} data-fresh={g.members.some((m) => m.fresh) || undefined} data-couple={couple || undefined}>
              <div className={styles.bidArt}>
                {couple ? (
                  <div className={styles.bidStack} style={{'--stack': g.members.length}}>
                    {g.members.map((c, i) => (
                      <button
                        key={c.key}
                        type="button"
                        className={`${styles.cardButton} ${styles.bidCard}`}
                        style={{'--i': i}}
                        onClick={() => openChar(c.key, {married: c.married || null})}>
                        <CharCard k={c.key} lang={lang} size={100} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    className={`${styles.cardButton} ${styles.bidCard}`}
                    onClick={() => openChar(g.members[0].key, {married: g.members[0].married || null})}>
                    <CharCard k={g.members[0].key} lang={lang} size={120} />
                  </button>
                )}
                {n > 0 && (
                  <span key={n} className={styles.bidBadge}>
                    {coin}
                    {n}
                  </span>
                )}
              </div>
              <span className={styles.bidButtons}>
                <button
                  type="button"
                  className={`button button--sm button--primary ${styles.wagePlus}`}
                  disabled={left < 1}
                  aria-label={tg(lang, 'addBid', {x: label})}
                  onClick={(e) => add(g.primary, g.keys, e)}>
                  +
                </button>
              </span>
            </div>
          );
        })}
      </div>
      <div className={styles.bidSummary}>
        <span className={shell.muted}>{placed ? tg(lang, 'bidsPlaced') : ''}</span>
        <button type="button" className="button button--primary" disabled={Boolean(placed) && same} onClick={() => send({action: 'bid', bids: normalizeCoupleBids(bids, groups)})}>
          {placed ? tg(lang, 'updateBids') : spent > 0 ? tg(lang, 'placeBids') : tg(lang, 'passBid')}
        </button>
      </div>
      {layer}
    </>
  );
}

/** Duel raise: + stacks coins onto the wager with a fly-in; lock when ready. */
function RaiseWage({min, max, lang, send}) {
  const start = Math.max(1, Math.min(min || 1, max || 1));
  const [bet, setBet] = useState(start);
  const {fly, layer} = useCoinFlights();
  const stackRef = useRef(null);
  const plusRef = useRef(null);
  const bump = () => {
    if (bet >= max) return;
    fly(plusRef.current, stackRef.current);
    setBet((n) => Math.min(max, n + 1));
  };
  return (
    <div className={styles.wageBox}>
      <p className={shell.muted}>{tg(lang, 'raiseHint')}</p>
      <div className={styles.wageRow}>
        <div className={styles.wageStack} ref={stackRef} aria-live="polite" aria-label={tg(lang, 'bet', {n: bet})}>
          {Array.from({length: bet}, (_, i) => (
            <span key={i} className={styles.wageCoin}>
              {coin}
            </span>
          ))}
          <b>{tg(lang, 'bet', {n: bet})}</b>
        </div>
        <button ref={plusRef} type="button" className={`button button--lg button--primary ${styles.wagePlus}`} disabled={bet >= max} aria-label="+" onClick={bump}>
          +
        </button>
      </div>
      <button type="button" className="button button--primary button--block" onClick={() => send({action: 'answer', bet})}>
        {tg(lang, 'lockBet')}
      </button>
      {layer}
    </div>
  );
}

function PromptCard({view, lang, send, openChar}) {
  const p = view.prompt;
  const yesNo = (yesLabel, noLabel) => (
    <div className={shell.choiceGrid}>
      <button type="button" className="button button--lg" onClick={() => send({action: 'answer', yes: true})}>
        {yesLabel}
      </button>
      <button type="button" className="button button--lg button--secondary" onClick={() => send({action: 'answer', yes: false})}>
        {noLabel}
      </button>
    </div>
  );
  return (
    <div className={shell.card}>
      {p.kind === 'shield' && (
        <>
          <button type="button" className={styles.cardButton} onClick={() => openChar && openChar('priest')}>
            <CharCard k="priest" lang={lang} size={70} />
          </button>
          <p className={shell.bigText}>{tg(lang, 'p_shield', {name: p.from, what: tg(lang, `eff_${p.what}`)})}</p>
          {yesNo(tg(lang, 'useShield'), tg(lang, 'noShield'))}
        </>
      )}
      {p.kind === 'raise' && (
        <>
          <p className={shell.bigText}>{tg(lang, 'p_raise', {name: p.from, max: p.max, n: p.refuseCost || 2})}</p>
          <RaiseWage min={p.min || 1} max={Math.max(1, p.max || 1)} lang={lang} send={send} />
          <button
            type="button"
            className="button button--secondary button--block"
            disabled={(view.gold || 0) < (p.refuseCost || 2)}
            onClick={() => send({action: 'answer', yes: false})}>
            {(view.gold || 0) < (p.refuseCost || 2)
              ? tg(lang, 'refuseDuelNeed', {n: p.refuseCost || 2})
              : tg(lang, 'refuseDuel', {n: p.refuseCost || 2})}
          </button>
        </>
      )}
      {p.kind === 'champion' && (
        <>
          <p className={shell.bigText}>{tg(lang, 'p_champion')}</p>
          <div className={styles.cards}>
            {p.cards.map((k) => (
              <button
                key={k}
                type="button"
                className={styles.cardButton}
                onClick={() =>
                  openChar
                    ? openChar(k, {
                        action: {
                          label: tg(lang, 'pickThis'),
                          onClick: () => send({action: 'answer', card: k}),
                        },
                      })
                    : send({action: 'answer', card: k})
                }>
                <CharCard k={k} lang={lang} size={70} stats={view.statsOn} />
              </button>
            ))}
          </div>
        </>
      )}
      {p.kind === 'date' && (
        <>
          <div className={styles.cards}>
            <button type="button" className={styles.cardButton} onClick={() => openChar && openChar(p.mine)}>
              <CharCard k={p.mine} lang={lang} size={60} stats={view.statsOn} />
            </button>
            <span className={shell.bigText}>+</span>
            <button type="button" className={styles.cardButton} onClick={() => openChar && openChar(p.other)}>
              <CharCard k={p.other} lang={lang} size={60} stats={view.statsOn} />
            </button>
          </div>
          <p>
            {tg(lang, 'p_date', {
              name: p.from,
              mine: charName(p.mine, lang),
              other: charName(p.other, lang),
              n: p.refuseCost || 2,
            })}
          </p>
          {yesNo(tg(lang, 'agree'), tg(lang, 'refuse'))}
        </>
      )}
      {p.kind === 'ally' && (
        <>
          <p className={shell.bigText}>
            {tg(lang, p.side === 'defend' ? 'p_def_ally_fee' : 'p_ally_fee', {name: p.from})}
          </p>
          <p className={shell.muted}>
            {p.from} · {coin} {p.payerGold ?? 0}
          </p>
          <div className={shell.choiceGrid}>
            <button type="button" className="button button--secondary" onClick={() => send({action: 'answer', fee: 0})}>
              {tg(lang, 'allySitOut')}
            </button>
            {[1, 2, 3, 4, 5]
              .filter((n) => n <= (p.payerGold || 0))
              .map((n) => (
                <button key={n} type="button" className="button" onClick={() => send({action: 'answer', fee: n})}>
                  {tg(lang, 'allyFee', {n})}
                </button>
              ))}
          </div>
        </>
      )}
      {p.kind === 'defAllyPick' && (
        <>
          <p className={shell.bigText}>{tg(lang, 'p_def_ally_pick', {name: p.from})}</p>
          <div className={shell.choiceGrid}>
            <button type="button" className="button button--secondary" onClick={() => send({action: 'answer', ally: null})}>
              {tg(lang, 'noAlly')}
            </button>
            {(p.candidates || []).map((c) => (
              <button key={c.id} type="button" className="button" onClick={() => send({action: 'answer', ally: c.id})}>
                {c.letter ? `${c.letter} · ${c.name}` : c.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** Collapsed command/ability card; tap to expand the menu underneath. */
function FoldCard({open, onToggle, card, title, openLabel, closeLabel, need = false, children}) {
  return (
    <div className={styles.foldCard} data-open={open || undefined} data-need={need && !open ? '1' : undefined}>
      <button type="button" className={styles.foldToggle} aria-expanded={Boolean(open)} onClick={onToggle}>
        <span className={styles.foldArt}>{card}</span>
        <span className={styles.foldTitle}>{title}</span>
        <span className={styles.foldHint}>{open ? closeLabel : openLabel}</span>
      </button>
      {open && <div className={styles.foldBody}>{children}</div>}
    </div>
  );
}

/** Tall mini card for picking a call number (bandit / thief). */
function AgentNumberMini({n, lang, size = 52}) {
  const keys = Object.keys(CHARS).filter((k) => CHARS[k].n === n);
  const face = keys[0];
  const c = face ? CHARS[face] : null;
  return (
    <span className={styles.agentNum} style={{'--size': `${size}px`, '--tint': (c && FRAMES[c.frame].tint) || '#a47a52'}}>
      <span className={styles.agentNumArt}>
        {face ? <CharCard k={face} lang={lang} size={Math.round(size * 0.72)} /> : null}
      </span>
      <span className={styles.agentNumDigit}>{n}</span>
      {keys.length > 1 && <span className={styles.agentNumMore}>+{keys.length - 1}</span>}
    </span>
  );
}

/** Ally pick + confirm after a conquest building is chosen (ally names their own fee later). */
function ConquerAllyStep({pick, targets, players, me, lang, onChange, onBack, onConfirm}) {
  const target = targets.find((x) => x.uid === pick.uid) || {};
  const district = target.key;
  const d = district && DISTRICT[district];
  const tint = d && TYPES[d.type] ? TYPES[d.type].tint : '#ffe566';
  const defenderId = target.ownerId;
  const defender = players.find((p) => p.id === defenderId);
  return (
    <>
      <div className={styles.targetPick} data-static="true">
        <span className={styles.targetPickArt}>
          {district && <DistrictMini k={district} size={44} />}
          <span className={styles.targetPickName}>{d ? L(d, lang) : ''}</span>
        </span>
        <span className={styles.targetPickText}>
          {defender ? (
            <span className={styles.targetPickOwnerRow}>
              <Avatar avatar={defender.avatar} color={defender.color} size="xs" />
              <span className={styles.targetPickCode}>{defender.letter}</span>
              <span className={styles.targetPickOwner}>{defender.name}</span>
            </span>
          ) : (
            target.owner && <span className={styles.targetPickOwner}>{target.owner}</span>
          )}
        </span>
        {target.value != null && (
          <span className={styles.targetPickValue} style={{'--value-tint': tint}}>
            {target.value}
          </span>
        )}
      </div>
      <p className={shell.muted}>{tg(lang, 'ally')}</p>
      <div className={shell.choiceGrid}>
        <button type="button" className="button button--sm" aria-pressed={!pick.ally} onClick={() => onChange({...pick, ally: null})}>
          {tg(lang, 'noAlly')}
        </button>
        {players
          .filter((p) => p.id !== me && p.id !== defenderId)
          .map((p) => (
            <button key={p.id} type="button" className="button button--sm" aria-pressed={pick.ally === p.id} onClick={() => onChange({...pick, ally: p.id})}>
              {p.name}
            </button>
          ))}
      </div>
      <div className={shell.choiceGrid}>
        <button type="button" className="button button--secondary" onClick={onBack}>
          {tg(lang, 'closePreview')}
        </button>
        <button type="button" className="button" onClick={onConfirm}>
          {tg(lang, 'conquer')}
        </button>
      </div>
    </>
  );
}

function ExtravaganceMenu({charisma, charismaBase, kingDouble, players, me, gifts, setGifts, lang, onSend}) {
  const total = Object.values(gifts).reduce((a, b) => a + (b || 0), 0);
  const left = Math.max(0, charisma - total);
  const others = players.filter((p) => p.id !== me);
  const sent = useRef(false);
  useEffect(() => {
    sent.current = false;
  }, [charisma, me]);
  useEffect(() => {
    if (sent.current || charisma < 1 || total !== charisma || !others.length) return;
    sent.current = true;
    onSend(gifts);
  }, [total, charisma, gifts, others.length, onSend]);
  return (
    <div className={styles.extravaganceMenu}>
      <p className={shell.muted}>{tg(lang, 'extravagance', {n: charisma})}</p>
      {kingDouble && (
        <p className={styles.extravaganceKingHint}>
          {tg(lang, 'extravaganceKing', {base: charismaBase != null ? charismaBase : Math.floor(charisma / 2), n: charisma})}
        </p>
      )}
      <div className={styles.extravagancePool}>
        <span>{tg(lang, 'toGive', {n: left})}</span>
        <CoinStack n={left} animateJoin size="sm" persistKey={me ? `extra-left-${me}` : null} />
      </div>
      <button
        type="button"
        className="button button--secondary button--block"
        disabled={left < 1 || !others.length}
        onClick={() => {
          if (!others.length || charisma < 1) return;
          const base = Math.floor(charisma / others.length);
          const rem = charisma - base * others.length;
          const next = {};
          others.forEach((p, i) => {
            next[p.id] = base + (i < rem ? 1 : 0);
          });
          setGifts(next);
        }}>
        {tg(lang, 'splitEven')}
      </button>
      <div className={styles.extravaganceGiveGrid}>
        {others.map((p) => {
          const n = gifts[p.id] || 0;
          return (
            <button
              key={p.id}
              type="button"
              className={styles.extravaganceGiveBtn}
              disabled={left < 1}
              onClick={() => setGifts((g) => ({...g, [p.id]: (g[p.id] || 0) + 1}))}>
              <span className={styles.extravaganceGiveName}>
                {tg(lang, 'give')} → {p.name}
              </span>
              <CoinStack n={n} animateJoin size="sm" persistKey={me ? `extra-gift-${me}-${p.id}` : null} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** One tile per marriage group among Princess reserve options (couples / Twins×2 stack). */
function groupReserveItems(items) {
  const list = items || [];
  const byKey = Object.fromEntries(list.map((u) => [u.key || u, u]));
  const seen = new Set();
  const out = [];
  for (const u of list) {
    const key = u.key || u;
    if (seen.has(key)) continue;
    const stack = [key, ...(u.with || [])];
    const present = stack.filter((k) => byKey[k]);
    const primary = [...present].sort(byCharNum)[0] || key;
    present.forEach((k) => seen.add(k));
    if (primary !== key) continue;
    const full = byKey[primary];
    out.push({key: primary, with: (full && full.with) || stack.filter((k) => k !== primary)});
  }
  return out;
}

/** Princess reserve options: show married leftovers as a stack (whole couple next round). */
function ReservePickList({items, lang, onPick}) {
  const groups = groupReserveItems(items);
  return (
    <div className={styles.cards}>
      {groups.map((u) => {
        const stack = [u.key, ...(u.with || [])];
        return (
          <button key={u.key} type="button" className={styles.cardButton} onClick={() => onPick(u.key)}>
            <span className={styles.reserveStack} data-n={stack.length}>
              {stack.map((k) => (
                <CharCard key={k} k={k} lang={lang} size={40} />
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Command / princess reserve after your characters finish (until calling ends). */
function SoftPanel({view, lang, send, openChar}) {
  const soft = view.soft;
  // Hooks first: an early return above them would crash when `soft` comes and goes.
  const [conquest, setConquest] = useState(null);
  const [gifts, setGifts] = useState({});
  const [suitor, setSuitor] = useState((soft && soft.suitors[0]) || null);
  const [fold, setFold] = useState({});
  if (!soft) return null;
  const toggle = (k) => setFold((f) => ({...f, [k]: !f[k]}));
  const cmd = (kind) => (view.events || []).find((e) => e.kind === kind);
  const has = soft.reserve.length > 0 || soft.marry || soft.conquer || soft.extravagance;
  if (!has) return null;
  const openL = tg(lang, 'foldOpen');
  const closeL = tg(lang, 'foldClose');
  return (
    <div className={shell.card}>
      <p className={shell.kicker}>{tg(lang, 'softLater')}</p>
      <div className={styles.foldRow}>
        {soft.reserve.length > 0 && (
          <FoldCard
            open={Boolean(fold.reserve)}
            onToggle={() => toggle('reserve')}
            need
            card={<CharCard k={soft.reserve[0].key} lang={lang} size={52} />}
            title={tg(lang, 'softReserve')}
            openLabel={openL}
            closeLabel={closeL}>
            <ReservePickList
              items={soft.reserve}
              lang={lang}
              onPick={(key) =>
                openChar(key, {
                  action: {
                    label: tg(lang, 'reserve'),
                    onClick: () => send({action: 'reserve', pick: key}),
                  },
                })
              }
            />
          </FoldCard>
        )}
        {soft.marry && soft.suitors.length > 0 && soft.dates.length > 0 && (
          <FoldCard
            open={Boolean(fold.marry)}
            onToggle={() => toggle('marry')}
            need
            card={<EventCard ev={cmd('marriage') || {kind: 'marriage', frame: 'gold'}} lang={lang} size={52} />}
            title={tg(lang, 'marry')}
            openLabel={openL}
            closeLabel={closeL}>
            {soft.suitors.length > 1 && (
              <div className={styles.cards}>
                {soft.suitors.map((k) => (
                  <button key={k} type="button" className={styles.cardButton} aria-pressed={suitor === k} onClick={() => setSuitor(k)}>
                    <CharCard k={k} lang={lang} size={36} stats={view.statsOn} />
                  </button>
                ))}
              </div>
            )}
            <div className={styles.cards}>
              {soft.dates
                .filter((d) => d.key !== suitor && (!suitor || canDatePair({st: {heteroDates: soft.heteroDates}}, suitor, d.key)))
                .map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    className={styles.cardButton}
                    disabled={!suitor}
                    onClick={() =>
                      openChar(d.key, {
                        action: {
                          label: tg(lang, 'marry'),
                          onClick: () => send({action: 'marry', mine: suitor, other: d.key}),
                        },
                      })
                    }>
                    <CharCard k={d.key} lang={lang} size={40} stats={view.statsOn} />
                    <small>{d.owner}</small>
                  </button>
                ))}
            </div>
          </FoldCard>
        )}
        {soft.conquer && soft.targets.length > 0 && (
          <FoldCard
            open={Boolean(fold.conquer) || Boolean(conquest)}
            onToggle={() => {
              if (conquest) {
                setConquest(null);
                setFold((f) => ({...f, conquer: false}));
                return;
              }
              toggle('conquer');
            }}
            need
            card={<EventCard ev={cmd('conquest') || {kind: 'conquest', frame: 'gold'}} lang={lang} size={52} dueBadge={(cmd('conquest') || {}).roundsLeft} />}
            title={tg(lang, 'conquer')}
            openLabel={openL}
            closeLabel={closeL}>
            <p className={shell.muted}>{tg(lang, 'conquerPick')}</p>
            {!conquest ? (
              <OwnerDistrictPicker
                items={soft.targets}
                players={view.players}
                goal={view.goal}
                lang={lang}
                onPick={(x) => {
                  setFold((f) => ({...f, conquer: true}));
                  setConquest({uid: x.uid, ally: null});
                }}
              />
            ) : (
              <ConquerAllyStep
                pick={conquest}
                targets={soft.targets}
                players={view.players}
                me={view.me}
                lang={lang}
                onChange={setConquest}
                onBack={() => setConquest(null)}
                onConfirm={() => send({action: 'conquer', uid: conquest.uid, ally: conquest.ally || null})}
              />
            )}
          </FoldCard>
        )}
        {soft.extravagance && (
          <FoldCard
            open={Boolean(fold.extravagance)}
            onToggle={() => toggle('extravagance')}
            need
            card={<EventCard ev={cmd('extravagance') || {kind: 'extravagance', frame: 'gold'}} lang={lang} size={52} />}
            title={
              soft.kingDouble
                ? tg(lang, 'extravaganceKing', {base: soft.charismaBase, n: soft.charisma})
                : tg(lang, 'extravagance', {n: soft.charisma})
            }
            openLabel={openL}
            closeLabel={closeL}>
            <ExtravaganceMenu
              charisma={soft.charisma}
              charismaBase={soft.charismaBase}
              kingDouble={soft.kingDouble}
              players={view.players}
              me={view.me}
              gifts={gifts}
              setGifts={setGifts}
              lang={lang}
              onSend={(g) => send({action: 'extravagance', gifts: g})}
            />
          </FoldCard>
        )}
      </div>
    </div>
  );
}

/**
 * Ends the turn by itself once nothing is left to do on the main step.
 * Its own component so TurnView's early returns (income / keep) never
 * change the number of hooks React sees.
 */
function TurnAutoEnd({shouldAutoEnd, autoEndKey, doneRef, onEnd}) {
  useEffect(() => {
    if (!shouldAutoEnd) {
      doneRef.current = '';
      return;
    }
    if (doneRef.current === autoEndKey) return;
    doneRef.current = autoEndKey;
    onEnd();
  }, [shouldAutoEnd, autoEndKey]);
  return null;
}

function TurnView({view, lang, send, openChar, openDistrict, openEvent}) {
  const tv = view.turn;
  const c = charOf(tv.card);
  const act = (msg) => send({...msg, card: tv.card});
  const hasTwins = view.mine.some((x) => x.key === 'twins');
  const liveAbility =
    tv.card === 'lucky' && hasTwins && !view.madness
      ? L(
          {
            en: 'Pay 1 coin: roll twice and sum, then −1. Tap early for +1.',
            zh: '付 1 金币：掷两次骰，获得结果之和减 1。限时内点掷可 +1。',
            es: 'Paga 1 moneda: tira dos veces y suma, luego −1. Toca pronto por +1.',
          },
          lang,
        )
      : charAbility(tv.card, lang, Boolean(view.madness));
  const [guessTarget, setGuessTarget] = useState(null);
  const [redraw, setRedraw] = useState([]);
  const [conquest, setConquest] = useState(null);
  const [gifts, setGifts] = useState({});
  const [fold, setFold] = useState({});
  const [abilityOpen, setAbilityOpen] = useState(false);
  const autoEnded = useRef('');
  const toggle = (k) => setFold((f) => ({...f, [k]: !f[k]}));
  const openL = tg(lang, 'foldOpen');
  const closeL = tg(lang, 'foldClose');
  const queue = tv.queue || [];
  const header = (
    <div className={styles.turnHead}>
      <div className={styles.turnCast}>
        <button type="button" className={styles.cardButton} onClick={() => openChar(tv.card, {married: (view.mine.find((c) => c.key === tv.card) || {}).married || null})}>
          <CharCard k={tv.card} lang={lang} size={56} stats={view.statsOn} />
        </button>
        {queue.length > 0 && (
          <div className={styles.turnQueue} aria-label={tg(lang, 'turnQueueNext')}>
            <span className={styles.turnQueueLabel}>{tg(lang, 'turnQueueNext')}</span>
            <div className={styles.turnQueueStack}>
              {queue.map((q, i) => (
                <button
                  key={q.key}
                  type="button"
                  className={styles.turnQueueCard}
                  style={{zIndex: queue.length - i, ['--q']: i}}
                  onClick={() => openChar(q.key, {married: q.married || null})}>
                  <CharCard k={q.key} lang={lang} size={40} stats={view.statsOn} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div>
        <p className={shell.bigText}>{tg(lang, 'yourTurn', {name: L(c, lang)})}</p>
        <p className={shell.muted}>{liveAbility}</p>
        {['official', 'merchant'].includes(tv.card) && tv.neighbours && tv.neighbours.length > 0 && (
          <p className={shell.muted}>{tg(lang, 'neighbors', {x: tv.neighbours.map((p) => p.name).join(', ')})}</p>
        )}
      </div>
    </div>
  );
  if (tv.step === 'income') {
    return (
      <>
        {header}
        <p className={styles.choiceFirstHint}>{tg(lang, 'income')}</p>
        <div className={styles.incomePick} data-need="1">
          <button type="button" className={`button button--lg button--primary ${styles.incomePickBtn}`} onClick={() => act({action: 'gold'})}>
            <span className={styles.incomePickIcon}>{coin}</span>
            <span className={styles.incomePickText}>{tg(lang, 'takeGold')}</span>
          </button>
          <button type="button" className={`button button--lg button--primary ${styles.incomePickBtn}`} onClick={() => act({action: 'cards'})}>
            <span className={styles.incomePickIcon}><HandIcon big /></span>
            <span className={styles.incomePickText}>{tg(lang, 'takeCards')}</span>
          </button>
        </div>
      </>
    );
  }
  if (tv.step === 'keep') {
    return (
      <>
        <p className={shell.bigText}>{tg(lang, 'keepOne')}</p>
        <div className={styles.keepPick} data-need="1">
          {tv.drawn.map((d) => (
            <button
              key={d.uid}
              type="button"
              className={`${styles.cardButton} ${styles.keepPickCard} ${styles.choiceFirstBtn}`}
              onClick={() => act({action: 'keep', uid: d.uid})}>
              <DistrictCard k={d.key} lang={lang} size={180} />
            </button>
          ))}
        </div>
      </>
    );
  }
  const can = tv.usesLeft > 0;
  const ev = (kind) => view.events.find((e) => e.kind === kind && e.can);
  const handCards = view.handAll || view.hand;
  const canBuildAny = tv.buildLeft > 0 && handCards.some((h) => h.ok);
  const canUseAbility =
    can &&
    (() => {
      const k = tv.card;
      if (['banditA', 'banditB', 'thief'].includes(k)) return tv.numbers.length > 0;
      if (k === 'fighter') return tv.hiddenPlayers.length > 0 && tv.guesses.length > 0;
      if (k === 'mage') return view.players.some((p) => p.id !== view.me) || handCards.length > 0;
      if (k === 'princess') return tv.unpicked.length > 0;
      if (k === 'official') return tv.buys.length > 0;
      if (k === 'general') return tv.destroys.length > 0;
      if (k === 'scholar') return view.city.length > 0 && view.gold >= 1;
      if (k === 'lucky') return view.gold >= 1;
      return false;
    })();
  const canUseExtras = Boolean(tv.smithy || tv.lab || (ev('marriage') && tv.dates.length > 0 && !tv.waiting) || (ev('conquest') && tv.targets.length > 0) || ev('extravagance'));
  // Builder may build twice — never auto-end while a build slot remains (after the
  // first build the next card may still be affordable, or lab/smithy may refill).
  const builderStillBuilding = tv.card === 'builder' && tv.buildLeft > 0;
  const shouldAutoEnd = tv.step === 'main' && !canBuildAny && !canUseAbility && !canUseExtras && !builderStillBuilding;
  // Last build slot and nothing else left → building will auto-end (or Twins' first half).
  const buildEndsTurn = tv.buildLeft === 1 && !canUseAbility && !canUseExtras && !tv.twinsFirst;
  const buildThenTwins = tv.buildLeft === 1 && !canUseAbility && !canUseExtras && Boolean(tv.twinsFirst);
  const buildHint = buildThenTwins ? 'tapBuildTwins' : buildEndsTurn ? 'tapBuildEnds' : 'tapBuild';
  const buildActionLabel = buildThenTwins ? 'buildThenTwins' : buildEndsTurn ? 'buildEndsTurn' : 'buildThis';
  // (The auto-end effect lives in <TurnAutoEnd>: a hook here, after the income /
  // keep early returns, changed the hook count on every coin or card pick and crashed the phone.)
  const autoEndKey = `${view.round}-${tv.card}-${tv.step}-${tv.buildLeft}-${tv.usesLeft}-${view.gold}-${view.hand.length}-${view.city.length}`;
  const panel = (title, children) => (
    <FoldCard
      open={abilityOpen}
      onToggle={() => setAbilityOpen((o) => !o)}
      need
      card={<CharCard k={tv.card} lang={lang} size={52} stats={view.statsOn} />}
      title={title}
      openLabel={openL}
      closeLabel={closeL}>
      {children}
    </FoldCard>
  );
  const ability = () => {
    const k = tv.card;
    if (!can) return null;
    if (['banditA', 'banditB', 'thief'].includes(k) && tv.numbers.length)
      return panel(
        tg(lang, 'nameNumber'),
        <div className={styles.agentNumGrid}>
          {tv.numbers.map((n) => (
            <button
              key={n}
              type="button"
              className={styles.agentNumBtn}
              onClick={() => act({action: k === 'thief' ? 'rob' : 'silence', number: n})}>
              <AgentNumberMini n={n} lang={lang} size={56} />
            </button>
          ))}
        </div>,
      );
    if (k === 'fighter' && tv.hiddenPlayers.length)
      return panel(
        guessTarget ? tg(lang, 'guessWhat') : tg(lang, 'guessWho'),
        guessTarget ? (
          <div className={styles.cards}>
            {tv.guesses.map((g) => (
              <button
                key={g}
                type="button"
                className={styles.cardButton}
                aria-label={charName(g, lang)}
                onClick={() => act({action: 'guess', target: guessTarget, guess: g})}>
                <CharCard k={g} lang={lang} size={40} />
              </button>
            ))}
          </div>
        ) : (
          <div className={shell.choiceGrid}>
            {tv.hiddenPlayers.map((p) => (
              <button key={p.id} type="button" className="button button--sm" onClick={() => setGuessTarget(p.id)}>
                {p.name}
              </button>
            ))}
          </div>
        ),
      );
    if (k === 'mage')
      return panel(
        tg(lang, 'swapWith'),
        <>
          <div className={shell.choiceGrid}>
            {view.players
              .filter((p) => p.id !== view.me)
              .map((p) => (
                <button key={p.id} type="button" className="button button--sm" onClick={() => act({action: 'swapHand', target: p.id})}>
                  <Avatar avatar={p.avatar} color={p.color} size="xs" /> {p.name} · <HandIcon />{p.hand}
                </button>
              ))}
          </div>
          <div className={styles.cards}>
            {(view.handAll || view.hand).map((h) => (
              <button key={h.uid} type="button" className={styles.cardButton} aria-pressed={redraw.includes(h.uid)} onClick={() => setRedraw((r) => (r.includes(h.uid) ? r.filter((x) => x !== h.uid) : [...r, h.uid]))}>
                <DistrictCard k={h.key} lang={lang} size={36} />
              </button>
            ))}
          </div>
          <button type="button" className="button button--sm button--secondary" disabled={!redraw.length} onClick={() => act({action: 'redraw', uids: redraw})}>
            {tg(lang, 'redraw')} ({redraw.length})
          </button>
        </>,
      );
    if (k === 'princess' && tv.unpicked.length)
      return panel(
        tg(lang, 'reserve'),
        <ReservePickList
          items={tv.unpicked}
          lang={lang}
          onPick={(key) =>
            openChar(key, {
              action: {
                label: tg(lang, 'reserve'),
                onClick: () => act({action: 'reserve', pick: key}),
              },
            })
          }
        />,
      );
    if (k === 'official' && tv.buys.length)
      return panel(
        tg(lang, 'buy'),
        <OwnerDistrictPicker items={tv.buys} players={view.players} goal={view.goal} lang={lang} onPick={(x) => act({action: 'buy', uid: x.uid})} />,
      );
    if (k === 'general' && tv.destroys.length)
      return panel(
        tg(lang, 'destroy'),
        <OwnerDistrictPicker items={tv.destroys} players={view.players} goal={view.goal} lang={lang} onPick={(x) => act({action: 'destroy', uid: x.uid})} />,
      );
    if (k === 'scholar' && view.city.length && view.gold >= 1)
      return panel(
        tg(lang, 'invest'),
        <DistrictTargetList
          items={view.city.flatMap((d) =>
            [1, 2]
              .filter((n) => n <= view.gold)
              .map((n) => ({key: d.key, uid: `${d.uid}:${n}`, investUid: d.uid, n, badge: `+${n}`})),
          )}
          lang={lang}
          onPick={(x) => act({action: 'invest', uid: x.investUid, n: x.n})}
        />,
      );
    if (k === 'lucky' && view.gold >= 1)
      return panel(
        tg(lang, 'ability'),
        <button type="button" className="button" onClick={() => act({action: 'gamble'})}>
          {tg(lang, 'gamble')}
        </button>,
      );
    return null;
  };
  const buildables = tv.buildLeft > 0 ? handCards.filter((h) => h.ok) : [];
  return (
    <>
      <TurnAutoEnd shouldAutoEnd={shouldAutoEnd} autoEndKey={autoEndKey} doneRef={autoEnded} onEnd={() => act({action: 'end'})} />
      {header}
      {buildables.length > 0 && (
        <div className={`${styles.buildFirst} ${buildEndsTurn || buildThenTwins ? styles.buildEndsTurn : ''}`} data-need="1">
          <p className={styles.choiceFirstHint}>{tg(lang, buildHint)}</p>
          {tv.buildLeft > 1 && <p className={shell.muted}>{tg(lang, 'build', {n: tv.buildLeft})}</p>}
          <div className={styles.buildFirstRow}>
            {buildables.map((h) => (
              <button
                key={h.uid}
                type="button"
                className={`${styles.cardButton} ${styles.buildable} ${styles.choiceFirstBtn}`}
                aria-pressed="true"
                onClick={() =>
                  openDistrict(h.key, {
                    gold: view.gold,
                    action: {
                      label: tg(lang, buildActionLabel),
                      onClick: () => act({action: 'build', uid: h.uid}),
                    },
                  })
                }>
                <DistrictCard k={h.key} lang={lang} size={70} />
              </button>
            ))}
          </div>
        </div>
      )}
      {tv.stealFrom &&
        panel(
          tg(lang, 'stealPick'),
          <DistrictTargetList items={tv.stealFrom} players={view.players} lang={lang} onPick={(x) => act({action: 'steal', uid: x.uid})} />,
        )}
      {tv.usesLeft > 1 && <p className={shell.kicker}>{tg(lang, 'abilityLeft', {n: tv.usesLeft})}</p>}
      {ability()}
      {tv.smithy && (
        <button type="button" className="button button--sm" onClick={() => act({action: 'smithy'})}>
          {tg(lang, 'smithy')}
        </button>
      )}
      {tv.lab && (
        <DistrictTargetList
          items={(view.handAll || view.hand).map((h) => ({...h, badge: tg(lang, 'lab')}))}
          lang={lang}
          onPick={(x) => act({action: 'lab', uid: x.uid})}
        />
      )}
      {(ev('marriage') || ev('conquest') || ev('extravagance')) && (
        <div className={styles.foldRow}>
          {ev('marriage') && tv.dates.length > 0 && !tv.waiting && (
            <FoldCard
              open={Boolean(fold.marry)}
              onToggle={() => toggle('marry')}
              need
              card={<EventCard ev={ev('marriage')} lang={lang} size={52} dueBadge={ev('marriage').roundsLeft} />}
              title={tg(lang, 'marry')}
              openLabel={openL}
              closeLabel={closeL}>
              <div className={styles.cards}>
                {tv.dates.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    className={styles.cardButton}
                    onClick={() =>
                      openChar(d.key, {
                        action: {
                          label: tg(lang, 'marry'),
                          onClick: () => act({action: 'marry', mine: tv.card, other: d.key}),
                        },
                      })
                    }>
                    <CharCard k={d.key} lang={lang} size={40} stats={view.statsOn} />
                    <small>{d.owner}</small>
                  </button>
                ))}
              </div>
            </FoldCard>
          )}
          {ev('conquest') && tv.targets.length > 0 && (
            <FoldCard
              open={Boolean(fold.conquer) || Boolean(conquest)}
              onToggle={() => {
                if (conquest) {
                  setConquest(null);
                  setFold((f) => ({...f, conquer: false}));
                  return;
                }
                toggle('conquer');
              }}
              need
              card={<EventCard ev={ev('conquest')} lang={lang} size={52} dueBadge={ev('conquest').roundsLeft} />}
              title={tg(lang, 'conquer')}
              openLabel={openL}
              closeLabel={closeL}>
              <p className={shell.muted}>{tg(lang, 'conquerPick')}</p>
              {!conquest ? (
                <OwnerDistrictPicker
                  items={tv.targets}
                  players={view.players}
                  goal={view.goal}
                  lang={lang}
                  onPick={(x) => {
                    setFold((f) => ({...f, conquer: true}));
                    setConquest({uid: x.uid, ally: null});
                  }}
                />
              ) : (
                <ConquerAllyStep
                  pick={conquest}
                  targets={tv.targets}
                  players={view.players}
                  me={view.me}
                  lang={lang}
                  onChange={setConquest}
                  onBack={() => setConquest(null)}
                  onConfirm={() => act({action: 'conquer', uid: conquest.uid, ally: conquest.ally || null})}
                />
              )}
            </FoldCard>
          )}
          {ev('extravagance') && (
            <FoldCard
              open={Boolean(fold.extravagance)}
              onToggle={() => toggle('extravagance')}
              need
              card={<EventCard ev={ev('extravagance')} lang={lang} size={52} dueBadge={ev('extravagance').roundsLeft} />}
              title={
                tv.kingDouble
                  ? tg(lang, 'extravaganceKing', {base: tv.charismaBase, n: tv.charisma})
                  : tg(lang, 'extravagance', {n: tv.charisma})
              }
              openLabel={openL}
              closeLabel={closeL}>
              <ExtravaganceMenu
                charisma={tv.charisma}
                charismaBase={tv.charismaBase}
                kingDouble={tv.kingDouble}
                players={view.players}
                me={view.me}
                gifts={gifts}
                setGifts={setGifts}
                lang={lang}
                onSend={(g) => act({action: 'extravagance', gifts: g})}
              />
            </FoldCard>
          )}
        </div>
      )}
      {tv.waiting && <p className={shell.muted}>{tg(lang, 'endWhileWait')}</p>}
      <button type="button" className="button button--lg button--block" onClick={() => act({action: 'end'})}>
        {tv.twinsFirst ? tg(lang, 'endFirst') : tg(lang, 'endTurn')}
      </button>
    </>
  );
}

export default sultan;
