import styles from './Pagination.module.css';

type PaginationProps = {
  /** Текущая страница (с 1) */
  page: number;
  /** Всего страниц */
  total: number;
  onChange: (page: number) => void;
  /** Сколько страниц показывать рядом с текущей */
  siblingCount?: number;
  /** Сколько страниц показывать в начале и конце */
  boundaryCount?: number;
};

type Item = number | 'start-ellipsis' | 'end-ellipsis';

const range = (from: number, to: number) =>
  Array.from({ length: Math.max(to - from + 1, 0) }, (_, i) => from + i);

function getItems(page: number, total: number, sibling: number, boundary: number): Item[] {
  const startPages = range(1, Math.min(boundary, total));
  const endPages = range(Math.max(total - boundary + 1, boundary + 1), total);

  const siblingsStart = Math.max(
    Math.min(page - sibling, total - boundary - sibling * 2 - 1),
    boundary + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + sibling, boundary + sibling * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : total - 1,
  );

  return [
    ...startPages,
    ...(siblingsStart > boundary + 2
      ? (['start-ellipsis'] as const)
      : boundary + 1 < total - boundary
        ? [boundary + 1]
        : []),
    ...range(siblingsStart, siblingsEnd),
    ...(siblingsEnd < total - boundary - 1
      ? (['end-ellipsis'] as const)
      : total - boundary > boundary
        ? [total - boundary]
        : []),
    ...endPages,
  ];
}

export function Pagination({
  page,
  total,
  onChange,
  siblingCount = 1,
  boundaryCount = 1,
}: PaginationProps) {
  if (total <= 1) return null;

  const items = getItems(page, total, siblingCount, boundaryCount);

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

      {items.map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            className={`${styles.item} ${item === page ? styles.current : ''}`}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Страница ${item}`}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        ) : (
          <span key={item} className={styles.ellipsis} aria-hidden="true">…</span>
        ),
      )}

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
