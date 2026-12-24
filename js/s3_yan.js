(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const no = +new URLSearchParams(location.search).get('cizgi'), H = document.documentElement;
  if (![1, 2].includes(no) || !matchMedia('(min-width:992px)').matches) return;
  const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), iki = n => String(n).padStart(2, '0'); let sira = 0;
  const halka = (et = 'div', oz = '') => { const id = 'yn-yol' + sira++; return `<${et} class="yn-h" ${oz}><svg class="yn-d" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="${id}" d="M10 60a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/></defs><text><textPath href="#${id}" textLength="314.16" lengthAdjust="spacing" lang="en">The One Bodrum · Yalıkavak · Bodrum · </textPath></text></svg><span class="isaret" aria-hidden="true"></span></${et}>`; };
  const CIZGI = '<div class="yn-c" aria-hidden="true"><i class="ust"></i><span class="yn-n">00</span><i class="alt"></i></div>';
  const yap = (sinif, ic) => { const e = document.createElement('div'); e.className = sinif; e.setAttribute('aria-hidden', 'true'); e.innerHTML = ic; return e; };

  T.s3.yan = {
    kur(main, { q, qa, g, MOBIL, AZ, temizle, lenis }) {
      const ana = !MOBIL && main.dataset.sayfa === 'ana'; H.classList.toggle('yan' + no, ana); if (!ana) return;
      const ad = q('.ac-ad>:last-child', main), ac = yap('yan', halka() + CIZGI), hero = q('#hero', main); hero.append(ac);
      const ekler = [ac], cizgiler = [[ac.lastChild, 'ac']]; let muhur = null;

      if (no === 1) {
        const ekle = (yer, konum, e) => { if (!yer) return; yer.insertAdjacentElement(konum, e); ekler.push(e); };
        ekle(q('.ndn-giris', main), 'beforeend', yap('yn-ek yn-kub', halka()));
        const alt = yap('yn-ek yn-cz yn-kubc', CIZGI); ekle(q('.ndn-giris', main), 'beforeend', alt); cizgiler.push([alt.firstChild]);
        qa('.isaret-sirasi', main).forEach(s => { const e = yap('yn-ek yn-son', halka()); ekle(s, 'afterend', e); s.style.display = 'none'; temizle.push(() => { s.style.display = ''; }); });
        qa('.bolucu', main).forEach(b => { const e = yap('yn-ek yn-cz', CIZGI); ekle(b, 'afterend', e); if (b.closest('.dgr-b')) ekle(b, 'afterend', yap('yn-ek yn-sonra', halka())); b.style.display = 'none'; cizgiler.push([e.firstChild]); temizle.push(() => { b.style.display = ''; }); });
      } else {
        muhur = yap('yn-m', halka('a', 'href="/" tabindex="-1"') + CIZGI); document.body.append(muhur); ekler.push(muhur); cizgiler.push([muhur.lastChild, 'genel']);
      }

      const donen = ekler.flatMap(e => [...e.querySelectorAll('.yn-d')]), oran = () => kis(scrollY / (H.scrollHeight - innerHeight)), ad0 = () => ad.getBoundingClientRect().top;
      let taban = null, a = 0, hiz = 24, yon = 1, y0 = -1, sayac = 0;
      const ciz = () => {
        if (scrollY < 2) taban = ad0(); else if (taban === null) taban = ad0() + scrollY;
        const git = ad0() - taban; ac.style.transform = `translateY(${git}px)`; ac.style.visibility = git < -innerHeight ? 'hidden' : ''; H.classList.toggle('yan-ac', git > -innerHeight * .25);
        const genel = oran(), yazi = iki(Math.round(genel * 100));
        cizgiler.forEach(([c, tur]) => {
          const r = c.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
          const [ust, n, alt] = c.children, p = tur === 'genel' ? genel : tur === 'ac' ? kis(-git / (innerHeight * .8)) : kis((innerHeight * .86 - r.top) / (innerHeight * .62)), y = r.height * p, b = 22 * innerWidth / 1440;
          n.textContent = yazi; n.style.transform = `translateY(${y}px)`; ust.style.top = 0; ust.style.height = Math.max(0, y - b) + 'px'; alt.style.top = y + b + 'px'; alt.style.height = Math.max(0, r.height - y - b) + 'px';
        });
      };
      const bak = () => { if (muhur) muhurBak(muhur, main, q, qa); };
      const adim = (t, dt) => {
        if (!AZ) { const v = lenis ? lenis.velocity : 0; if (Math.abs(v) > .1) yon = Math.sign(v); hiz += (24 + 10 * Math.abs(v) - hiz) * Math.min(1, dt / (Math.abs(v) > .1 ? 75 : 300)); a += yon * hiz * dt / 1000; const d = `rotate(${a.toFixed(2)}deg)`; donen.forEach(x => { x.style.transform = d; }); }
        if (scrollY !== y0) { y0 = scrollY; ciz(); }
        if (++sayac % 5 === 0) bak();
      };
      const olc = () => { taban = null; y0 = -1; }; g.ticker.add(adim); addEventListener('resize', olc); document.fonts.ready.then(olc);
      temizle.push(() => { g.ticker.remove(adim); removeEventListener('resize', olc); ekler.forEach(e => e.remove()); H.classList.remove('yan' + no, 'yan-ac'); });
    },
  };

  const aralik = document.createRange();
  function yaziVar(k, bolumler) {
    for (const b of bolumler) {
      const r = b.getBoundingClientRect(); if (r.bottom < k.top || r.top > k.bottom) continue;
      const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (!n.data.trim()) continue; aralik.selectNodeContents(n); const c = aralik.getBoundingClientRect(); if (c.width && c.left < k.right && c.right > k.left && c.top < k.bottom && c.bottom > k.top && n.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return true; }
    }
    return false;
  }
  function zemin(x, y) {
    for (const e of document.elementsFromPoint(kis(x, 1, innerWidth - 2), kis(y, 1, innerHeight - 2))) {
      if (e.closest('.yn-m,.cicek,[data-cicek]')) continue; if (e.matches('.bolum.t-gok,.bolum.t-acik')) return 'acik'; if (e.matches('img,video,canvas')) return 'foto';
      const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g); if (!m || (m.length > 3 && +m[3] < .9)) continue;
      return .2126 * m[0] + .7152 * m[1] + .0722 * m[2] > 140 ? 'acik' : m[2] < 60 ? 'mor' : 'foto';
    }
    return 'foto';
  }
  function muhurBak(m, main, q, qa) {
    const h = m.firstChild, c = m.lastChild, w = h.offsetWidth, r = { left: innerWidth - w * 1.4, right: innerWidth, top: innerHeight - w * 1.4, bottom: innerHeight }, son = q('#alt', main), hero = q('.ac-ad>:last-child', main).getBoundingClientRect();
    m.classList.toggle('acik', hero.bottom < 0 && !(son && son.getBoundingClientRect().top < innerHeight * .9) && !yaziVar(r, qa('.bolum', main)));
    m.classList.toggle('ters', zemin(innerWidth - w, innerHeight - w) === 'mor'); c.style.color = zemin(innerWidth - 12, innerHeight / 2) === 'acik' ? 'var(--lacivert)' : 'var(--krem)';
  }
})();
