/**
 * OFLIM web build: registers the service worker (offline + install) and opens
 * images handed over by the OS (Launch Handler / File Handling API).
 * Does nothing inside Electron.
 */

(function () {
  const isElectron = Boolean(window.electronAPI && window.electronAPI.isElectron);
  const isWeb = location.protocol === 'https:' ||
    location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (isElectron || !isWeb) return;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch((err) => console.warn('Service worker not registered:', err));
    });
  }

  // Installed app opened with "Open with OFLIM": hand the file to the darkroom like a drop
  if ('launchQueue' in window) {
    window.launchQueue.setConsumer(async (params) => {
      if (!params.files || !params.files.length) return;
      const file = await params.files[0].getFile();
      if (document.readyState === 'loading') {
        await new Promise((resolve) => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
      }
      const dt = new DataTransfer();
      dt.items.add(file);
      window.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
    });
  }
})();
