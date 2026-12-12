import React from 'react';
import styles from './styles.module.css';

/**
 * Colored key term, matching the lesson diagrams' palette.
 *   <Hl c="blue">node</Hl>  — data / structure
 *   <Hl c="orange">top</Hl> — the moving / current / chosen part
 *   <Hl c="green">O(1)</Hl> — good result, fast, "done"
 *   <Hl c="red">O(n²)</Hl>  — cost, pitfall, worst case
 *   <Hl c="purple">memo</Hl> — technique / idea name
 */
export default function Hl({c = 'blue', children}) {
  return <span className={`${styles.hl} ${styles[c] || styles.blue}`}>{children}</span>;
}
