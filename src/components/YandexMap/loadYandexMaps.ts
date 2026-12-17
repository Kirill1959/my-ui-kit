let loading: Promise<void> | null = null;

/**
 * Подключает скрипт Яндекс Карт JS API v3 в DOM (один раз на всё приложение).
 * Документация: https://yandex.ru/maps-api/docs/js-api/
 */
export function loadYandexMaps(apiKey: string): Promise<void> {
  if ('ymaps3' in window) return Promise.resolve();
  if (loading) return loading;

  loading = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://api-maps.yandex.ru/v3/?apikey=${apiKey}&lang=ru_RU`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error('Не удалось загрузить скрипт Яндекс Карт'));
    };
    document.head.appendChild(script);
  });

  return loading;
}
