/* PROJECT 목록 · 상세 인터랙션 (피그마 빨간 메모 Ⓒ Ⓓ Ⓖ Ⓗ 기준) */
(() => {
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Ⓓ 카드 누르기: 버튼·링크 외의 곳을 누르면 상세 페이지로 (같은 탭)
  $$('.pj-card[data-href]').forEach(c => c.addEventListener('click', e => {
    if (e.target.closest('a, button')) return;
    if (getSelection().toString()) return;          // 글자를 드래그해 고르는 중이면 이동하지 않음
    location.href = c.dataset.href;
  }));

  // Ⓖ 프로토타입: 녹화 영상 → 버튼 누르면 실제 화면을 그 자리에 띄움
  $$('.pj-media.is-proto').forEach(box => {
    const b = box.querySelector('.pj-live');
    b.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = box.dataset.live; f.title = '인텐픽 프로토타입 (직접 눌러 보기)'; f.loading = 'lazy';
      box.querySelector('video').replaceWith(f); b.remove();
    });
  });

  // 영상은 화면에 보일 때만 재생
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: .2 });
  $$('video').forEach(v => vio.observe(v));

  // 산출물 보기: 탭 바꾸기 (탭을 처음 열 때 그 안의 파일을 불러옴) + 지금 보는 쪽 번호
  const fill = el => { if (el.dataset.src) { el.src = el.dataset.src; delete el.dataset.src; } };
  $$('.pj-viewer').forEach(v => {
    const tabs = $$('.pj-tab', v), panels = $$('.pj-panel', v);
    tabs.forEach((t, i) => t.addEventListener('click', () => {
      tabs.forEach((x, j) => { x.classList.toggle('is-on', i === j); x.setAttribute('aria-selected', String(i === j)); });
      panels.forEach((p, j) => { p.hidden = i !== j; p.classList.toggle('is-on', i === j); });
      $$('iframe[data-src]', panels[i]).forEach(fill);
      $$('.pj-doc img', panels[i]).slice(0, 3).forEach(fill);
    }));
    $$('.pj-doc', v).forEach(doc => {
      const imgs = $$('img', doc), label = doc.parentElement.querySelector('.pj-page');
      doc.addEventListener('scroll', () => {
        const line = doc.getBoundingClientRect().top + doc.clientHeight / 3; let cur = 0;
        imgs.forEach((im, i) => { if (im.getBoundingClientRect().top < line) cur = i; });
        if (doc.scrollTop + doc.clientHeight >= doc.scrollHeight - 4) cur = imgs.length - 1;   // 끝까지 내리면 마지막 쪽
        label.textContent = `${cur + 1} / ${imgs.length}`;
        imgs.slice(cur, cur + 3).forEach(fill);   // 다음 2쪽을 미리 불러옴
      }, { passive: true });
    });
  });

  // Ⓗ 목차: 지금 읽는 칸 진하게
  const links = $$('.pj-toc a');
  if (links.length) {
    const secs = links.map(a => document.querySelector(a.getAttribute('href')));
    const onScroll = () => {
      const y = innerHeight * .35; let cur = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top < y) cur = i; });
      links.forEach((a, i) => a.classList.toggle('is-on', i === cur));
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Ⓗ 핵심 숫자: 화면에 들어오면 0에서 올라감 (분수·범위·글자만 있는 값은 그대로)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; nio.unobserve(e.target);
    const el = e.target, txt = el.textContent, m = txt.match(/^([−\-$]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m || /[\/~]/.test(txt) || reduce) return;
    const [, pre, num, post] = m, dec = (num.split('.')[1] || '').length, target = parseFloat(num.replace(/,/g, ''));
    const comma = num.includes(','), t0 = performance.now(), dur = 900;
    const fmt = v => { let s = v.toFixed(dec); if (comma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); return pre + s + post; };
    const step = t => { const k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - k, 3); el.textContent = fmt(target * ease); if (k < 1) requestAnimationFrame(step); else el.textContent = txt; };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(n => nio.observe(n));
})();
