import React from 'react';
import type { OpenSourceContribution } from '../../types/index';
import styles from './OpenSourceCard.module.css';

interface OpenSourceCardProps {
  contribution: OpenSourceContribution;
}

const OpenSourceCard: React.FC<OpenSourceCardProps> = ({ contribution }) => {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <a
          href={contribution.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.project}
        >
          {contribution.project}
        </a>
        <span className={styles.stars} aria-label={`${contribution.stars} GitHub stars`}>
          ★ {contribution.stars}
        </span>
      </div>

      <p className={styles.summary}>{contribution.summary}</p>
    </div>
  );
};

export default OpenSourceCard;
