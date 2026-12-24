/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "70be26dbd958";
const FILES = ["/_expo/static/js/web/[id]-13707cb24d9eb7c483449be64933260f.js","/_expo/static/js/web/[id]-2513788744a550cbd7afe54241bbe1e7.js","/_expo/static/js/web/[id]-29696fc4689c6ab36891f0bf75275f7a.js","/_expo/static/js/web/[id]-6bf7147b8e225150eeb0140bfb7d1a1b.js","/_expo/static/js/web/[id]-74625d87d154aa99b4ccd3b42757c25c.js","/_expo/static/js/web/[id]-dae688fa806fe89d66e0307785ec58cf.js","/_expo/static/js/web/[id]-ef7ce49545049c4c194b63ce5d487aee.js","/_expo/static/js/web/__common-ccc868f0f04bb429cc5cbb38c007e83d.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-498fa36d69d4250600084e1566b2e833.js","/_expo/static/js/web/ab-fc61c15ec2f0e10092501e02c498aaa3.js","/_expo/static/js/web/analyzing-1d6a9271455b88bd2f3a16c044422be6.js","/_expo/static/js/web/consent-c79fa86208e4865147c3c85cf1de223a.js","/_expo/static/js/web/entry-245372e9b94e8712c6052f43b77ee14b.js","/_expo/static/js/web/index-05e5610af6626cb2e82070e0ba980cbc.js","/_expo/static/js/web/index-31294f9c6329c04b016c60a756b745ba.js","/_expo/static/js/web/index-4346ca78d1bf6db6a70a11c323dfa3d9.js","/_expo/static/js/web/pay-4163d208a169a46e0729cbe22d29d21f.js","/_expo/static/js/web/settings-3e875e9931963c1455a825cd95055300.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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
