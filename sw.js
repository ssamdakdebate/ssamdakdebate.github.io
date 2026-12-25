/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "79f044f697d7";
const FILES = ["/_expo/static/js/web/[id]-12cf0d2d0927450282ee32b027fa58b1.js","/_expo/static/js/web/[id]-1e866c29d3544af6fe6db31dc7bf626c.js","/_expo/static/js/web/[id]-25ec960bc677993e3d1b3dc874c0e663.js","/_expo/static/js/web/[id]-35b9f9b08ecaf3f6c39f7fdad6937afc.js","/_expo/static/js/web/[id]-3c9be6e0049c84d208315581f9e942e7.js","/_expo/static/js/web/[id]-5a95aca3743df8704668fc300d400958.js","/_expo/static/js/web/[id]-60c3de89992a3e625dfe22e3be842443.js","/_expo/static/js/web/[id]-725d4e1d51f4c2885f3d70958ed62c54.js","/_expo/static/js/web/[id]-75716d998f58c62ae337a56e4e49e45d.js","/_expo/static/js/web/[id]-ea63b5508fa86ffa156e697a40a483fb.js","/_expo/static/js/web/__common-e36c94405a5d27e3672b1092bbac0c3d.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-6f234632691da2042acd70e7e9e543c9.js","/_expo/static/js/web/ab-8280ed9fde7f5c6fe84c52f927d03bfb.js","/_expo/static/js/web/analyzing-720947f1c46a4c49306a990022febffd.js","/_expo/static/js/web/consent-72acd0d922f4ce67cbdc0e85968a86a1.js","/_expo/static/js/web/entry-e5a31cc15ac8bad48298c9bd67372f59.js","/_expo/static/js/web/index-475874093143d0722ebcbed53d8cee8b.js","/_expo/static/js/web/index-5ebb9a2f8559f77324e385a60f3cbb2b.js","/_expo/static/js/web/index-f0dca220e1eedbdf1fee12e6db2ef2c1.js","/_expo/static/js/web/pay-33c6451c820c0ad8a00df01703e95279.js","/_expo/static/js/web/settings-4938163377ab4e026294912bda167351.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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
