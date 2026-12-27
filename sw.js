/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "4c699c4d3c21";
const FILES = ["/apple-touch-icon.png","/badge-96.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json","\\_expo\\static\\js\\web/entry-f2dc65a896c4511d8390fdb75704bdf0.js","\\_expo\\static\\js\\web/index-d4ab540ef6392297d776f010bf8a2672.js","\\_expo\\static\\js\\web/index-f332137715c4a96973259ed3fbcb574f.js","\\assets\\assets\\images/look-animal.bffb5e8c34d75d5876c29fa5693603bd.webp","\\assets\\assets\\images/look-chemi.d69e44de8687671bac33be27d69a954e.webp","\\assets\\assets\\images/look-dye.8b66dafd53de6ca0f1c37e130a3e3b60.webp","\\assets\\assets\\images/look-tone.5a405c764107d6ca98ef5fb18700ee52.webp","\\assets\\assets\\images/look-try.8fcf89a8dc4890a5dd75179ab044284a.webp","\\assets\\assets\\images/sample-after.6a0090f9bb516ea6414be394cbef922f.webp","\\assets\\assets\\images/sample-before.85d8749bd37a03fd7447df1c3559cda4.webp","\\assets\\assets\\images/tile-animal.8a6ea9520fb4b0091429889573ce2924.webp","\\assets\\assets\\images/tile-chemi.b6a25f17385ad7aeb307b3fb3919b6c5.webp","\\assets\\assets\\images/tile-dye.4c27c58dde1b8186daca40bd6aa2f21c.webp","\\assets\\assets\\images/tile-makeup.fcfcc7299c44cf0c16afe6701d35e5fc.webp","\\assets\\assets\\images/tile-tone.ecb55816b811e020825838067155e0cc.webp","\\assets\\assets\\images/tile-try.e994c4c05607204490a541554a712724.webp","\\assets\\node_modules\\expo-router\\assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","\\assets\\node_modules\\expo-router\\assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","\\assets\\node_modules\\expo-router\\assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","\\assets\\node_modules\\expo-router\\assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","\\assets\\node_modules\\expo-router\\assets/pkg.ab19f4cbc543357183a20571f68380a3.png","\\assets\\node_modules\\expo-router\\assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","\\assets\\node_modules\\expo-router\\assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","\\assets\\node_modules\\expo-router\\assets\\react-navigation\\elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","\\fonts/LICENSE.txt","\\fonts/Pretendard-Bold.subset.woff2","\\fonts/Pretendard-Regular.subset.woff2","\\fonts/Pretendard-SemiBold.subset.woff2","\\mediapipe-0.10.21/LICENSE.txt","\\mediapipe-0.10.21/face_landmarker.task","\\mediapipe-0.10.21/hair_segmenter.tflite","\\mediapipe-0.10.21/vision_bundle.js","\\mediapipe-0.10.21/vision_wasm_internal.js","\\mediapipe-0.10.21/vision_wasm_internal.wasm"];
const NAME = `faceup-${VERSION}`;
// 거울에 쓰는 큰 파일(13MB). 미리 받지 않고, 거울을 처음 열 때 받은 것을 그대로 둔다. 주소에 버전이 있어서 내용이 바뀌지 않는다.
const MESH = '/mediapipe-0.10.21/';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

// 새 버전은 열려 있는 화면이 모두 닫힌 뒤에 켜진다. 쓰는 중에 옛 파일이 사라지지 않는다.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => (n.startsWith('faceup-') && n !== NAME) || (n.startsWith('/mediapipe-') && n !== MESH)).map((n) => caches.delete(n)))));
});

// 알림을 켤 때는 새 버전을 기다리지 않고 바로 켠다. 옛 버전은 알림을 보여 줄 줄 모른다.
self.addEventListener('message', (e) => { if (e.data === 'now') self.skipWaiting(); });

/** 열려 있는 앱. 병원 관리자 화면은 앱이 아니다. */
const apps = async () => (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter((c) => !/^\/admin(\/|$)/.test(new URL(c.url).pathname));

// 예약 알림. 서버가 이 브라우저만 풀 수 있게 잠가서 보낸다.
self.addEventListener('push', (e) => {
  const { title = 'Face up', body, tag, url = '/bookings' } = e.data?.json() ?? {};
  e.waitUntil(Promise.all([
    self.registration.showNotification(title, { body, tag, renotify: Boolean(tag), icon: '/icon-192.png', badge: '/badge-96.png', lang: 'ko', data: { url } }),
    apps().then((all) => all.forEach((c) => c.postMessage({ news: true }))),
  ]));
});
self.addEventListener('notificationclick', (e) => {
  const { url } = e.notification.data;
  e.notification.close();
  e.waitUntil(apps().then(async ([app]) => {
    if (!app) return self.clients.openWindow(url);
    await app.focus();
    app.postMessage({ go: url });
  }));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // 병원 관리자 화면은 늘 인터넷에서 새로 받는다.
  if (e.request.method !== 'GET' || url.origin !== location.origin || /^\/admin(\/|$)/.test(url.pathname)) return;
  if (e.request.mode === 'navigate') {
    // 인터넷이 되면 늘 새 화면을, 끊기면 보관한 화면을 준다. 브라우저가 10분 동안 옛 화면을 돌려쓰지 않게 매번 확인한다.
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(async () => (await caches.match('/index.html')) ?? Response.error()));
  } else if (FILES.includes(decodeURI(url.pathname))) {
    e.respondWith(caches.match(url.pathname).then((hit) => hit ?? fetch(e.request)));
  } else if (url.pathname.startsWith(MESH)) {
    e.respondWith(caches.open(MESH).then(async (c) => {
      const hit = await c.match(url.pathname);
      if (hit) return hit;
      const got = await fetch(e.request);
      if (got.ok) e.waitUntil(c.put(url.pathname, got.clone()).catch(() => {}));
      return got;
    }));
  }
});
