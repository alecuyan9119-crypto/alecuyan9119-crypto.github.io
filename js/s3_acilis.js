(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  T.s3.acilis = {
    kur(main, { q, qa, g, ST, MOBIL, temizle, bas, ac }) {
      const aa = q('.ac-alan', main), yz = aa && q('[data-ac-yazi]', aa); if (!yz) return;
      const SONRA = .7, ARA = .25, PERDE_SON = .9;

      const ad = q('.ac-ad [data-rv]', yz), sol = qa('.ac-sol [data-par],[data-ac-dgm]', yz).filter(el => el.offsetWidth);
      sol.forEach(bas);
      const bak = () => {
        const h = ad._bol && ad._bol.chars[0]; if (!h || !(g.getProperty(h, 'opacity') > 0)) return;
        g.ticker.remove(bak); sol.forEach((el, i) => ac(el, SONRA + i * ARA));
      };
      g.ticker.add(bak); temizle.push(() => g.ticker.remove(bak));
      if (MOBIL) return;

      g.fromTo(q('.ac-perde', aa), { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: aa, start: 'top top', end: () => '+=' + PERDE_SON * innerHeight, scrub: true, invalidateOnRefresh: true } });

      const ig = q('.igneler', aa);
      const goster = v => { ig.classList.toggle('acik', v); if (!v) qa('.ipucu.acik', main).forEach(k => k.classList.remove('acik')); };
      ST.create({ trigger: aa, start: () => 'top+=' + yz.offsetHeight + ' top', end: 'max', invalidateOnRefresh: true, onEnter: () => goster(true), onLeaveBack: () => goster(false) });
      temizle.push(() => goster(false));
    },
  };
})();
