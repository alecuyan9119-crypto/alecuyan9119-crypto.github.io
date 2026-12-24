(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const BAS = .98, ARA = .09, CEKIL = .4;
  const CICEK = [.4, .75], RAKAM = 1.28, YANA = 78, MOB_YANA = 62;
  const ACILMA = 1.25, KAPANMA = .15, BUYUME = .75, OLCEK = 1.84, SOL = [22.222, 49.444, 36.111, 99.074], SAG = [50.556, 77.778, .926, 63.889], PENCERE = [18.519, 81.481];
  const kis = x => Math.min(1, Math.max(0, x)), ara = (a, b, t) => a + (b - a) * t, yumusak = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const pencereler = t => {
    const u = kis(t / ACILMA), v = kis((t - ACILMA) / KAPANMA), w = yumusak(kis((t - ACILMA - KAPANMA) / BUYUME)); if (w >= 1) return ['', 1];
    const k = ara(1, OLCEK, w), y = n => (50 + (n - 50) * k).toFixed(3) + '%', a1 = y(SOL[0]), a2 = y(ara(SOL[1], 50, v)), b1 = y(ara(SAG[0], 50, v)), b2 = y(SAG[1]);
    const s1 = y(ara(SOL[2], PENCERE[0], u)), s2 = y(ara(SOL[3], PENCERE[1], u)), g1 = y(ara(SAG[2], PENCERE[0], u)), g2 = y(ara(SAG[3], PENCERE[1], u));
    return [v >= 1 ? `polygon(${a1} ${s1},${b2} ${s1},${b2} ${s2},${a1} ${s2})` : `polygon(${a1} ${s1},${a2} ${s1},${a2} 50%,${b1} 50%,${b1} ${g1},${b2} ${g1},${b2} ${g2},${b1} ${g2},${b1} 50%,${a2} 50%,${a2} ${s2},${a1} ${s2})`, w];
  };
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
      const kes = s => { const [yol, w] = pencereler((s.progress * (s.end - s.start)) / innerHeight); f.style.clipPath = yol; f.style.setProperty('--ln-golge', w.toFixed(3)); };
      ST.create({ trigger: mm, start: 'top bottom', end: () => '+=' + (ACILMA + KAPANMA + BUYUME) * innerHeight, invalidateOnRefresh: true, onUpdate: kes, onRefresh: kes }); temizle.push(() => { f.style.clipPath = ''; });
      g.delayedCall(1.5, () => [im, ...qa('[data-im] img', main)].forEach(x => { if (x.loading === 'lazy' && x.offsetWidth) x.loading = 'eager'; }));
      const p = qa('[data-par]', mm), r = q('[data-ln-r]', mm), rp = qa('[data-par]', r), yazi = p.filter(el => !r.contains(el));
      p.forEach(bas); g.set(p, { visibility: 'inherit' });
      ST.create({ trigger: mm, start: yer(BAS), invalidateOnRefresh: true, onEnter: () => sirala(yazi), onLeaveBack: () => yazi.forEach(el => kapa(el)) });
      qa('[data-ln-cicek]', mm).forEach(c => g.to(c, { xPercent: YANA * c.dataset.lnCicek, yPercent: 18, ease: 'none', scrollTrigger: { trigger: mm, start: yer(CICEK[0]), end: () => '+=' + CICEK[1] * innerHeight, scrub: true, invalidateOnRefresh: true } }));
      g.set(r, { '--ln-cizgi': 0 });
      ST.create({ trigger: mm, start: yer(RAKAM), invalidateOnRefresh: true, onEnter: () => { g.to(r, { '--ln-cizgi': 1, duration: 1.2, ease: 'Out', overwrite: true }); sirala(rp, .1); }, onLeaveBack: () => { g.to(r, { '--ln-cizgi': 0, duration: CEKIL, ease: 'In', overwrite: true }); rp.forEach(el => kapa(el)); } });
    },
  };
})();
