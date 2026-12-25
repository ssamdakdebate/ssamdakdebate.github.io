/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "c03a0e9f43d9";
const FILES = ["/_expo/static/js/web/[id]-1886ab2bf085f5f1b481c33b5214ca99.js","/_expo/static/js/web/[id]-1c898d34257d833f53e1648992d7f567.js","/_expo/static/js/web/[id]-39c9b4362980896cf083c0848c4007d8.js","/_expo/static/js/web/[id]-3a3e84d209bb2655c50b602ec154b16f.js","/_expo/static/js/web/[id]-616a138b47c155a158053e7d052edee1.js","/_expo/static/js/web/[id]-62b8f15b7d73e0465397a51aae2cdf66.js","/_expo/static/js/web/[id]-8c13cb80ed3e89cc2bc33f9415988114.js","/_expo/static/js/web/[id]-a0757a65610fa42dad251bfd3f2ee4cb.js","/_expo/static/js/web/[id]-a3a693db3ffde8c9ce759ac6a7d05199.js","/_expo/static/js/web/[id]-a3c4ccb47b322c1320e2c857c0ae9c26.js","/_expo/static/js/web/[id]-b71d0321038cabde6410646bee674276.js","/_expo/static/js/web/[id]-c4940cb9025c4c13dc646e80ccfed67d.js","/_expo/static/js/web/[id]-cadf6e76e2b38fee435d06a978c2d152.js","/_expo/static/js/web/__common-eb1057f991f46f1eae2fbf54e40ef964.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-802070c6a977f3ab9147c538894898fa.js","/_expo/static/js/web/ab-e823b3c4483ccd50ffd985bff4759607.js","/_expo/static/js/web/analyzing-c37b74c10b2d3a5adc5c8872951d43a6.js","/_expo/static/js/web/consent-5b513f93e35be161649ffc7486efd96f.js","/_expo/static/js/web/entry-fbc144efa2cfd4da761fec52e432699e.js","/_expo/static/js/web/index-317640159cbab897905b55a6cf563364.js","/_expo/static/js/web/index-84a2622603962268bb64654edbf82147.js","/_expo/static/js/web/index-9c7fa3175b29fe7e2c7802fa08ad43b0.js","/_expo/static/js/web/pay-1c415a10c892027c4a47cc51fa9af826.js","/_expo/static/js/web/settings-0feb8db07c2cfb1e3e57668558e48ba0.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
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
