import React from 'react';
import {getCards} from '@site/src/data/cards';
import PracticeTable from '@site/src/components/PracticeTable';
import styles from './keyTerms.module.css';

/**
 * A lesson's "Key terms" table, built from the card decks, with the Term column
 * to guess (the pencil in its header):
 *
 *   <KeyTerms category="engineering-handbook/statics/ch001" />
 *
 * The terms are cards, so they are in the Decks panel too. Cards marked
 * `formula` are left out: <TermMatch> on the same category practises those.
 */
export default function KeyTerms({category}) {
  const terms = getCards(category).filter((card) => !card.formula);
  if (!terms.length) {
    return <p>No deck cards found for “{category}”.</p>;
  }
  return (
    <div className={styles.wrap}>
      <PracticeTable anyCase>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            {terms.map((card) => (
              <tr key={card.id}>
                <td>
                  <code>{card.term}</code>
                </td>
                <td>{card.definition}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PracticeTable>
    </div>
  );
}
