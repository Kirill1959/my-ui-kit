import { useState } from 'react';
import { Button, YandexMap } from '../components';
import type { MapMarker } from '../components';
import styles from './pages.module.css';

const PLACES: MapMarker[] = [
  { id: 1, label: 'Красная площадь', lat: 55.753544, lon: 37.621202 },
  { id: 2, label: 'Парк Горького', lat: 55.7312, lon: 37.6034 },
  { id: 3, label: 'Сокольники', lat: 55.7946, lon: 37.6772 },
];

export default function MapPage() {
  const [active, setActive] = useState(PLACES[0]);

  return (
    <div className={styles.stack}>
      <h1 className={styles.heading}>Карта</h1>

      <div className={styles.row}>
        {PLACES.map((place) => (
          <Button
            key={place.id}
            variant={place.id === active.id ? 'primary' : 'outline'}
            size="sm"
            pill
            onClick={() => setActive(place)}
          >
            {place.label}
          </Button>
        ))}
      </div>

      <YandexMap lat={active.lat} lon={active.lon} zoom={14} markers={PLACES} height={460} />

      <p className={styles.meta}>
        Широта: {active.lat}, долгота: {active.lon}
      </p>
    </div>
  );
}
