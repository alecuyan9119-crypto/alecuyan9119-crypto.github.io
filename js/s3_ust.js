(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const H = document.documentElement, ASAGI = 24, YUKARI = 48;
  let sonY = 0, yol = 0, kuruldu = false, mobil = false, acilis = null, ana = false, z = 0;
  const sinir = () => innerHeight * (ana ? 1 : .6), yan = () => H.classList.contains('yan-var');
  const goster = v => { if (acilis || yan()) return; H.classList.toggle('ust-gizli', !v); };
  function hal(a) {
    if (a === acilis) return; const ilk = acilis === null; acilis = a; clearTimeout(z);
    if (!a) { H.classList.remove('ust-acilis', 'yan-git'); H.classList.add('ust-dolu', 'ust-gizli'); H.classList.toggle('yan1', yan()); return; }
    const don = () => { H.classList.remove('yan1', 'yan-git', 'ust-dolu'); H.classList.add('ust-acilis', 'ust-gizli'); };
    if (!ilk && H.classList.contains('yan1')) { H.classList.add('yan-git'); z = setTimeout(don, 300); }
    else if (!ilk && !H.classList.contains('ust-gizli')) { H.classList.add('ust-gizli'); z = setTimeout(don, 620); }
    else don();
  }
  const bak = () => {
    if (mobil) return;
    const y = Math.max(0, scrollY), d = y - sonY; sonY = y;
    yol = d * yol > 0 ? yol + d : d;
    hal(y < sinir() - (acilis ? 0 : 40));
    if (acilis || T.yapisiyor) return;
    if (yol > ASAGI) goster(false); else if (yol < -YUKARI && y > sinir() + 80) goster(true);
  };
  function bir(q) {
    if (kuruldu) return; kuruldu = true;
    addEventListener('scroll', bak, { passive: true });
    q('[data-ust-sira]').addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) goster(true); });
  }
  T.s3.ust = {
    yenile() { acilis = null; bak(); },
    kur(main, { q, g, MOBIL, temizle }) {
      bir(q); mobil = MOBIL; yol = 0; sonY = scrollY;
      ana = main.dataset.sayfa === 'ana'; clearTimeout(z); H.classList.remove('ust-acilis', 'ust-dolu', 'ust-gizli', 'yan-git');
      if (!MOBIL) { acilis = null; bak(); g.delayedCall(.1, bak); }
      const ad = q('[data-ab-ad]', main), alt = q('[data-alt]', main), yolYazi = q('.kirinti');
      if (ad) { const io = new IntersectionObserver(k => ad.classList.toggle('gorunur', k[0].isIntersecting)); io.observe(ad); temizle.push(() => io.disconnect()); }
      if (alt && yolYazi && !MOBIL) g.fromTo(yolYazi, { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: alt, start: 'top bottom', end: 'top 75%', scrub: true } });
    },
  };
})();
