import { useEffect, useState } from 'react';

type Result<T> = {
  url: string;
  data?: T;
  error?: string;
  total?: number;
};

/**
 * GET-запрос к API.
 * Возвращает { data, loading, error, total }.
 * total — значение заголовка x-total-count (если сервер его отдаёт).
 */
export function useFetch<T>(url: string) {
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Ошибка ${response.status}`);
        const data = (await response.json()) as T;
        const total = Number(response.headers.get('x-total-count')) || undefined;
        setResult({ url, data, total });
      })
      .catch((err: Error) => {
        if (err.name === 'AbortError') return;
        setResult({ url, error: err.message || 'Не удалось загрузить данные' });
      });

    // при смене url или уходе со страницы отменяем старый запрос
    return () => controller.abort();
  }, [url]);

  // результат относится к текущему url? если нет — значит идёт загрузка
  const ready = result?.url === url;

  return {
    data: ready ? (result.data ?? null) : null,
    error: ready ? (result.error ?? null) : null,
    total: ready ? result.total : undefined,
    loading: !ready,
  };
}
