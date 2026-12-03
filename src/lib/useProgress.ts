import { useEffect, useState } from 'react';
import { getStore, type ProgressData } from './progress';

const EMPTY: ProgressData = { lessons: {}, problems: {} };

/**
 * Progress terkini untuk island React. Render pertama (server dan hidrasi) memakai data kosong supaya
 * HTML cocok; setelah mount dibaca dari localStorage dan disinkronkan lewat store dan event antar tab.
 */
export function useProgress(): { data: ProgressData; ready: boolean } {
  const [data, setData] = useState<ProgressData>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const store = getStore();
    setData(store.get());
    setReady(true);
    const off = store.subscribe(setData);
    const onTab = () => setData(store.get());
    window.addEventListener('dsa-dojo:progress', onTab);
    return () => {
      off();
      window.removeEventListener('dsa-dojo:progress', onTab);
    };
  }, []);

  return { data, ready };
}
