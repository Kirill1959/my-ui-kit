import type { HTMLAttributes } from 'react';
import styles from './Rating.module.css';

type RatingProps = Omit<HTMLAttributes<HTMLSpanElement>, 'onChange'> & {
  /** Текущее значение, может быть дробным (3.5) */
  value: number;
  max?: number;
  /** Количество оценок — показывается справа в скобках */
  count?: number;
  /** Если передать, звёзды становятся кликабельными */
  onChange?: (value: number) => void;
};

const STAR_PATH =
  'M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z';

function Star() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path d={STAR_PATH} />
    </svg>
  );
}

export function Rating({ value, max = 5, count, onChange, className, ...props }: RatingProps) {
  const interactive = typeof onChange === 'function';
  const classes = [styles.rating, className].filter(Boolean).join(' ');

  const stars = Array.from({ length: max }, (_, i) => {
    const fill = Math.min(Math.max(value - i, 0), 1) * 100;
    const content = (
      <>
        <span className={styles.empty}><Star /></span>
        <span className={styles.filled} style={{ width: `${fill}%` }}><Star /></span>
      </>
    );

    return interactive ? (
      <button
        key={i}
        type="button"
        className={`${styles.star} ${styles.button}`}
        aria-label={`Оценка ${i + 1} из ${max}`}
        onClick={() => onChange(i + 1)}
      >
        {content}
      </button>
    ) : (
      <span key={i} className={styles.star}>{content}</span>
    );
  });

  return (
    <span
      className={classes}
      {...(!interactive && { role: 'img', 'aria-label': `Рейтинг ${value} из ${max}` })}
      {...props}
    >
      <span className={styles.stars}>{stars}</span>
      {count !== undefined && <span className={styles.count}>({count})</span>}
    </span>
  );
}
