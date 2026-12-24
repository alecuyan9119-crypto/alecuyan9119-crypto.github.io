(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const no = +new URLSearchParams(location.search).get('cizgi'), H = document.documentElement;
  if (![1, 2, 3].includes(no) || !matchMedia('(min-width:992px)').matches) return;
  const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), iki = n => String(n).padStart(2, '0');
  const yazi = (m, dil = '') => `<svg class="yn-d" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="yn-yol" d="M10 60a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/></defs>${m.map(([t, x, u]) => `<text${x === null ? '' : ' text-anchor="middle"'}><textPath href="#yn-yol"${x === null ? '' : ` startOffset="${x}%"`}${u ? ` textLength="${u}" lengthAdjust="spacing"` : ''}${dil}>${t}</textPath></text>`).join('')}</svg>`;
  const GUNES = '<svg class="yn-i" viewBox="0 0 44 44" aria-hidden="true"><defs><mask id="yn-ay"><rect width="44" height="44" fill="#fff"/><circle class="golge" cx="46" cy="4" r="13" fill="#000"/></mask></defs><circle cx="22" cy="22" r="14" fill="currentColor" mask="url(#yn-ay)"/></svg>';
  const SAAT = Array.from({ length: 48 }, (_, i) => i * 7.5).filter(x => Math.min(x, 360 - x) > 30 && Math.abs(x - 180) > 22).map(x => `<path d="M60 ${x % 45 ? 9.5 : 6.5}V13" transform="rotate(${x} 60 60)" stroke="currentColor" stroke-width=".8"/>`).join('');
  const OK = '<svg class="yn-i" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 32 32 12M15 12H32V29"/></svg>';
  const IC = {
    1: ['a', 'href="/" aria-label="The One Bodrum, ana sayfa"', yazi([['The One Bodrum · Yalıkavak · Bodrum · ', null, 314.16]], ' lang="en"') + '<span class="isaret" aria-hidden="true"></span>'],
    2: ['button', 'type="button" aria-label="Gündüz ya da gece görünümü"', yazi([['Gündüz', 25, 0], ['Gece', 75, 0]]).replace('</svg>', SAAT + '</svg>') + GUNES],
    3: ['button', 'type="button" data-pencere="talep" aria-label="Talebinizi iletin"', yazi([['Talebinizi iletin · Talebinizi iletin · ', null, 314.16]]) + OK],
  };

  function acikZemin(x, y) {
    for (const e of document.elementsFromPoint(x, y)) {
      if (e.closest('.yan,.ust-s,.ac-yazi')) continue;
      if (e.matches('.ndn-giris')) { const r = e.getBoundingClientRect(), c = r.width / 2, dx = x - r.left - c; if (y > r.top + c - Math.sqrt(Math.max(0, c * c - dx * dx))) return true; continue; }
      const mim = e.closest('.mim-b'); if (mim) return +getComputedStyle(mim.querySelector('.ln-p')).opacity < .45;
      if (e.matches('.bolum.t-gok,.bolum.t-acik')) return true;
      if (e.matches('img,video,canvas')) { if (e.matches('[data-cicek]') || e.closest('.cicek')) continue; return false; }
      const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g); if (!m || (m.length > 3 && +m[3] < .9)) continue;
      return .2126 * m[0] + .7152 * m[1] + .0722 * m[2] > 140;
    }
    return false;
  }
  const aralik = document.createRange();
  function yaziVar(k, bolumler) {
    for (const b of bolumler) {
      const r = b.getBoundingClientRect(); if (r.bottom < k.top || r.top > k.bottom) continue;
      const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode; if (!n.data.trim()) continue;
        aralik.selectNodeContents(n); const c = aralik.getBoundingClientRect();
        if (c.width && c.left < k.right && c.right > k.left && c.top < k.bottom && c.bottom > k.top && n.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return true;
      }
    }
    return false;
  }

  T.s3.yan = {
    kur(main, { q, qa, g, MOBIL, AZ, temizle, lenis, kaydirGit }) {
      const ana = !MOBIL && main.dataset.sayfa === 'ana'; H.classList.toggle('yan' + no, ana); if (!ana) return;
      const [et, oz, ic] = IC[no], kok = document.createElement('div'); kok.className = 'yan';
      kok.innerHTML = `<${et} class="yn-h" data-ton ${oz}>${ic}</${et}><div class="yn-c" aria-hidden="true"><i class="ust" data-ton></i><span class="yn-n" data-ton>${no === 2 ? '<em></em>' : '<b>00</b>'}</span><i class="alt" data-ton></i></div>`;
      document.body.append(kok);
      const h = kok.firstChild, don = h.querySelector('.yn-d'), yol = kok.lastChild, [ust, tut, alt] = yol.children, say = tut.querySelector('b'), tonlu = [h, ust, tut, alt];
      const bolumler = qa('.bolum', main), son = q('#alt', main) || q('[data-alt]', main), ad = q('.ac-ad>:last-child', main), gun = qa('[data-gun]', main);
      const oran = () => kis(scrollY / (H.scrollHeight - innerHeight));
      let kesik = 0, sur = false, a = 0, hiz = 24, yon = 1, geceMi = false, tur = { v: 0 };

      if (no === 2) h.addEventListener('click', () => { geceMi = !geceMi; const b = gun.find(x => x.dataset.gun === (geceMi ? 'gece' : 'gun')); b && b.click(); g.to(tur, { v: tur.v - (tur.v % 180) + 180, duration: AZ ? 0 : 1.2, ease: 'InOut', overwrite: true }); });

      const ciz = () => {
        const boy = yol.clientHeight, r = yol.getBoundingClientRect(), p = oran(), y = boy * p, b = boy * (no === 2 ? .035 : .06);
        const u = ad.getBoundingClientRect(), tepe = u.top + u.height * .15 - 36; kesik = u.bottom > r.top - 200 ? kis((r.bottom - tepe) / boy) : 0;
        const dip = boy * (1 - kesik); if (say) say.textContent = iki(Math.round(p * 100));
        tut.style.transform = `translateY(${y}px)`; tut.style.opacity = dip > y + 12 ? 1 : 0;
        ust.style.top = 0; ust.style.height = Math.max(0, Math.min(dip, y - b)) + 'px'; alt.style.top = y + b + 'px'; alt.style.height = Math.max(0, dip - y - b) + 'px';
      };
      const surukle = e => { const r = yol.getBoundingClientRect(); kaydirGit(kis((e.clientY - r.top) / r.height) * (H.scrollHeight - innerHeight), { duration: 2.2 }); };
      tut.addEventListener('pointerdown', e => { sur = true; tut.setPointerCapture(e.pointerId); e.preventDefault(); }); tut.addEventListener('pointermove', e => { if (sur) surukle(e); });
      ['pointerup', 'pointercancel'].forEach(t => tut.addEventListener(t, () => { sur = false; }));

      const KREM = 'var(--krem)', LAC = 'var(--lacivert)'; let y0 = -1, sayac = 0, temizK = 0, cekili = false;
      const bak = () => {
        tonlu.forEach(t => { const r = t.getBoundingClientRect(); if (r.height) t.style.color = acikZemin(kis(r.left + r.width / 2, 1, innerWidth - 2), kis(r.top + r.height / 2, 1, innerHeight - 2)) ? LAC : KREM; });
        const v = lenis ? lenis.velocity * 9 : 0, r = h.getBoundingClientRect(), c = yol.getBoundingClientRect(), pay = 12;
        const kutu = [{ left: r.left - pay, right: r.right + pay, top: r.top - pay + Math.min(0, v), bottom: r.bottom + pay + Math.max(0, v) }, { left: c.left + c.width / 2 - 26, right: c.left + c.width / 2 + 26, top: c.top + Math.min(0, v), bottom: c.top + c.height * (1 - kesik) + (kesik ? 0 : Math.max(0, v)) }];
        const acilis = ad.getBoundingClientRect(), dolu = (acilis.top + acilis.height * .15 < r.bottom + 24 && acilis.bottom > 0) || kutu.some((k, i) => (i === 0 || kesik < .98) && yaziVar(k, scrollY < innerHeight ? bolumler.slice(1) : bolumler)) || (T.cicekOran && (T.cicekOran(r) > (cekili ? .06 : .16) || T.cicekOran(kutu[1].width ? kutu[1] : { ...kutu[1], width: 52, height: kutu[1].bottom - kutu[1].top }) > (cekili ? .16 : .34)));
        kok.classList.toggle('acik', !(son && son.getBoundingClientRect().top < innerHeight * .8));
        cekili = dolu; temizK = dolu ? 0 : temizK + 1; if (dolu) kok.classList.add('cekil'); else if (temizK > 6) kok.classList.remove('cekil');
      };
      const adim = (t, dt) => {
        if (no === 2) { const d = tur.v + oran() * 180; don.style.transform = `rotate(${d.toFixed(2)}deg)`; kok.classList.toggle('ay', Math.cos(d * Math.PI / 180) < 0); }
        else if (!AZ) { const v = lenis ? lenis.velocity : 0; if (Math.abs(v) > .1) yon = Math.sign(v); hiz += (24 + 10 * Math.abs(v) - hiz) * Math.min(1, dt / (Math.abs(v) > .1 ? 300 : 1200) * 4); a += yon * hiz * dt / 1000; don.style.transform = `rotate(${a.toFixed(2)}deg)`; }
        if (scrollY !== y0) { y0 = scrollY; ciz(); }
        if (++sayac % 5 === 0) bak();
      };
      const olc = () => { y0 = -1; }; g.ticker.add(adim); addEventListener('resize', olc); document.fonts.ready.then(olc);
      temizle.push(() => { g.ticker.remove(adim); removeEventListener('resize', olc); kok.remove(); H.classList.remove('yan' + no); });
    },
  };
})();
