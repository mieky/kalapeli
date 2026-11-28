// Service worker updates. A new version is downloaded in the background and
// left waiting; the app activates it (and reloads) only when it is safe,
// i.e. on the home screen, so a round in progress is never interrupted.
import { useSyncExternalStore } from 'react';
import { registerSW } from 'virtual:pwa-register';

const CHECK_INTERVAL_MS = 30 * 60 * 1000;

let ready = false;
const listeners = new Set<() => void>();

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    ready = true;
    listeners.forEach((l) => l());
  },
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    const check = () => { reg.update().catch(() => {}); };
    // iOS keeps the page alive in the background, so also check when it returns
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
    setInterval(check, CHECK_INTERVAL_MS);
  },
});

export function useUpdateReady(): boolean {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l); },
    () => ready,
  );
}

/** Activate the waiting service worker and reload the page. */
export function applyUpdate(): void {
  void updateSW(true);
}
