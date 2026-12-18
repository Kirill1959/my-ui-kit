import styles from './Pagination.module.css';

type PaginationProps = {
  /** Текущая страница (с 1) */
  page: number;
  /** Всего страниц */
  total: number;
  onChange: (page: number) => void;
};

export function Pagination({ page, total, onChange }: PaginationProps) {
  if (total <= 1) return null;

  // массив номеров страниц: [1, 2, 3, ... total]
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <nav className={styles.nav} aria-label="Пагинация">
      <button
        type="button"
        className={`${styles.item} ${styles.arrow}`}
        aria-label="Предыдущая страница"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ‹
      </button>

      {pages.map((number) => (
        <button
          key={number}
          type="button"
          className={`${styles.item} ${number === page ? styles.current : ''}`}
          aria-current={number === page ? 'page' : undefined}
          aria-label={`Страница ${number}`}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}

      <button
        type="button"
        className={`${styles.item} ${styles.arrow}`}
        aria-label="Следующая страница"
        disabled={page >= total}
        onClick={() => onChange(page + 1)}
      >
        ›
      </button>
    </nav>
  );
}
