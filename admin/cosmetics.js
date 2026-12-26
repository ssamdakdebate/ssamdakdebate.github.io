/** 화장 입혀보기에 나오는 화장품. 앱의 src/content/cosmetics.ts와 같은 차례다. */
const PLACES = { lip: '입술', cheek: '볼', eye: '눈', brow: '눈썹', skin: '피부' };

/** 색 한 줄: 색 고르기와 이름. 맨 위의 색을 앱에서 처음에 바른다. */
function shadeRows(shades) {
  const list = h('div', {});
  const add = ({ name, color }) => {
    const row = h('div', { className: 'shade' }, h('input', { type: 'color', value: color, 'aria-label': '색' }), h('input', { type: 'text', value: name, required: true, maxLength: 30, placeholder: '색 이름', 'aria-label': '색 이름' }), h('button', { type: 'button', className: 'link', onclick: () => row.remove() }, '빼기'));
    list.append(row);
  };
  shades.forEach(add);
  const node = h('fieldset', {}, h('legend', {}, '색. 맨 위의 색을 처음에 발라요'), list, h('button', { type: 'button', className: 'plain', onclick: () => add({ name: '', color: '#d15b53' }) }, '색 더하기'));
  return { node, read: () => [...list.children].map((row) => ({ color: row.children[0].value, name: row.children[1].value })) };
}

/** c가 있으면 고치기, 없으면 새로 넣기 */
function cosmeticForm(c, send) {
  const shades = shadeRows(c?.shades ?? [{ name: '', color: '#d15b53' }]);
  return form(c ? '저장하기' : '넣기', [
    h('label', {}, '바르는 곳', h('select', { name: 'kind', required: true }, Object.entries(PLACES).map(([value, label]) => h('option', { value, selected: value === c?.kind }, label)))),
    field('brand', '상표', { value: c?.brand ?? '', required: true, maxLength: 30 }), field('name', '제품 이름', { value: c?.name ?? '', required: true, maxLength: 60 }),
    field('price', '정가(원)', { type: 'number', min: 1, step: 1, value: c?.price ?? '', required: true }), field('checked', '값을 확인한 날', { type: 'date', value: c?.checked_on ?? today(), max: today(), required: true }),
    field('url', '구매 링크', { value: c?.url ?? '', placeholder: 'https://', maxLength: 300 }), field('source', '값을 확인한 공식 주소(앱에 안 보임)', { value: c?.source ?? '', placeholder: 'https://', maxLength: 300 }), field('sort', '보이는 차례(작은 숫자부터)', { type: 'number', min: 0, max: 9999, step: 1, value: c?.sort ?? 100, required: true }),
    shades.node, check('gloss', '윤기가 도는 제품', c?.gloss ?? false), check('ad', '광고나 제휴 링크(앱에 ‘광고’라고 보여요)', c?.ad ?? false), check('active', '앱에 보이기', c?.active ?? true),
  ], (v) => send({ ...v, shades: shades.read() }));
}

async function cosmeticNodes() {
  const all = await api('GET', '/cosmetics');
  const saved = (done) => { tab = '화장품'; return showList(done); };
  const edit = (c) => {
    view.replaceChildren(h('button', { className: 'link', onclick: () => saved().catch((e) => say(why(e))) }, '‹ 화장품 목록'), h('h2', { className: 'big' }, `${c.brand} ${c.name}`), h('p', { className: 'muted' }, `구매 버튼을 ${c.opens.toLocaleString('ko-KR')}번 눌렀어요. 값을 고치면 확인한 날도 함께 바꿔 주세요.`),
      cosmeticForm(c, async (v) => { await api('PATCH', `/cosmetics/${c.id}`, v); await saved('저장했어요. 앱을 새로 열면 바뀌어 있어요.'); }));
    scrollTo(0, 0);
  };
  const row = (c) => {
    const node = line(`${c.brand} ${c.name}`, `${c.checked_on} 확인${c.ad ? ' · 광고' : ''}${c.url ? '' : ' · 구매 링크 없음'}`, won(c.price), c.active ? `구매 버튼 ${c.opens.toLocaleString('ko-KR')}번` : '숨김', () => { say(); edit(c); });
    node.firstChild.append(h('span', { className: 'dots' }, c.shades.map((s) => h('i', { title: s.name, style: `background:${s.color}` }))));
    return node;
  };
  return [
    h('p', { className: 'muted' }, '화장 입혀보기에 나와요. 바르는 곳마다 맨 앞의 제품을 처음에 발라요. 가격은 공식 판매처의 정가를 적어 주세요.'),
    ...Object.entries(PLACES).flatMap(([kind, label]) => [h('h2', {}, label), ...lines(all.filter((c) => c.kind === kind).map(row))]),
    fold('새 화장품 넣기', !all.length, cosmeticForm(null, async (v) => { await api('POST', '/cosmetics', v); await saved('넣었어요. 앱을 새로 열면 보여요.'); })),
  ];
}
