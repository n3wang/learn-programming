import React, {useEffect, useMemo, useState} from 'react';
import Sprite from '../core/Sprite';
import {DISTRICT} from '../games/sultan/data';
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

/** King on the left; a 4×4 iso city fills plot-by-plot on the right. */
export default function MenuCoverSultan({tint = '#f4a62a'}) {
  const [n, setN] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      setStill(true);
      setN(FILL_KEYS.length);
      return undefined;
    }
    const id = window.setInterval(() => {
      setN((cur) => (cur >= FILL_KEYS.length ? 0 : cur + 1));
    }, 420);
    return () => window.clearInterval(id);
  }, []);

  const city = useMemo(
    () => FILL_KEYS.slice(0, still ? FILL_KEYS.length : n).map((key, i) => ({uid: `${key}-${i}`, key})),
    [n, still],
  );

  return (
    <div className={styles.menuCoverStage} style={{backgroundColor: tint}} aria-hidden="true">
      <span className={styles.menuCoverKing}>
        <Sprite path="sultan/char-04-king.webp" emoji="👑" tint={tint} shape="tall" size="118px" />
      </span>
      <span className={styles.menuCoverCity}>
        <CityPlot city={city} goal={16} scale={0.52} bare showValues={false} />
      </span>
    </div>
  );
}
