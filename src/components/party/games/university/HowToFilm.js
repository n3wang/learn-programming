import React, {useEffect, useState} from 'react';
import Sprite from '../../core/Sprite';
import {L} from '../../core/strings';
import {ROLES, ROOMS} from './data';
import styles from './university.module.css';

const PLAN = [
  {scene: 'goal', n: 0},
  {scene: 'goal', n: 1},
  {scene: 'hw', n: 0},
  {scene: 'hw', n: 1},
  {scene: 'hw', n: 2},
  {scene: 'day', n: 0},
  {scene: 'day', n: 1},
  {scene: 'day', n: 2},
  {scene: 'see', n: 0},
  {scene: 'see', n: 1},
  {scene: 'see', n: 2},
  {scene: 'jr', n: 0},
  {scene: 'jr', n: 1},
  {scene: 'jr', n: 2},
];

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

const CAPTIONS = {
  goal: {
    en: 'Expel every [evil|Demon King] and [good|Good] wins. [evil|Evil] wins at half.',
    zh: '开除所有[evil|魔王]，[good|善良]就赢。[evil|邪恶]占到一半也赢。',
    es: 'Expulsa a cada [evil|Rey Demonio] y [good|el bien] gana. [evil|El mal] gana al llegar a la mitad.',
  },
  hw: {
    en: '[night|Night] is math. Right: +1 [know|Knowledge] and +1 [grade|Grade]. Wrong: −0.5 [grade|Grade] only.',
    zh: '[night|夜晚]做数学。答对 +1 [know|知识]和 +1 [grade|成绩]。答错只扣 0.5 [grade|成绩]。',
    es: 'De [night|noche] hay mates. Bien: +1 [know|Conocimiento] y +1 [grade|Nota]. Mal: solo −0,5 [grade|Nota].',
  },
  day: {
    en: '[day|Day]: change [room|rooms], learn a skill, mark a suspect. The class [day|expels] one. A tie expels nobody.',
    zh: '[day|白天]换[room|房间]、学技能，再标出怀疑对象。全班[day|开除]一人。平票则无人出局。',
    es: '[day|Día]: cambia de [room|habitación], aprende una habilidad, marca un sospechoso. La clase [day|expulsa] a uno. Empate, nadie cae.',
  },
  see: {
    en: '[evil|Demons] see the [evil|Demon King]. The King does not see them. A [good|Professor] learns good or evil in the [room|room].',
    zh: '[evil|魔]看得到[evil|魔王]。魔王看不到魔。[good|教授]只知道同[room|房]是善还是恶。',
    es: 'Los [evil|Demonios] ven al [evil|Rey Demonio]. El Rey no los ve. Un [good|Profesor] sabe si hay bien o mal en la [room|habitación].',
  },
  jr: {
    en: 'The dead keep earning [know|Knowledge]. Spend it to graduate [jr|Jr]: new face, Knowledge resets, [grade|Grade] stays.',
    zh: '出局后仍可攒[know|知识]。花掉就[jr|毕业]成 Jr：换头像，知识归零，[grade|成绩]留下。',
    es: 'Los caídos siguen ganando [know|Conocimiento]. Gástalo para graduarte [jr|Jr]: cara nueva, Conocimiento a cero, la [grade|Nota] se queda.',
  },
};

function caption(scene, lang) {
  return L(CAPTIONS[scene] || CAPTIONS.jr, lang);
}

function Role({id, dim, label}) {
  const r = ROLES[id];
  return <Sprite path={r.art} emoji={r.emoji} shape="token" size="46px" label={label || ''} className={dim ? styles.filmOff : undefined} />;
}

/** Looping how-to, drawn with the campus roles and rooms. */
export default function HowToFilm({lang = 'en'}) {
  const [tick, setTick] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      setStill(true);
      return undefined;
    }
    const id = window.setInterval(() => setTick((t) => (t + 1) % PLAN.length), 900);
    return () => window.clearInterval(id);
  }, []);

  const step = still ? {scene: 'goal', n: 1} : PLAN[tick % PLAN.length];

  return (
    <div className={styles.film} aria-hidden="true">
      <div className={styles.filmStage}>
        {step.scene === 'goal' ? (
          <div className={styles.filmRow}>
            <Role id="student" />
            <Role id="professor" />
            <span className={styles.filmArrow}>→</span>
            <span className={step.n >= 1 ? styles.filmReject : undefined}>
              <Role id="demonking" />
            </span>
          </div>
        ) : null}
        {step.scene === 'hw' ? (
          <div className={styles.filmRow}>
            <span className={styles.filmSum}>{step.n === 2 ? '6 + 7 = 12' : step.n >= 1 ? '6 + 7 = 13' : '6 + 7'}</span>
            {step.n === 1 ? (
              <span className={styles.filmChips}>
                <span className={styles.filmChip} data-kw="know">
                  +1
                </span>
                <span className={styles.filmChip} data-kw="grade">
                  +1
                </span>
              </span>
            ) : null}
            {step.n === 2 ? (
              <span className={styles.filmChip} data-kw="grade">
                −0.5
              </span>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'day' ? (
          <div className={styles.filmRow}>
            {step.n === 0
              ? ['hall', 'library', 'dorm'].map((id, i) => (
                  <span key={id} className={i === 1 ? styles.filmOn : styles.filmDim}>
                    <Sprite path={ROOMS[id].art} emoji={ROOMS[id].emoji} shape="icon" size="52px" />
                  </span>
                ))
              : null}
            {step.n >= 1 ? (
              <>
                <Role id="student" dim={step.n === 2} />
                <span className={step.n === 1 ? styles.filmReject : undefined}>
                  <Role id="exchange" />
                  <span className={styles.filmBid}>{step.n === 1 ? '2' : '1'}</span>
                </span>
                <span>
                  <Role id="professor" />
                  <span className={styles.filmBid}>{step.n === 2 ? '1' : ''}</span>
                </span>
              </>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'see' ? (
          <div className={styles.filmRow}>
            {step.n === 0 ? (
              <>
                <Role id="demon" />
                <span className={styles.filmArrow}>→</span>
                <Role id="demonking" />
              </>
            ) : null}
            {step.n === 1 ? (
              <>
                <Role id="demonking" />
                <span className={styles.filmArrow}>→</span>
                <Role id="demon" dim />
                <Role id="student" dim />
              </>
            ) : null}
            {step.n === 2 ? (
              <>
                <Role id="professor" />
                <span className={styles.filmArrow}>→</span>
                <Role id="student" />
                <span className={styles.filmChip} data-kw="good">
                  {L({en: 'good', zh: '善', es: 'bueno'}, lang)}
                </span>
              </>
            ) : null}
          </div>
        ) : null}
        {step.scene === 'jr' ? (
          <div className={styles.filmRow}>
            <Role id={step.n >= 2 ? 'professor' : 'student'} label={step.n >= 2 ? 'Jr' : ''} dim={step.n === 0} />
            {step.n === 0 ? (
              <span className={styles.filmChip} data-kw="know">
                +1
              </span>
            ) : null}
            {step.n === 1 ? (
              <span className={styles.filmChips}>
                <span className={styles.filmChip} data-kw="know">
                  −3
                </span>
                <span className={styles.filmArrow}>→</span>
              </span>
            ) : null}
            {step.n >= 2 ? (
              <span className={styles.filmChip} data-kw="grade">
                4
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
      <p className={styles.filmCaption}>{richText(caption(step.scene, lang))}</p>
    </div>
  );
}