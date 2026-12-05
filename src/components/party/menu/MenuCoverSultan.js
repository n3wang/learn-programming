import React, {useEffect, useMemo, useState} from 'react';
import Sprite from '../core/Sprite';
import {CHARS, DISTRICT, FRAMES} from '../games/sultan/data';
import {CityPlot} from '../games/sultan/IsoCity';
import styles from '../core/party.module.css';

const FILL_KEYS = [
  'tavern',
  'temple',
  'watchtower',
  'manor',
  'market',
  'church',
  'prison',
  'castle',
  'docks',
  'monastery',
  'barracks',
  'palace',
  'harbor',
  'town-hall',
  'keep',
  'dragon-gate',
].filter((k) => DISTRICT[k]);

/** Showcase agents (skip the four Citizen variants). */
const AGENTS = [
  'king',
  'thief',
  'mage',
  'fighter',
  'merchant',
  'priest',
  'general',
  'princess',
  'builder',
  'twins',
  'lucky',
  'official',
  'scholar',
  'banditA',
  'weaver',
].filter((k) => CHARS[k]);

const AGENT_EVERY = 3;

/** Agent card on the left (swaps every 3 ticks); 4×4 city fills on the right. */
export default function MenuCoverSultan({tint = '#f4a62a'}) {
  const [tick, setTick] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      setStill(true);
      return undefined;
    }
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
    }, 420);
    return () => window.clearInterval(id);
  }, []);

  const fillMax = FILL_KEYS.length;
  const n = still ? fillMax : tick % (fillMax + 1);
  const agentKey = still ? 'king' : AGENTS[Math.floor(tick / AGENT_EVERY) % AGENTS.length];
  const agent = CHARS[agentKey];

  const city = useMemo(
    () => FILL_KEYS.slice(0, n).map((key, i) => ({uid: `${key}-${i}`, key})),
    [n],
  );

  return (
    <div className={styles.menuCoverStage} style={{backgroundColor: tint}} aria-hidden="true">
      <span className={styles.menuCoverKing}>
        <Sprite
          path={agent.art}
          emoji={agent.zh}
          tint={(FRAMES[agent.frame] && FRAMES[agent.frame].tint) || tint}
          shape="tall"
          size="82px"
        />
      </span>
      <span className={styles.menuCoverCity}>
        <CityPlot city={city} goal={16} scale={0.55} bare showValues={false} />
      </span>
    </div>
  );
}
