/**
 * Clocktower characters the big screen can run as Storyteller by itself.
 * Ability, timing and tips are written in our own words (see the wiki for the
 * official text). Characters that need a human Storyteller's judgement are not
 * included.
 *
 *   team   townsfolk | outsider | minion | demon
 *   tb     true when the character is in Trouble Brewing (the classic script)
 *   when   key into WHEN (rulebook timing)
 *   night  how the phone wakes it (see rules.js): {first, other, n, from,
 *          character, charFrom, optional, once}; `first`/`other` say which nights.
 *          Characters that wake only on certain nights (Summoner, Godfather,
 *          King) are handled in rules.js nightSpec.
 */

import {ROLES_ES} from './rolesEs';

const R = (team, emoji, en, zh, ab, when, tip, extra = {}) => ({team, emoji, en, zh, ab: {en: ab[0], zh: ab[1]}, when, tip: {en: tip[0], zh: tip[1]}, ...extra});

export const ROLES = {
  // ------------------------------------------------------------- Townsfolk (Trouble Brewing)
  washerwoman: R('townsfolk', '🧺', 'Washerwoman', '洗衣妇', ['Night 1: learn that one of two players is a particular Townsfolk.', '首夜：得知两名玩家之一是某个镇民角色。'], 'firstNight', ['Say which two players you were shown: one of them really is that Townsfolk.', '说出你看到的两名玩家：其中一人确实是那个镇民。'], {tb: true, night: {first: true}}),
  librarian: R('townsfolk', '📚', 'Librarian', '图书管理员', ['Night 1: learn that one of two players is a particular Outsider (or that there are none).', '首夜：得知两名玩家之一是某个外来者（或没有外来者）。'], 'firstNight', ['Name the two players and the Outsider: it warns the town about a Drunk, Saint or Recluse.', '说出那两名玩家和那个外来者：提醒大家其中有酒鬼、圣徒或陌客。'], {tb: true, night: {first: true}}),
  investigator: R('townsfolk', '🔎', 'Investigator', '调查员', ['Night 1: learn that one of two players is a particular Minion.', '首夜：得知两名玩家之一是某个爪牙。'], 'firstNight', ['One of your two players is evil. Share it carefully: the Minion may go after you.', '你的两名玩家中有一个是邪恶的。谨慎地说出来：爪牙可能会针对你。'], {tb: true, night: {first: true}}),
  chef: R('townsfolk', '👨‍🍳', 'Chef', '厨师', ['Night 1: learn how many pairs of evil players sit next to each other.', '首夜：得知有多少对邪恶玩家相邻而坐。'], 'firstNight', ['A 0 means no two evil players sit side by side; bigger numbers narrow down the seating.', '0 表示没有两个邪恶玩家坐在一起；数字越大，越能缩小范围。'], {tb: true, night: {first: true}}),
  empath: R('townsfolk', '💞', 'Empath', '共情者', ['Each night: learn how many of your 2 living neighbours are evil.', '每晚：得知你两侧存活的邻座中有几个邪恶玩家。'], 'eachNight', ['Your number changes as neighbours die. Track it night by night.', '邻座死亡后数字会变。每晚记录下来。'], {tb: true, night: {first: true, other: true}}),
  fortuneteller: R('townsfolk', '🔮', 'Fortune Teller', '占卜师', ['Each night: pick 2 players and learn if either is a Demon. One good player always reads “yes” to you.', '每晚：选择两名玩家，得知其中是否有恶魔。有一名善良玩家总会被你误判为恶魔。'], 'eachNight', ['Test pairs of suspects. Don’t trust a single “yes”.', '成对测试嫌疑人。不要只信一次“是”。'], {tb: true, night: {first: true, other: true, n: 2, from: 'all'}}),
  undertaker: R('townsfolk', '⚰️', 'Undertaker', '送葬者', ['Each night after the first: learn the character of the player executed today.', '非首夜：得知今天被处决玩家的角色。'], 'otherNights', ['You confirm who was really executed, which proves or breaks claims.', '你能确认被处决的人到底是谁，从而证实或戳穿别人的说法。'], {tb: true, night: {other: true}}),
  monk: R('townsfolk', '🙏', 'Monk', '僧侣', ['Each night after the first: protect another player from the Demon.', '非首夜：保护另一名玩家不被恶魔杀害。'], 'otherNights', ['Guard whoever the Demon most wants dead, often a strong information role.', '保护恶魔最想杀的人，通常是信息很强的角色。'], {tb: true, night: {other: true, n: 1, from: 'aliveOthers'}}),
  ravenkeeper: R('townsfolk', '🐦‍⬛', 'Ravenkeeper', '守鸦人', ['If you die at night, pick a player and learn their character.', '若你在夜晚死亡，选择一名玩家并得知其角色。'], 'onDeath', ['Stay quiet: if the Demon kills you, you get a look at someone.', '先别说：恶魔杀你时你就能查看一个人。'], {tb: true}),
  virgin: R('townsfolk', '🕯️', 'Virgin', '贞洁者', ['The first time you are nominated, if the nominator is a Townsfolk, they are executed at once.', '你第一次被提名时，若提名者是镇民，他立即被处决。'], 'onNominated', ['Invite a nomination: a Townsfolk who nominates you dies, proving they were good.', '引诱别人提名你：提名你的镇民会死亡，同时证明他是善良的。'], {tb: true}),
  slayer: R('townsfolk', '🏹', 'Slayer', '猎手', ['Once per game, by day: publicly pick a player; if they are a Demon, they die.', '每局一次，白天公开选择一名玩家：若他是恶魔，他死亡。'], 'onceDay', ['You get one shot. Save it until you are fairly sure.', '你只有一次机会。等你比较确定时再用。'], {tb: true}),
  soldier: R('townsfolk', '🪖', 'Soldier', '士兵', ['Demons can’t kill you.', '恶魔无法杀死你。'], 'always', ['You are safe at night, so you can claim openly and lead the talk.', '你晚上是安全的，所以可以公开身份、带领讨论。'], {tb: true}),
  mayor: R('townsfolk', '🎩', 'Mayor', '镇长', ['If 3 players live and nobody is executed, good wins. If you’d die at night, someone else might.', '若只剩三人且当天无人被处决，善良获胜。你在夜晚将死时，可能由别人代替。'], 'always', ['With 3 alive, ask the town not to execute: good then wins.', '只剩 3 人时，请大家不要处决：这样善良获胜。'], {tb: true}),

  // ------------------------------------------------------------- Townsfolk (more scripts)
  grandmother: R('townsfolk', '👵', 'Grandmother', '祖母', ['Night 1: learn a good player and their character (your grandchild). If a Demon kills them, you die too.', '首夜：得知一名善良玩家及其角色（你的孙辈）。若恶魔杀死他，你也会死。'], 'firstNight', ['Vouch for your grandchild: they are proven good.', '为你的孙辈作证：他确定是善良的。'], {night: {first: true}}),
  sailor: R('townsfolk', '⚓', 'Sailor', '水手', ['Each night: pick a living player; they are drunk until dusk tomorrow. You can’t die while sober.', '每晚：选择一名存活玩家，他醉酒到明天黄昏。你清醒时不会死亡。'], 'eachNight', ['Make suspects drunk to blunt evil abilities; you are hard to kill.', '让嫌疑人醉酒以削弱邪恶能力；你很难被杀死。'], {night: {first: true, other: true, n: 1, from: 'aliveOthers'}}),
  chambermaid: R('townsfolk', '🧹', 'Chambermaid', '女仆', ['Each night: pick 2 other living players; learn how many of them woke tonight for their ability.', '每晚：选择另外两名存活玩家，得知他们中有几人今晚因能力被唤醒。'], 'eachNight', ['Catch people lying about having (or not having) a night ability.', '戳穿那些谎称有（或没有）夜晚能力的人。'], {night: {first: true, other: true, n: 2, from: 'aliveOthers'}}),
  exorcist: R('townsfolk', '✝️', 'Exorcist', '驱魔人', ['Each night after the first: pick a player (not the same as last night); if it is a Demon, that Demon can’t act tonight.', '非首夜：选择一名玩家（不能与昨晚相同）；若他是恶魔，该恶魔今晚无法行动。'], 'otherNights', ['A quiet night after your pick hints that you found a Demon.', '你选人后若平安无事，说明你可能找到了恶魔。'], {night: {other: true, n: 1, from: 'aliveOthers'}}),
  innkeeper: R('townsfolk', '🏨', 'Innkeeper', '旅店老板', ['Each night after the first: pick 2 players; they can’t die tonight, but one of them is drunk until dusk.', '非首夜：选择两名玩家，他们今晚不会死亡，但其中一人醉酒到黄昏。'], 'otherNights', ['Shelter key players, but expect one of them to get bad information.', '保护关键玩家，但其中一人的信息可能出错。'], {night: {other: true, n: 2, from: 'alive'}}),
  gambler: R('townsfolk', '🎲', 'Gambler', '赌徒', ['Each night after the first: pick a player and guess their character; if you are wrong, you die.', '非首夜：选择一名玩家并猜他的角色；猜错你就死亡。'], 'otherNights', ['Guess only when you are confident; surviving proves your guess.', '有把握时再猜；活下来就证明你猜对了。'], {night: {other: true, n: 1, from: 'aliveOthers', character: true}}),
  courtier: R('townsfolk', '🎭', 'Courtier', '侍臣', ['Once per game, at night: pick a character; if it is in play, that player is drunk for 3 nights and days.', '每局一次，夜晚：选择一个角色；若在场，该玩家醉酒三个昼夜。'], 'onceNight', ['Use it on a Minion or Demon character to shut it down for a while.', '对爪牙或恶魔角色使用，让它暂时失效。'], {night: {first: true, other: true, n: 0, character: true, optional: true, once: true}}),
  professor: R('townsfolk', '🧑‍🔬', 'Professor', '教授', ['Once per game, at night (not the first): pick a dead player; if they are a Townsfolk, they come back to life.', '每局一次，非首夜：选择一名死亡玩家；若他是镇民，他复活。'], 'onceNight', ['Revive a proven information role to keep the town informed.', '复活一个被证实的信息角色，让大家继续得到信息。'], {night: {other: true, n: 1, from: 'dead', optional: true, once: true}}),
  minstrel: R('townsfolk', '🎻', 'Minstrel', '吟游诗人', ['When a Minion dies by execution, all other players are drunk until dusk tomorrow.', '当爪牙被处决时，其他所有玩家醉酒到明天黄昏。'], 'always', ['Executing a Minion jams evil abilities for a day.', '处决爪牙会让邪恶能力失效一天。']),
  tealady: R('townsfolk', '🫖', 'Tea Lady', '茶艺师', ['If both your living neighbours are good, they can’t die.', '若你两侧的存活邻座都是善良的，他们不会死亡。'], 'always', ['Your good neighbours are safe while you live.', '你活着时，你善良的邻座是安全的。']),
  fool: R('townsfolk', '🃏', 'Fool', '弄臣', ['The first time you would die, you don’t.', '你第一次将要死亡时，不会死亡。'], 'always', ['You can take a risk once; surviving a kill proves you.', '你可以冒一次险；扛住一次死亡就能证明你。']),
  clockmaker: R('townsfolk', '🕰️', 'Clockmaker', '钟表匠', ['Night 1: learn how many steps a Demon sits from its nearest Minion.', '首夜：得知恶魔距离最近的爪牙有几步。'], 'firstNight', ['Combine your number with seating to narrow down the evil team.', '结合座位推断邪恶阵营的位置。'], {night: {first: true}}),
  dreamer: R('townsfolk', '💭', 'Dreamer', '筑梦师', ['Each night: pick a player (not you); learn one good and one evil character, one of which is theirs.', '每晚：选择一名玩家（不能是你），得知一善一恶两个角色，其中一个是他的。'], 'eachNight', ['Ask that player which of the two they are claiming.', '问问那名玩家他声称的是哪一个。'], {night: {first: true, other: true, n: 1, from: 'others'}}),
  snakecharmer: R('townsfolk', '🐍', 'Snake Charmer', '舞蛇人', ['Each night: pick a living player; if it is a Demon, you swap characters and teams, and the old Demon is poisoned.', '每晚：选择一名存活玩家；若他是恶魔，你们交换角色和阵营，旧恶魔中毒。'], 'eachNight', ['Hunt the Demon at night; if you hit, you become evil, so play along.', '在夜里搜寻恶魔；如果找到，你会变成邪恶的，要顺势而为。'], {night: {first: true, other: true, n: 1, from: 'aliveOthers'}}),
  flowergirl: R('townsfolk', '💐', 'Flowergirl', '卖花女孩', ['Each night after the first: learn if a Demon voted today.', '非首夜：得知今天是否有恶魔投过票。'], 'otherNights', ['Watch who votes; a “yes” narrows the Demon to today’s voters.', '留意谁投了票；“是”说明恶魔在今天的投票者中。'], {night: {other: true}}),
  towncrier: R('townsfolk', '📢', 'Town Crier', '城镇公告员', ['Each night after the first: learn if a Minion nominated today.', '非首夜：得知今天是否有爪牙提名过别人。'], 'otherNights', ['Remember who nominated; a “yes” points at one of them.', '记住谁提名了；“是”说明其中有爪牙。'], {night: {other: true}}),
  oracle: R('townsfolk', '🔭', 'Oracle', '神谕者', ['Each night after the first: learn how many dead players are evil.', '非首夜：得知死亡玩家中有几名邪恶玩家。'], 'otherNights', ['Tells the town whether its executions have been hitting evil.', '告诉大家处决有没有打中邪恶玩家。'], {night: {other: true}}),
  seamstress: R('townsfolk', '🧵', 'Seamstress', '女裁缝', ['Once per game, at night: pick 2 other players; learn if they are on the same team.', '每局一次，夜晚：选择另外两名玩家，得知他们是否同一阵营。'], 'onceNight', ['Test a trusted player against a suspect.', '用一个可信的玩家去测试嫌疑人。'], {night: {first: true, other: true, n: 2, from: 'others', optional: true, once: true}}),
  noble: R('townsfolk', '👑', 'Noble', '贵族', ['Night 1: learn 3 players; exactly one of them is evil.', '首夜：得知三名玩家，其中恰好一人是邪恶的。'], 'firstNight', ['Ask those three what they are and look for the odd one out.', '问问这三人的角色，找出不对劲的那一个。'], {night: {first: true}}),
  balloonist: R('townsfolk', '🎈', 'Balloonist', '气球驾驶员', ['Each night: learn a player whose character type (Townsfolk, Outsider, Minion, Demon) differs from last night’s.', '每晚：得知一名玩家，他的角色类型（镇民、外来者、爪牙、恶魔）与昨晚得知的不同。'], 'eachNight', ['Over several nights you cover every type: one of them is evil.', '几晚下来你会覆盖所有类型：其中有人是邪恶的。'], {night: {first: true, other: true}}),
  shugenja: R('townsfolk', '🧭', 'Shugenja', '修验者', ['Night 1: learn whether the nearest evil player is clockwise or anticlockwise from you.', '首夜：得知离你最近的邪恶玩家在你的顺时针还是逆时针方向。'], 'firstNight', ['Look at the players in that direction first.', '先关注那个方向的玩家。'], {night: {first: true}}),
  king: R('townsfolk', '🤴', 'King', '国王', ['The Demons learn who you are. Each night, if the dead equal or outnumber the living, learn one living character.', '恶魔知道你是谁。每晚若死亡人数不少于存活人数，得知一个存活角色。'], 'eachNight', ['You are a target; late in the game you start learning characters.', '你是目标；到了后期你会开始得知角色。'], {night: {first: true, other: true}}),
  choirboy: R('townsfolk', '🎶', 'Choirboy', '唱诗男孩', ['If a Demon kills the King, you learn which player is that Demon.', '若恶魔杀死国王，你得知是哪名玩家。'], 'onDeath', ['Help keep the King alive, but if the King falls you will know the killer.', '帮忙保护国王；若国王倒下，你会知道凶手。']),
  steward: R('townsfolk', '🛎️', 'Steward', '管家（城堡）', ['Night 1: learn one good player.', '首夜：得知一名善良玩家。'], 'firstNight', ['Team up with the player you learned.', '和你得知的那名玩家结成同盟。'], {night: {first: true}}),
  knight: R('townsfolk', '🛡️', 'Knight', '骑士', ['Night 1: learn 2 players who are not Demons.', '首夜：得知两名不是恶魔的玩家。'], 'firstNight', ['Clear those two of being the Demon.', '为这两人洗清恶魔嫌疑。'], {night: {first: true}}),
  nightwatchman: R('townsfolk', '🔦', 'Nightwatchman', '守夜人', ['Once per game, at night: pick a player; they learn that you are the Nightwatchman.', '每局一次，夜晚：选择一名玩家，他会得知你是守夜人。'], 'onceNight', ['Prove yourself to someone you trust.', '向你信任的人证明自己。'], {night: {first: true, other: true, n: 1, from: 'others', optional: true, once: true}}),
  preacher: R('townsfolk', '⛪', 'Preacher', '传教士', ['Each night: pick a player; if it is a Minion, they learn this and lose their ability.', '每晚：选择一名玩家；若他是爪牙，他会知道并失去能力。'], 'eachNight', ['Preach to suspects to switch their abilities off.', '对嫌疑人传教，让他们的能力失效。'], {night: {first: true, other: true, n: 1, from: 'others'}}),
  villageidiot: R('townsfolk', '🤪', 'Village Idiot', '村夫', ['Each night: pick a player; learn their team.', '每晚：选择一名玩家，得知他的阵营。'], 'eachNight', ['Check one suspect each night.', '每晚检查一名嫌疑人。'], {night: {first: true, other: true, n: 1, from: 'others'}}),
  sage: R('townsfolk', '🦉', 'Sage', '贤者', ['If a Demon kills you, learn 2 players, one of whom is that Demon.', '若恶魔杀死你，得知两名玩家，其中一人是那个恶魔。'], 'onDeath', ['Your death message is a strong lead for the town.', '你死后的信息是大家的重要线索。']),
  acrobat: R('townsfolk', '🤸', 'Acrobat', '杂技演员', ['Each night after the first: pick a player; if they are drunk or poisoned, you die.', '非首夜：选择一名玩家；若他醉酒或中毒，你死亡。'], 'otherNights', ['Surviving tells you your pick’s ability is working.', '活下来说明你选的人能力正常。'], {night: {other: true, n: 1, from: 'aliveOthers'}}),
  farmer: R('townsfolk', '🧑‍🌾', 'Farmer', '农夫', ['If you die at night, a living good player becomes a Farmer.', '若你在夜晚死亡，一名存活的善良玩家变成农夫。'], 'onDeath', ['Your death passes your role to someone good.', '你的死亡会把农夫身份传给一名善良玩家。']),
  poppygrower: R('townsfolk', '🌺', 'Poppy Grower', '罂粟种植者', ['Minions and Demons don’t learn each other. When you die, they do (that night).', '爪牙和恶魔互相不认识。你死后，他们当晚会认识彼此。'], 'always', ['Keep yourself hidden: while you live, evil is in the dark.', '隐藏好自己：你活着时，邪恶阵营一片混乱。']),
  princess: R('townsfolk', '👸', 'Princess', '公主', ['On day 1, if you nominated the player who was then executed, no Demon kills that night.', '第一天若你提名的玩家被处决，当晚恶魔不会杀人。'], 'onceDay', ['Make a confident nomination on day 1.', '在第一天果断提名。']),
  magician: R('townsfolk', '🎩', 'Magician', '魔术师', ['The Demons think you are a Minion; the Minions think you are a Demon.', '恶魔以为你是爪牙，爪牙以为你是恶魔。'], 'always', ['Evil’s own lists are wrong because of you; tell the town you exist.', '因为你，邪恶阵营的名单是错的；让大家知道你的存在。']),
  banshee: R('townsfolk', '😱', 'Banshee', '报丧女妖', ['If a Demon kills you, everyone learns it. From then on you may nominate twice a day and your vote counts twice.', '若恶魔杀死你，所有人都会知道。之后你每天可提名两次，你的票算两票。'], 'onDeath', ['If you are killed, use your extra power on the votes.', '若你被杀，好好利用额外的投票权。']),

  // ------------------------------------------------------------- Outsiders
  butler: R('outsider', '🤵', 'Butler', '管家', ['Each night: pick a master; tomorrow your “yes” only counts if your master votes yes.', '每晚选择一名主人；明天只有主人投赞成时你的赞成才有效。'], 'eachNight', ['Pick a master you trust.', '选一个你信任的主人。'], {tb: true, night: {first: true, other: true, n: 1, from: 'aliveOthers'}}),
  drunk: R('outsider', '🍺', 'Drunk', '酒鬼', ['You think you are a Townsfolk, but you are not, and your information may be wrong.', '你以为自己是镇民，其实不是，你的信息可能是错的。'], 'always', ['If your info keeps clashing with others, you might be the Drunk.', '如果你的信息总和别人冲突，你可能就是酒鬼。'], {tb: true}),
  recluse: R('outsider', '🏚️', 'Recluse', '陌客', ['You might register as evil, even as a Minion or Demon.', '你可能被当作邪恶，甚至是爪牙或恶魔。'], 'always', ['Explain early that abilities may show you as evil.', '早点说明别人的能力可能把你当作邪恶。'], {tb: true}),
  saint: R('outsider', '😇', 'Saint', '圣徒', ['If you are executed, your team loses.', '若你被处决，你的阵营失败。'], 'always', ['Tell the town who you are so they never execute you.', '告诉大家你的身份，让他们不要处决你。'], {tb: true}),
  moonchild: R('outsider', '🌙', 'Moonchild', '月之子', ['When you learn you died, publicly pick a living player. If they are good, they die tonight.', '当你得知自己死亡时，公开选择一名存活玩家。若他是善良的，他今晚死亡。'], 'onDeath', ['Choose someone you believe is evil, or you cost good a player.', '选一个你认为是邪恶的人，否则会害死一名善良玩家。']),
  tinker: R('outsider', '🔧', 'Tinker', '修补匠', ['You might die at any time.', '你随时可能死亡。'], 'always', ['A sudden death may be you, not the Demon.', '突然的死亡可能是你自己，而不是恶魔。']),
  klutz: R('outsider', '🤦', 'Klutz', '呆瓜', ['When you learn you died, publicly pick a living player. If they are evil, your team loses.', '当你得知自己死亡时，公开选择一名存活玩家。若他是邪恶的，你的阵营失败。'], 'onDeath', ['Pick someone proven good.', '选一个被证实是善良的人。']),
  sweetheart: R('outsider', '💘', 'Sweetheart', '心上人', ['When you die, one player becomes drunk for the rest of the game.', '你死亡时，一名玩家在余下游戏中保持醉酒。'], 'onDeath', ['After you die, someone’s information may be wrong from then on.', '你死后，某人的信息可能从此出错。']),
  snitch: R('outsider', '🐀', 'Snitch', '告密者', ['The Minions learn 3 characters that are not in play.', '爪牙会得知三个不在场的角色。'], 'always', ['Evil has extra safe bluffs; be wary of claims.', '邪恶阵营有更多安全伪装；小心别人的说法。']),
  zealot: R('outsider', '🙌', 'Zealot', '狂热者', ['While 5 or more players are alive, you must vote yes on every nomination.', '存活玩家达到 5 人以上时，你必须对每次提名投赞成。'], 'always', ['Your yes votes don’t mean you suspect them.', '你的赞成票并不代表你怀疑他们。']),
  golem: R('outsider', '🗿', 'Golem', '魔像', ['You may nominate only once per game. If you nominate a player who is not a Demon, they die.', '每局你只能提名一次。若你提名的玩家不是恶魔，他死亡。'], 'onceDay', ['Save your one nomination for the player you are surest about.', '把唯一的提名留给你最确定的人。']),
  heretic: R('outsider', '🙃', 'Heretic', '异端分子', ['Whoever wins, loses, and whoever loses, wins, even if you are dead.', '获胜的阵营失败，失败的阵营获胜，即使你已死亡。'], 'always', ['If the town knows you are in play, it may try to lose on purpose.', '若大家知道你在场，他们可能会故意输掉。']),

  // ------------------------------------------------------------- Minions
  poisoner: R('minion', '🧪', 'Poisoner', '投毒者', ['Each night: pick a player; their ability fails until tomorrow night.', '每晚选择一名玩家：他的能力失效到明晚。'], 'eachNight', ['Poison the strongest information role.', '给信息最强的角色下毒。'], {tb: true, night: {first: true, other: true, n: 1, from: 'alive'}}),
  spy: R('minion', '🕵️', 'Spy', '间谍', ['Each night you see every character. You might register as good.', '每晚你能看到所有角色。你可能被当作善良。'], 'eachNight', ['Feed the Demons names, and claim a good role convincingly.', '把名字告诉恶魔，并逼真地冒充善良角色。'], {tb: true, night: {first: true, other: true}}),
  scarletwoman: R('minion', '💋', 'Scarlet Woman', '红唇女郎', ['If a Demon dies with 5 or more players alive, you become that Demon.', '若恶魔在 5 人以上存活时死亡，你成为那个恶魔。'], 'always', ['Stay quiet and alive to carry on the evil team.', '保持低调、活下去，继续带领邪恶阵营。'], {tb: true}),
  baron: R('minion', '🎖️', 'Baron', '男爵', ['There are 2 extra Outsiders in play.', '场上多出两个外来者。'], 'setup', ['Extra Outsiders make the town unsure; pretend to be one.', '多出的外来者让大家不知该信谁；你可以假装是其中之一。'], {tb: true}),
  godfather: R('minion', '🎩', 'Godfather', '教父', ['Night 1: learn which Outsiders are in play. After an Outsider dies by day, pick a player that night: they die.', '首夜：得知在场的外来者。若白天有外来者死亡，当晚选择一名玩家：他死亡。'], 'eachNight', ['Push the town to execute Outsiders, then strike.', '引导大家处决外来者，然后出手。'], {night: {first: true, other: true}}),
  devilsadvocate: R('minion', '⚖️', 'Devil’s Advocate', '魔鬼代言人', ['Each night: pick a living player (not the same as last night); if they are executed tomorrow, they don’t die.', '每晚选择一名存活玩家（不能与昨晚相同）；若他明天被处决，他不会死亡。'], 'eachNight', ['Protect your Demon from the town’s vote.', '保护你的恶魔免于被投票处决。'], {night: {first: true, other: true, n: 1, from: 'alive'}}),
  assassin: R('minion', '🗡️', 'Assassin', '刺客', ['Once per game, at night (not the first): pick a player; they die, even if protected.', '每局一次，非首夜：选择一名玩家，他会死亡，即使受到保护。'], 'onceNight', ['Save it for a protected key player.', '留给受到保护的关键玩家。'], {night: {other: true, n: 1, from: 'aliveOthers', optional: true, once: true}}),
  witch: R('minion', '🧙', 'Witch', '女巫', ['Each night: pick a player; if they nominate tomorrow (while more than 3 live), they die.', '每晚选择一名玩家；若明天他提名别人（存活人数多于 3），他死亡。'], 'eachNight', ['Curse loud accusers to silence them.', '诅咒那些大声指控的人，让他们闭嘴。'], {night: {first: true, other: true, n: 1, from: 'alive'}}),
  widow: R('minion', '🕸️', 'Widow', '寡妇', ['Night 1: see every character and pick a player to poison for the rest of the game. One good player learns a Widow is in play.', '首夜：查看所有角色并选择一名玩家，他在余下游戏中中毒。一名善良玩家会得知寡妇在场。'], 'firstNight', ['Poison the strongest good role for good.', '永久毒害最强的善良角色。'], {night: {first: true, n: 1, from: 'alive'}}),
  mastermind: R('minion', '🧠', 'Mastermind', '主谋', ['If the last Demon dies by execution, play one more day. If a player is then executed, their team loses.', '若最后一个恶魔被处决，再进行一天。若那天有玩家被处决，他的阵营失败。'], 'always', ['If your Demon is executed, trick the town into executing a good player.', '若恶魔被处决，诱导大家再处决一名善良玩家。']),
  boffin: R('minion', '🔬', 'Boffin', '科学怪人', ['A Demon also has the ability of a good character that is not in play. You and that Demon both know which.', '一个恶魔还拥有一个不在场善良角色的能力。你和那个恶魔都知道是哪一个。'], 'setup', ['Help your Demon use its borrowed ability, and claim it yourself to confuse the town.', '帮你的恶魔用好借来的能力，你也可以声称是那个角色来混淆视听。']),
  boomdandy: R('minion', '💣', 'Boomdandy', '炸弹人', ['If you are executed, all but 3 players die. Those 3 then each point at a player: the one pointed at most dies.', '若你被处决，除三名玩家外其余全部死亡。这三人各指向一名玩家，被指最多的人死亡。'], 'always', ['Getting executed blows up the town, so tempt good into it late in the game.', '你被处决会炸掉整个小镇，所以在后期诱导善良处决你。']),
  cerenovus: R('minion', '🌀', 'Cerenovus', '洗脑师', ['Each night: pick a player and a good character. Tomorrow they are told to act as that character (“mad”).', '每晚：选择一名玩家和一个善良角色。明天他被要求假装是那个角色（“疯狂”）。'], 'eachNight', ['Make trusted players claim strange things so the town stops believing them. The screen can’t judge madness, so the town decides.', '让可信的玩家说出奇怪的身份，大家就不再相信他们。大屏幕无法判断疯狂，由大家自行判断。'], {night: {first: true, other: true, n: 1, from: 'others', character: true, charFrom: 'good'}}),
  eviltwin: R('minion', '👯', 'Evil Twin', '邪恶双子', ['You and a good player know each other. If that good player is executed, evil wins. Good can’t win while you both live.', '你和一名善良玩家互相认识。若那名善良玩家被处决，邪恶获胜。你们都活着时善良无法获胜。'], 'firstNight', ['Claim to be the good twin: the town must guess which of you to execute.', '冒充善良的那一个：让大家猜该处决你们中的哪一个。']),
  fearmonger: R('minion', '😨', 'Fearmonger', '恐惧之灵', ['Each night: pick a player. If you nominate them and they are executed, their team loses. Everyone hears when you pick someone new.', '每晚：选择一名玩家。若你提名他且他被处决，他的阵营失败。你每次换人时所有人都会知道。'], 'eachNight', ['Pick a good player, then talk the town into executing them on your nomination.', '选一名善良玩家，然后说服大家处决你提名的他。'], {night: {first: true, other: true, n: 1, from: 'others'}}),
  goblin: R('minion', '👺', 'Goblin', '哥布林', ['If you publicly claim to be the Goblin when nominated and are executed that day, evil wins.', '你被提名时若公开声称自己是哥布林，且当天被处决，邪恶获胜。'], 'onNominated', ['When nominated, tap “I am the Goblin”: now the town must not execute you.', '被提名时点“我是哥布林”：现在大家绝不能处决你。']),
  harpy: R('minion', '🦅', 'Harpy', '鹰身女妖', ['Each night: pick 2 players. Tomorrow the first is told to insist that the second is evil (“mad”).', '每晚：选择两名玩家。明天第一人被要求坚称第二人是邪恶的（“疯狂”）。'], 'eachNight', ['Turn good players against each other. The screen can’t judge madness, so the town decides.', '让善良玩家互相猜疑。大屏幕无法判断疯狂，由大家自行判断。'], {night: {first: true, other: true, n: 2, from: 'others'}}),
  marionette: R('minion', '🎎', 'Marionette', '提线木偶', ['You think you are a good character, but you are a Minion and your ability doesn’t work. You sit next to a Demon, who knows you.', '你以为自己是善良角色，其实你是爪牙，能力无效。你坐在恶魔旁边，恶魔认识你。'], 'always', ['You don’t know you are evil. If your info keeps being wrong and you sit by a suspect, think about it.', '你不知道自己是邪恶的。如果你的信息总是错的，又坐在嫌疑人旁边，想一想。']),
  mezepheles: R('minion', '🗣️', 'Mezepheles', '灵言师', ['You know a secret word. The first good player to say it becomes evil that night.', '你知道一个秘密词语。第一个说出它的善良玩家当晚变成邪恶。'], 'onceDay', ['Steer talk toward your word. When a good player says it, tap their name.', '把话题引向你的词语。当善良玩家说出来时，点他的名字。']),
  organgrinder: R('minion', '🎹', 'Organ Grinder', '手风琴手', ['Votes are secret: the screen hides who voted and how many. Each night you may choose to be drunk until dusk.', '投票保密：大屏幕不显示谁投了票和票数。每晚你可以选择醉酒到黄昏。'], 'eachNight', ['Secret votes hide evil voting together. Being drunk switches the secrecy off for a day.', '秘密投票能掩盖邪恶阵营一起投票。醉酒会让保密失效一天。'], {night: {first: true, other: true, n: 0, optional: true}}),
  pithag: R('minion', '🧹', 'Pit-Hag', '麻脸巫婆', ['Each night after the first: pick a player and a character not in play; they become that character.', '非首夜：选择一名玩家和一个不在场的角色，他变成那个角色。'], 'otherNights', ['Turn strong good roles into weak ones, or make a new Demon if yours is in danger.', '把强势善良角色变成弱角色；若恶魔危险，可以造一个新恶魔。'], {night: {other: true, n: 1, from: 'alive', character: true, charFrom: 'notInPlay'}}),
  psychopath: R('minion', '🔪', 'Psychopath', '精神病患者', ['Each day, before any nomination, you may publicly kill a player. If you are executed, you only die if you lose rock-paper-scissors.', '每个白天，在任何提名前，你可以公开杀死一名玩家。你被处决时，只有猜拳输了才会死。'], 'onceDay', ['You are openly dangerous: the town has to decide whether executing you is worth the gamble.', '你是公开的威胁：大家得决定处决你值不值得赌一把。']),
  summoner: R('minion', '🔮', 'Summoner', '召唤师', ['There is no Demon at the start. You get 3 bluffs. On night 3, pick a player: they become an evil Demon of your choice.', '开局时没有恶魔。你得到三个伪装角色。第三夜选择一名玩家，他变成你选择的邪恶恶魔。'], 'onceNight', ['Survive until night 3, then summon someone the town already trusts.', '活到第三夜，然后把大家信任的人召唤成恶魔。']),
  vizier: R('minion', '👳', 'Vizier', '维齐尔', ['Everyone knows you are the Vizier. You can’t die by day. After a vote where a good player voted yes, you may execute the nominee at once.', '所有人都知道你是维齐尔。你白天不会死。若有善良玩家投了赞成，你可以立即处决被提名者。'], 'always', ['You are known and hard to kill: bully the vote, and execute good players the town half-trusts.', '你身份公开又难以杀死：左右投票，处决大家半信半疑的善良玩家。']),
  wizard: R('minion', '🧞', 'Wizard', '巫师', ['Once per game, at night: make a wish that a player dies. It is granted, and the town hears that a wish came true.', '每局一次，夜晚：许愿让一名玩家死亡。愿望实现，全镇会听到有愿望成真了。'], 'onceNight', ['Use your wish on a player the Demon can’t kill (a Soldier, say).', '把愿望用在恶魔杀不死的人身上（比如士兵）。'], {night: {other: true, n: 1, from: 'aliveOthers', optional: true, once: true}}),
  wraith: R('minion', '👻', 'Wraith', '亡魂', ['Each night you see which evil players woke to act.', '每晚你能看到哪些邪恶玩家醒来行动了。'], 'eachNight', ['Use what you see to keep the evil team’s stories straight.', '用你看到的信息让邪恶阵营的说法保持一致。'], {night: {first: true, other: true}}),
  xaan: R('minion', '🌑', 'Xaan', '夜鬼', ['On night X, all Townsfolk are poisoned until dusk. X is the number of Outsiders in play.', '第 X 夜，所有镇民中毒到黄昏。X 等于在场外来者的数量。'], 'setup', ['Count the Outsiders: on that night every Townsfolk gets false information.', '数数外来者：那一夜所有镇民的信息都是错的。']),

  // ------------------------------------------------------------- Demons
  imp: R('demon', '😈', 'Imp', '小恶魔', ['Each night after the first: kill a player. If you kill yourself, a Minion becomes an Imp.', '非首夜：杀死一名玩家。若你杀死自己，一名爪牙成为小恶魔。'], 'otherNights', ['Kill those close to the truth; claim one of your safe bluffs.', '杀掉快要发现真相的人；冒充你的安全伪装角色。'], {tb: true, night: {other: true, n: 1, from: 'alive'}}),
  pukka: R('demon', '🦟', 'Pukka', '普卡', ['Each night: pick a player; they are poisoned. The player you picked the night before dies (then is healthy).', '每晚选择一名玩家，他中毒。你前一晚选的玩家会死亡（并恢复健康）。'], 'eachNight', ['Your kills land a night late, so the town blames the wrong night.', '你的击杀晚一晚生效，让大家搞错时间。'], {night: {first: true, other: true, n: 1, from: 'aliveOthers'}}),
  nodashii: R('demon', '🐙', 'No Dashii', '诺-达', ['Each night after the first: kill a player. Your nearest Townsfolk on each side are poisoned.', '非首夜：杀死一名玩家。你两侧最近的镇民中毒。'], 'otherNights', ['Your neighbours’ information is wrong, so sit tight between them.', '你邻座的信息是错的，躲在他们之间。'], {night: {other: true, n: 1, from: 'alive'}}),
  shabaloth: R('demon', '🦑', 'Shabaloth', '沙巴洛斯', ['Each night after the first: kill 2 players.', '非首夜：杀死两名玩家。'], 'otherNights', ['Two deaths a night: pick off the strongest good players fast.', '每晚两人死亡：快速除掉最强的善良玩家。'], {night: {other: true, n: 2, from: 'alive'}}),
  alhadikhia: R('demon', '🪔', 'Al-Hadikhia', '阿尔-哈迪哈', ['Each night after the first, you may pick 3 players (everyone learns who). Each secretly chooses to live or die, but if all 3 choose to live, all 3 die.', '非首夜，你可以选择三名玩家（所有人都会知道是谁）。他们各自秘密选择生或死，但如果三人都选择生，三人都会死。'], 'otherNights', ['Pick players who distrust each other: someone has to choose to die.', '选互相不信任的人：总得有人选择死亡。'], {night: {other: true, n: 3, from: 'alive', optional: true}}),
  fanggu: R('demon', '🐺', 'Fang Gu', '方古', ['Each night after the first: kill a player. The first Outsider you kill becomes an evil Fang Gu and you die instead. (+1 Outsider)', '非首夜：杀死一名玩家。你杀死的第一个外来者会变成邪恶的方古，而你代替他死亡。（+1 外来者）'], 'otherNights', ['Jumping into an Outsider keeps evil alive under a fresh face.', '跳到外来者身上，让邪恶以新面孔继续存活。'], {night: {other: true, n: 1, from: 'alive'}}),
  kazali: R('demon', '🦂', 'Kazali', '卡扎力', ['Night 1: you choose which players become your Minions. Each night after: kill a player.', '首夜：你选择哪些玩家成为你的爪牙。之后每晚：杀死一名玩家。'], 'eachNight', ['Pick Minions the town already trusts.', '把大家已经信任的人选为爪牙。'], {night: {first: true, other: true}}),
  legion: R('demon', '🎭', 'Legion', '军团', ['Most players are Legion. Each night after the first, a player might die. Executions fail if only evil voted. You also count as a Minion.', '大多数玩家都是军团。非首夜可能有一名玩家死亡。若只有邪恶玩家投票，处决失败。你也算作爪牙。'], 'always', ['You outnumber good: vote together, but you need a good vote to execute.', '你们人数更多：一起投票，但处决需要至少一张善良票。']),
  leviathan: R('demon', '🐋', 'Leviathan', '利维坦', ['Everyone knows you are in play. You don’t kill. If more than 1 good player is executed, evil wins. After day 5, evil wins.', '所有人都知道你在场。你不杀人。若超过一名善良玩家被处决，邪恶获胜。第五天结束后，邪恶获胜。'], 'always', ['Run out the clock: make the town doubt every execution.', '拖时间：让大家对每次处决都犹豫。']),
  lilmonsta: R('demon', '👶', 'Lil’ Monsta', '小怪宝', ['Not a player: a Minion babysits it each night and “is the Demon”. Each night after the first, the babysitter kills a player. (+1 Minion)', '不是玩家：每晚由一名爪牙照看它，并“成为恶魔”。非首夜，照看者杀死一名玩家。（+1 爪牙）'], 'eachNight', ['The baby moves between Minions, so the town never knows who holds it.', '小怪宝在爪牙之间传递，大家永远不知道它在谁手里。'], {night: {other: true, n: 1, from: 'alive'}}),
  lleech: R('demon', '🪱', 'Lleech', '痢蛭', ['Night 1: pick a host; they are poisoned. Each night after: kill a player. You die only when your host is dead.', '首夜：选择一名宿主，他中毒。之后每晚：杀死一名玩家。只有宿主死亡时你才会死。'], 'eachNight', ['Pick a host the town won’t execute; then you can’t be killed.', '选一个大家不会处决的宿主，这样你就杀不死。'], {night: {first: true, other: true, n: 1, from: 'alive'}}),
  lordoftyphon: R('demon', '🌪️', 'Lord of Typhon', '堤丰之首', ['Each night after the first: kill a player. All evil players sit in a line with you in the middle. (+1 Minion)', '非首夜：杀死一名玩家。所有邪恶玩家坐成一排，你在中间。（+1 爪牙）'], 'otherNights', ['Your neighbours are evil: make sure the town looks elsewhere.', '你的邻座都是邪恶的：把大家的注意力引到别处。'], {night: {other: true, n: 1, from: 'alive'}}),
  ojo: R('demon', '👁️', 'Ojo', '奥赫', ['Each night after the first: name a character; that player dies. If nobody has it, the screen picks a good player to die.', '非首夜：说出一个角色，拥有它的玩家死亡。若无人拥有，大屏幕选择一名善良玩家死亡。'], 'otherNights', ['Name characters people have claimed.', '说出别人声称过的角色。'], {night: {other: true, n: 0, character: true}}),
  po: R('demon', '🔥', 'Po', '珀', ['Each night after the first, you may kill a player. If you killed nobody last night, kill 3 tonight.', '非首夜，你可以杀死一名玩家。若你昨晚没有杀人，今晚杀死三人。'], 'otherNights', ['A quiet night makes the town relax, then strike three times.', '平静的一夜让大家放松，然后连杀三人。'], {night: {other: true, n: 1, from: 'alive', optional: true}}),
  riot: R('demon', '🪧', 'Riot', '暴乱', ['On day 3 your Minions become Riot too. That day every nominee dies at once and must nominate someone else straight away.', '第三天，你的爪牙也变成暴乱。那天每个被提名者立即死亡，并必须马上提名另一人。'], 'onceDay', ['Survive to day 3; then the town must find you in a chain of deaths.', '活到第三天，大家必须在连锁死亡中找到你。']),
  vigormortis: R('demon', '💀', 'Vigormortis', '亡骨魔', ['Each night after the first: kill a player. Minions you kill keep their ability and poison a Townsfolk neighbour. (−1 Outsider)', '非首夜：杀死一名玩家。被你杀死的爪牙保留能力，并让一名相邻镇民中毒。（−1 外来者）'], 'otherNights', ['Killing your own Minion looks innocent and spreads poison.', '杀死自己的爪牙看起来很无辜，还能散布毒药。'], {night: {other: true, n: 1, from: 'alive'}}),
  vortox: R('demon', '🕳️', 'Vortox', '涡流', ['Each night after the first: kill a player. Every Townsfolk’s information is false. Each day, if nobody is executed, evil wins.', '非首夜：杀死一名玩家。所有镇民的信息都是错的。每天若无人被处决，邪恶获胜。'], 'otherNights', ['The town must execute every day, even when unsure. Make them pick wrong.', '大家每天都必须处决，即使不确定。让他们选错。'], {night: {other: true, n: 1, from: 'alive'}}),
  yaggababble: R('demon', '🗯️', 'Yaggababble', '牙嘎巴卜', ['You know a secret phrase. For each time you say it out loud today, a player might die tonight.', '你知道一句秘密短语。今天你每公开说一次，今晚就可能有一名玩家死亡。'], 'onceDay', ['Slip the phrase into normal talk, then tap the button each time.', '把短语自然地说进对话里，每说一次就点一下按钮。']),
  zombuul: R('demon', '🧟', 'Zombuul', '僵怖', ['Each night after the first, if nobody died today, kill a player. The first time you die, you live on but look dead.', '非首夜，若今天无人死亡，杀死一名玩家。你第一次死亡时会继续存活，但看起来已经死了。'], 'otherNights', ['After your fake death, keep acting dead: the town will stop looking at you.', '假死之后继续装死：大家就不会再怀疑你。'], {night: {other: true, n: 1, from: 'alive'}}),
};

for (const [key, loc] of Object.entries(ROLES_ES)) {
  const r = ROLES[key];
  if (r) {
    r.es = loc.es;
    r.ab.es = loc.ab;
    r.tip.es = loc.tip;
  }
}

/** What each team is and is trying to do, for the role card and rulebook. */
export const TEAMS = {
  townsfolk: {
    good: true,
    en: 'Townsfolk',
    zh: '镇民',
    es: 'Vecinos',
    goal: {
      en: 'Good. Your ability helps the town find the Demon. Share what you learn, carefully.',
      zh: '善良阵营。你的能力帮助大家找出恶魔。谨慎地分享你得到的信息。',
      es: 'Bien. Tu habilidad ayuda al pueblo a encontrar al demonio. Comparte lo que aprendas con cuidado.',
    },
  },
  outsider: {
    good: true,
    en: 'Outsider',
    zh: '外来者',
    es: 'Forastero',
    goal: {
      en: 'Good, but your ability can hurt your own team. Know the trap and avoid it.',
      zh: '善良阵营，但你的能力可能拖累自己的阵营。了解陷阱并避开它。',
      es: 'Bien, pero tu habilidad puede perjudicar a tu propio equipo. Conoce la trampa y evítala.',
    },
  },
  minion: {
    good: false,
    en: 'Minion',
    zh: '爪牙',
    es: 'Esbirro',
    goal: {
      en: 'Evil. You know the Demon. Keep them alive: lie, confuse and protect them.',
      zh: '邪恶阵营。你认识恶魔。帮他活下去：说谎、制造混乱、保护他。',
      es: 'Mal. Conoces al demonio. Manténlo vivo: miente, confunde y protégelo.',
    },
  },
  demon: {
    good: false,
    en: 'Demon',
    zh: '恶魔',
    es: 'Demonio',
    goal: {
      en: 'Evil. You kill at night. If every Demon is executed, evil loses, so hide well.',
      zh: '邪恶阵营。你在夜里杀人。若所有恶魔都被处决，邪恶失败，所以要藏好。',
      es: 'Mal. Matáis de noche. Si ejecutan a todos los demonios, pierde el mal; escóndete bien.',
    },
  },
};

/** When an ability works, in plain words. */
export const WHEN = {
  firstNight: {en: 'First night only', zh: '仅首夜', es: 'Solo la primera noche'},
  eachNight: {en: 'Every night', zh: '每晚', es: 'Cada noche'},
  otherNights: {en: 'Every night except the first', zh: '除首夜外每晚', es: 'Cada noche salvo la primera'},
  onceNight: {en: 'Once per game, at night', zh: '每局一次，夜晚', es: 'Una vez por partida, de noche'},
  onDeath: {en: 'When you die', zh: '你死亡时', es: 'Cuando mueres'},
  onNominated: {en: 'The first time you are nominated', zh: '你第一次被提名时', es: 'La primera vez que te nominan'},
  onceDay: {en: 'By day (limited)', zh: '白天（有限次数）', es: 'De día (limitado)'},
  always: {en: 'Always on (no action)', zh: '一直生效（无需操作）', es: 'Siempre activo (sin acción)'},
  setup: {en: 'At the start (changes the setup)', zh: '开局时（改变配置）', es: 'Al empezar (cambia la configuración)'},
};

/** Wiki page for each character (official text and art). */
export const wikiUrl = (key) => `https://wiki.bloodontheclocktower.com/${encodeURIComponent(ROLES[key].en.replace(/’/g, "'").replace(/ /g, '_'))}`;

const BMR = ['grandmother', 'sailor', 'chambermaid', 'exorcist', 'innkeeper', 'gambler', 'courtier', 'professor', 'minstrel', 'tealady', 'fool', 'tinker', 'moonchild', 'godfather', 'devilsadvocate', 'assassin', 'mastermind', 'zombuul', 'pukka', 'shabaloth', 'po'];
const SNV = ['clockmaker', 'dreamer', 'snakecharmer', 'flowergirl', 'towncrier', 'oracle', 'seamstress', 'sage', 'sweetheart', 'klutz', 'eviltwin', 'witch', 'cerenovus', 'pithag', 'fanggu', 'vigormortis', 'nodashii', 'vortox'];

/** Which box a character comes from: the role packs the host can switch on. */
export const editionOf = (key) => (ROLES[key].tb ? 'tb' : BMR.includes(key) ? 'bmr' : SNV.includes(key) ? 'snv' : 'exp');

export const EDITIONS = {
  tb: {
    en: 'Trouble Brewing',
    zh: '暗流涌动',
    es: 'Problemas en el pueblo',
    logo: 'clocktower/logo-tb.webp',
    emoji: '🍺',
    note: {en: 'The classic starter set. Best for a first game.', zh: '经典入门套装，最适合第一次玩。', es: 'El pack clásico de inicio. Ideal para la primera partida.'},
  },
  bmr: {
    en: 'Bad Moon Rising',
    zh: '黯月初升',
    es: 'Mala luna al alba',
    logo: 'clocktower/logo-bmr.webp',
    emoji: '🌘',
    note: {en: 'More deaths, protection and resurrection.', zh: '更多死亡、保护与复活。', es: 'Más muertes, protección y resurrección.'},
  },
  snv: {
    en: 'Sects & Violets',
    zh: '梦殒春宵',
    es: 'Sectas y violetas',
    logo: 'clocktower/logo-snv.webp',
    emoji: '🌸',
    note: {en: 'Madness, character changes and tricky information.', zh: '疯狂、角色变化和难以捉摸的信息。', es: 'Locura, cambios de personaje e información engañosa.'},
  },
  exp: {
    en: 'Experimental',
    zh: '实验角色',
    es: 'Experimental',
    logo: null,
    emoji: '🧪',
    note: {en: 'Newer characters with unusual twists.', zh: '较新的角色，规则更出人意料。', es: 'Personajes nuevos con giros raros.'},
  },
};

/** Difficulty presets: which packs each one switches on. */
export const DIFFICULTY = {
  beginner: {packs: ['tb'], en: 'Beginner', zh: '入门', es: 'Principiante'},
  intermediate: {packs: ['tb', 'bmr'], en: 'Intermediate', zh: '进阶', es: 'Intermedio'},
  advanced: {packs: ['tb', 'bmr', 'snv'], en: 'Advanced', zh: '高级', es: 'Avanzado'},
  expert: {packs: ['tb', 'bmr', 'snv', 'exp'], en: 'Expert', zh: '专家', es: 'Experto'},
};
