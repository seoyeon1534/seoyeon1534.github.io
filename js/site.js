/* 메뉴: 맨 위에서는 투명, 내리면 흰 배경. 아래로 내리면 숨고 위로 올리면 다시 보임 */
(() => {
  const bar = document.querySelector('.top'); let last = scrollY;
  const on = () => {
    const y = scrollY; bar.classList.toggle('is-scrolled', y > 8);
    if (y < 500 || y < last - 6) bar.classList.remove('is-hidden'); else if (y > last + 6) bar.classList.add('is-hidden');
    if (Math.abs(y - last) > 6) last = y;
  };
  addEventListener('scroll', () => requestAnimationFrame(on), { passive: true }); on();
  bar.addEventListener('focusin', () => bar.classList.remove('is-hidden'));
})();
/* 카드 영상: 화면에 보일 때만 재생, 움직임 줄이기 설정이면 멈춤 */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .3 });
  document.querySelectorAll('.card video').forEach(v => io.observe(v));
})();
/* 요약 화면: 넓은 화면에서는 실제 결과물을 띄워 틀에 맞게 줄이고, 휴대폰에서는 그림만 보여 준다.
   직접 만든 결과물(?embed)은 틀 안에서 스크롤되고, 누르면 결과물 쪽에서 새 탭을 연다 */
(() => {
  document.querySelectorAll('.view[data-live]').forEach(v => {
    if (!matchMedia('(min-width: 961px)').matches) return;
    const own = !/^https?:/.test(v.dataset.live), two = 'duo' in v.dataset, name = v.querySelector('img').alt;
    /* 인텐픽은 같은 프로토타입을 두 단계(상황 고르기, 메뉴 안내)로 나란히 */
    const fs = (two ? ['pick', 'menu'] : ['1']).map((step, k) => {
      const f = document.createElement('iframe');
      f.tabIndex = -1; f.title = two ? `${name} ${k + 1}` : name; f.setAttribute('aria-hidden', 'true');
      f.addEventListener('load', () => setTimeout(() => { f.classList.add('is-on'); v.classList.add('is-live'); if (own) v.classList.add('is-own'); }, two ? 1200 : 600));
      f.src = v.dataset.live + (own ? `?embed=${step}` : ''); v.insertBefore(f, v.querySelector('a')); return f;
    });
    const fit = () => fs.forEach((f, k) => {
      const s = v.clientWidth / (two ? 884 : 1000);
      if (two) { f.style.width = '402px'; f.style.height = '938px'; f.style.left = `${(27 + k * 428) * s}px`; f.style.top = `${28 * s}px`; }
      f.style.transform = `scale(${s})`;
    });
    new ResizeObserver(fit).observe(v); fit();
  });
  /* 연결할 PDF가 없는 발표 자료는 누른 쪽을 크게 연다 */
  document.querySelectorAll('.view a[data-self]').forEach(a => a.addEventListener('click', ev => { if (ev.target.src) a.href = ev.target.src; }));
})();
/* 블로그 목록: 분류를 고르면 그 글만, 10개씩 보여 준다 */
(() => {
  const list = document.querySelector('.posts'); if (!list) return;
  const items = [...list.children], tabs = [...document.querySelectorAll('.blog aside button')], more = document.querySelector('.more');
  let tag = '', max = 10;
  const draw = () => {
    const hit = items.filter(x => !tag || x.dataset.tag === tag);
    items.forEach(x => { x.hidden = !hit.slice(0, max).includes(x); });
    more.hidden = hit.length <= max;
    tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.tag === tag));
  };
  tabs.forEach(b => b.addEventListener('click', () => { tag = b.dataset.tag; max = 10; draw(); }));
  more.addEventListener('click', () => { const next = items.filter(x => !tag || x.dataset.tag === tag)[max]; max += 10; draw(); next.querySelector('a').focus(); });
  draw();
})();
