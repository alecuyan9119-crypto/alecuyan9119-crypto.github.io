(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const H = document.documentElement, BAS = .05, ASAGI = 24, YUKARI = 48;
  let sonY = 0, yol = 0, kuruldu = false, mobil = false;
  const dolu = v => H.classList.toggle('ust-dolu', v);
  const goster = v => { if (H.classList.contains('yan1')) { H.classList.remove('ust-dolu', 'ust-gizli'); return; } if (v && scrollY >= innerHeight * BAS) dolu(true); H.classList.toggle('ust-gizli', !v); };
  const bak = () => {
    if (mobil) return;
    const y = Math.max(0, scrollY), d = y - sonY; sonY = y;
    yol = d * yol > 0 ? yol + d : d;
    if (y < innerHeight * BAS) { dolu(false); goster(true); }
    else if (!T.yapisiyor && yol > ASAGI) goster(false);
    else if (!T.yapisiyor && yol < -YUKARI) goster(true);
  };
  function bir(q) {
    if (kuruldu) return; kuruldu = true;
    addEventListener('scroll', bak, { passive: true });
    q('[data-ust-sira]').addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) goster(true); });
  }
  T.s3.ust = {
    kur(main, { q, g, MOBIL, temizle }) {
      bir(q); mobil = MOBIL; yol = 0; sonY = scrollY;
      if (!MOBIL) { const basta = scrollY < innerHeight * BAS; dolu(false); H.classList.toggle('ust-gizli', !basta); g.delayedCall(.1, bak); }
      const ad = q('[data-ab-ad]', main), alt = q('[data-alt]', main), yolYazi = q('.kirinti');
      if (ad) { const io = new IntersectionObserver(k => ad.classList.toggle('gorunur', k[0].isIntersecting)); io.observe(ad); temizle.push(() => io.disconnect()); }
      if (alt && yolYazi && !MOBIL) g.fromTo(yolYazi, { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: alt, start: 'top bottom', end: 'top 75%', scrub: true } });
    },
  };
})();
