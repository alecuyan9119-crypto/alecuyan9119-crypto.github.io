(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const H = document.documentElement, BAS = .05, ASAGI = 24, YUKARI = 48;
  let sonY = 0, yol = 0, kuruldu = false, serit = null, io = null, mobil = false;
  const altta = new Set();
  const goster = v => H.classList.toggle('ust-gizli', !v);
  const bak = () => {
    if (mobil) return;
    const y = Math.max(0, scrollY), d = y - sonY, enAlt = y >= H.scrollHeight - innerHeight - 4; sonY = y;
    yol = d * yol > 0 ? yol + d : d;
    if (y < innerHeight * BAS || enAlt) goster(true);
    else if (!T.yapisiyor && yol > ASAGI) goster(false);
    else if (!T.yapisiyor && yol < -YUKARI) goster(true);
    bant();
  };
  const bant = () => serit && serit.classList.toggle('acik', (!!T.ustDuz || altta.size > 0) && scrollY > innerHeight * BAS);
  const IZLE = 'h1 .h1,h1:not(:has(.h1)),h2,h3,h4,p,li,a,button,.tp-kart,[data-kp-panel],.daire';
  function izle(main, q) {
    io && io.disconnect(); altta.clear(); const sira = q('[data-ust-sira]'); if (!main || !sira) return;
    const boy = sira.offsetHeight, p = [...sira.querySelectorAll('.ust-p')].map(e => e.getBoundingClientRect()).filter(r => r.width);
    io = new IntersectionObserver(k => { k.forEach(({ target: e, isIntersecting: v, boundingClientRect: r }) => { v && r.width && p.some(b => r.left < b.right + 8 && r.right > b.left - 8) && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) ? altta.add(e) : altta.delete(e); }); bant(); }, { rootMargin: `0px 0px ${-(innerHeight - boy)}px 0px` });
    main.querySelectorAll(IZLE).forEach(e => io.observe(e));
  }
  function bir(q) {
    if (kuruldu) return; kuruldu = true; serit = q('[data-serit]');
    addEventListener('scroll', bak, { passive: true });
    q('[data-ust-sira]').addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) goster(true); });
  }
  T.s3.ust = {
    altta,
    kur(main, { q, g, ST, MOBIL, temizle }) {
      bir(q); mobil = MOBIL; T.ustDuz = false; yol = 0; sonY = scrollY; goster(true); g.delayedCall(.1, bak);
      if (!MOBIL) {
      const yeniden = () => izle(main, q); ST.addEventListener('refresh', yeniden); yeniden(); temizle.push(() => { ST.removeEventListener('refresh', yeniden); io && io.disconnect(); altta.clear(); });
      const kemer = q('[data-kemer]', main), olc = () => q('[data-ust-sira]').offsetHeight, duz = () => { serit.classList.remove('kemerli'); serit.style.clipPath = ''; };
      let boy = olc();
      duz(); kemer && ST.create({ trigger: kemer, start: () => 'top ' + (boy = olc()), end: () => '+=' + (boy + kemer.offsetWidth / 2), invalidateOnRefresh: true, onToggle: s => s.isActive ? serit.classList.add('kemerli') : duz(),
        onUpdate: s => { if (s.isActive) { const R = kemer.offsetWidth / 2; serit.style.clipPath = `circle(${R}px at 50% ${boy + s.start - s.scroll() + R}px)`; } } });
      }
      const ad = q('[data-ab-ad]', main), alt = q('[data-alt]', main), yolYazi = q('.kirinti');
      if (ad) { const io = new IntersectionObserver(k => ad.classList.toggle('gorunur', k[0].isIntersecting)); io.observe(ad); temizle.push(() => io.disconnect()); }
      if (alt && yolYazi && !MOBIL) g.fromTo(yolYazi, { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: alt, start: 'top bottom', end: 'top 75%', scrub: true } });
    },
  };
})();
