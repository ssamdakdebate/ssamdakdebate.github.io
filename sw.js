/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "825b4c18a435";
const FILES = ["/_expo/static/js/web/[id]-25141f2af6f5b78d777b1c2fc95eccb7.js","/_expo/static/js/web/[id]-29203a9a05c7e344018215638365f88b.js","/_expo/static/js/web/[id]-2d937c67b2dcb961fb84ef59ab7b44ee.js","/_expo/static/js/web/[id]-2f9c79b4f7eac391aae83241e5f9a54f.js","/_expo/static/js/web/[id]-742556cba93af5490a01eb8f2092cfa9.js","/_expo/static/js/web/[id]-82c91dc4393e3dbfa8acb16a2bf4472e.js","/_expo/static/js/web/[id]-85edc969dee01ae5f3700455cdb8378a.js","/_expo/static/js/web/[id]-ac62623993aadf3bfaa5a46d0c468164.js","/_expo/static/js/web/[id]-c7370abcb2dc1e5547903d222192b7b0.js","/_expo/static/js/web/[id]-d097d4c62eb3de67092a6e11006c9f4d.js","/_expo/static/js/web/[id]-d49723210fc56302acc224849a0bdda9.js","/_expo/static/js/web/[id]-dc9b3a02e175e5d27c4aaa03a9ce1d1b.js","/_expo/static/js/web/[id]-f11716de5f4573b25306580676e84147.js","/_expo/static/js/web/__common-1905816d430dfd80eb9885836bd17900.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-802070c6a977f3ab9147c538894898fa.js","/_expo/static/js/web/ab-d9f555a568407dca0fb69e0950303500.js","/_expo/static/js/web/analyzing-804b66751c468f3ad67288dabb48eae3.js","/_expo/static/js/web/consent-9d6a6ca52d1cc23bd38791dcf9af6107.js","/_expo/static/js/web/entry-3fdf18a4a28bd95a4149ba7f38235952.js","/_expo/static/js/web/index-4718367e611e06ec282bd412130d2063.js","/_expo/static/js/web/index-54c8779bdc74b53119406fa1fdcfdf62.js","/_expo/static/js/web/index-b7928858eccaaffeacc4544c18c007f2.js","/_expo/static/js/web/pay-ea3db97704de48dab55e656c3134700d.js","/_expo/static/js/web/settings-52e5ff3428803d3d8d458e28095142ac.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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
