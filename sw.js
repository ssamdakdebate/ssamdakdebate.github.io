/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "b886486780a1";
const FILES = ["/_expo/static/js/web/entry-d9c234f373c86813dd3073f8b0735dfa.js","/_expo/static/js/web/index-064a8729adf257b6410e77746de4e56a.js","/_expo/static/js/web/index-8573c4d9e255c6c505d751d15cba57df.js","/apple-touch-icon.png","/assets/assets/images/look-animal.bffb5e8c34d75d5876c29fa5693603bd.webp","/assets/assets/images/look-chemi.d69e44de8687671bac33be27d69a954e.webp","/assets/assets/images/look-dye.8b66dafd53de6ca0f1c37e130a3e3b60.webp","/assets/assets/images/look-tone.5a405c764107d6ca98ef5fb18700ee52.webp","/assets/assets/images/look-try.8fcf89a8dc4890a5dd75179ab044284a.webp","/assets/assets/images/muse-black-f-braids.11eecb1b37fc3c1b6b0811efd048bbfa.webp","/assets/assets/images/muse-black-f-glam.027a40bbafb4c36c116d4690fc2dd4a8.webp","/assets/assets/images/muse-black-f-natural.0704c76de0763f986808a69eb935d4f3.webp","/assets/assets/images/muse-black-m-clean.58884e22126691940dd629eef63d0381.webp","/assets/assets/images/muse-black-m-gentle.caa1ecdc6b726dd25b68f5ddf02b924d.webp","/assets/assets/images/muse-black-m-twists.ad04da3a731043e8c63e53771ce3794d.webp","/assets/assets/images/muse-east-f-chic.13133e4378d27f08ba4faf7088073e8e.webp","/assets/assets/images/muse-east-f-clear.409f5dcd5dbd4ba245150ad293b93876.webp","/assets/assets/images/muse-east-f-glam.3abfade3606a4b3e15ae5620eda7f3e9.webp","/assets/assets/images/muse-east-m-sharp.cebb321505251dbcb565e29aa3556b4e.webp","/assets/assets/images/muse-east-m-soft.fe7679883de3b1e5dc468f036415bad1.webp","/assets/assets/images/muse-east-m-strong.45b018728b19c0fefae102263ca18738.webp","/assets/assets/images/muse-latin-f-curly.34c39644ce289fb785197551b4c2ef69.webp","/assets/assets/images/muse-latin-f-glam.285fa5b8fd6c488e3c628a2baba18dbe.webp","/assets/assets/images/muse-latin-f-natural.06d1e4349c1eda8758993e8a120925f5.webp","/assets/assets/images/muse-latin-m-clean.fd0e57a7527acd91686cd47386d3e946.webp","/assets/assets/images/muse-latin-m-curly.b51375622b2e67019a37d2f43431582b.webp","/assets/assets/images/muse-latin-m-strong.b1869b389cddb5d2c066ee4371dd28c1.webp","/assets/assets/images/muse-mid-f-chic.23ab1a514a30d341277c19ec513d90c0.webp","/assets/assets/images/muse-mid-f-glam.258ed08efaa20094dbee3d70b1510cde.webp","/assets/assets/images/muse-mid-f-grace.f4c724624198984965e125284f0208a9.webp","/assets/assets/images/muse-mid-m-clean.80660da2a9e68cdda5eed11bce1aabc7.webp","/assets/assets/images/muse-mid-m-soft.e43776ab90338fc4f5ae8dca59e889ef.webp","/assets/assets/images/muse-mid-m-strong.f4202496a48a6267cdf955279a1504ab.webp","/assets/assets/images/muse-west-f-classic.bf2d548e2ee271a6b635a4d3b2c8906d.webp","/assets/assets/images/muse-west-f-glam.a4ab91d2af5bf1e7761bb091809b18e7.webp","/assets/assets/images/muse-west-f-natural.dae40f8a377d5656da1bfe73352e024f.webp","/assets/assets/images/muse-west-m-classic.8b490baa022ffa5340e338f797274328.webp","/assets/assets/images/muse-west-m-soft.bf388cb743e51b25cc5691a184e7c083.webp","/assets/assets/images/muse-west-m-strong.c43acdbe4bbf05b3b9ee97c462e44ca2.webp","/assets/assets/images/sample-after.6a0090f9bb516ea6414be394cbef922f.webp","/assets/assets/images/sample-before.85d8749bd37a03fd7447df1c3559cda4.webp","/assets/assets/images/tile-animal.8a6ea9520fb4b0091429889573ce2924.webp","/assets/assets/images/tile-chemi.b6a25f17385ad7aeb307b3fb3919b6c5.webp","/assets/assets/images/tile-dye.4c27c58dde1b8186daca40bd6aa2f21c.webp","/assets/assets/images/tile-makeup.fcfcc7299c44cf0c16afe6701d35e5fc.webp","/assets/assets/images/tile-tone.ecb55816b811e020825838067155e0cc.webp","/assets/assets/images/tile-try.e994c4c05607204490a541554a712724.webp","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/badge-96.png","/favicon.ico","/fonts/LICENSE.txt","/fonts/Pretendard-Bold.subset.woff2","/fonts/Pretendard-Regular.subset.woff2","/fonts/Pretendard-SemiBold.subset.woff2","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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
