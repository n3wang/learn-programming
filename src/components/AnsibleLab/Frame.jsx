import React from 'react';
import styles from './styles.module.css';

/** Titled box around a widget. Theme colours only, so it stays readable in dark mode. */
export default function Frame({title, subtitle, children}) {
  return (
    <section className={styles.frame}>
      <header>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </header>
      {children}
    </section>
  );
}
