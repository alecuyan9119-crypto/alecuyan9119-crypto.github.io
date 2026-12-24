(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const H = document.documentElement, ASAGI = 24, YUKARI = 24, PAY = 40;
  T.s3.mobil = {
    kur(main, { q, qa, g, MOBIL, temizle }) {
      H.classList.remove('ust-dolu', 'ust-ani', 'sonda');
      if (!MOBIL) return;
      const sira = q('[data-ust-sira]'); let dolu = false, sonY = scrollY, yol = 0;
      const gizle = v => H.classList.toggle('ust-gizli', v);
      const bak = () => {
        const y = Math.max(0, scrollY), d = y - sonY; sonY = y; yol = d * yol > 0 ? yol + d : d;
        if (!dolu && y > sira.offsetHeight + PAY) {
          dolu = true; yol = 0; H.classList.add('ust-ani', 'ust-dolu'); gizle(true); void sira.offsetWidth; H.classList.remove('ust-ani');
        } else if (dolu && y < 2) { dolu = false; H.classList.remove('ust-dolu'); gizle(false); } else if (dolu && yol > ASAGI) gizle(true); else if (dolu && yol < -YUKARI) gizle(false);
        H.classList.toggle('sonda', y > H.scrollHeight - 2 * innerHeight);
      };
      addEventListener('scroll', bak, { passive: true }); g.delayedCall(.1, bak);
      temizle.push(() => { removeEventListener('scroll', bak); H.classList.remove('ust-dolu', 'ust-gizli', 'sonda'); });
      const ac = e => { if (!e.target.closest('a')) q('a.hap', e.currentTarget).click(); };
      qa('[data-tp-t]', main).forEach(t => { t.addEventListener('click', ac); temizle.push(() => t.removeEventListener('click', ac)); });
    },
  };
})();
