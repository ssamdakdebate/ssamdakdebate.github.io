/* 관리자 화면의 알림. 파일을 보관하지 않고 알림만 보여 준다. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('push', (e) => {
  const { title = 'Face up 병원 관리', body, tag, url = '/admin/' } = e.data?.json() ?? {};
  e.waitUntil(self.registration.showNotification(title, { body, tag, renotify: Boolean(tag), icon: '/icon-192.png', badge: '/badge-96.png', lang: 'ko', data: { url } }));
});
self.addEventListener('notificationclick', (e) => {
  const { url } = e.notification.data;
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (all) => {
    const page = all.find((c) => c.url.startsWith(self.registration.scope));
    if (!page) return self.clients.openWindow(url);
    await page.focus();
    page.postMessage({ go: true });
  }));
});
