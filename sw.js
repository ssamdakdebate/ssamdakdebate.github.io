/* 앱 파일만 보관한다. 서버 응답과 얼굴 사진은 여기에 두지 않는다. 버전과 목록은 scripts/build-web.mjs가 채운다. */
const VERSION = "25287fe4f89d";
const FILES = ["/_expo/static/js/web/[id]-1821287c7c1ad4b8dfcb261fb494535b.js","/_expo/static/js/web/[id]-29203a9a05c7e344018215638365f88b.js","/_expo/static/js/web/[id]-2d937c67b2dcb961fb84ef59ab7b44ee.js","/_expo/static/js/web/[id]-742556cba93af5490a01eb8f2092cfa9.js","/_expo/static/js/web/[id]-82c91dc4393e3dbfa8acb16a2bf4472e.js","/_expo/static/js/web/[id]-85edc969dee01ae5f3700455cdb8378a.js","/_expo/static/js/web/[id]-8d41fcbff43573ff1ac849b518134131.js","/_expo/static/js/web/[id]-a2148cd886b35d7f3feb4ab0cbeea440.js","/_expo/static/js/web/[id]-a966672df6f3bb64fe90bd276ec6004f.js","/_expo/static/js/web/[id]-b1112592d1c2d0cc9db697afc9f67fd8.js","/_expo/static/js/web/[id]-e93bed7acd533cec269e469481fb2484.js","/_expo/static/js/web/[id]-f2a934708e61aacc948804e431632749.js","/_expo/static/js/web/[id]-f9fca4335bd40cfbc08a99b4e6a89361.js","/_expo/static/js/web/__common-964da2c38003d7db98926c27b41a2090.js","/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/_expo/static/js/web/_layout-802070c6a977f3ab9147c538894898fa.js","/_expo/static/js/web/ab-d9f555a568407dca0fb69e0950303500.js","/_expo/static/js/web/analyzing-804b66751c468f3ad67288dabb48eae3.js","/_expo/static/js/web/consent-9d6a6ca52d1cc23bd38791dcf9af6107.js","/_expo/static/js/web/entry-1e8f9a497cde3abb27f1d8fb254d7787.js","/_expo/static/js/web/index-4718367e611e06ec282bd412130d2063.js","/_expo/static/js/web/index-c37fa617b5feb887bb531d8ca77f976f.js","/_expo/static/js/web/index-d2bcc05e1b15d4ff3445065d9b742749.js","/_expo/static/js/web/pay-495e59765880631d44c9c6b0f227b86a.js","/_expo/static/js/web/settings-ffbfa7081ab2d46414f6595917b009f5.js","/apple-touch-icon.png","/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/favicon.ico","/icon-192.png","/icon-512.png","/icon-maskable-512.png","/index.html","/manifest.json"];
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
