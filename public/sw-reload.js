/* Classic script imported by the generated service worker.
   On activate, a page that does not answer the ping is still the previous
   bundle. Reload it. A page that answers is the current app and can show
   the update toast instead. Favorites and notes stay on the phone. */
self.addEventListener("activate", (event) => {
  event.waitUntil(refreshStuckPages());
});

async function refreshStuckPages() {
  await self.clients.claim();
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  await Promise.all(clients.map(refreshClient));
}

async function refreshClient(client) {
  const current = await ping(client);
  if (current || typeof client.navigate !== "function") return;
  try {
    await client.navigate(client.url);
  } catch {
    /* The next cold start loads the new shell. */
  }
}

function ping(client) {
  return new Promise((resolve) => {
    try {
      const channel = new MessageChannel();
      const timer = setTimeout(() => resolve(false), 600);
      channel.port1.onmessage = () => {
        clearTimeout(timer);
        resolve(true);
      };
      client.postMessage({ type: "LITTLE_CHEF_PING" }, [channel.port2]);
    } catch {
      resolve(false);
    }
  });
}
