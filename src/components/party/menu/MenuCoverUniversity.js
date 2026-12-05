import React, {useEffect, useMemo, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {CRIME_SCENES} from '../games/university/data';
import styles from '../core/party.module.css';

const CHIMNEY = [
  'university-light-chimey-4.webp',
  'university-light-chimey-3.webp',
  'university-light-chimey-2.webp',
  'university-light-chimey-1.webp',
  'university-light-chimey-0.webp',
];

const CRIMES = Object.values(CRIME_SCENES).flatMap((list) => list.map((s) => s.art));

/**
 * Day (alive campus + chimney smoke) → night → sudden crime-scene flashes →
 * monster captures the campus → loop.
 */
function buildPlan() {
  const plan = [];
  // Day: looping light campus, then chimneys winding down.
  plan.push({src: 'university-alive-light-animation.webp', ms: 2200});
  for (const frame of CHIMNEY) plan.push({src: frame, ms: 380});
  // Night.
  plan.push({src: 'university-alive-dark-animation.webp', ms: 1800});
  // Crime scenes cut in suddenly.
  for (const art of CRIMES) plan.push({src: art, ms: 620});
  // Monster takes over.
  plan.push({src: 'university-light-chimey-captured.webp', ms: 2400});
  return plan;
}

export default function MenuCoverUniversity({tint = '#2e5a3a'}) {
  const plan = useMemo(() => buildPlan(), []);
  const [tick, setTick] = useState(0);
  const [still, setStill] = useState(false);
  const step = still ? plan[0] : plan[tick % plan.length];
  const src = useBaseUrl(`/img/party/${step.src}`);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      setStill(true);
      return undefined;
    }
    let cancelled = false;
    let timer = null;
    const advance = (i) => {
      if (cancelled) return;
      setTick(i);
      const wait = plan[i % plan.length].ms;
      timer = window.setTimeout(() => advance((i + 1) % plan.length), wait);
    };
    advance(0);
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [plan]);

  return (
    <div className={styles.menuCoverStage} style={{backgroundColor: tint}} data-uni-cover="true" aria-hidden="true">
      <img className={styles.menuCoverCampus} src={src} alt="" draggable={false} decoding="async" />
    </div>
  );
}
