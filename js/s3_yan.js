(function () {
  'use strict';
  const T = window.TOB = window.TOB || {}; T.s3 = T.s3 || {};
  const no = +new URLSearchParams(location.search).get('cizgi'), H = document.documentElement;
  if (![1, 2, 3].includes(no) || !matchMedia('(min-width:992px)').matches) return;
  H.classList.add('yan' + no);
  const BOL = [['Yalıkavak', '.kr-b'], ['Üç neden', '.ndn-giris'], ['Konum', '[aria-label="Konum"]'], ['Film', '.film-b'], ['Konutlar', '.tp-alan'], ['Sosyal alanlar', '.ss-alan'], ['İç mekân', '.im-alan'], ['Mimari', '.mim-b'], ['İletişim', '.kp-alan']];
  const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), iki = n => String(n).padStart(2, '0');
  const el = (cls, ic = '', et = 'div') => { const e = document.createElement(et); e.className = cls; e.innerHTML = ic; return e; };

  const HALKA = '<div class="yan-halkali" data-ton><svg class="yan-halka" viewBox="0 0 120 120"><defs><path id="yan-yol" d="M60 60m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"/></defs><text><textPath href="#yan-yol" textLength="314.16" lengthAdjust="spacing" lang="en">The One Bodrum · Yalıkavak · Bodrum · </textPath></text></svg><span class="isaret"></span></div>';

  function acikZemin(x, y) {
    for (const e of document.elementsFromPoint(x, y)) {
      if (e.closest('.yan,.ust-s')) continue;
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
      if (MOBIL) return;
      const ana = main.dataset.sayfa === 'ana', tonlu = []; if (no === 1) H.classList.toggle('yan1', ana);
      let kok = null, halka = null, ciz = () => {};
      const bolumler = qa('.bolum', main), son = q('#alt', main) || q('[data-alt]', main), bit = no === 1 ? son : q('.dgr-b', main) || son;
      const yerler = ana ? BOL.map(([ad, s]) => ({ ad, el: q(s, main) })).filter(b => b.el) : [];
      const olc = () => { const v = innerHeight; yerler.forEach(b => { b.ust = b.el.getBoundingClientRect().top + scrollY; }); yerler.forEach((b, i) => { b.bas = b.ust - v * .5; b.son = i + 1 < yerler.length ? yerler[i + 1].ust - v * .5 : (bit ? bit.getBoundingClientRect().top + scrollY : H.scrollHeight - v) - v * .9; }); };
      const git = i => { olc(); kaydirGit(yerler[i].ust + 2, { duration: 2.6 }); };

      if (ana && no === 1) {
        kok = el('yan y1', HALKA + '<div class="y1-y"><span class="y1-c" data-ton></span><span class="y1-n" data-ton><b>00</b></span><span class="y1-c" data-ton></span></div>'); kok.setAttribute('aria-hidden', 'true');
        halka = kok.querySelector('.yan-halka'); const yol = kok.lastChild, [ust, tut, alt] = yol.children, say = tut.firstChild; let sur = false;
        ciz = () => { const boy = yol.clientHeight, p = kis(scrollY / (H.scrollHeight - innerHeight)), y = boy * p, bosluk = boy * .075; say.textContent = iki(Math.round(p * 100)); tut.style.transform = `translateY(${y}px)`; ust.style.top = 0; ust.style.height = Math.max(0, y - bosluk) + 'px'; alt.style.top = Math.min(boy, y + bosluk) + 'px'; alt.style.height = Math.max(0, boy - y - bosluk) + 'px'; alt.style.opacity = .35; };
        const surukle = e => { const r = yol.getBoundingClientRect(); kaydirGit(kis((e.clientY - r.top) / r.height) * (H.scrollHeight - innerHeight), { duration: 2.2 }); };
        tut.addEventListener('pointerdown', e => { sur = true; tut.setPointerCapture(e.pointerId); e.preventDefault(); }); tut.addEventListener('pointermove', e => { if (sur) surukle(e); });
        ['pointerup', 'pointercancel'].forEach(t => tut.addEventListener(t, () => { sur = false; }));
      }
      if (ana && no === 2) {
        kok = el('yan y2', yerler.map(b => `<button class="y2-b" type="button" data-ton aria-label="${b.ad}"><i></i><span class="y2-ad">${b.ad}</span><i></i></button>`).join(''), 'nav'); kok.setAttribute('aria-label', 'Bölümler');
        const d = [...kok.children]; let onceki = -1;
        d.forEach((x, i) => x.addEventListener('click', () => git(i)));
        const adOlc = () => d.forEach(x => { const h = x.children[1].offsetHeight; x.style.setProperty('--yari', h / 2 + 9 + 'px'); x.style.setProperty('--boy', h + 74 + 'px'); });
        document.fonts.ready.then(adOlc); requestAnimationFrame(adOlc);
        ciz = () => { let s = 0; yerler.forEach((b, i) => { const p = kis((scrollY - b.bas) / (b.son - b.bas)); d[i].style.setProperty('--p', p.toFixed(4)); if (scrollY >= b.bas) s = i; }); if (s !== onceki) { onceki = s; d.forEach((x, i) => { x.classList.toggle('simdi', i === s); x.setAttribute('aria-current', i === s); }); } };
      }
      if (ana && no === 3) {
        const svg = T.birSvg().replace(/gk-kes/g, 'y3-kes');
        kok = el('yan y3', `<button class="y3-d" type="button" data-ton aria-label="Bölümler">${svg.replace('<svg', '<svg class="iz"')}${svg.replace('<svg', '<svg class="dolu"')}</button><div class="y3-l">${yerler.map(b => `<button type="button">${b.ad}</button>`).join('')}</div>`, 'nav'); kok.setAttribute('aria-label', 'Bölümler');
        const dik = [...kok.querySelectorAll('.dolu line')], yay = [...kok.querySelectorAll('.dolu path[pathLength]')], l = [...kok.querySelectorAll('.y3-l button')], bas0 = dik.map(x => +x.getAttribute('y1')), TAB = +dik[0].getAttribute('y2');
        yay.forEach(p => { p.style.strokeDasharray = '1 1.1'; }); l.forEach((x, i) => x.addEventListener('click', () => git(i)));
        ciz = () => { let s = 0; yerler.forEach((b, i) => { const p = kis((scrollY - b.bas) / (b.son - b.bas)); if (scrollY >= b.bas) s = i; dik[i].setAttribute('y1', (TAB + (bas0[i] - TAB) * kis(p / .72)).toFixed(1)); yay[i].style.strokeDashoffset = (1.05 * (1 - kis((p - .6) / .4))).toFixed(4); }); l.forEach((x, i) => x.classList.toggle('simdi', i === s)); };
      }
      if (kok) { document.body.append(kok); tonlu.push(...kok.querySelectorAll('[data-ton]')); }

      const KREM = 'var(--krem)', LAC = 'var(--lacivert)';
      let y0 = -1, sayac = 0, a = 0, hiz = 30, yon = 1, temizK = 0, cekili = false;
      const bak = () => {
        tonlu.forEach(t => { const r = t.getBoundingClientRect(); if (!r.height) return; const v = acikZemin(kis(r.left + r.width / 2, 1, innerWidth - 2), kis(r.top + r.height / 2, 1, innerHeight - 2)) ? LAC : KREM; t.style.color = v; });
        if (!kok) return;
        const r = kok.getBoundingClientRect(), pay = 10, kutular = no === 1
          ? [...kok.children].map((e, i) => { const c = e.getBoundingClientRect(), d = i ? c.width * .32 : 0; return { left: c.left + d - pay, right: c.right - d + pay, top: c.top - pay, bottom: c.bottom + pay }; })
          : [{ left: r.left - pay - 40, right: r.right + pay, top: r.top - pay, bottom: r.bottom + pay }];
        kok.classList.toggle('acik', scrollY > (no === 1 && yerler[0] ? yerler[0].bas : innerHeight * .75) && !(bit && bit.getBoundingClientRect().top < innerHeight * .72));
        const v = kutular.some(k => yaziVar(k, bolumler)) || (no > 1 && T.cicekOran && T.cicekOran(r) > (cekili ? .12 : .3)); cekili = v; temizK = v ? 0 : temizK + 1; if (v) kok.classList.add('cekil'); else if (temizK > 5) kok.classList.remove('cekil');
      };
      const adim = (t, dt) => {
        if (halka && !AZ) { const v = lenis ? lenis.velocity : 0; if (Math.abs(v) > .1) yon = Math.sign(v); hiz += (30 + 10 * Math.abs(v) - hiz) * Math.min(1, dt / (Math.abs(v) > .1 ? 300 : 1200) * 4); a += yon * hiz * dt / 1000; halka.style.transform = `rotate(${a.toFixed(2)}deg)`; }
        if (scrollY !== y0 && kok) { if (sayac % 30 === 0) olc(); y0 = scrollY; ciz(); }
        if (++sayac % 8 === 0) bak();
      };
      olc(); g.ticker.add(adim); addEventListener('resize', olc);
      temizle.push(() => { g.ticker.remove(adim); removeEventListener('resize', olc); if (kok) kok.remove(); });
    },
  };
})();
