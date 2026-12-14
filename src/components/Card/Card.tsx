import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

type CardProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title?: ReactNode;
  /** Ссылка на картинку */
  image?: string;
  imageAlt?: string;
  /** vertical — картинка сверху, horizontal — слева */
  direction?: 'vertical' | 'horizontal';
  /** Нижняя часть карточки: цена, кнопки и т.п. */
  footer?: ReactNode;
};

export function Card({
  title,
  image,
  imageAlt = '',
  direction = 'vertical',
  footer,
  className,
  children,
  ...props
}: CardProps) {
  const classes = [styles.card, styles[direction], className].filter(Boolean).join(' ');

  return (
    <article className={classes} {...props}>
      {image && <img className={styles.image} src={image} alt={imageAlt} />}
      <div className={styles.body}>
        {title && <h3 className={styles.title}>{title}</h3>}
        {children}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </article>
  );
}
