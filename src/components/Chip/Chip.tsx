import type { ButtonHTMLAttributes } from 'react';
import styles from './Chip.module.css';

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Выбран ли чип (для фильтров и выбора интересов) */
  selected?: boolean;
};

export function Chip({ selected = false, className, type = 'button', ...props }: ChipProps) {
  const classes = [styles.chip, selected && styles.selected, className]
    .filter(Boolean)
    .join(' ');
  return <button type={type} aria-pressed={selected} className={classes} {...props} />;
}
