import type { HTMLAttributes } from 'react';
import styles from './Badge.module.css';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'neutral' | 'primary' | 'success' | 'danger';
};

export function Badge({ variant = 'neutral', className, ...props }: BadgeProps) {
  const classes = [styles.badge, styles[variant], className].filter(Boolean).join(' ');
  return <span className={classes} {...props} />;
}
