import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const isLocalhost =
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1';

if ('serviceWorker' in navigator) {
  if (isLocalhost) {
    // Always keep local preview fresh on a single fixed port (e.g., localhost:4173)
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => Promise.all(regs.map((r) => r.unregister())))
      .catch(() => {});
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((k) => k.startsWith('nyaya-devate-'))
              .map((k) => caches.delete(k))
          )
        )
        .catch(() => {});
    }
  } else if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      let hasControlledClient = Boolean(navigator.serviceWorker.controller);
      let isRefreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hasControlledClient) {
          hasControlledClient = true;
          return;
        }
        if (isRefreshing) return;
        isRefreshing = true;
        window.location.reload();
      });

      navigator.serviceWorker
        .register('/sw.js', { updateViaCache: 'none' })
        .then((reg) => reg.update().catch((error: unknown) => {
          console.warn('Nyaya Devate service worker update check failed.', error);
        }))
        .catch((error: unknown) => {
          console.warn('Nyaya Devate service worker registration failed.', error);
        });
    });
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);