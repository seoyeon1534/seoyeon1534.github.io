/* 한서연 포트폴리오 HOME — 인터렉션 (피그마 HOME 수정안 3의 빨간 메모 기준) */

// DI 레포를 공개하면 주소만 바꾸면 됨
const DI_REPO = 'https://github.com/seoyeon1534';

const PROJECT = {
  '넷플릭스': ['project-netflix.html', '넷플릭스 SQL · 나라별 콘텐츠 구조 분석'],
  '캠페인': ['project-campaign.html', '마케팅 캠페인 · 반응 이력으로 예산 배분 최적화'],
  '스타벅스': ['project-starbucks.html', '스타벅스 리워드 · 쿠폰 이익 누수 진단'],
  '궁·능': ['project-heritage.html', '궁·능 관람객 예측 기반 인력 배치 기준 설계'],
  '인텐픽': ['project-intentpick.html', '인텐픽 · 상담 기록으로 만든 은행 앱 메뉴 안내'],
  '빅콘': ['project-bigcontest.html', '빅콘테스트 · 폭염·호우 취약 상권 진단과 지원 방안'],
  '전체': ['project-intentpick.html', '여러 프로젝트에서 사용'],
};

/* ---------- 데이터: 이렇게 일합니다 ---------- */
const HOW = [
  { group: '01  문제를 정의할 때', video: '인텐픽 · 하려는 일 정의 규칙', items: [
    [1, '회사의 질문을 고객의 불편으로 번역합니다', '회사가 궁금한 질문에서 출발하되, 고객의 경험으로 바꿔 생각합니다. "신규 사용자의 재방문율을 높이려면?"을 "나는 어떤 경험을 한 뒤 서비스를 다시 찾는가?"로 바꿔 출발합니다.'],
    [2, '질문을 문장이 아니라 구조로 정의합니다', '누가, 어떤 상황에서, 어떤 행동을 하고, 무엇을 해야 하며, 결론적으로 회사에 어떤 의미인지로 나눠 씁니다. 질문이 흐릿하면 분석도 흐려집니다.'],
    [3, '시작 전에 선행 연구와 자료부터 찾습니다', '같은 문제를 먼저 다룬 연구와 사례를 조사해서, 이 주제에 쓸 수 있는 방법론을 고른 뒤 시작합니다.'] ] },
  { group: '02  분석을 설계할 때', video: '스타벅스 · 프로젝트 흐름도', items: [
    [4, '전체 파이프라인을 먼저 그립니다', '데이터 수집부터 결론까지 전체 흐름을 먼저 설계하고, 그 안에서 지금 할 일을 정합니다.'],
    [5, '직관이 정의된 기준에 따라 움직입니다', '검증할 가설, 확인해야 할 지표, 판단 기준, 가드레일을 미리 정합니다. 모든 기준에는 근거를 답니다.'],
    [6, '결과를 먼저 예측하고 다음 수를 세워 둡니다', '분석 결과를 보기 전에 예상과 후속 조치를 기록해 둡니다. 결과를 본 뒤 유리한 방향으로 해석하는 것을 막기 위해서입니다.'] ] },
  { group: '03  검증할 때', video: '인텐픽 · 판정 일치도와 새 표본 검증', items: [
    [7, '사람이 판정하고, 판정끼리도 맞춰 봅니다', '자동 판정 결과를 표본 추출해 사람이 직접 검토합니다. 여러 평가자가 같은 기준으로 판정하고, 평가자 간 일치도로 판정 기준이 믿을 만한지 점검합니다.'],
    [8, '불리한 결과도 그대로 남깁니다', '기대와 다른 결과, 유의하지 않은 차이, 한계를 숨기지 않고 적습니다. 분석의 목적은 원하는 결론을 만드는 것이 아니라, 현실을 정확하게 이해하고 더 나은 의사결정을 돕는 데 있습니다.'] ] },
  { group: '04  기록하고 공유할 때', video: '돌수제비 · N차 배포 기획서 양식', items: [
    [9, '모든 판단과 근거를 출처와 함께 기록합니다', '작업 로그에 날짜별로 기록하고, 판단마다 근거가 된 자료(교안, 논문 등)를 함께 적습니다. 수준에 상관없이 누구든 이어받을 수 있게 하기 위해서입니다.'],
    [10, '실패는 피벗 기록으로 남깁니다', '무엇 때문에 엎었는지, 어떻게·왜 고쳤는지, 어떤 판단을 했고 그 근거는 무엇이었는지까지 씁니다. 같은 실수를 반복하지 않고, 실패에서 얻은 것을 남깁니다.'],
    [11, '문서는 템플릿부터 만듭니다', '분석 리포트, 기획서, 질문지 계획은 템플릿을 먼저 만듭니다. 누가 써도 같은 형식으로 나오고 내용이 섞이지 않게 합니다.'] ] },
  { group: '05  AI와 일할 때', video: '돌수제비 · 분석 에이전트 규칙 (CLAUDE.md)', items: [
    [12, 'AI가 잘 일할 수 있는 환경을 설계합니다', '반복되는 분석은 에이전트로 자동화해 매번 같은 지시를 내리지 않습니다. 작업 규칙과 템플릿, 확정된 계획서, 프롬프트, 결과 검증 단계를 사전에 설계하고, 정해진 프로세스 안에서 AI가 작업하도록 합니다. 이를 통해 반복 업무의 일관성을 높이고, 사람은 결과 해석과 의사결정에 집중합니다.'] ] },
  { group: '06  실행하고 개선할 때', video: '돌수제비 · 1차 결과에 따른 2차 계획', items: [
    [13, '분석은 실행 결과까지 확인합니다', '분석 결과를 제시하는 데서 끝내지 않습니다. 실행 후 무엇으로 효과를 확인할지 지표와 기간까지 함께 제안하고, 예상과 다르면 원인을 다시 분석하는 구조를 설계합니다.'] ] },
];

/* ---------- 데이터: Skills ---------- */
// [분야, [[이름, 프로젝트 키, (표시 이름)], ...]]  · 실습 항목은 뺌 (2026-12-17)
const SKILLS = [
  ['SQL', [['MySQL', '넷플릭스'], ['JOIN · 집계', '넷플릭스'], ['정규화 테이블', '넷플릭스'], ['SUBSTRING_INDEX 분해', '넷플릭스'], ['CASE · 날짜 변환', '넷플릭스']]],
  ['통계', [['로지스틱 회귀', '캠페인', '캠페인 · 스타벅스'], ['카이제곱 검정', '스타벅스'], ['Mann-Whitney', '스타벅스']]],
  ['머신러닝', [['k-prototypes', '캠페인'], ['PCA', '캠페인']]],
  ['시계열', [['Chronos-2', '궁·능'], ['백테스트', '궁·능']]],
  ['텍스트 분석', [['문장 임베딩', '인텐픽'], ['BERTopic', '인텐픽'], ['kiwipiepy', '인텐픽'], ['UMAP · HDBSCAN', '인텐픽'], ['LLM 라벨링', '인텐픽'], ['일치도 (카파)', '인텐픽']]],
  ['정제 · 시각화', [['pandas', '전체'], ['matplotlib', '전체'], ['HTML/JS 대시보드', '스타벅스', '스타벅스 · 인텐픽']]],
  ['AI · 협업', [['Claude Code', '인텐픽', '인텐픽 외'], ['Git · GitHub', '전체'], ['Notion', '전체'], ['Colab', '전체']]],
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- 1. 메뉴 바: 위에서 아래로 내려오는 드롭다운 ---------- */
(() => {
  const header = $('#siteHeader'), mega = $('#mega');
  const items = $$('.nav-item'), panels = $$('.mega-panel');
  let closeTimer;
  const open = key => {
    clearTimeout(closeTimer);
    mega.classList.add('is-open'); mega.setAttribute('aria-hidden', 'false');
    items.forEach(b => b.setAttribute('aria-expanded', String(b.dataset.menu === key)));
    panels.forEach(p => p.classList.toggle('is-active', p.dataset.panel === key));
  };
  const close = () => {
    mega.classList.remove('is-open'); mega.setAttribute('aria-hidden', 'true');
    items.forEach(b => b.setAttribute('aria-expanded', 'false'));
    panels.forEach(p => p.classList.remove('is-active'));
  };
  const hoverable = matchMedia('(hover: hover)').matches;
  items.forEach(b => {
    if (hoverable) b.addEventListener('mouseenter', () => open(b.dataset.menu));
    b.addEventListener('click', () => {
      const k = b.dataset.menu;
      if (k === 'home') { close(); if (window.heroReset) window.heroReset(); else location.href = 'index.html'; return; }
      if (k === 'project') { location.href = 'project-intentpick.html'; return; }
      b.getAttribute('aria-expanded') === 'true' ? close() : open(k);
    });
    b.addEventListener('focus', () => open(b.dataset.menu));
  });
  header.addEventListener('mouseleave', close);
  // 메뉴 글자 · 목록 칸(Selected·Other 두 열 전체) 밖으로 나가면 바로 닫기 (2026-12-18)
  if (hoverable) document.addEventListener('mousemove', e => {
    if (!mega.classList.contains('is-open')) return;
    const nav = items[0] && items[0].getBoundingClientRect();
    if (nav && e.clientY <= nav.bottom + 24) return;            // 메뉴 줄 → 목록으로 내려가는 길
    // PROJECT 목록: 가로는 메뉴 판 전체, 세로는 마지막 줄 아래 32px까지 (좁은 화면에서 열이 세로로 쌓여도 안 닫힘)
    const cols = $('.mega-panel.is-active .mega-cols');
    if (cols && e.clientY < cols.getBoundingClientRect().bottom + 32) return;
    const near = $$('.mega-panel.is-active .mega-list').some(el => {
      const r = el.getBoundingClientRect(), pad = 24;
      return e.clientX > r.left - pad && e.clientX < r.right + pad && e.clientY > r.top - 48 && e.clientY < r.bottom + pad;
    });
    if (!near) close();
  });
  header.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  document.addEventListener('click', e => { if (!header.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  $$('.mega a').forEach(a => a.addEventListener('click', close));

  // 스크롤 방향에 따라 헤더 숨기기/보이기
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY, dy = y - lastY;
    header.classList.toggle('is-scrolled', y > 8);
    if (heroG) header.classList.toggle('at-hero', y < heroG.offsetHeight * .6);
    if (y < (heroG ? heroG.offsetHeight * 1.6 : 80)) header.classList.remove('is-hidden');   // 처음 두세 번 스크롤까지는 항상 보임
    else if (dy > 6 && !mega.classList.contains('is-open')) header.classList.add('is-hidden');
    else if (dy < -6) header.classList.remove('is-hidden');
    if (Math.abs(dy) > 6) lastY = y;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();

/* ---------- 2. 섹션 공통: 화면에 들어오면 순서대로 페이드업 ---------- */
(() => {
  $$('[data-reveal]').forEach(sec => $$('.rv', sec).forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 6) * 90}ms`; }));
  // 대표 카드: 처음 나타난 뒤에는 순서 지연(최대 0.54초)을 없애 마우스에 바로 반응 (2026-12-18)
  $$('.hp-card').forEach(c => c.addEventListener('transitionend', e => { if (e.propertyName === 'opacity') c.style.transitionDelay = '0s'; }));
  // 한 번만이 아니라 들어올 때마다 다시 페이드업 (화면에서 완전히 나가면 초기화)
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.intersectionRatio >= 0.12) e.target.classList.add('is-in');
    else if (!e.isIntersecting) e.target.classList.remove('is-in');
  }), { threshold: [0, 0.12] });
  $$('[data-reveal]').forEach(s => io.observe(s));
})();

/* ---------- 3. 이렇게 일합니다: 카드 + 아코디언 + 가로 넘기기 ---------- */
(() => {
  const track = $('#howTrack');
  if (!track) return;                // PROJECT 페이지에는 이 칸이 없음
  track.innerHTML = HOW.map((g, gi) => `
    <article class="how-slide">
      <h3 class="how-group">${esc(g.group)}</h3>
      <div class="how-card">
        ${g.items.map((it, i) => `
          <div class="acc-item${i === 0 ? ' is-open' : ''}">
            <button class="acc-head" aria-expanded="${i === 0}" aria-controls="acc-${it[0]}">
              <span class="acc-num">${String(it[0]).padStart(2, '0')}</span>
              <span class="acc-title">${esc(it[1])}</span>
              <span class="acc-icon" aria-hidden="true">${i === 0 ? '−' : '+'}</span>
            </button>
            <div class="acc-body" id="acc-${it[0]}"><div><p>${esc(it[2])}</p></div></div>
          </div>`).join('')}
      </div>
    </article>`).join('');

  // 아코디언: 같은 카드 안에서 한 번에 하나만
  track.addEventListener('click', e => {
    const head = e.target.closest('.acc-head'); if (!head) return;
    const item = head.parentElement, card = item.parentElement;
    const willOpen = !item.classList.contains('is-open');
    $$('.acc-item', card).forEach(it => {
      const on = it === item && willOpen;
      it.classList.toggle('is-open', on);
      $('.acc-head', it).setAttribute('aria-expanded', String(on));
      $('.acc-icon', it).textContent = on ? '−' : '+';
    });
    // 영상이 생기면: 열린 항목에 맞는 장면으로 이동 (data-times="0,12,25")
    const v = $('video', card); const times = v && v.dataset.times && v.dataset.times.split(',').map(Number);
    if (v && times && willOpen) { v.currentTime = times[$$('.acc-item', card).indexOf(item)] || 0; v.play(); }
  });

  // 가로 넘기기 (트랙패드 가로 스크롤 · 스와이프 · 키보드 화살표, 진행 막대만 표시)
  const bar = $('#howBar');
  const slides = $$('.how-slide', track);
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const w = track.clientWidth / track.scrollWidth;
    bar.style.width = `${w * 100}%`; bar.style.left = `${(max ? track.scrollLeft / max : 0) * (1 - w) * 100}%`;
    const vp = track.parentElement; vp.classList.toggle('at-start', track.scrollLeft < 4); vp.classList.toggle('at-end', track.scrollLeft > max - 4);
  };
  // 일반 마우스(가로 스크롤 없음)용: 카드를 잡고 끌어서 넘기기
  let drag = null;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.target.closest('button, a')) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    track.style.scrollBehavior = 'auto';
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) drag.moved = true;
    track.scrollLeft = drag.left - dx; track.classList.add('is-dragging');
  });
  addEventListener('pointerup', () => {
    if (!drag) return; drag = null; track.classList.remove('is-dragging');
    track.style.scrollBehavior = ''; // 칸 맞추기 없음: 끈 만큼만 움직이고 그 자리에 멈춤
  });
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step() }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step() }); }
  });
  addEventListener('resize', update); update();

  // 영상: 화면에 들어오면 소리 없이 자동 재생, 벗어나면 멈춤
  // 영상 파일이 아직 없는 카드는 자리 표시 글자로 돌아감
  // 아래 막대로도 넘기기: 막대를 잡고 끌거나, 막대 줄을 누르면 그 자리로 (2026-12-18)
  const rail = $('#howScroll');
  if (rail) {
    let bd = null;
    const toLeft = x => { const r = rail.getBoundingClientRect(), w = bar.offsetWidth; const t = Math.min(Math.max((x - r.left - w / 2) / (r.width - w), 0), 1); return t * (track.scrollWidth - track.clientWidth); };
    rail.addEventListener('pointerdown', e => {
      e.preventDefault(); rail.setPointerCapture(e.pointerId); track.style.scrollBehavior = 'auto';
      if (e.target === bar) bd = { x: e.clientX, left: track.scrollLeft };
      else { track.scrollLeft = toLeft(e.clientX); bd = { x: e.clientX, left: track.scrollLeft }; }
      rail.classList.add('is-grab');
    });
    rail.addEventListener('pointermove', e => {
      if (!bd) return; const r = rail.getBoundingClientRect(), w = bar.offsetWidth;
      track.scrollLeft = bd.left + (e.clientX - bd.x) / (r.width - w) * (track.scrollWidth - track.clientWidth);
    });
    const end = () => { if (!bd) return; bd = null; track.style.scrollBehavior = ''; rail.classList.remove('is-grab'); };
    rail.addEventListener('pointerup', end); rail.addEventListener('pointercancel', end);
  }
  // 노션 캡처: 누르면 크게
  const lb = document.createElement('div'); lb.className = 'shot-lb'; lb.hidden = true;
  lb.innerHTML = '<img alt=""><button type="button" class="shot-lb-x" aria-label="닫기">×</button>';
  document.body.appendChild(lb);
  const lbClose = () => { lb.hidden = true; document.documentElement.classList.remove('lb-open'); };
  track.addEventListener('click', e => {
    const b = e.target.closest('[data-zoom]'); if (!b || track.classList.contains('is-dragging')) return;
    $('img', lb).src = b.dataset.zoom; $('img', lb).alt = b.getAttribute('aria-label').replace(' 크게 보기', '');
    lb.hidden = false; document.documentElement.classList.add('lb-open'); $('.shot-lb-x', lb).focus();
  });
  lb.addEventListener('click', e => { if (e.target !== $('img', lb)) lbClose(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) lbClose(); });
  $$('[data-video] video').forEach(v => v.addEventListener('error', () => { const box = v.parentElement; box.textContent = v.getAttribute('aria-label'); }, true));
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = $('video', e.target); if (v) e.isIntersecting ? v.play() : v.pause(); }), { threshold: 0.4 });
  $$('[data-video]').forEach(el => vio.observe(el));
})();

/* ---------- 4. Skills: 분야별 한 줄 + 기술 칩 + 툴팁 (스크롤 덜 내리게) ---------- */
(() => {
  const grid = $('#skillGrid');
  if (!grid) return;
  grid.innerHTML = SKILLS.map(([cat, P]) => `
    <div class="sk-row">
      <h3 class="sk-cat">${esc(cat)}</h3>
      <ul class="sk-chips">${P.map(([n, key, label]) => `
        <li><a class="sk-chip" href="${PROJECT[key][0]}" data-tt-title="${esc(n)}" data-tt-line="${esc(key === '전체' ? '여러 프로젝트에서 사용' : (label || key) + ' 프로젝트에서 사용')}" data-tt-link="${PROJECT[key][0]}" data-tt-linktext="프로젝트 보기 →">${esc(n)}<small>${esc(key === '전체' ? '여러 프로젝트' : (label || key))}</small></a></li>`).join('')}
      </ul>
    </div>`).join('');

  // 글래스 툴팁 — 데스크톱: 마우스 올리면 두 줄, 항목 클릭은 바로 이동 / 모바일: 한 번 탭하면 툴팁 + "코드 보기"
  const tip = $('#tooltip'), tTitle = $('.tt-title', tip), tLine = $('.tt-line', tip), tLink = $('.tt-link', tip);
  let hideTimer;
  const show = a => {
    clearTimeout(hideTimer);
    tTitle.textContent = a.dataset.ttTitle; tLine.textContent = a.dataset.ttLine;
    if (a.dataset.ttLink) { tLink.hidden = false; tLink.href = a.dataset.ttLink; tLink.textContent = a.dataset.ttLinktext; tLink.target = a.dataset.ttLink.startsWith('http') ? '_blank' : ''; } else tLink.hidden = true;
    tip.hidden = false;
    const r = a.getBoundingClientRect(), tr = tip.getBoundingClientRect();
    let x = r.left, y = r.top - tr.height - 10;
    if (y < 86) y = r.bottom + 10;
    x = Math.min(x, innerWidth - tr.width - 12);
    tip.style.left = `${x}px`; tip.style.top = `${y}px`;
    requestAnimationFrame(() => tip.classList.add('is-show'));
  };
  const hide = () => { hideTimer = setTimeout(() => { tip.classList.remove('is-show'); }, 120); };
  grid.addEventListener('mouseover', e => { const a = e.target.closest('[data-tt-title]'); if (a) show(a); });
  grid.addEventListener('mouseout', e => { if (e.target.closest('[data-tt-title]')) hide(); });
  grid.addEventListener('focusin', e => { const a = e.target.closest('[data-tt-title]'); if (a) show(a); });
  grid.addEventListener('focusout', hide);
  tip.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  tip.addEventListener('mouseleave', hide);
  if (matchMedia('(hover: none)').matches) {
    grid.addEventListener('click', e => {
      const a = e.target.closest('[data-tt-title]'); if (!a) return;
      e.preventDefault(); show(a);
    });
    document.addEventListener('click', e => { if (!e.target.closest('[data-tt-title], #tooltip')) tip.classList.remove('is-show'); });
  }
  addEventListener('scroll', () => tip.classList.remove('is-show'), { passive: true });
})();

/* ---------- 5. Contact: 이메일 누르면 복사 ---------- */
(() => {
  const btn = $('#copyEmail'), toast = $('#toast');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const mail = btn.dataset.email;
    try { await navigator.clipboard.writeText(mail); toast.textContent = '이메일 주소를 복사했어요'; }
    catch { location.href = `mailto:${mail}`; return; }
    toast.classList.add('is-show'); setTimeout(() => toast.classList.remove('is-show'), 1600);
  });
})();

/* ========== HOME 히어로: 단계식 스크롤 ==========
   0단계: 가운데 제목.  첫 스크롤 → 1단계: 그라데이션이 옅어지며 제목이 왼쪽 위로, 이동이 끝나면 소개 문단이 내려옴.
   그동안(약 1.3초)은 화면이 내려가지 않고, 그 다음 스크롤부터 아래로 내려감. 맨 위에서 위로 스크롤하면 0단계로 돌아감. */
var heroG = document.getElementById('heroG');
(function () {
  if (!heroG) return;
  const title = document.getElementById('heroTitle');
  const lines = [...title.querySelectorAll('.hero-line')];
  let geo, moved = false, lockUntil = 0, flick = 0;
  const measure = () => {
    lines.forEach(l => { l.style.transition = 'none'; l.style.transform = 'none'; l.style.display = 'block'; l.style.width = 'max-content'; });
    title.style.transition = 'none'; title.style.transform = 'none';
    const box = title.parentElement.getBoundingClientRect(), W = title.offsetWidth, H = title.offsetHeight, vh = heroG.offsetHeight;
    geo = { W, ws: lines.map(l => l.offsetWidth), cx: (box.width - W) / 2, cy: vh * .52 - H / 2, ty: Math.min(vh * .2, 170) };
    render(); void title.offsetWidth;
    lines.forEach(l => { l.style.transition = ''; }); title.style.transition = '';
  };
  const render = () => {
    const p = moved ? 1 : 0;
    heroG.classList.toggle('is-moved', moved);
    title.style.transform = `translate(${geo.cx * (1 - p)}px, ${geo.cy + (geo.ty - geo.cy) * p}px)`;
    lines.forEach((l, i) => { l.style.transform = `translateX(${(1 - p) * (geo.W - geo.ws[i]) / 2}px)`; });
  };
  const setMoved = m => { if (m !== moved) { moved = m; render(); lockUntil = Date.now() + (m ? 900 : 700); flick = 0; } };
  const atTop = () => scrollY <= 2;
  // 방향 입력 하나 처리: true를 돌려주면 이번 스크롤은 화면을 움직이지 않음
  const step = (down, amt = 0) => {
    // 연출 중에는 화면 고정. 단, 아래로 세게(누적 400px 이상) 내리면 바로 풀어 줌
    if (Date.now() < lockUntil && atTop()) { if (down && moved && (flick += amt) > 400) { lockUntil = 0; return false; } return true; }
    if (!atTop()) return false;
    if (down && !moved) { setMoved(true); return true; }
    if (!down && moved) { setMoved(false); return true; }
    return false;
  };
  addEventListener('wheel', e => { if (Math.abs(e.deltaY) < 2) return; if (step(e.deltaY > 0, Math.abs(e.deltaY))) e.preventDefault(); }, { passive: false });
  let ty0 = null;
  addEventListener('touchstart', e => { ty0 = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', e => {
    if (ty0 == null) return; const dy = ty0 - e.touches[0].clientY;
    if (Math.abs(dy) < 12) { if (atTop() && Date.now() < lockUntil) e.preventDefault(); return; }
    if (step(dy > 0, Math.abs(dy) * 3)) { e.preventDefault(); ty0 = null; }
  }, { passive: false });
  addEventListener('keydown', e => {
    const down = ['ArrowDown', 'PageDown', ' ', 'Spacebar'].includes(e.key), up = ['ArrowUp', 'PageUp'].includes(e.key);
    if ((down || up) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && step(down)) e.preventDefault();
  });
  addEventListener('scroll', () => { if (scrollY > 4 && !moved) setMoved(true); }, { passive: true }); // 스크롤바를 끌어 내렸을 때
  const logo = document.querySelector('.logo'); if (logo) logo.addEventListener('click', e => { e.preventDefault(); window.heroReset(); });
  window.heroReset = () => { window.scrollTo({ top: 0, behavior: 'instant' }); setMoved(false); lockUntil = Date.now() + 600; };
  measure(); if (scrollY > 4) setMoved(true);
  addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);
})();

/* 대표 카드 영상: 화면에 보일 때만 재생, 움직임 줄이기 설정이면 멈춤 (2026-12-18) */
(() => {
  const vids = [...document.querySelectorAll('.hp-vid')]; if (!vids.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (still) { v.pause(); return; } e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: 0.3 });
  vids.forEach(v => { v.removeAttribute('autoplay'); v.pause(); io.observe(v); });
})();
