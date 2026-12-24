(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const BAS = 'top 35%', ARA = .09, CEKIL = .4;
  const CICEK = [.05, .5], RAKAM = .42, YANA = 78, MOB_YANA = 62;
  T.s3.sahne2 = {
    kur(main, { q, qa, g, ST, MOBIL, AZ, temizle, bas, ac, kapa }) {
      const mm = q('[data-ln="mimari"]', main); if (AZ || !mm) return;
      const yer = k => () => 'top+=' + k * innerHeight + ' top';
      const sirala = (els, d = 0) => els.forEach((el, i) => { bas(el); ac(el, d + i * ARA); });
      if (MOBIL) { const l = qa('[data-par]', mm); l.forEach(bas); g.set(l, { visibility: 'inherit' }); ST.create({ trigger: mm, start: 'top 60%', once: true, onEnter: () => l.forEach((el, i) => ac(el, i * .05)) });
        qa('[data-ln-m]', mm).forEach(c => g.fromTo(c, { xPercent: 0, yPercent: 0 }, { xPercent: MOB_YANA * c.dataset.lnM, yPercent: 12, ease: 'none', scrollTrigger: { trigger: mm, start: 'top 62%', end: 'top -6%', scrub: .4 } }));
        return;
      }
      const dur = () => mm.style.setProperty('--mim-dur', innerHeight - mm.offsetHeight + 'px');
      dur(); ST.addEventListener('refreshInit', dur); addEventListener('resize', dur);
      temizle.push(() => { ST.removeEventListener('refreshInit', dur); removeEventListener('resize', dur); });
      const f = q('[data-ln-f]', mm), im = q('img', f), [a, b] = f.dataset.lnF.split(',').map(Number), pay = () => Math.max(0, im.offsetHeight - f.offsetHeight);
      g.fromTo(im, { y: () => -a * pay() }, { y: () => -b * pay(), ease: 'none', scrollTrigger: { trigger: mm, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
      const p = qa('[data-par]', mm), r = q('[data-ln-r]', mm), rp = qa('[data-par]', r), yazi = p.filter(el => !r.contains(el));
      p.forEach(bas); g.set(p, { visibility: 'inherit' });
      ST.create({ trigger: mm, start: BAS, onEnter: () => sirala(yazi), onLeaveBack: () => yazi.forEach(el => kapa(el)) });
      qa('[data-ln-cicek]', mm).forEach(c => g.to(c, { xPercent: YANA * c.dataset.lnCicek, yPercent: 18, ease: 'none', scrollTrigger: { trigger: mm, start: yer(CICEK[0]), end: () => '+=' + CICEK[1] * innerHeight, scrub: true, invalidateOnRefresh: true } }));
      g.set(r, { '--ln-cizgi': 0 });
      ST.create({ trigger: mm, start: yer(RAKAM), invalidateOnRefresh: true, onEnter: () => { g.to(r, { '--ln-cizgi': 1, duration: 1.2, ease: 'Out', overwrite: true }); sirala(rp, .1); }, onLeaveBack: () => { g.to(r, { '--ln-cizgi': 0, duration: CEKIL, ease: 'In', overwrite: true }); rp.forEach(el => kapa(el)); } });
    },
  };
})();
