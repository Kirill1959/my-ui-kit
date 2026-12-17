export {};

declare global {
  type LngLat = [longitude: number, latitude: number];

  interface YMapEntity {
    readonly __brand?: never;
  }

  interface YMapInstance {
    addChild(child: YMapEntity): YMapInstance;
    removeChild(child: YMapEntity): YMapInstance;
    setLocation(location: { center?: LngLat; zoom?: number; duration?: number }): void;
    destroy(): void;
  }

  /** Глобальный объект Яндекс Карт JS API v3 (появляется после загрузки скрипта) */
  const ymaps3: {
    ready: Promise<void>;
    YMap: new (
      element: HTMLElement,
      props: { location: { center: LngLat; zoom: number } },
    ) => YMapInstance;
    YMapDefaultSchemeLayer: new (props?: object) => YMapEntity;
    YMapDefaultFeaturesLayer: new (props?: object) => YMapEntity;
    YMapMarker: new (props: { coordinates: LngLat }, element?: HTMLElement) => YMapEntity;
  };

  interface ImportMetaEnv {
    /** Ключ JavaScript API Яндекс Карт (см. .env.example) */
    readonly VITE_YANDEX_MAPS_KEY?: string;
  }
}
