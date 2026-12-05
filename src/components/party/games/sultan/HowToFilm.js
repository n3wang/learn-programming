import React, {useEffect, useMemo, useState} from 'react';
import Sprite from '../../core/Sprite';
import {L} from '../../core/strings';
import {CHARS, DISTRICT, EVENT_ART, EVENTS, FRAMES} from './data';
import {CityPlot} from './IsoCity';
import styles from './sultan.module.css';

const TYPE_ORDER = ['noble', 'religious', 'trade', 'military', 'unique'];
const TIER_ORDER = ['brown', 'green', 'blue', 'gold'];
const TIER_PAY = {brown: 4, green: 8, blue: 12, gold: 16};
const PICKS = ['thief', 'king', 'merchant', 'builder'];

function pickCity(goal) {
  const byType = Object.fromEntries(TYPE_ORDER.map((t) => [t, []]));
  Object.values(DISTRICT).forEach((d) => {
    if (d.key !== 'dragon-gate') byType[d.type].push(d.key);
  });
  const chosen = ['dragon-gate'];
  ['noble', 'religious', 'trade', 'military'].forEach((t) => {
    const pool = byType[t];
    if (pool.length) chosen.push(pool[Math.floor(Math.random() * pool.length)]);
  });
  const rest = Object.keys(DISTRICT).filter((k) => !chosen.includes(k));
  while (chosen.length < goal && rest.length) {
    chosen.push(rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
  }
  for (let i = chosen.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
  }
  return chosen.slice(0, goal);
}

function planFor(goal, kind, madness, commands) {
  const steps = [];
  if (madness) {
    for (let n = 0; n < 3; n += 1) steps.push({scene: 'madness', n});
  } else {
    for (let n = 0; n <= goal; n += 1) steps.push({scene: 'city', n});
    steps.push({scene: 'city', n: goal});
  }
  if (kind === 'math') {
    for (let n = 0; n < 3; n += 1) steps.push({scene: 'math', n});
    for (let n = 0; n < 3; n += 1) steps.push({scene: 'secret', n});
    for (let n = 0; n < 2; n += 1) steps.push({scene: 'pay', n});
    for (let n = 0; n < 2; n += 1) steps.push({scene: 'citizen', n});
  } else if (kind === 'gold') {
    for (let n = 0; n < 3; n += 1) steps.push({scene: 'gold', n});
    for (let n = 0; n < 2; n += 1) steps.push({scene: 'citizen', n});
  } else {
    for (let n = 0; n < 3; n += 1) steps.push({scene: 'pick', n});
  }
  for (let n = 0; n < 3; n += 1) steps.push({scene: 'turn', n});
  for (let n = 0; n < 3; n += 1) steps.push({scene: 'dup', n});
  if (commands) {
    for (let n = 0; n < 4; n += 1) steps.push({scene: 'cmdDeal', n});
    for (let n = 0; n < 3; n += 1) steps.push({scene: 'cmdAlly', n});
    for (let n = 0; n < 4; n += 1) steps.push({scene: 'cmdDue', n});
  }
  if (madness) {
    for (let n = 0; n < 3; n += 1) steps.push({scene: 'mvp', n});
  } else {
    for (let n = 0; n < 4; n += 1) steps.push({scene: 'score', n});
  }
  return steps;
}

function FilmEvent({kind, frame, size = 40, due = null, failed = false, className}) {
  return (
    <span className={`${styles.charWrap}${className ? ` ${className}` : ''}`}>
      <Sprite
        path={`sultan/${EVENT_ART[kind]}-${frame}.webp`}
        emoji="📜"
        label={EVENTS[kind]?.en || ''}
        tint={FRAMES[frame].tint}
        shape="tall"
        size={`${size}px`}
      />
      {due != null && (
        <span className={styles.commandDueBadge} data-urgent={due <= 1 || undefined} data-failed={failed || undefined}>
          {failed ? 0 : due}
        </span>
      )}
    </span>
  );
}

const cap = (lang, en, zh, es) => L({en, zh, es}, lang);

function caption(scene, lang, goal, madness = false) {
  if (scene === 'madness') {
    return cap(
      lang,
      "Co-op Sultan's Madness: break every command together. Miss one → everyone loses.",
      '合作苏丹狂令：一起打破所有敕令。任何一张超时 → 全员失败。',
      'Coop Locura del Sultán: romped todos los mandatos juntos. Si falláis uno → todos perdéis.',
    );
  }
  if (scene === 'city') {
    return cap(
      lang,
      `Random districts fill the city. At ${goal}, that round ends it.`,
      `随机区域一座座盖上，满 ${goal} 个这轮收场。`,
      `Distritos al azar llenan la ciudad. Con ${goal}, esa ronda la cierra.`,
    );
  }
  if (scene === 'pick') return cap(lang, 'Secret pick. The crown chooses first.', '暗中选角。王冠先选。', 'Elección secreta. La corona elige primero.');
  if (scene === 'math') {
    return cap(
      lang,
      'Answer the problems. Each one right adds a bid coin — not treasure yet.',
      '先答题。每答对一题，出价金币 +1。还不是宝库里的钱。',
      'Resuelve los problemas. Cada acierto suma una moneda de puja — aún no es tesoro.',
    );
  }
  if (scene === 'secret') return cap(lang, 'Bid those coins in secret. Highest wins. A tie goes to the crown.', '用这些金币暗拍。最高得。平局归王冠。', 'Puja esas monedas en secreto. Gana la mayor. Empate: corona.');
  if (scene === 'pay') {
    return cap(
      lang,
      'Only the winner pays. Coins you do not spend join your treasure.',
      '只有赢家付钱。没用完的金币进宝库。',
      'Solo paga el ganador. Lo que no gastes va a tu tesoro.',
    );
  }
  if (scene === 'citizen') {
    return cap(
      lang,
      'Win nothing and you take a leftover character, or a Citizen.',
      '没拍到就拿剩余角色，或者一个平民。',
      'Sin victoria tomas un personaje sobrante, o un Ciudadano.',
    );
  }
  if (scene === 'gold') {
    return cap(
      lang,
      'Bid up to 3 of your own coins. Highest wins; the crown breaks a tie.',
      '用自己最多 3 枚金币暗拍。最高得，平局王冠优先。',
      'Puja hasta 3 monedas propias. Gana la mayor; la corona desempata.',
    );
  }
  if (scene === 'turn') {
    return cap(
      lang,
      'Take 2 coins, or draw 2 and keep 1. Then the ability, then build.',
      '拿 2 金币，或抽 2 留 1。然后能力，然后建造。',
      'Toma 2 monedas, o roba 2 y quédate con 1. Luego la habilidad, luego construir.',
    );
  }
  if (scene === 'dup') {
    if (goal === 16) {
      return cap(
        lang,
        'City size 16: one city may hold duplicate districts.',
        '城市规模 16：同一座城市可以有多张相同区域。',
        'Ciudad de 16: puede haber distritos duplicados.',
      );
    }
    return cap(lang, 'One city cannot hold two of the same district.', '同一座城市不能有两张相同的区域。', 'Una ciudad no puede tener dos distritos iguales.');
  }
  if (scene === 'cmdDeal') {
    return cap(
      lang,
      'Every 4 rounds, a secret command. Start with that tier or higher; Stone < Bronze < Silver < Gold. Success → 4 / 8 / 12 / 16 coins. Broken cards never return.',
      '每 4 轮发一张秘密敕令。同阶或更高角色发起；石 < 铜 < 银 < 金。成功 → 4 / 8 / 12 / 16 金币。打破的永不回池。',
      'Cada 4 rondas, un mandato secreto. Rango igual o mayor; Piedra < Bronce < Plata < Oro. Éxito → 4 / 8 / 12 / 16 monedas. Los rotos no vuelven.',
    );
  }
  if (scene === 'cmdAlly') {
    return cap(
      lang,
      'Pulled into a duel or date: if any character meets your tier, your matching command succeeds too.',
      '被拉进别人的决斗或约会：场上角色够你的色阶，你的同种敕令也算完成。',
      'En un duelo o cita ajena: si algún personaje alcanza tu rango, tu mandato del mismo tipo también se cumple.',
    );
  }
  if (scene === 'cmdDue') {
    if (madness) {
      return cap(
        lang,
        '4 rounds to finish each card; one redraw per game. Empty the pool → you win.',
        '每张须在 4 轮内完成；每局可换牌一次。敕令池清空 → 胜利。',
        '4 rondas por carta; un cambio de carta por partida. Vacía el mazo → ganáis.',
      );
    }
    return cap(
      lang,
      '4 rounds to finish it; one redraw per game. Miss it → you are executed.',
      '须在 4 轮内完成；每局可换牌一次。超时 → 你被处决。',
      '4 rondas para cumplirlo; un cambio de carta por partida. Si fallas → te ejecutan.',
    );
  }
  if (scene === 'mvp') return cap(lang, 'Top scorer is MVP.', '得分最高者为最佳玩家。', 'Quien más puntúe es el MVP.');
  return cap(
    lang,
    'District values, +3 for five types, +4 for finishing first, plus Unique bonuses.',
    '区域价值，五种 +3，最先完成 +4，再加上独特奖励。',
    'Valor de distritos, +3 por cinco tipos, +4 al primero en terminar, más bonos Únicos.',
  );
}

/** 1-based howTo step index for the scene currently on screen (matches the rules `<ol>`). */
function howToStepFor(scene, settings = {}) {
  const madness = settings.mode === 'madness' || settings.mode === 'says';
  const commands = madness || settings.events === 'on';
  if (scene === 'madness' || scene === 'city') return 1;
  if (scene === 'pick' || scene === 'math' || scene === 'secret' || scene === 'pay' || scene === 'citizen' || scene === 'gold') {
    return 2;
  }
  if (scene === 'turn') return 3;
  if (scene === 'dup') return 4;
  if (scene === 'cmdDeal') return 5;
  if (scene === 'cmdAlly') return 6;
  if (scene === 'cmdDue') return 7;
  if (scene === 'mvp') return 8;
  if (scene === 'score') return commands ? 8 : 5;
  return 1;
}

/** Looping how-to, drawn with the game's own buildings, characters and tokens. */
export default function HowToFilm({lang = 'en', settings = {}, onStep}) {
  const madness = settings.mode === 'madness' || settings.mode === 'says';
  const commands = madness || settings.events === 'on';
  const auction = settings.select === 'auction';
  const kind = auction ? (settings.math === 'off' ? 'gold' : 'math') : 'pick';
  const goal = [6, 7, 8, 9, 16].includes(settings.goal) ? settings.goal : 7;
  const plan = useMemo(() => planFor(goal, kind, madness, commands), [goal, kind, madness, commands]);
  const [tick, setTick] = useState(0);
  const [built, setBuilt] = useState(() => pickCity(goal));
  const [still, setStill] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduce) {
      setStill(true);
      return undefined;
    }
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % plan.length);
    }, 780);
    return () => window.clearInterval(id);
  }, [plan]);

  useEffect(() => {
    if (tick % plan.length === 0) setBuilt(pickCity(goal));
  }, [tick, plan, goal]);

  const step = still
    ? madness
      ? {scene: 'cmdDeal', n: 2}
      : kind === 'math'
        ? {scene: 'math', n: 2}
        : {scene: 'city', n: goal}
    : plan[tick % plan.length];
  const howToStep = howToStepFor(step.scene, settings);

  useEffect(() => {
    if (typeof onStep === 'function') onStep(howToStep);
  }, [howToStep, onStep]);

  const city = built.slice(0, step.scene === 'city' ? step.n : built.length).map((key, i) => ({uid: `${key}-${i}`, key}));
  const sum = built.reduce((n, key) => n + DISTRICT[key].cost, 0);
  const types = new Set(built.map((key) => DISTRICT[key].type));
  const five = TYPE_ORDER.every((t) => types.has(t));
  const dragon = built.includes('dragon-gate') ? 2 : 0;
  const showCity = step.scene === 'city' || step.scene === 'score';

  return (
    <div className={styles.film} aria-hidden="true">
      <div className={styles.filmStage}>
        {showCity ? (
          <CityPlot city={step.scene === 'score' ? built.map((key, i) => ({uid: `${key}-${i}`, key})) : city} goal={goal} scale={0.72} lang={lang} bare />
        ) : null}
        {step.scene === 'pick' ? (
          <div className={styles.filmRow}>
            <Sprite path="sultan/token-crown.webp" emoji="👑" shape="icon" size="28px" className={step.n >= 1 ? styles.filmOn : styles.filmOff} />
            {PICKS.map((key, i) => (
              <span key={key} className={step.n >= 2 && i === 0 ? styles.filmOn : styles.filmOff}>
                <Sprite path={CHARS[key].art} emoji={CHARS[key].zh} shape="tall" size="40px" label={step.n >= 2 && i === 0 ? L(CHARS[key], lang) : ''} />
              </span>
            ))}
          </div>
        ) : null}
        {step.scene === 'math' ? (
          <div className={styles.filmRow}>
            <span className={styles.filmSum}>{step.n >= 1 ? '4 × 3 = 12' : '4 × 3'}</span>
            <span className={styles.filmPurse}>
              {Array.from({length: step.n === 0 ? 0 : step.n === 1 ? 1 : 3}, (_, i) => (
                <Sprite key={i} path="sultan/token-coin.webp" emoji="🪙" shape="token" size="22px" />
              ))}
            </span>
          </div>
        ) : null}
        {step.scene === 'secret' ? (
          <div className={styles.filmRow}>
            {[
              ['thief', 1, false],
              ['merchant', 2, true],
              ['builder', 2, false],
            ].map(([key, coins, crowned]) => (
              <span key={key} className={step.n >= 2 && crowned ? styles.filmOn : step.n >= 1 && !crowned && coins < 2 ? styles.filmDim : undefined}>
                <Sprite
                  path={CHARS[key].art}
                  emoji={CHARS[key].zh}
                  shape="tall"
                  size="40px"
                  className={step.n === 0 ? styles.filmOff : undefined}
                />
                <span className={styles.filmBid}>
                  {step.n === 0 ? '?' : coins}
                  {step.n >= 1 ? <Sprite path="sultan/token-coin.webp" emoji="🪙" shape="token" size="16px" /> : null}
                  {crowned && step.n >= 2 ? <Sprite path="sultan/token-crown.webp" emoji="👑" shape="icon" size="16px" /> : null}
                </span>
              </span>
            ))}
          </div>
        ) : null}
        {step.scene === 'pay' ? (
          <div className={styles.filmRow}>
            <Sprite path={CHARS.merchant.art} emoji={CHARS.merchant.zh} shape="tall" size="40px" className={step.n >= 1 ? styles.filmDim : undefined} />
            <span className={styles.filmPurse}>
              {Array.from({length: step.n === 0 ? 3 : 0}, (_, i) => (
                <Sprite key={i} path="sultan/token-coin.webp" emoji="🪙" shape="token" size="22px" />
              ))}
            </span>
            {step.n >= 1 ? (
              <>
                <span className={styles.filmArrow}>→</span>
                <span className={styles.filmPile}>
                  <Sprite path={DISTRICT['imperial-treasury'].art} emoji="🏛️" size="48px" />
                  <Sprite path="sultan/token-coin.webp" emoji="🪙" shape="token" size="22px" />
                </span>
              </>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'citizen' ? (
          <div className={styles.filmRow}>
            <span className={step.n >= 1 ? styles.filmDim : undefined}>
              <Sprite path={CHARS.builder.art} emoji={CHARS.builder.zh} shape="tall" size="40px" className={styles.filmOff} />
            </span>
            {step.n >= 1 ? (
              <>
                <span className={styles.filmArrow}>→</span>
                <Sprite path={CHARS.citizenA.art} emoji={CHARS.citizenA.zh} shape="tall" size="40px" label={L(CHARS.citizenA, lang)} />
              </>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'gold' ? (
          <div className={styles.filmRow}>
            <span className={styles.filmPurse}>
              {Array.from({length: 3}, (_, i) => (
                <Sprite key={i} path="sultan/token-coin.webp" emoji="🪙" shape="token" size="22px" />
              ))}
            </span>
            {step.n >= 1
              ? [
                  ['thief', 2, true],
                  ['merchant', 2, false],
                  ['builder', 1, false],
                ].map(([key, coins, crowned]) => (
                  <span key={key} className={step.n >= 2 && crowned ? styles.filmOn : step.n >= 2 ? styles.filmDim : undefined}>
                    <Sprite path={CHARS[key].art} emoji={CHARS[key].zh} shape="tall" size="36px" />
                    <span className={styles.filmBid}>
                      {coins}
                      <Sprite path="sultan/token-coin.webp" emoji="🪙" shape="token" size="14px" />
                      {crowned && step.n >= 2 ? <Sprite path="sultan/token-crown.webp" emoji="👑" shape="icon" size="16px" /> : null}
                    </span>
                  </span>
                ))
              : null}
          </div>
        ) : null}
        {step.scene === 'turn' ? (
          <div className={styles.filmRow}>
            <span className={step.n === 0 ? styles.filmOn : styles.filmDim}>
              <Sprite path="sultan/token-coin.webp" emoji="🪙" shape="token" size="36px" label="2" />
            </span>
            <span className={styles.filmArrow}>→</span>
            <span className={step.n === 1 ? styles.filmOn : styles.filmDim}>
              <Sprite path={CHARS.builder.art} emoji={CHARS.builder.zh} shape="tall" size="40px" />
            </span>
            <span className={styles.filmArrow}>→</span>
            <span className={step.n === 2 ? styles.filmOn : styles.filmDim}>
              <Sprite path={DISTRICT.tavern.art} emoji="🏛️" size="40px" label={String(DISTRICT.tavern.cost)} />
            </span>
          </div>
        ) : null}
        {step.scene === 'dup' ? (
          <div className={styles.filmRow}>
            <Sprite path={DISTRICT.tavern.art} emoji="🏛️" size="52px" label={String(DISTRICT.tavern.cost)} />
            {step.n >= 1 ? (
              <span className={step.n >= 2 ? styles.filmReject : undefined}>
                <Sprite path={DISTRICT.tavern.art} emoji="🏛️" size="52px" label={String(DISTRICT.tavern.cost)} />
              </span>
            ) : (
              <span className={styles.filmSlot} />
            )}
          </div>
        ) : null}
        {step.scene === 'madness' ? (
          <div className={styles.filmRow}>
            {[
              ['conquest', 'brown'],
              ['pyrrhic', 'green'],
              ['marriage', 'blue'],
              ['extravagance', 'gold'],
            ].map(([kind, frame], i) => (
              <span
                key={kind}
                className={
                  step.n >= 2 && i === 3
                    ? styles.filmReject
                    : step.n >= 1 && i < 3
                      ? styles.filmOn
                      : step.n >= 2
                        ? styles.filmDim
                        : undefined
                }>
                <FilmEvent kind={kind} frame={frame} size={44} failed={step.n >= 2 && i === 3} due={step.n >= 2 && i === 3 ? 0 : null} />
              </span>
            ))}
            {step.n >= 2 ? (
              <span className={styles.filmOutcomeBad}>{cap(lang, 'all lose', '全员失败', 'todos pierden')}</span>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'cmdDeal' ? (
          <div className={styles.filmCol}>
            <div className={styles.filmRow}>
              {TIER_ORDER.map((frame, i) => {
                const tone =
                  step.n >= 3 && i === 1
                    ? styles.filmReject
                    : step.n >= 1 && i === 3
                      ? styles.filmOn
                      : step.n >= 1 && i < 3
                        ? styles.filmDim
                        : '';
                return (
                  <span key={frame} className={`${styles.filmCol}${tone ? ` ${tone}` : ''}`}>
                    <FilmEvent kind="conquest" frame={frame} size={40} />
                    {step.n >= 2 ? (
                      <span className={styles.filmTierPay}>
                        {TIER_PAY[frame]}
                        <Sprite path="sultan/token-coin.webp" emoji="🪙" shape="token" size="14px" />
                      </span>
                    ) : (
                      <span className={styles.filmTierPay} style={{color: FRAMES[frame].tint}}>
                        {L(FRAMES[frame], lang)}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
            {step.n >= 1 ? (
              <div className={styles.filmRow}>
                <span className={styles.filmOn}>
                  <Sprite path={CHARS.king.art} emoji={CHARS.king.zh} shape="tall" size="36px" tint={FRAMES.gold.tint} />
                </span>
                <span className={styles.filmArrow}>→</span>
                <span className={styles.filmOn}>
                  <FilmEvent kind="conquest" frame="gold" size={36} />
                </span>
                <span className={styles.filmDim}>
                  <Sprite path={CHARS.banditA.art} emoji={CHARS.banditA.zh} shape="tall" size="32px" tint={FRAMES.brown.tint} />
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'cmdAlly' ? (
          <div className={styles.filmRow}>
            <span className={`${styles.filmCol}${step.n >= 1 ? ` ${styles.filmOn}` : ''}`}>
              <Sprite path={CHARS.fighter.art} emoji={CHARS.fighter.zh} shape="tall" size="40px" tint={FRAMES.blue.tint} />
              {step.n >= 1 ? <FilmEvent kind="pyrrhic" frame="blue" size={32} /> : null}
            </span>
            <span className={styles.filmArrow}>{step.n >= 2 ? '✓' : '⚔'}</span>
            <span className={`${styles.filmCol}${step.n >= 1 ? ` ${styles.filmOn}` : ''}`}>
              <Sprite path={CHARS.general.art} emoji={CHARS.general.zh} shape="tall" size="40px" tint={FRAMES.blue.tint} />
              {step.n >= 1 ? <FilmEvent kind="pyrrhic" frame="brown" size={32} /> : null}
            </span>
            {step.n >= 2 ? (
              <span className={styles.filmPurse}>
                <Sprite path="sultan/token-coin.webp" emoji="🪙" shape="token" size="20px" />
                <Sprite path="sultan/token-coin.webp" emoji="🪙" shape="token" size="20px" />
              </span>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'cmdDue' ? (
          <div className={styles.filmRow}>
            {step.n < 2 ? (
              <FilmEvent kind="marriage" frame="green" size={52} due={step.n === 0 ? 4 : 1} failed={false} className={step.n === 1 ? styles.filmOn : undefined} />
            ) : null}
            {step.n === 2 ? (
              <>
                <span className={styles.filmDim}>
                  <FilmEvent kind="marriage" frame="green" size={44} due={1} />
                </span>
                <span className={styles.filmArrow}>→</span>
                <span className={styles.filmOn}>
                  <FilmEvent kind="extravagance" frame="blue" size={44} due={4} />
                </span>
              </>
            ) : null}
            {step.n >= 3 ? (
              madness ? (
                <>
                  <span className={styles.filmDim}>
                    <FilmEvent kind="conquest" frame="brown" size={36} failed />
                  </span>
                  <span className={styles.filmDim}>
                    <FilmEvent kind="pyrrhic" frame="green" size={36} failed />
                  </span>
                  <span className={styles.filmOutcomeGood}>{cap(lang, 'pool empty · win', '池空 · 胜', 'mazo vacío · victoria')}</span>
                </>
              ) : (
                <>
                  <span className={styles.filmReject}>
                    <FilmEvent kind="marriage" frame="green" size={52} due={0} failed />
                  </span>
                  <span className={styles.filmOutcomeBad}>{cap(lang, 'executed', '处决', 'ejecutado')}</span>
                </>
              )
            ) : null}
          </div>
        ) : null}
        {step.scene === 'mvp' ? (
          <div className={styles.filmRow}>
            <span className={step.n >= 1 ? styles.filmOn : styles.filmDim}>
              <Sprite path={CHARS.king.art} emoji={CHARS.king.zh} shape="tall" size="48px" tint={FRAMES.gold.tint} />
              <span className={styles.filmBid}>
                {step.n >= 1 ? <Sprite path="sultan/token-crown.webp" emoji="👑" shape="icon" size="20px" /> : null}
                {step.n >= 2 ? '24' : step.n >= 1 ? '…' : ''}
              </span>
            </span>
            <span className={styles.filmDim}>
              <Sprite path={CHARS.merchant.art} emoji={CHARS.merchant.zh} shape="tall" size="40px" />
              <span className={styles.filmBid}>{step.n >= 2 ? '18' : ''}</span>
            </span>
            <span className={styles.filmDim}>
              <Sprite path={CHARS.builder.art} emoji={CHARS.builder.zh} shape="tall" size="40px" />
              <span className={styles.filmBid}>{step.n >= 2 ? '15' : ''}</span>
            </span>
          </div>
        ) : null}
        {step.scene === 'score' ? (
          <ul className={styles.filmScore}>
            <li>{sum}</li>
            {step.n >= 1 && five ? <li>+3</li> : null}
            {step.n >= 2 ? <li>+4</li> : null}
            {step.n >= 3 && dragon ? <li>+{dragon}</li> : null}
          </ul>
        ) : null}
      </div>
      <p className={styles.filmCaption}>
        <span className={styles.filmCaptionNum} aria-hidden="true">
          {howToStep}
        </span>
        <span>{caption(step.scene, lang, goal, madness)}</span>
      </p>
    </div>
  );
}
