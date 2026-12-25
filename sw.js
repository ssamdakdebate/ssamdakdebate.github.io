/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "5f449106d099";
const FILES = ["/_expo/static/js/web/[id]-001d78b11ea09ed8f78cf8087b26c328.js","/_expo/static/js/web/[id]-182716fac2324d0de0767db963455722.js","/_expo/static/js/web/[id]-42068541d58c71c192644c1d0d5fc4ae.js","/_expo/static/js/web/[id]-475e583ceb2530af5a82ce1a4c56995f.js","/_expo/static/js/web/[id]-4f464cdae7527c686e705a128ceabee3.js","/_expo/static/js/web/[id]-5c7d27011bd03384d5ae3e308ddcfa5b.js","/_expo/static/js/web/[id]-774fbc6926a0c286b6563d2df8a0ed87.js","/_expo/static/js/web/[id]-88e1e93db299e7a9238679cda4247d9b.js","/_expo/static/js/web/[id]-b1bb6c377f54333647b326627efad5b4.js","/_expo/static/js/web/[id]-d9effd49609475ef36c01a6b09bdbce1.js","/_expo/static/js/web/[id]-f357b97a5573f209b4b3dde8c5870a68.js","/_expo/static/js/web/[id]-f8e28584aaaebc53173f66967f55bdbd.js","/_expo/static/js/web/__common-d659d8e7ee7f3e0e2248a0afc04b4e01.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-b5e9bf3294301c54e09c6e5c074d472b.js","/_expo/static/js/web/ab-b637e17bd8e7d5639842798d2f8eba43.js","/_expo/static/js/web/analyzing-d7ea1bc09db38de97496b12dae08c8f3.js","/_expo/static/js/web/consent-15f11473b762cede4906dd1af235f92c.js","/_expo/static/js/web/entry-4263ad08062687ca8a7e0e681cf50aa4.js","/_expo/static/js/web/index-27446e38b39add03680e54a820ed6c51.js","/_expo/static/js/web/index-30667c456608ea7710bc529d7d50325e.js","/_expo/static/js/web/index-e1729a388e04893e99f3ad9ba9824f80.js","/_expo/static/js/web/pay-01d68ed92d975756d22a578940e591de.js","/_expo/static/js/web/settings-83ce5b3b7a73f50c1ff2f6dac3ad35ee.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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
