import { get, getStore, type ProgressData } from './progress';

/** Jalankan `cb` sekarang dan setiap progress berubah (tab ini maupun tab lain). Untuk skrip Astro. */
export function onProgress(cb: (data: ProgressData) => void): void {
  cb(get());
  getStore().subscribe(cb);
  window.addEventListener('dsa-dojo:progress', () => cb(get()));
}
