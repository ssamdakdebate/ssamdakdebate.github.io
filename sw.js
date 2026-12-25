/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "d1434b15eec4";
const FILES = ["/_expo/static/js/web/[id]-04560f61bcd3c219d6362299135edbe1.js","/_expo/static/js/web/[id]-1d087880885faa88608e41c804663b36.js","/_expo/static/js/web/[id]-2fe718167d477e0d3dad579ec7085fd6.js","/_expo/static/js/web/[id]-584074342feed1a4ee8bc2f3bf599835.js","/_expo/static/js/web/[id]-6686ed567272fd590aea3ccd781e538b.js","/_expo/static/js/web/[id]-835e9da5feaf20fb4c0ec5e142b86aae.js","/_expo/static/js/web/[id]-aabfe586eb612e73aa1c84b26bde8dc9.js","/_expo/static/js/web/[id]-aafda07c97d62f2376cfb1e5e33be740.js","/_expo/static/js/web/[id]-d3d15a5453b09e3433518667c107ee6a.js","/_expo/static/js/web/[id]-df6db3e52a23729763973c2c7aa10332.js","/_expo/static/js/web/[id]-ea989d066b51ca97a622a511c128bdb0.js","/_expo/static/js/web/__common-2ae1842c69dff693eb310d174cfdb3c4.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-1ad94fef4196e8516cec96eb98fa8ca2.js","/_expo/static/js/web/ab-5d73b23b5a41c52ddcc19fee50ecc269.js","/_expo/static/js/web/analyzing-268a1918dba0f3ebcf7dc0c05a7ea7b5.js","/_expo/static/js/web/consent-8a19027f157fecfd3d660648b47cc265.js","/_expo/static/js/web/entry-1ee44042b44387a6690cf0bba9a8c666.js","/_expo/static/js/web/index-5032dae70624f0d5b217fa1c699bb091.js","/_expo/static/js/web/index-94c8655959b92d99f658ff848ff6d418.js","/_expo/static/js/web/index-cc6f505c453dd7db37246724e4317870.js","/_expo/static/js/web/pay-af66405b084e45677a03db364674b9fd.js","/_expo/static/js/web/settings-7c6ac76314b993128b3ecca9b89a5e00.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
const NAME = `faceup-${VERSION}`;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

// 새 버전은 열려 있는 화면이 모두 닫힌 뒤에 켜진다. 쓰는 중에 옛 파일이 사라지지 않는다.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith('faceup-') && n !== NAME).map((n) => caches.delete(n)))));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // 인터넷이 되면 늘 새 화면을, 끊기면 보관한 화면을 준다. 브라우저가 10분 동안 옛 화면을 돌려쓰지 않게 매번 확인한다.
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(async () => (await caches.match('/index.html')) ?? Response.error()));
  } else if (FILES.includes(decodeURI(url.pathname))) {
    e.respondWith(caches.match(url.pathname).then((hit) => hit ?? fetch(e.request)));
  }
});
