/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "4a4721f01d94";
const FILES = ["/_expo/static/js/web/[id]-02ef9d63ec49f0ce0a8b8c148eeb9eb2.js","/_expo/static/js/web/[id]-1deb602adcae8e1736ced37fb8c8487a.js","/_expo/static/js/web/[id]-34ddb88e11832d0fa534229b9c847977.js","/_expo/static/js/web/[id]-5de87622a6b502efd07baa16788dcae5.js","/_expo/static/js/web/[id]-66130c59b0ca37af674adec2d799ae2e.js","/_expo/static/js/web/[id]-6a50657a18e4006970cc1de2ffd6c777.js","/_expo/static/js/web/[id]-96a84371e7e4d568b51d74891edf2776.js","/_expo/static/js/web/[id]-b1c0d118398c4b5ace722a058506227f.js","/_expo/static/js/web/__common-186af05ace3ae55c4e656edbde21eeb8.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-2343420977d008974a559f7746752017.js","/_expo/static/js/web/ab-e646776a9a5134801677c5a3e814de6e.js","/_expo/static/js/web/analyzing-d3b650692f7fef29d3679f1d3e692e3f.js","/_expo/static/js/web/consent-ffec94c99355176559818ed2ffd4e7f4.js","/_expo/static/js/web/entry-cb6f60b88f4b243b03bc38b360f4f213.js","/_expo/static/js/web/index-32349d09e96f3af18c4ba2d03ef16493.js","/_expo/static/js/web/index-862e0e992eaf154b849a2524d90e9611.js","/_expo/static/js/web/index-ed1589b6da8486cc85bf63d3d2a7b600.js","/_expo/static/js/web/pay-be49a990ccc5b109f43fe9190a5881ef.js","/_expo/static/js/web/settings-ff283d5a5cb2d74b4563504d2898cbe2.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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
