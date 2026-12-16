import { registerSW } from "virtual:pwa-register";

export const UPDATE_EVENT = "little-chef-update";
const PING = "LITTLE_CHEF_PING";

/**
 * Register the service worker and look for a new one when the app starts
 * and whenever it becomes visible again. Saved kitchen data stays in
 * localStorage; this module never reads or writes it.
 */
export function watchForAppUpdates() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

  navigator.serviceWorker.addEventListener("message", (event: MessageEvent) => {
    const data = event.data as { type?: string } | null;
    if (data?.type === PING) event.ports[0]?.postMessage({ ok: true });
  });

  registerSW({
    immediate: true,
    onNeedReload() {
      window.dispatchEvent(new Event(UPDATE_EVENT));
    },
    onRegisteredSW(swUrl, registration) {
      if (!registration) return;
      const check = () => {
        void checkForUpdate(swUrl, registration);
      };
      check();
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") check();
      });
    },
  });
}

async function checkForUpdate(swUrl: string, registration: ServiceWorkerRegistration) {
  if (navigator.onLine === false) return;
  try {
    const response = await fetch(swUrl, {
      cache: "no-store",
      headers: { "cache-control": "no-cache" },
    });
    if (response.ok) await registration.update();
  } catch {
    /* Offline or the request was blocked. The installed copy keeps working. */
  }
}
