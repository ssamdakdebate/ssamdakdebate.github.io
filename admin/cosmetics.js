/** 화장 입혀보기에 나오는 화장품과 머리색 바꿔 보기에 나오는 염색약. 앱의 src/content/cosmetics.ts와 같은 차례다. */
const PLACES = { lip: '입술', cheek: '볼', eye: '눈', brow: '눈썹', skin: '피부', hair: '머리(염색약)' };

/** 쿠팡 파트너스에서 만든 링크. 함께 복사된 글이나 태그 속에서도 찾는다. 그냥 쿠팡 주소로는 팔려도 수수료가 없다. */
const PARTNER = /https:\/\/(link\.coupang\.com|coupa\.ng)\/[^\s"'<>]+/, isPartner = (link) => link?.match(PARTNER)?.index === 0;
const nameOf = (c) => `${c.brand} ${c.name}`;

/** 제품마다 쿠팡 파트너스 링크를 한 번에 붙여 넣는 칸. 비워 둔 제품은 그대로 둔다. */
function partnerForm(all, done) {
  const copy = (c) => h('button', { type: 'button', className: 'plain', 'aria-label': `${nameOf(c)} 이름 복사`, onclick: async (ev) => {
    const button = ev.currentTarget;
    try { await navigator.clipboard.writeText(nameOf(c)); } catch { return say('복사하지 못했어요. 제품 이름을 직접 적어 주세요.'); }
    button.textContent = '복사했어요'; setTimeout(() => { button.textContent = '이름 복사'; }, 1500);
  } }, '이름 복사');
  const box = form('저장하기', all.map((c) => h('div', { className: 'pair' }, field(c.id, nameOf(c), { value: isPartner(c.url) ? c.url : '', placeholder: 'https://link.coupang.com/', inputMode: 'url', autocomplete: 'off' }), copy(c))), async (v) => {
    const next = all.flatMap((c) => { const typed = v[c.id].trim(), link = typed.match(PARTNER)?.[0]; return typed && link !== c.url ? [{ c, link }] : []; });
    const stop = (c, text) => { say(`${nameOf(c)}: ${text}`); box.elements[c.id].focus(); };
    const wrong = next.find((x) => !x.link), linkOf = (c) => next.find((x) => x.c === c)?.link ?? c.url;
    if (wrong) return stop(wrong.c, WHY.plain_coupang);
    const same = next.find((x) => all.some((c) => c !== x.c && linkOf(c) === x.link));
    if (same) return stop(same.c, '다른 제품에도 같은 링크가 있어요. 제품마다 링크를 따로 만들어 주세요.');
    if (!next.length) return say('새로 붙여 넣은 링크가 없어요.');
    // 중간에 끊겨도 저장된 것은 남고, 다시 누르면 나머지만 보낸다.
    for (const { c, link } of next) { await api('PATCH', `/cosmetics/${c.id}`, { ...c, checked: c.checked_on, url: link, ad: true }); c.url = link; }
    await done(`${next.length}개를 쿠팡 링크로 바꿨어요. 앱을 새로 열면 바뀌어 있어요.`);
  });
  return box;
}

/** 색 한 줄: 색 고르기와 이름. 맨 위의 색을 앱에서 처음에 바른다. */
function shadeRows(shades) {
  const list = h('div', {});
  const add = ({ name, color }) => {
    const row = h('div', { className: 'shade' }, h('input', { type: 'color', value: color, 'aria-label': '색' }), h('input', { type: 'text', value: name, required: true, maxLength: 30, placeholder: '색 이름', 'aria-label': '색 이름' }), h('button', { type: 'button', className: 'link', onclick: () => row.remove() }, '빼기'));
    list.append(row);
  };
  shades.forEach(add);
  const node = h('fieldset', {}, h('legend', {}, '색. 화장품은 맨 위의 색을 처음에 발라요'), list, h('button', { type: 'button', className: 'plain', onclick: () => add({ name: '', color: '#d15b53' }) }, '색 더하기'));
  return { node, read: () => [...list.children].map((row) => ({ color: row.children[0].value, name: row.children[1].value })) };
}

/** c가 있으면 고치기, 없으면 새로 넣기 */
function cosmeticForm(c, send) {
  const shades = shadeRows(c?.shades ?? [{ name: '', color: '#d15b53' }]);
  return form(c ? '저장하기' : '넣기', [
    h('label', {}, '바르는 곳', h('select', { name: 'kind', required: true }, Object.entries(PLACES).map(([value, label]) => h('option', { value, selected: value === c?.kind }, label)))),
    field('brand', '상표', { value: c?.brand ?? '', required: true, maxLength: 30 }), field('name', '제품 이름', { value: c?.name ?? '', required: true, maxLength: 60 }),
    field('price', '정가(원)', { type: 'number', min: 1, step: 1, value: c?.price ?? '', required: true }), field('checked', '값을 확인한 날', { type: 'date', value: c?.checked_on ?? today(), max: today(), required: true }),
    field('url', '구매 링크', { value: c?.url ?? '', placeholder: 'https://', maxLength: 300, oninput: ({ target }) => { if (isPartner(target.value.trim())) target.form.elements.ad.checked = true; } }), field('source', '값을 확인한 공식 주소(앱에 안 보임)', { value: c?.source ?? '', placeholder: 'https://', maxLength: 300 }), field('sort', '보이는 차례(작은 숫자부터)', { type: 'number', min: 0, max: 9999, step: 1, value: c?.sort ?? 100, required: true }),
    shades.node, check('gloss', '윤기가 도는 제품', c?.gloss ?? false), check('ad', '광고나 제휴 링크(앱에 ‘광고’라고 보여요)', c?.ad ?? false), check('active', '앱에 보이기', c?.active ?? true),
  ], (v) => {
    if (/^https?:\/\/([a-z]+\.)?coupang\.com(\/|$)/.test(v.url.trim()) && !isPartner(v.url.trim())) throw new Error('plain_coupang');
    return send({ ...v, ad: v.ad || isPartner(v.url.trim()), shades: shades.read() });
  });
}

async function cosmeticNodes() {
  const all = await api('GET', '/cosmetics');
  const saved = (done) => { tab = '화장품'; return showList(done); };
  const edit = (c) => {
    view.replaceChildren(h('button', { className: 'link', onclick: () => saved().catch((e) => say(why(e))) }, '‹ 화장품 목록'), h('h2', { className: 'big' }, nameOf(c)), h('p', { className: 'muted' }, `구매 버튼을 ${c.opens.toLocaleString('ko-KR')}번 눌렀어요. 값을 고치면 확인한 날도 함께 바꿔 주세요.`),
      cosmeticForm(c, async (v) => { await api('PATCH', `/cosmetics/${c.id}`, v); await saved('저장했어요. 앱을 새로 열면 바뀌어 있어요.'); }));
    scrollTo(0, 0);
  };
  const row = (c) => {
    const node = line(nameOf(c), `${c.checked_on} 확인${isPartner(c.url) ? ' · 쿠팡 링크' : c.ad ? ' · 광고' : ''}${c.url ? '' : ' · 구매 링크 없음'}`, won(c.price), c.active ? `구매 버튼 ${c.opens.toLocaleString('ko-KR')}번` : '숨김', () => { say(); edit(c); });
    node.firstChild.append(h('span', { className: 'dots' }, c.shades.map((s) => h('i', { title: s.name, style: `background:${s.color}` }))));
    return node;
  };
  return [
    h('p', { className: 'muted' }, '화장품은 화장 입혀보기에 나오고, 바르는 곳마다 맨 앞의 제품을 처음에 발라요. 염색약은 머리색 바꿔 보기에 나오고, 고른 색과 가장 비슷한 색을 앱이 찾아 줘요. 가격은 공식 판매처의 정가를 적어 주세요.'),
    all.length ? fold(`쿠팡 파트너스 링크 넣기 (${all.length}개 중 ${all.filter((c) => isPartner(c.url)).length}개)`, false,
      h('ol', { className: 'muted' },
        h('li', {}, h('a', { href: 'https://partners.coupang.com', target: '_blank', rel: 'noreferrer' }, '쿠팡 파트너스'), `에 가입하고 웹사이트 주소 3개를 적어요: ${location.origin} , ${location.origin}/makeup , ${location.origin}/dye`),
        h('li', {}, '‘링크 생성 > 상품 링크’에서 제품을 찾아 주소를 만들고 아래에 붙여 넣어요. 비워 둔 제품은 그대로예요.'),
        h('li', {}, '저장하면 앱에 수수료 문구가 저절로 나와요. 앱의 ‘쓴 화장품’ 화면을 캡처해 쿠팡의 ‘내정보’에 등록해요.')),
      partnerForm(all, saved)) : null,
    ...Object.entries(PLACES).flatMap(([kind, label]) => [h('h2', {}, label), ...lines(all.filter((c) => c.kind === kind).map(row))]),
    fold('새 화장품이나 염색약 넣기', !all.length, cosmeticForm(null, async (v) => { await api('POST', '/cosmetics', v); await saved('넣었어요. 앱을 새로 열면 보여요.'); })),
  ];
}
