(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const H = document.documentElement;
  if (new URLSearchParams(location.search).get('cizgi') !== '1' || !matchMedia('(min-width:992px)').matches) return;
  const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), iki = n => String(n).padStart(2, '0');
  const HALKA = '<svg class="halka" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="halka-yolu" d="M10 60a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/></defs><text><textPath href="#halka-yolu" textLength="314.16" lengthAdjust="spacing" lang="en">The One Bodrum · Yalıkavak · Bodrum · </textPath></text></svg>';

  function acikZemin(x, y) {
    for (const e of document.elementsFromPoint(x, y)) {
      if (e.closest('.yn-c,.ust-s,.ac-yazi')) continue;
      if (e.matches('.ndn-giris')) { const r = e.getBoundingClientRect(), c = r.width / 2, dx = x - r.left - c; if (y > r.top + c - Math.sqrt(Math.max(0, c * c - dx * dx))) return true; continue; }
      const mim = e.closest('.mim-b'); if (mim) return +getComputedStyle(mim.querySelector('.ln-p')).opacity < .45;
      if (e.matches('.bolum.t-gok,.bolum.t-acik')) return true;
      if (e.matches('img,video,canvas')) { if (e.matches('[data-cicek]') || e.closest('.cicek')) continue; return false; }
      const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g); if (!m || (m.length > 3 && +m[3] < .9)) continue;
      return .2126 * m[0] + .7152 * m[1] + .0722 * m[2] > 140;
    }
    return false;
  }
  const ustte = (b, x, y) => { const e = document.elementsFromPoint(kis(x, 1, innerWidth - 2), kis(y, 1, innerHeight - 2)).find(e => !e.closest('.ust-s,.yn-c') && e.closest('.bolum')); return !e || e.closest('.bolum') === b; };
  const aralik = document.createRange();
  function yaziVar(k, bolumler) {
    for (const b of bolumler) {
      const r = b.getBoundingClientRect(); if (r.bottom < k.top || r.top > k.bottom) continue;
      const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode; if (!n.data.trim()) continue;
        aralik.selectNodeContents(n); const c = aralik.getBoundingClientRect();
        if (c.width && c.left < k.right && c.right > k.left && c.top < k.bottom && c.bottom > k.top && n.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && ustte(b, (Math.max(c.left, k.left) + Math.min(c.right, k.right)) / 2, (Math.max(c.top, k.top) + Math.min(c.bottom, k.bottom)) / 2)) return true;
      }
    }
    return false;
  }

  T.s3.yan = {
    kur(main, { q, qa, g, MOBIL, AZ, temizle, lenis, kaydirGit }) {
      const ana = !MOBIL && main.dataset.sayfa === 'ana'; H.classList.toggle('yan-var', ana); H.classList.remove('yan1'); if (!ana) return;
      let on = false; const gecis = () => { const v = H.classList.contains('yan1'); if (v === on) return; on = v; if (!v) parca.forEach(p => { p.e.classList.remove('cekil'); p.e.style.removeProperty('--m'); p.temiz = 9; }); else bak(); };
      const logo = q('.ust-logo'); logo.insertAdjacentHTML('beforeend', HALKA); const halka = logo.lastElementChild;
      const yol = document.createElement('div'); yol.className = 'yn-c'; yol.setAttribute('aria-hidden', 'true'); yol.innerHTML = '<i class="ust"></i><span class="yn-n">00</span><i class="alt"></i>'; document.body.append(yol);
      const [ust, tut, alt] = yol.children, bolumler = qa('.bolum', main), parca = [...['.ust-logo', '.ust-konut', '.ust-talep', '.ust-ilt'].map(s => q(s)), yol].map(e => ({ e, temiz: 9 }));
      const dev = q('.ab-ad', main) || q('.ab-ad'), oran = () => kis(scrollY / (H.scrollHeight - innerHeight)); let a = 0, hiz = 30, yon = 1, y0 = -1, sayac = 0, sur = false;
      const ciz = () => { const p = oran(), boy = yol.clientHeight, y = boy * p, b = yol.clientWidth / 2; tut.textContent = iki(Math.round(p * 100)); tut.style.transform = `translateY(${y}px)`; ust.style.top = 0; ust.style.height = Math.max(0, y - b) + 'px'; alt.style.top = y + b + 'px'; alt.style.height = Math.max(0, boy - y - b) + 'px'; };
      const surukle = e => { const r = yol.getBoundingClientRect(); kaydirGit(kis((e.clientY - r.top) / r.height) * (H.scrollHeight - innerHeight), { duration: 2.2 }); };
      tut.addEventListener('pointerdown', e => { sur = true; tut.setPointerCapture(e.pointerId); e.preventDefault(); }); tut.addEventListener('pointermove', e => { if (sur) surukle(e); }); ['pointerup', 'pointercancel'].forEach(t => tut.addEventListener(t, () => { sur = false; }));
      const bak = () => {
        if (!H.classList.contains('yan1')) return;
        const v = lenis ? lenis.velocity * 8 : 0;
        parca.forEach(p => {
          const r = p.e.getBoundingClientRect(), c = p.e === yol, m = acikZemin(kis(r.left + r.width / 2, 1, innerWidth - 2), kis(r.top + r.height / 2, 1, innerHeight - 2)) ? 'var(--lacivert)' : 'var(--krem)', k = { left: r.left - 6, right: r.right + 6, top: r.top - 8 + Math.min(0, v), bottom: r.bottom + 8 + Math.max(0, v), width: r.width + 12 }; k.height = k.bottom - k.top;
          if (c) { [ust, tut, alt].forEach(e => { const b = e.getBoundingClientRect(); if (b.height) e.style.color = acikZemin(kis(b.left + b.width / 2, 1, innerWidth - 2), kis(b.top + b.height / 2, 1, innerHeight - 2)) ? 'var(--lacivert)' : 'var(--krem)'; }); return; }
          p.e.style.setProperty('--m', m);
          if (p.e.classList.contains('ust-logo')) return;
          const cekik = p.e.classList.contains('cekil'), dolu = yaziVar(k, bolumler) || (T.cicekOran && T.cicekOran(k) > (cekik ? .03 : .1)); p.temiz = dolu ? 0 : p.temiz + 1;
          if (dolu) p.e.classList.add('cekil'); else if (p.temiz > 5) p.e.classList.remove('cekil');
        });
      };
      const adim = (t, dt) => {
        if (!AZ) { const v = lenis ? lenis.velocity : 0; if (Math.abs(v) > .1) yon = Math.sign(v); hiz += (30 + 10 * Math.abs(v) - hiz) * Math.min(1, dt / (Math.abs(v) > .1 ? 75 : 300)); a += yon * hiz * dt / 1000; halka.style.transform = `rotate(${a.toFixed(2)}deg)`; }
        if (scrollY !== y0) { y0 = scrollY; ciz(); if (dev) { const son = H.scrollHeight - innerHeight * 2.2 < scrollY, k = son ? Math.min(0, dev.getBoundingClientRect().top - 12 - (yol.offsetTop + yol.offsetHeight + tut.offsetHeight / 2)) : 0; yol.style.translate = `0 ${Math.max(k, -(yol.offsetTop - innerHeight * .2)).toFixed(1)}px`; } }
        gecis();
        if (++sayac % 5 === 0) bak();
      };
      const olc = () => { y0 = -1; }; T.s3.ust.yenile(); g.ticker.add(adim); addEventListener('resize', olc); document.fonts.ready.then(olc);
      temizle.push(() => { g.ticker.remove(adim); removeEventListener('resize', olc); halka.remove(); yol.remove(); parca.forEach(p => { p.e.classList.remove('cekil'); p.e.style.removeProperty('--m'); }); H.classList.remove('yan1', 'yan-git', 'yan-var'); });
    },
  };
})();
