/* PROJECT 상세 v3 인터랙션 (피그마 v3 시안의 파란 메모 기준)
   1. 본문은 아래에서 위로 올라옴. 위로 스크롤했다가 다시 내려와도 매번 다시 올라옴
   2. 요약 카드 4장은 왼쪽 카드부터 차례로 (숫자가 0부터 세는 효과는 없음)
   3. 배경 카드 3장: 카드와 그림은 고정, 카드 안 글만 아래에서 위로, 왼쪽 카드부터
   4. 분석 흐름도: 줄이 왼쪽→오른쪽으로 길어지고, 상자가 순서대로 올라오며 화살표가 생기고, 마지막에 내 담당 강조 (CSS)
   그 밖: 막대그래프가 자라남, 데이터 구축 단계(힌트·이전/다음 버튼), 자세히 보기 토글 */
(() => {
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.querySelector('.v3'); if (!root) return;

  // 1~4: 화면에 들어오면 is-in, 화면 아래로 완전히 빠지면 다시 빼서 다음에 또 올라오게
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('is-in');
    else if (e.boundingClientRect.top > 0) e.target.classList.remove('is-in');
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('[data-up]', root).forEach(el => io.observe(el));

  // 데이터 구축 단계
  const steps = $$('.v3-step', root), panes = $$('.v3-stage-p', root);
  const prev = root.querySelector('.v3-prev'), next = root.querySelector('.v3-next'), cnt = root.querySelector('.v3-stage-c');
  let cur = 0;
  const go = i => {
    cur = i;
    steps.forEach((s, j) => { s.classList.toggle('is-on', j === i); s.classList.toggle('is-done', j < i); s.setAttribute('aria-selected', String(j === i)); });
    steps[i].classList.add('is-seen');
    panes.forEach((p, j) => { p.hidden = j !== i; });
    if (prev) { prev.disabled = i === 0; next.disabled = i === steps.length - 1; cnt.textContent = `${i + 1} / ${steps.length}`; }
  };
  steps.forEach((s, i) => s.addEventListener('click', () => go(i)));
  if (prev) { prev.addEventListener('click', () => cur > 0 && go(cur - 1)); next.addEventListener('click', () => cur < steps.length - 1 && go(cur + 1)); }
  if (steps.length) go(steps.findIndex(s => s.classList.contains('is-on')));

  // 자세히 보기: 부드럽게 열고 닫기
  $$('.v3-more', root).forEach(d => {
    const sum = d.querySelector('summary'), body = d.querySelector('.v3-more-body');
    sum.addEventListener('click', ev => {
      ev.preventDefault();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { d.open = !d.open; return; }
      if (d.open) {
        body.animate([{ height: body.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 280, easing: 'ease' }).onfinish = () => { d.open = false; };
      } else {
        d.open = true; const h = body.offsetHeight;
        body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 320, easing: 'ease' });
      }
    });
  });

  // 문제 해결 카드의 '무엇을 의심했나' → 원문 토글을 열고 해당 대목으로 이동
  $$('.v3-jump', root).forEach(b => b.addEventListener('click', () => {
    const d = b.closest('.v3-sec').querySelector('.v3-more'); d.open = true;
    const h = $$('h4', d)[+b.dataset.h]; if (!h) return;
    h.scrollIntoView({ behavior: 'smooth', block: 'center' });
    h.classList.remove('is-flash'); void h.offsetWidth; h.classList.add('is-flash');
  }));

  // 흐름 그림 크게 보기
  const lb = root.querySelector('.v3-lightbox');
  if (lb) {
    root.querySelector('.v3-flow-btn').addEventListener('click', () => lb.showModal());
    lb.querySelector('.v3-lb-x').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }
})();

/* 왼쪽 아래 목차 (참고: 큰 글씨 목록, 지금 보는 칸만 점과 함께 진하게)
   본문이 시작되면 나타나고, 항목을 누르면 그 칸으로 이동 */
(() => {
  const nav = document.getElementById('v3Toc'); if (!nav) return;
  const secs = [...document.querySelectorAll('.v3-sec')].filter(s => s.querySelector('.v3-eb'));
  if (!secs.length) return;
  const ol = nav.querySelector('ol');
  ol.innerHTML = secs.map(s => `<li><a href="#${s.id}"><i aria-hidden="true"></i>${s.querySelector('.v3-eb').textContent.trim()}</a></li>`).join('');
  const links = [...ol.querySelectorAll('a')];
  links.forEach((a, i) => a.addEventListener('click', ev => {
    ev.preventDefault();
    window.scrollTo({ top: secs[i].getBoundingClientRect().top + scrollY - 96, behavior: 'smooth' });
    history.replaceState(null, '', '#' + secs[i].id);
  }));
  const update = () => {
    const line = innerHeight * .35;
    let cur = -1;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) cur = i; });
    const last = secs[secs.length - 1].getBoundingClientRect();
    nav.classList.toggle('is-show', cur >= 0 && last.bottom > innerHeight * .4);
    links.forEach((a, i) => { a.classList.toggle('is-on', i === cur); a.toggleAttribute('aria-current', i === cur); });
  };
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
})();

/* 원본 그림: 누르면 크게 (2026-12-18) */
(() => {
  const btns = document.querySelectorAll('.v3-orig-btn'); if (!btns.length) return;
  let lb = document.querySelector('.shot-lb');
  if (!lb) { lb = document.createElement('div'); lb.className = 'shot-lb'; lb.hidden = true; lb.innerHTML = '<img alt=""><button type="button" class="shot-lb-x" aria-label="닫기">×</button>'; document.body.appendChild(lb); }
  const img = lb.querySelector('img'); let back = null;
  const close = () => { lb.hidden = true; document.documentElement.classList.remove('lb-open'); if (back) back.focus(); };
  btns.forEach(b => b.addEventListener('click', () => { back = b; img.src = b.dataset.zoom; img.alt = b.getAttribute('aria-label').replace(' 크게 보기', ''); lb.hidden = false; document.documentElement.classList.add('lb-open'); lb.querySelector('.shot-lb-x').focus(); }));
  lb.addEventListener('click', e => { if (e.target !== img) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); });
})();

/* 프로젝트 흐름도: 칸이 좁아도 옆으로 밀지 않고 한 번에 보이게 줄여서 맞춤 (2026-12-21)
   흐름도는 1120px 고정 그림이라, 칸 폭에 맞춰 비율로 축소. 너무 작아지는 폰 화면(70% 미만)은 기존처럼 옆으로 밀어 보기 */
(() => {
  const MIN = 0.7;
  const fit = box => {
    const fl = box.querySelector('.fl'); if (!fl) return;
    const W = fl.offsetWidth, H = fl.offsetHeight, avail = box.clientWidth;
    if (!W || !avail) return;
    const s = Math.min(1, avail / W), on = s >= MIN && s < 1;
    fl.style.transform = on ? `scale(${s})` : '';
    fl.style.transformOrigin = on ? 'top left' : '';
    fl.style.marginLeft = on ? '0' : '';
    box.style.height = on ? `${Math.ceil(H * s)}px` : '';
    box.style.overflow = on ? 'hidden' : '';
    const flow = box.closest('.v3-flow'); if (flow) flow.classList.toggle('is-fit', s >= MIN);
  };
  const boxes = [...document.querySelectorAll('.fl-scroll')];
  if (!boxes.length) return;
  const ro = new ResizeObserver(es => es.forEach(en => fit(en.target)));
  boxes.forEach(b => { ro.observe(b); fit(b); });
})();
