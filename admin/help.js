/** 문의에 답하고, 공지와 운영하는 곳의 정보를 넣는다. 운영자만 본다. */
const KINDS = { use: '쓰는 방법', pay: '결제·환불', privacy: '개인정보', clinic: '병원 광고' };

function askCard(x) {
  const clinic = x.kind === 'clinic', mail = x.contact.includes('@');
  const write = form(x.answer ? '고치기' : clinic ? '답했다고 적기' : '답 보내기', [
    h('label', { style: 'flex:1 1 100%' }, clinic ? '답한 내용(여기에만 남아요)' : '답', h('textarea', { name: 'answer', rows: 4, maxLength: 2000, required: true, value: x.answer ?? '' })),
  ], async (v) => { await api('PATCH', `/inquiries/${x.id}`, v); await showList(clinic ? '답했다고 적었어요.' : '답을 보냈어요. 앱의 고객센터에 보여요.'); });
  return h('div', { className: 'card' },
    h('span', { className: `tag ${x.answer ? '' : 'wait'}` }, x.answer ? '답함' : '답을 기다려요'),
    h('p', { className: 'muted' }, `${KINDS[x.kind]} · ${new Date(x.created_at).toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })}`),
    h('p', { className: 'said' }, x.body),
    clinic ? h('p', {}, h('a', { href: mail ? `mailto:${x.contact}` : `tel:${x.contact.replace(/[^0-9]/g, '')}` }, x.contact), ' 여기로 답해 주세요.') : null,
    x.answer ? h('p', { className: 'said reply' }, x.answer) : null, x.answer ? fold('답 고치기', false, write) : write);
}
const askNodes = (all) => {
  const [open, done] = [all.filter((x) => !x.answer), all.filter((x) => x.answer)];
  return [
    h('p', { className: 'muted' }, '개인정보 문의는 10일 안에 답해야 해요. 답에 다른 사람의 정보나 수술 권유는 적지 마세요.'),
    ...(open.length ? open.map(askCard) : [h('p', { className: 'muted' }, '답할 문의가 없어요.')]),
    done.length ? fold(`답한 문의 ${done.length}`, false, done.map(askCard)) : null,
  ];
};

async function aboutNodes() {
  const a = await api('GET', '/about');
  const put = (name, label, more) => field(name, label, { value: a[name] ?? '', ...more });
  return [
    form('저장하기', [
      h('label', { style: 'flex:1 1 100%' }, '공지. 앱의 홈과 소개 화면 맨 위에 보여요. 알릴 것이 없으면 비워 두세요.', h('textarea', { name: 'notice', rows: 2, maxLength: 200, value: a.notice ?? '' })),
      h('p', { className: 'muted', style: 'flex:1 1 100%' }, '아래에 적은 것만 소개 화면, 내 정보, 약관 아래에 보여요. 물건이나 이용권을 팔기 시작하면 법에 따라 모두 적어야 해요. 사업자등록을 하기 전에는 비워 두세요.'),
      put('company', '상호', { maxLength: 60 }), put('owner', '대표자 이름', { maxLength: 40 }), put('reg', '사업자등록번호', { maxLength: 12, placeholder: '000-00-00000' }), put('mailOrder', '통신판매업 신고 번호와 신고한 곳', { maxLength: 60 }),
      put('address', '사업장 주소', { maxLength: 150 }), put('phone', '전화번호', { maxLength: 20, inputMode: 'tel' }), put('email', '이메일', { type: 'email', maxLength: 100 }), put('privacy', '개인정보 보호책임자', { maxLength: 40 }),
    ], async (v) => { await api('POST', '/about', v); await showList('저장했어요. 앱과 소개 화면을 새로 열면 보여요.'); }),
  ];
}
