/** 새 예약이나 확인할 홍보물이 있을 때 이 브라우저로 알린다. 앱의 src/services/notify.web.ts와 같은 방식이다. */
const inside = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\//i.test(navigator.userAgent);
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const onHome = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const canPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const CANNOT = {
  inside: '다른 앱 안에서 연 화면이라 알림을 받을 수 없어요. Chrome이나 Safari에서 열어 주세요.', home: '아이폰은 공유 버튼을 누르고 ‘홈 화면에 추가’를 한 뒤, 그 앱에서 알림을 켤 수 있어요.',
  blocked: '알림이 막혀 있어요. 브라우저의 사이트 설정이나 휴대폰 설정에서 알림을 허용하고 다시 열어 주세요.', none: '이 브라우저에는 알림이 없어요.',
};
/** 한 브라우저에서 다른 계정으로 로그인하면 앞의 계정에 켠 알림은 이 계정의 것이 아니다. */
const mine = (sub) => `${me.clinic ?? 'owner'} ${sub.endpoint}`;
const subscription = async () => (canPush ? (await navigator.serviceWorker.getRegistration(new URL('./', location.href)))?.pushManager.getSubscription() : null);

async function pushState() {
  if (inside) return 'inside';
  if (apple && !onHome) return 'home';
  if (!canPush) return 'none';
  if (Notification.permission === 'denied') return 'blocked';
  const sub = Notification.permission === 'granted' ? await subscription() : null;
  return sub && localStorage.getItem('push') === mine(sub) ? 'on' : 'off';
}
async function pushOn() {
  // 아이폰은 누른 바로 그때만 물을 수 있어서 서버와 이야기하기 전에 묻는다.
  if ((await Notification.requestPermission()) !== 'granted') return;
  const reg = await navigator.serviceWorker.register('push.js', { scope: './' }), { key } = await api('GET', '/push');
  for (let i = 0; i < 50 && !reg.active; i++) await new Promise((ok) => setTimeout(ok, 100));
  await (await reg.pushManager.getSubscription())?.unsubscribe();
  const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)) });
  try { await api('POST', '/push', { endpoint: sub.endpoint, ...sub.toJSON().keys }); } catch (e) { await sub.unsubscribe().catch(() => {}); throw e; }
  localStorage.setItem('push', mine(sub));
}
async function pushOff() {
  const sub = await subscription();
  if (sub) {
    await api('DELETE', '/push', { endpoint: sub.endpoint });
    await sub.unsubscribe();
  }
  localStorage.removeItem('push');
}

/** 첫 탭에서 묻는 칸은 아직 켜지 않았을 때만 보인다. 설정의 칸은 늘 보인다. 둘 다 하나씩만 두고 함께 다시 그린다. */
const askBox = h('div', { className: 'card ask', hidden: true }), setBox = h('div', {});
async function drawPush() {
  const state = await pushState(), what = me.owner ? '병원이 홍보물을 올리면' : '새 예약이나 취소가 있으면';
  const turn = (run, done) => async () => {
    try { await run(); } catch (e) { throw e.message in WHY ? e : new Error('no_push'); }
    await drawPush();
    say(Notification.permission === 'denied' ? CANNOT.blocked : Notification.permission === 'granted' ? done : '');
  };
  const on = () => act('알림 받기', turn(pushOn, '켰어요. 시험 알림이 곧 와요.'));
  askBox.hidden = state !== 'off';
  askBox.replaceChildren(h('p', {}, `${what} 이 기기로 알려 드릴까요?`), on());
  setBox.replaceChildren(...(state === 'on' ? [h('p', {}, `${what} 이 기기로 알려 드려요.`), act('알림 끄기', turn(pushOff, '껐어요.'), true)]
    : state === 'off' ? [h('p', {}, `${what} 이 기기로 알려 드릴까요?`), on()] : [h('p', { className: 'muted' }, CANNOT[state])]));
}
function pushBox(ask) {
  drawPush().catch(() => {});
  return ask ? askBox : setBox;
}
// 알림을 누르면 쓰던 내용이 있어도 그 소식이 있는 첫 탭으로 간다. 알림이 오기만 했을 때는 화면을 바꾸지 않는다.
if (canPush) navigator.serviceWorker.addEventListener('message', (e) => { if (e.data?.go && session) { tab = undefined; start(); } });
