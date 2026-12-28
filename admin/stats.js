/** 운영자가 보는 숫자. 고른 것 하나를 날짜별 막대로, 나머지는 기간의 합으로 보여 준다. */
const count = (unit) => (n) => `${n.toLocaleString('ko-KR')}${unit}`;
const usd = (n) => `$${n.toLocaleString('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const METRICS = [
  ['visits', '앱을 연 사람', count('명')], ['shared', '공유로 온 사람', count('명')], ['people', '새 이용자', count('명')], ['joins', '로그인 가입', count('명')], ['welcome', '소개 화면을 본 사람', count('명')], ['photos', '사진 분석', count('번')], ['bookings', '상담 예약', count('건')],
  ['clicks', '병원 클릭', count('번')], ['income', '광고 수입', won], ['cost', '예상 AI 비용', usd], ['shop', '화장품 구매 버튼', count('번')],
];
/** 고른 숫자와 기간. 다른 탭에 다녀와도 그대로 둔다. */
let metric = 'visits', span = 30;

/** 축에 적는 깔끔한 눈금. 0부터 가장 큰 값을 덮을 때까지 */
function ticks(max, whole) {
  let step = 10 ** Math.floor(Math.log10(max / 2));
  step *= [1, 2, 5, 10].find((k) => max / (step * k) <= 3);
  if (whole) step = Math.max(1, Math.round(step));
  const all = [0];
  while (all.at(-1) < max - 1e-9) all.push(all.at(-1) + step);
  return all;
}
const short = (day) => `${Number(day.slice(5, 7))}/${Number(day.slice(8))}`;

async function statNodes() {
  const { from, days, picture, rows } = await api('GET', '/stats');
  const list = Array.from({ length: days }, (_, i) => ({ day: new Date(Date.parse(from) + i * 86_400_000).toISOString().slice(0, 10) })), at = Object.fromEntries(list.map((d) => [d.day, d]));
  for (const { day, what, n } of rows) if (at[day]) at[day][what] = n;
  for (const d of list) d.cost = (d.images ?? 0) * picture;
  const root = h('div', {});

  /** 하루에 막대 하나. 누르거나 가리키거나 화살표로 옮기면 그날의 값을 위에 적는다. */
  function plot(shown, [key, name, text]) {
    const values = shown.map((d) => d[key] ?? 0), max = Math.max(...values);
    const read = h('p', { className: 'read', 'aria-live': 'polite' });
    const cols = values.map((v) => h('div', { className: 'col' }, v ? h('i', { style: `height:${(v / ticks(max || 1, key !== 'cost').at(-1)) * 100}%` }) : null));
    let now;
    const see = (i) => {
      cols[now]?.classList.remove('on');
      now = Math.min(shown.length - 1, Math.max(0, i));
      cols[now].classList.add('on');
      read.replaceChildren(h('b', {}, text(values[now])), ` ${shown[now].day === today() ? '오늘' : dayOf(shown[now].day)}`);
    };
    see(shown.length - 1);
    if (!max) return [read, h('p', { className: 'muted none' }, '이 기간에는 아직 없어요')];
    const marks = ticks(max, key !== 'cost'), top = marks.at(-1), label = (v) => (key === 'cost' ? `$${Number(v.toFixed(2))}` : v.toLocaleString('ko-KR'));
    const seen = (ev) => { const box = bars.getBoundingClientRect(); see(Math.floor(((ev.clientX - box.left) / box.width) * shown.length)); };
    const bars = h('div', {
      className: 'bars', tabIndex: 0, role: 'group', 'aria-label': `${name} 날짜별 막대. 왼쪽과 오른쪽 화살표로 날짜를 옮겨요.`, onpointermove: seen, onpointerdown: seen,
      onkeydown: (ev) => { const go = { ArrowLeft: -1, ArrowRight: 1 }[ev.key]; if (go) { ev.preventDefault(); see(now + go); } },
    }, cols);
    // 오늘부터 거꾸로 한 주마다 날짜를 적는다.
    const dates = shown.map((d, i) => [d.day, i]).filter(([, i]) => (shown.length - 1 - i) % (shown.length > 7 ? 7 : 1) === 0);
    return [read, h('div', { className: 'plot' },
      h('div', { className: 'axis', style: `width:${Math.max(...marks.map((v) => label(v).length))}ch` }, marks.map((v) => h('span', { style: `bottom:${(v / top) * 100}%` }, label(v)))),
      h('div', { className: 'area' }, marks.map((v) => h('hr', { style: `bottom:${(v / top) * 100}%` })), bars),
      h('div', { className: 'dates' }, dates.map(([day, i]) => h('span', { style: `left:${((i + 0.5) / shown.length) * 100}%` }, day === today() ? '오늘' : short(day)))))];
  }

  function draw() {
    const shown = list.slice(-span), sum = (key) => shown.reduce((s, d) => s + (d[key] ?? 0), 0), picked = METRICS.find((m) => m[0] === metric);
    const choose = (on, label, pick) => h('button', { type: 'button', 'aria-pressed': on, onclick: () => { pick(); draw(); } }, label);
    root.replaceChildren(
      h('div', { className: 'seg', role: 'group', 'aria-label': '기간' }, [7, 30].map((n) => choose(span === n, `${n}일`, () => { span = n; }))),
      h('p', { className: 'muted lead' }, picked[1]), h('p', { className: 'hero' }, picked[2](sum(metric))), ...plot(shown, picked),
      h('div', { className: 'sums pick', role: 'group', 'aria-label': '볼 숫자' }, METRICS.map(([key, name, text]) => choose(key === metric, h('span', {}, h('small', {}, name), h('b', {}, text(sum(key))), h('small', {}, `오늘 ${text(list.at(-1)[key] ?? 0)}`)), () => { metric = key; }))),
      fold('날짜별 표', false, h('div', { className: 'wide' }, h('table', {}, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, '날짜'), METRICS.map((m) => h('th', { scope: 'col' }, m[1])))),
        h('tbody', {}, [...shown].reverse().map((d) => h('tr', {}, h('th', { scope: 'row' }, d.day === today() ? '오늘' : dayOf(d.day).slice(5)), METRICS.map(([key, , text]) => h('td', {}, text(d[key] ?? 0))))))))),
      h('p', { className: 'muted' }, `앱을 연 사람은 하루에 한 번씩 세요. 새 이용자는 처음으로 사진을 맡긴 사람이에요. 누구인지는 남기지 않아요. AI 비용은 그린 사진 수에 한 장 $${picture}를 곱한 어림값이고, 실제 요금은 AI 회사의 청구서와 다를 수 있어요.`),
    );
  }
  draw();
  return [root];
}
