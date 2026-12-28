const { url } = window.FACEUP ?? {};
const view = document.getElementById('view'), top_ = document.getElementById('top'), sayBox = document.getElementById('say');
const NAMES = { buried: '쌍꺼풀 매몰법', incision: '쌍꺼풀 절개법', ptosis: '눈매교정', alar: '콧볼 축소', tip: '코끝 성형', bridge: '콧대 성형', cheekbone: '광대 축소', jawBotox: '사각턱 보톡스', chinFiller: '턱끝 필러', genioplasty: '턱끝 수술', pico: '피코토닝', rejuran: '리쥬란', shurink: '슈링크', ulthera: '울쎄라', epi: '앞트임', underEye: '눈밑지방 재배치', eyeFiller: '눈밑 필러', tearFiller: '애교살 필러', noseFiller: '코 필러', forehead: '이마 필러', lipFiller: '입술 필러', foldFiller: '팔자 필러', cheekFiller: '볼 필러', templeFiller: '관자놀이 필러', threadLift: '실리프팅', faceLipo: '얼굴 지방흡입' };
const WHY = { login: '다시 로그인해 주세요.', no_role: '이 화면을 볼 권한이 없어요.', bad_phone: '전화번호는 숫자와 -만 써 주세요.', bad_reg: '사업자등록번호를 000-00-00000처럼 써 주세요.', bad_email: '이메일을 다시 확인해 주세요.', bad_url: '주소는 https://로 시작해야 해요.', topup_used: '이미 충전한 입금 번호예요.', short_password: '비밀번호는 10자 이상이어야 해요.', same_password: '지금 쓰는 비밀번호와 다르게 정해 주세요.', weak_password: '너무 쉬운 비밀번호예요. 더 길고 어렵게 정해 주세요.', unconfirmed: '아직 확인되지 않은 계정이에요. 운영자에게 알려 주세요.', too_many: '너무 여러 번 시도했어요. 내일 다시 해 주세요.', busy: '지금은 로그인을 받지 못해요. 5분 뒤 다시 해 주세요.', login_exists: '이미 있는 이메일이거나 형식이 맞지 않아요.', bad_request: '빈칸이나 숫자를 다시 확인해 주세요.',
  bad_shades: '색을 하나는 넣고, 색마다 이름을 적어 주세요.', plain_coupang: '이 주소로는 팔려도 수수료가 없어요. 쿠팡 파트너스에서 만든 link.coupang.com 주소를 넣어 주세요.', no_push: '알림 설정을 바꾸지 못했어요. 잠시 뒤 다시 해 주세요.', not_found: '그사이 지워졌어요. 다시 불러와 주세요.',
  bad_days: '상담하는 요일을 하나는 골라 주세요.', bad_hours: '상담이 끝나는 시간은 시작보다 늦어야 해요.', bad_time: '날짜와 시간을 다시 확인해 주세요.', bad_image: '그림은 가로와 세로가 모두 400픽셀보다 커야 해요.', bad_sale: '할인 전 가격은 이벤트 가격보다 비싸야 해요.', sale_terms: '할인하려면 할인받는 사람과 가격에 들어 있는 것을 적어 주세요.', bad_period: '끝나는 날은 오늘 뒤이고, 시작한 날부터 1년 안이어야 해요.', no_placement: '이 시술은 아직 올릴 수 없어요. 운영자에게 물어봐 주세요.', promo_changed: '그사이 병원이 내용을 고쳤어요. 새로 불러왔으니 다시 확인해 주세요.', booking_closed: '이미 취소됐거나 끝난 예약이에요.' };
const why = (e) => (e.message === 'bad_words' ? `의료광고에 쓸 수 없는 말이 있어요: ${e.data.words.join(', ')}` : WHY[e.message] ?? '서버에 연결하지 못했어요. 인터넷을 확인하고 다시 해 주세요.');
const DAYS = ['일', '월', '화', '수', '목', '금', '토'], dayOf = (d) => `${d} (${DAYS[new Date(`${d}T00:00:00Z`).getUTCDay()]})`;
const today = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const won = (n) => `${Number(n ?? 0).toLocaleString('ko-KR')}원`;
let session = JSON.parse(sessionStorage.getItem('s') ?? 'null'), me;
// 글자는 모두 textContent로 넣어 병원 이름에 든 태그가 실행되지 않게 한다.
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in e ? (e[k] = v) : e.setAttribute(k, v);
  e.append(...kids.flat().filter((x) => x !== null && x !== undefined));
  return e;
}
const say = (t) => { sayBox.textContent = t ?? ''; };
const field = (name, label, o = {}) => h('label', {}, label, h('input', { name, type: 'text', ...o }));
const check = (name, label, checked) => h('label', { className: 'check' }, h('input', { type: 'checkbox', name, checked }), label);
function form(label, fields, send) {
  const button = h('button', {}, label);
  return h('form', { onsubmit: async (ev) => {
    ev.preventDefault(); button.disabled = true; say();
    const v = Object.fromEntries([...ev.target.elements].filter((x) => x.name && x.type !== 'file').map((x) => [x.name, x.type === 'checkbox' ? x.checked : x.type === 'number' ? (x.value ? Number(x.value) : undefined) : x.value]));
    try { await send(v); } catch (e) { say(why(e)); }
    button.disabled = false;
  } }, h('div', { className: 'row' }, fields), h('p', {}, button));
}
/** 로그인은 서버가 대신 한다. 이 화면에는 Supabase 키를 두지 않는다. */
async function auth(body, path = '') {
  const r = await fetch(`${url}/functions/v1/login${path}`, { method: 'POST', headers: { ...(path && { Authorization: `Bearer ${session.token}` }), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error ?? 'server');
  return d;
}
const enter = async (body) => { session = await auth(body); sessionStorage.setItem('s', JSON.stringify(session)); };
/** Google로 로그인. 주소에는 한 번만 쓰는 번호만 실려 돌아오고, 이 브라우저에 둔 verifier와 함께 서버에 보내 로그인을 받는다. */
const plain = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function google() {
  if (/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\//i.test(navigator.userAgent)) return say('이 앱 안에서는 Google이 로그인을 막아요. Chrome이나 Safari에서 열어 주세요.');
  const verifier = plain(crypto.getRandomValues(new Uint8Array(48))), hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  sessionStorage.setItem('v', verifier);
  location.assign(`${url}/auth/v1/authorize?${new URLSearchParams({ provider: 'google', redirect_to: new URL('./', location.href).href, code_challenge: plain(new Uint8Array(hash)), code_challenge_method: 's256', prompt: 'select_account' })}`);
}
let renewing;
const renew = () => (renewing ??= enter({ refresh: session.refresh }).finally(() => { renewing = undefined; }));
async function api(method, path, body, again = true) {
  const r = await fetch(`${url}/functions/v1/api/admin${path}`, { method, headers: { Authorization: `Bearer ${session?.token}`, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  if (r.status === 401 && again && session?.refresh) { await renew(); return api(method, path, body, false); }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error ?? 'server'), { data: d });
  return d;
}
const logout = () => { sessionStorage.removeItem('s'); location.reload(); };
/** 이름과 설명, 오른쪽에 숫자와 상태. open이 있으면 눌러서 연다. */
const line = (name, sub, end, state, open) => h(open ? 'button' : 'div', { className: 'line', ...(open && { type: 'button', onclick: open }) }, h('span', {}, h('b', {}, name), h('small', {}, sub)), h('span', { className: 'end' }, end ? h('b', {}, end) : null, state ? h('small', {}, state) : null));
const lines = (all) => (all.length ? all : [h('p', { className: 'muted' }, '아직 없어요')]);
const fold = (label, open, ...kids) => h('details', { open }, h('summary', {}, label), kids);
/** 고른 탭. 저장한 뒤 다시 불러와도 그대로 둔다. 내용이 함수면 그 탭을 열 때 불러온다. */
let tab;
function tabs(parts) {
  const body = h('div', { role: 'tabpanel' }), bar = h('div', { className: 'tabs', role: 'tablist' }, parts.map(([name, , count]) => h('button', { type: 'button', role: 'tab', onclick: () => { say(); pick(name); } }, name, count ? h('i', {}, count) : null)));
  function pick(name) {
    const i = Math.max(0, parts.findIndex((p) => p[0] === name));
    tab = parts[i][0];
    [...bar.children].forEach((b, at) => b.setAttribute('aria-selected', at === i));
    const fill = (nodes) => body.replaceChildren(...nodes.filter(Boolean));
    if (typeof parts[i][1] !== 'function') return fill(parts[i][1]);
    fill([h('p', { className: 'muted' }, '불러오고 있어요')]);
    parts[i][1]().then((nodes) => { if (tab === name) fill(nodes); }, (e) => { if (tab === name) { fill([h('p', {}, act('다시 불러오기', () => pick(name), true))]); say(why(e)); } });
  }
  pick(tab);
  return [bar, body];
}

function showLogin() {
  const enterForm = form('로그인', [field('email', '이메일', { type: 'email', required: true, autocomplete: 'username' }), field('password', '비밀번호', { type: 'password', required: true, autocomplete: 'current-password' })], async (v) => {
    try { await enter(v); } catch (e) { return say(e.message === 'login' ? '이메일이나 비밀번호가 맞지 않아요.' : why(e)); }
    await start();
  });
  enterForm.className = 'login';
  enterForm.append(act('Google로 로그인', google, true), h('p', { className: 'muted' }, '병원 계정은 Face up 운영자가 만들어 드려요.'));
  view.replaceChildren(enterForm);
}
const wordForm = () => form('바꾸기', [field('password', '새 비밀번호(10자 이상)', { type: 'password', minLength: 10, required: true, autocomplete: 'new-password' })], async (v) => {
  try { await auth(v, '/password'); } catch (e) { if (e.message !== 'login') throw e; await renew(); await auth(v, '/password'); }
  view.querySelectorAll('[name=password]').forEach((x) => { x.value = ''; });
  say('바꿨어요. 다른 기기에서는 다시 로그인해야 해요.');
});
const clinicFields = (c = {}) => [field('name', '병원 이름', { value: c.name ?? '', required: true, maxLength: 60 }), field('area', '지역', { value: c.area ?? '', required: true, placeholder: '서울 강남구' }), field('phone', '전화', { value: c.phone ?? '', placeholder: '02-000-0000' }), field('url', '홈페이지', { value: c.url ?? '', placeholder: 'https://' }), field('intro', '소개', { value: c.intro ?? '', maxLength: 300 }),
  field('consultFee', '상담비(원). 무료면 0, 앱 예약을 안 받으면 비움', { type: 'number', min: 0, max: 1000000, step: 1, value: c.consult_fee ?? '' }), field('payUrl', '상담비를 미리 받는 병원 결제 주소(선택)', { value: c.pay_url ?? '', placeholder: 'https://' }), field('consultNote', '예약 안내(취소·환불, 준비물)', { value: c.consult_note ?? '', maxLength: 200 }),
  h('fieldset', {}, h('legend', {}, '상담하는 요일'), h('div', { className: 'days' }, DAYS.map((d, i) => check(`day${i}`, d, (c.consult_days ?? [1, 2, 3, 4, 5]).includes(i))))), field('consultFrom', '상담 시작(시)', { type: 'number', min: 0, max: 23, value: c.consult_from ?? 10, required: true }), field('consultTo', '상담 끝(시)', { type: 'number', min: 1, max: 24, value: c.consult_to ?? 18, required: true }),
  check('specialist', '성형외과 전문의 확인함', c.specialist ?? false), check('active', '앱에 보이기', c.active ?? false)];
const clinicBody = (v) => ({ ...Object.fromEntries(Object.entries(v).filter(([k]) => !/^day\d$/.test(k))), consultFee: v.consultFee ?? null, consultDays: DAYS.map((_, i) => i).filter((i) => v[`day${i}`]) });

/** 그림을 앱에 알맞은 크기의 JPEG로 줄인다. 사진에 든 위치 같은 정보도 이때 빠진다. */
async function shrink(file) {
  const img = await createImageBitmap(file), k = Math.min(1, 1200 / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.85);
}
const imageUrl = (name) => `${url}/storage/v1/object/public/promos/${name}`;
/** p가 있으면 고치기, 없으면 새로 올리기 */
function promoForm(places, p, send) {
  let image;
  const view = h('img', { alt: '고른 그림', src: p ? imageUrl(p.image) : '', hidden: !p, style: 'width:140px;height:140px;object-fit:cover;border-radius:12px' });
  const file = h('input', { type: 'file', name: 'file', accept: 'image/*', required: !p, onchange: async (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    try { const data = await shrink(f); image = data.split(',')[1]; view.src = data; view.hidden = false; say(); } catch { ev.target.value = ''; image = undefined; say('이 그림은 열 수 없어요. JPG나 PNG로 골라 주세요.'); }
  } });
  return form(p ? '고치고 다시 확인받기' : '올리고 확인받기', [
    p ? null : h('label', {}, '시술', h('select', { name: 'placementId', required: true }, places.map((x) => h('option', { value: x.id }, NAMES[x.treatment_id] ?? x.treatment_id)))),
    field('title', '제목(40자까지)', { value: p?.title ?? '', required: true, maxLength: 40 }), h('label', {}, p ? '그림 바꾸기(선택)' : '그림(정사각형이 가장 잘 보여요)', file), view,
    field('price', '가격(원, 부가세 넣어서)', { type: 'number', min: 1000, step: 1, value: p?.price ?? '', required: true }), field('was', '할인 전 가격(원, 할인할 때만)', { type: 'number', min: 1000, step: 1, value: p?.price_before ?? '' }),
    field('target', '할인받는 사람(할인하면 꼭)', { value: p?.target ?? '', maxLength: 80, placeholder: '처음 오신 분' }), field('includes', '가격에 들어 있는 것(할인하면 꼭)', { value: p?.includes ?? '', maxLength: 120, placeholder: '마취비, 부가세' }),
    field('from', '시작하는 날', { type: 'date', value: p?.starts_on ?? today(), required: true }), field('to', '끝나는 날', { type: 'date', value: p?.ends_on ?? '', min: today(), required: true }), field('reviewNo', '의료광고 심의 번호(있으면)', { value: p?.review_no ?? '', maxLength: 60 }),
    h('label', { style: 'flex:1 1 100%' }, '설명', h('textarea', { name: 'body', maxLength: 1000, rows: 4, value: p?.body ?? '' })),
  ].filter(Boolean), (v) => send({ ...v, was: v.was ?? null, image }));
}
const promoState = (p, c) => (p.status === 'review' ? ['확인 기다리는 중', 'wait'] : p.status === 'rejected' ? ['돌려보냄', 'wait'] : p.status === 'off' ? ['내림', ''] : p.ends_on < today() ? ['기간 끝남', ''] : p.starts_on > today() ? ['시작 전', ''] : c && !c.active ? ['병원 숨김', ''] : ['앱에 나가는 중', 'on']);
const promoCard = (p, where, state, ...more) => h('div', { className: 'card promo' }, h('img', { src: imageUrl(p.image), alt: '' }), h('div', {},
  h('span', { className: `tag ${state[1]}` }, state[0]), h('p', { className: 'muted' }, where), h('b', {}, p.title),
  h('p', {}, ...(p.price_before ? [h('s', { className: 'muted' }, won(p.price_before)), ' '] : []), won(p.price)), h('p', { className: 'muted' }, `${p.starts_on} ~ ${p.ends_on}`),
  p.target ? h('p', {}, `받는 사람: ${p.target}`) : null, p.includes ? h('p', {}, `들어 있는 것: ${p.includes}`) : null, p.body ? h('p', {}, p.body) : null, p.review_no ? h('p', { className: 'muted' }, `심의 ${p.review_no}`) : null, p.reason ? h('p', { className: 'why' }, `고칠 것: ${p.reason}`) : null, ...more));
const act = (label, run, plain) => h('button', { type: 'button', className: plain ? 'plain' : '', onclick: async (ev) => { ev.target.disabled = true; say(); try { await run(); } catch (e) { say(why(e)); } ev.target.disabled = false; } }, label);

async function showList(note) {
  const [list, wait, asked] = await Promise.all([api('GET', '/clinics'), api('GET', '/promos'), api('GET', '/inquiries')]);
  const answer = (p, body, done) => async () => {
    try { await api('POST', `/promos/${p.id}/decide`, { ...body(), edited: p.edited_at }); } catch (e) { if (e.message === 'stop') return; if (e.message !== 'promo_changed') throw e; return showList(why(e)); }
    await showList(done);
  };
  const clinics = [
    pushBox(true),
    ...(wait.length ? [h('h2', {}, `확인할 홍보물 ${wait.length}개`), h('p', { className: 'muted' }, '올리기 전에 볼 것: 실제 병원 가격과 기간인지, 결과를 과장하거나 다른 병원과 비교하지 않는지, 환자 후기나 연예인 사진이 없는지. 전후 사진은 같은 사람을 같은 조건으로 찍었고, 날짜와 부작용을 적었고, 본인이 동의한 것이어야 해요.')] : []),
    ...wait.map((p) => promoCard(p, `${p.placements.clinics.name} · ${NAMES[p.placements.treatment_id] ?? ''}`, promoState(p), h('div', { className: 'row' }, act('앱에 올리기', answer(p, () => ({ ok: true }), '올렸어요. 기간 안이고 충전금이 있으면 앱에 보여요.')),
      act('돌려보내기', answer(p, () => { const reason = prompt('병원에 알려 줄 고칠 점을 적어 주세요.')?.trim(); if (!reason) throw new Error('stop'); return { ok: false, reason }; }, '돌려보냈어요.'), true)))),
    h('h2', {}, `병원 ${list.length || ''}`), ...lines(list.map((c) => line(c.name, `${c.area} · ${c.consult_fee === null ? '예약 안 받음' : `상담비 ${c.consult_fee ? won(c.consult_fee) : '무료'}`}`, won(c.balance), c.active ? '앱에 보임' : '숨김', () => { say(); tab = '클릭·충전'; showClinic(c.id).catch((e) => say(why(e))); }))),
    fold('새 병원 등록', !list.length, form('등록하기', clinicFields(), async (v) => { const c = await api('POST', '/clinics', clinicBody(v)); tab = '클릭·충전'; await showClinic(c.id); say('등록했어요. 이제 시술과 클릭 가격을 넣고 충전하세요.'); })),
    fold('알림', false, pushBox()), fold('내 비밀번호 바꾸기', false, wordForm())];
  view.replaceChildren(...tabs([['병원', clinics, wait.length], ['문의', askNodes(asked), asked.filter((x) => !x.answer).length], ['화장품', cosmeticNodes], ['통계', statNodes], ['사이트 정보', aboutNodes]]));
  say(note);
}

const BOOKED = { asked: ['답을 기다려요', 'wait'], confirmed: ['확정', 'on'], declined: ['받지 못함', ''], cancelled: ['이용자가 취소', ''] };
/** 병원이 보는 예약. 운영자에게는 이름과 전화번호가 오지 않는다. */
function bookingCards(all, reload) {
  const when = (b) => `${b.day}${b.at}`, open = all.filter((b) => ['asked', 'confirmed'].includes(b.status) && b.day >= today()).sort((x, y) => (x.status === y.status ? when(x).localeCompare(when(y)) : x.status === 'asked' ? -1 : 1)), past = all.filter((b) => !open.includes(b));
  const about = (b) => [`${dayOf(b.day)} ${b.at.slice(0, 5)}`, NAMES[b.treatment_id] ?? b.treatment_id, b.fee ? `상담비 ${won(b.fee)}` : '무료 상담'].join(' · ');
  const send = (b, body, done) => async () => { try { await api('POST', `/bookings/${b.id}`, body); } catch (e) { if (e.message !== 'booking_closed') throw e; return reload(why(e)); } await reload(done); };
  const card = (b) => h('div', { className: 'card' }, h('span', { className: `tag ${BOOKED[b.status][1]}` }, BOOKED[b.status][0]), h('p', {}, about(b)),
    me.owner ? null : h('p', {}, h('b', {}, b.name ?? '정보를 지웠어요'), ' ', b.phone ? h('a', { href: `tel:${b.phone}`, style: 'color:var(--brand)' }, b.phone.replace(/^(\d{3})(\d{3,4})(\d{4})$/, '$1-$2-$3')) : ''),
    ...(me.owner || !open.includes(b) ? [] : [
      h('div', { className: 'row' }, b.status === 'asked' ? act('확정하기', send(b, { status: 'confirmed', day: b.day, at: b.at.slice(0, 5) }, '확정했어요. 앱의 내 예약에도 보여요.')) : null,
        act(b.status === 'asked' ? '받지 못해요' : '병원 사정으로 취소', async () => { if (confirm('되돌릴 수 없어요. 계속할까요?')) await send(b, { status: 'declined' }, '손님의 내 예약에 표시했어요. 전화로도 알려 주세요.')(); }, true)),
      fold(b.status === 'asked' ? '시간을 바꿔서 확정' : '시간 바꾸기', false, form('이 시간으로 확정', [field('day', '날짜', { type: 'date', value: b.day, min: today(), required: true }), field('at', '시간', { type: 'time', value: b.at.slice(0, 5), required: true })], (v) => send(b, { status: 'confirmed', ...v }, '시간을 바꿨어요. 손님에게 전화로도 알려 주세요.')())),
    ]));
  return [open.length ? open.map(card) : h('p', { className: 'muted' }, '다가오는 예약이 없어요.'), past.length ? fold(`지난 예약과 취소 ${past.length}`, false, past.map(card)) : null];
}

async function showClinic(id) {
  const { clinic: c, placements, promos, bookings, days, topups } = await api('GET', `/clinics/${id}`);
  const paid = placements.reduce((s, p) => s + p.paid, 0), clicks = placements.reduce((s, p) => s + p.clicks, 0), spent = placements.reduce((s, p) => s + p.spent, 0);
  const box = (label, value) => h('div', {}, h('small', {}, label), h('b', {}, value));
  const reload = async (t) => { await showClinic(id); say(t); };
  const promo = (p) => {
    const edit = h('div', {});
    return promoCard(p, `${NAMES[p.treatment_id] ?? p.treatment_id} · 30일 클릭 ${p.clicks.toLocaleString('ko-KR')}`, promoState(p, c), h('div', { className: 'row' },
      act('고치기', () => { edit.replaceChildren(edit.firstChild ? '' : promoForm(placements, p, async (v) => { await api('PATCH', `/promos/${p.id}`, v); await reload('고쳤어요. 운영자가 확인하면 다시 앱에 나와요.'); })); }, true),
      ['live', 'review'].includes(p.status) ? act('내리기', async () => { if (!confirm('앱에서 내릴까요? 다시 올리려면 확인을 받아야 해요.')) return; await api('POST', `/promos/${p.id}/off`); await reload('내렸어요.'); }, true) : null), edit);
  };
  const state = (p) => (!p.active || !c.active ? '숨김' : c.balance < p.click_price ? '잔액 부족' : '앱에 보임');
  view.replaceChildren(...[
    me.owner ? h('button', { className: 'link', onclick: () => { say(); showList().catch((e) => say(why(e))); } }, '‹ 전체 병원') : null,
    h('h2', { className: 'big' }, c.name), h('p', { className: 'muted' }, `남은 충전금 ${won(c.balance)} · ${c.active ? '앱에 보임' : '앱에서 숨김'}`),
    ...tabs([
      ['예약', [
        me.owner ? null : pushBox(true), h('p', { className: 'muted' }, c.consult_fee === null ? (me.owner ? '설정에서 상담비를 넣으면 앱에 예약 버튼이 나와요.' : '지금은 앱으로 예약을 받지 않아요. 받으려면 상담비를 정해 운영자에게 알려 주세요.') : me.owner ? '이름과 전화번호는 병원 로그인에서만 보여요.' : `상담비 ${c.consult_fee ? `${won(c.consult_fee)}은 병원이 직접 받아요` : '무료'}. 이름과 전화번호는 상담 예약에만 쓰고, 방문일 30일 뒤 여기서 지워져요.`),
        ...bookingCards(bookings, reload).flat(), h('p', {}, act('새로 고침', () => reload(), true)),
      ], bookings.filter((b) => b.status === 'asked' && b.day >= today()).length],
      ['홍보물', [
        h('p', { className: 'muted' }, '운영자가 확인하면 앱에 나와요. 보장, 최고, 후기, 선착순 같은 말과 연예인은 쓸 수 없어요. 홍보물을 누르면 그 시술의 클릭 가격이 차감돼요.'), ...promos.map(promo),
        placements.length ? fold('새 홍보물 올리기', !promos.length, promoForm(placements, null, async (v) => { await api('POST', `/clinics/${id}/promos`, v); await reload('올렸어요. 운영자가 확인하면 앱에 나와요.'); })) : h('p', { className: 'muted' }, '먼저 운영자가 시술과 클릭 가격을 넣어야 해요.'),
      ]],
      ['클릭·충전', [
        h('div', { className: 'sums' }, box('남은 충전금', won(c.balance)), box('30일 클릭', clicks.toLocaleString('ko-KR')), box('차감된 클릭', paid.toLocaleString('ko-KR')), box('30일 사용', won(spent))),
        h('p', { className: 'muted' }, '같은 사람이 24시간 안에 다시 누르거나 잔액이 모자라면 차감하지 않아요. 예약, 상담비, 수술에 따른 수수료는 없어요.'),
        me.owner ? fold('충전하기', !topups.length && placements.length > 0, form('충전하기', [field('amount', '금액(원)', { type: 'number', min: 1, step: 1, required: true }), field('paymentRef', '입금 번호(중복 충전 방지)', { required: true, maxLength: 100 })], async (v) => { if (!confirm(`${c.name}에 ${won(v.amount)}을 충전할까요?`)) return; await api('POST', `/clinics/${id}/topups`, v); await reload('충전했어요.'); })) : null,
        me.owner ? fold('시술 넣기·고치기', !placements.length, form('저장하기', [h('label', {}, '시술', h('select', { name: 'treatment' }, me.treatments.map((x) => h('option', { value: x }, NAMES[x] ?? x)))), field('clickPrice', '클릭 1회 가격(원)', { type: 'number', min: 1, step: 1, required: true }), field('priceFrom', '병원이 알려 준 시술 가격(만원, 선택)', { type: 'number', min: 1, step: 1 }), check('active', '앱에 보이기', true)], async (v) => { await api('POST', `/clinics/${id}/placements`, v); await reload('저장했어요.'); })) : null,
        h('h2', {}, '시술별 30일'), ...lines(placements.map((p) => line(NAMES[p.treatment_id] ?? p.treatment_id, `클릭 1회 ${won(p.click_price)} · ${p.price_from ? `${p.price_from}만원부터` : '가격은 상담 후'} · ${state(p)}`, won(p.spent), `클릭 ${p.clicks} · 차감 ${p.paid}`))),
        h('h2', {}, '날짜별'), ...lines(days.map((d) => line(dayOf(d.day), `클릭 ${d.clicks} · 차감 ${d.paid}`, won(d.spent)))),
        h('h2', {}, '충전 내역'), ...lines(topups.map((t) => line(won(t.amount), `입금 번호 ${t.payment_ref}`, null, new Date(t.created_at).toLocaleDateString('ko-KR')))),
      ]],
      ['설정', me.owner ? [
        h('h2', {}, '병원 정보'), form('저장하기', clinicFields(c), async (v) => { await api('PATCH', `/clinics/${id}`, clinicBody(v)); await reload('저장했어요.'); }),
        fold('병원 로그인 만들기', false, form('만들기', [field('email', '병원 이메일', { type: 'email', required: true, autocomplete: 'off' }), field('password', '첫 비밀번호(10자 이상)', { type: 'password', minLength: 10, required: true, autocomplete: 'new-password' })], async (v) => { await api('POST', `/clinics/${id}/login`, v); await reload('만들었어요. 병원에 이메일과 비밀번호를 따로 알려 주고 바꾸게 하세요.'); })),
      ] : [h('h2', {}, '알림'), pushBox(), h('h2', {}, '내 비밀번호 바꾸기'), wordForm()]],
    ]),
  ].filter(Boolean));
  scrollTo(0, 0);
}
async function start() {
  try {
    me = await api('GET', '/me');
    top_.replaceChildren(h('button', { className: 'link', onclick: logout }, '로그아웃'));
    await (me.owner ? showList() : showClinic(me.clinic));
  } catch (e) {
    if (e.message === 'login') return showLogin();
    top_.replaceChildren(h('button', { className: 'link', onclick: logout }, '로그아웃'));
    view.replaceChildren(h('p', {}, act('다시 열기', start, true)));
    say(why(e));
  }
}
async function open() {
  const back = new URLSearchParams(location.search), verifier = sessionStorage.getItem('v');
  if (back.has('code') || back.has('error')) {
    history.replaceState(null, '', './');
    sessionStorage.removeItem('v');
    try { await enter({ code: back.get('code'), verifier }); } catch (e) { showLogin(); return say(['login', 'bad_request'].includes(e.message) ? 'Google 로그인을 마치지 못했어요. 다시 눌러 주세요.' : why(e)); }
  }
  return session ? start() : showLogin();
}
// 화장품, 문의, 통계, 알림 파일까지 다 읽은 뒤에 연다.
addEventListener('DOMContentLoaded', () => { if (window.LEAVING) return; if (url) open(); else say('admin/config.example.js를 config.js로 복사하고 주소를 채워 주세요.'); });
