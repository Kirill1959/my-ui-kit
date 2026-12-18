import { useEffect, useRef, useState } from 'react';
import { loadYandexMaps } from './loadYandexMaps';
import styles from './YandexMap.module.css';

export type MapMarker = {
  id: string | number;
  lat: number;
  lon: number;
  /** Подсказка при наведении */
  label?: string;
};

type YandexMapProps = {
  /** Широта центра карты */
  lat: number;
  /** Долгота центра карты */
  lon: number;
  zoom?: number;
  /** Маркеры. Передавай стабильный массив (константа или useMemo) */
  markers?: MapMarker[];
  /** Высота карты: sm — 300px, md — 400px, lg — 500px */
  size?: 'sm' | 'md' | 'lg';
  /** Ключ API. По умолчанию берётся из VITE_YANDEX_MAPS_KEY */
  apiKey?: string;
};

const NO_MARKERS: MapMarker[] = [];

export function YandexMap({
  lat,
  lon,
  zoom = 12,
  markers = NO_MARKERS,
  size = 'md',
  apiKey = import.meta.env.VITE_YANDEX_MAPS_KEY,
}: YandexMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const initial = useRef({ lat, lon, zoom }); // стартовые значения для создания карты
  const [map, setMap] = useState<YMapInstance | null>(null);
  const [failed, setFailed] = useState(false);

  // Маркеры (объявлен раньше создания карты, чтобы при уходе со страницы
  // сначала убирались маркеры, а потом уничтожалась карта)
  useEffect(() => {
    if (!map) return;

    const created = markers.map((marker) => {
      const element = document.createElement('div');
      element.className = styles.pin;
      element.title = marker.label ?? '';
      const entity = new ymaps3.YMapMarker({ coordinates: [marker.lon, marker.lat] }, element);
      map.addChild(entity);
      return entity;
    });

    return () => created.forEach((entity) => map.removeChild(entity));
  }, [map, markers]);

  // Создание карты: грузим скрипт, ждём ymaps3.ready и создаём YMap в контейнере
  useEffect(() => {
    if (!apiKey) return;

    let cancelled = false;
    let instance: YMapInstance | undefined;

    (async () => {
      try {
        await loadYandexMaps(apiKey);
        await ymaps3.ready;
        if (cancelled || !containerRef.current) return;

        const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer } = ymaps3;
        const start = initial.current;

        // ВАЖНО: в API v3 координаты передаются как [долгота, широта]
        instance = new YMap(containerRef.current, {
          location: { center: [start.lon, start.lat], zoom: start.zoom },
        });
        instance.addChild(new YMapDefaultSchemeLayer());
        instance.addChild(new YMapDefaultFeaturesLayer());
        setMap(instance);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      instance?.destroy();
    };
  }, [apiKey]);

  // Перемещение карты при смене координат или масштаба
  useEffect(() => {
    map?.setLocation({ center: [lon, lat], zoom, duration: 400 });
  }, [map, lat, lon, zoom]);

  let message: string | null = null;
  if (!apiKey) {
    message = 'Не задан ключ API. Создай файл .env.local и добавь VITE_YANDEX_MAPS_KEY=твой_ключ';
  } else if (failed) {
    message = 'Не удалось загрузить карту. Проверь ключ (он должен быть активирован) и интернет.';
  } else if (!map) {
    message = 'Загрузка карты…';
  }

  return (
    <div className={`${styles.wrapper} ${styles[size]}`}>
      <div ref={containerRef} className={styles.container} />
      {message && <div className={styles.overlay}>{message}</div>}
    </div>
  );
}
