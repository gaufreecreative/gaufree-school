// Service worker: phone alerts and tap-to-open. No offline caching, so updates show at once.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { title: "Who Do You Control", body: e.data && e.data.text() }; }
  e.waitUntil((async () => {
    if (typeof d.badge === "number" && self.navigator.setAppBadge) { try { await self.navigator.setAppBadge(d.badge); } catch (_) {} }
    await self.registration.showNotification(d.title || "Who Do You Control", { body: d.body || "", tag: d.tag, data: { url: d.url || "/" }, icon: "icon-192.png", badge: "icon-192.png" });
  })());
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) { if ("focus" in c) { c.postMessage({ url }); return c.focus(); } }
    return self.clients.openWindow(url);
  })());
});
