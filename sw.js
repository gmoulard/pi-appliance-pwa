// L'application a quitté app.pi-appliance.com pour https://www.pi-appliance.com/app/.
// Ce service worker remplace l'ancien : il vide ses caches, se désinstalle et
// recharge les pages ouvertes, qui tombent alors sur la page de renvoi.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const cle of await caches.keys()) await caches.delete(cle);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
  })());
});
