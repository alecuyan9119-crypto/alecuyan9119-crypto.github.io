(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const no = +new URLSearchParams(location.search).get('acilis'), DENEME = [1, 2, 3, 4].includes(no);
  if (DENEME) document.documentElement.classList.add('aco', 'aco' + no);
  const yap = (cls, ic, tur, et = 'span') => { const e = document.createElement(et); e.className = cls; e.innerHTML = ic; e.dataset[tur[0]] = tur[1]; return e; };
  function ortala(yz) {
    if (yz.querySelector('.aco-b')) return;
    const h1 = yz.querySelector('.ac-ad'), sol = yz.querySelector('.ac-sol'), sekme = yz.querySelector('.ac-sekme'), b = document.createElement('div'); b.className = 'aco-b';
    const el = yap('a1 aco-el', 'Yalıkavak', ['par', 'a']); h1.textContent = '';
    if (no > 2) h1.append(yap('a1 aco-one', 'The One', ['rv', 'a']), yap('h1', 'Bodrum', ['rv', 'h']));
    else if (no === 1) h1.append(yap('h1', 'The One', ['rv', 'h']), yap('h1', 'Bodrum', ['rv', 'h']));
    else h1.append(yap('h1', 'The One Bodrum', ['rv', 'h']));
    b.append(h1); if (no < 3) { const k = document.createElement('div'); k.className = 'aco-ek'; k.append(el); b.append(k); }
    b.append(yap('p1 aco-yazi', no > 2 ? "Yalıkavak'ta deniz manzaralı villalar ve rezidanslar" : 'Deniz manzaralı villalar ve rezidanslar', ['par', 'p'], 'p'), sekme);
    sol.replaceWith(b);
  }
  T.s3.acilis = {
    kur(main, { q, qa, g, ST, MOBIL, temizle, bas, ac }) {
      const aa = q('.ac-alan', main), yz = aa && q('[data-ac-yazi]', aa); if (!yz) return;
      if (DENEME) ortala(yz);
      const SONRA = .7, ARA = .25, PERDE_SON = .9;

      const ad = q('.ac-ad [data-rv]', yz), sol = qa('.ac-sol [data-par],.aco-b [data-par],[data-ac-dgm]', yz).filter(el => el.offsetWidth);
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
