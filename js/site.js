(() => {
  'use strict';
  window.TOB_HAZIR = true;
  const H = document.documentElement, M = window.TOB_M || {};
  if (!H.classList.contains('js') && !matchMedia('(prefers-reduced-motion: reduce)').matches) { H.classList.add('js'); const o = document.querySelector('[data-onyukleme]'); o && o.remove(); }
  const g = window.gsap, ST = window.ScrollTrigger;
  if (!g || !ST || !window.SplitText || !window.CustomEase) { H.classList.remove('js'); return; }
  g.registerPlugin(ST, SplitText, CustomEase);
  if (/^(ar|fa|hi)$/.test(H.lang)) { const kur = SplitText.create.bind(SplitText); SplitText.create = (el, o) => { const s = kur(el, { ...o, type: o.type.replace(/words,chars|chars/, 'words'), wordsClass: 'kelime harf' }); s.chars = s.words; return s; }; }

  const AZ = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mob = () => innerWidth < 992;
  const q = (s, k = document) => k.querySelector(s);
  const qa = (s, k = document) => [...k.querySelectorAll(s)];
  const iki = n => String(n).padStart(2, '0');
  const SAFARI = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  CustomEase.create('InOut', '.75,0,.25,1');
  CustomEase.create('Out', '.25,1,.5,1');
  CustomEase.create('In', '.5,0,.75,0');
  CustomEase.create('Ease', '.25,.1,.25,1');
  CustomEase.create('Write', '.333,0,.667,1');
  CustomEase.create('diveIn', '.6,0,0,1');
  CustomEase.create('horScroll', '.25,0,.75,1');
  CustomEase.create('loaderEase', 'M0,0,C0,0,0.13,0.34,0.238,0.442,0.305,0.506,0.322,0.514,0.396,0.54,0.478,0.568,0.468,0.56,0.522,0.584,0.572,0.606,0.61,0.719,0.714,0.826,0.798,0.912,1,1,1,1');
  const D = { s: .4, m: .8, l: 1.2 };

  let lenis = null;
  if (!AZ && window.Lenis) {
    lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, touchMultiplier: 2 });
    lenis.on('scroll', ST.update);
    g.ticker.add(t => lenis.raf(t * 1000));
    g.ticker.lagSmoothing(0);
  }
  (window.TOB = window.TOB || {}).lenis = lenis;
  window.__hareket = { lenis, gsap: g, ScrollTrigger: ST };
  const kaydirGit = (y, o = {}) => { if (lenis) lenis.scrollTo(y, o); else scrollTo(0, typeof y === 'number' ? y : 0); };
  let kilitSay = 0;
  const kilit = ac => {
    kilitSay = Math.max(0, kilitSay + (ac ? 1 : -1));
    if (lenis) { kilitSay ? lenis.stop() : lenis.start(); }
    H.style.overflow = kilitSay ? 'hidden' : '';
  };

  let bolunen = [];
  function bol(el, tur) {
    if (el._bol) return el._bol;
    let s;
    if (tur === 'p') {
      const girinti = getComputedStyle(el).textIndent;
      s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'satir' });
      if (parseFloat(girinti) && s.lines[0]) s.lines[0].style.textIndent = girinti;
    }
    else if (tur === 'h') s = SplitText.create(el, { type: 'words,chars', wordsClass: 'kelime', charsClass: 'harf' });
    else s = SplitText.create(el, { type: 'chars', charsClass: 'harf' });
    el._bol = s; bolunen.push(el);
    return s;
  }
  const rem = () => parseFloat(getComputedStyle(H).fontSize);
  const birlestir = el => { if (!MOBIL || !el._bol || q('a,button', el)) return; el._bol.revert(); delete el._bol; bolunen = bolunen.filter(x => x !== el); };
  const HAR = {
    h: {
      bas: el => g.set(bol(el, 'h').chars, { opacity: 0, yPercent: 50, rotateY: 90 }),
      ac: (el, d) => g.to(bol(el, 'h').chars, { opacity: 1, yPercent: 0, rotateY: 0, duration: D.l, ease: 'Out', stagger: .05, delay: d, overwrite: true, onComplete: () => birlestir(el) }),
      kapa: (el, d = 0) => g.to(bol(el, 'h').chars, { opacity: 0, yPercent: -50, rotateY: -90, duration: D.s, ease: 'In', stagger: .025, delay: d, overwrite: true }),
    },
    a: {
      bas: el => g.set(bol(el, 'a').chars, { opacity: 0, rotateX: 90, x: 10 * rem(), transformOrigin: 'center bottom' }),
      ac: (el, d) => g.to(bol(el, 'a').chars, { opacity: 1, rotateX: 0, x: 0, transformOrigin: 'center bottom', duration: D.l, ease: 'Out', stagger: .1, delay: d, overwrite: true }),
      kapa: (el, d = 0) => g.to(bol(el, 'a').chars, { opacity: 0, rotateX: -90, x: -10 * rem(), transformOrigin: 'center top', duration: D.s, ease: 'In', stagger: .05, delay: d, overwrite: true }),
    },
    p: {
      bas: el => g.set(bol(el, 'p').lines, { yPercent: MOBIL ? 150 : 110 }),
      ac: (el, d) => g.to(bol(el, 'p').lines, { yPercent: 0, duration: D.l, ease: 'Out', stagger: .1, delay: d, overwrite: true, onComplete: () => birlestir(el) }),
      kapa: (el, d = 0) => g.to(bol(el, 'p').lines, { yPercent: -110, duration: D.s, ease: 'In', stagger: .05, delay: d, overwrite: true }),
    },
    ctn: {
      bas: el => g.set(el, { opacity: 0, y: (mob() ? 11.54 : 3.333) * rem() }),
      ac: (el, d) => g.to(el, { opacity: 1, y: 0, duration: D.l, ease: 'Out', delay: d, overwrite: true }),
      kapa: (el, d = 0) => g.to(el, { opacity: 0, duration: D.s, ease: 'In', delay: d, overwrite: true }),
    },
    line: {
      bas: el => g.set(el, { clipPath: 'inset(0% 0% 100% 0%)' }),
      ac: (el, d) => g.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: D.l, ease: 'Out', delay: d, overwrite: true }),
      kapa: (el, d = 0) => g.to(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: D.s, ease: 'In', delay: d, overwrite: true }),
    },
    slide: {
      bas: el => { g.set(el, { clipPath: 'polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)' }); },
      ac: (el, d) => {
        const c = el.firstElementChild;
        g.fromTo(el, { clipPath: 'polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)' }, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: D.l, ease: 'InOut', delay: d, overwrite: true });
        if (c) g.fromTo(c, { scale: 1.5, xPercent: 25 }, { scale: 1, xPercent: 0, duration: D.l, ease: 'InOut', delay: d });
      },
      kapa: (el, d = 0) => {
        const c = el.firstElementChild;
        g.fromTo(el, { clipPath: 'polygon(0% 0%, 100% 0%, 125% 100%, 0% 100%)' }, { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', duration: D.l, ease: 'InOut', delay: d, overwrite: true });
        if (c) g.to(c, { scale: 1.5, xPercent: -25, duration: D.l, ease: 'InOut', delay: d });
      },
    },
  };
  const tur = el => (MOBIL && el.dataset.m) || el.dataset.rv || el.dataset.par;
  const har = el => HAR[tur(el)];
  let bekIO = null, akiyor = false; const sirada = [];
  const uyandir = el => { if (!el._bekler) return; el._bekler = false; bekIO && bekIO.unobserve(el); el.classList.remove('bekler'); HAR[tur(el)].bas(el); };
  const akit = () => { let el; while ((el = sirada.shift()) && !(el._bekler && el.isConnected)); if (!el) { akiyor = false; return; } uyandir(el); requestAnimationFrame(akit); };
  const beklet = el => {
    if (el._bekler) return; el._bekler = true; el.classList.add('bekler');
    bekIO = bekIO || new IntersectionObserver(ks => { ks.forEach(x => x.isIntersecting && sirada.push(x.target)); if (!akiyor && sirada.length) { akiyor = true; akit(); } }, { rootMargin: '120% 0px' });
    bekIO.observe(el);
  };
  const gizliYazi = el => { if (!MOBIL || !(el._bekler || el._gizli) || el.getClientRects().length) return false; el._bekler = false; el._gizli = true; bekIO && bekIO.unobserve(el); el.classList.remove('bekler'); return true; };
  const ac = (el, d = .3) => { if (gizliYazi(el)) return; uyandir(el); const h = har(el); return h && h.ac(el, d); };
  const kapa = (el, d) => { if (gizliYazi(el)) return; uyandir(el); const h = har(el); return h && h.kapa(el, d); };
  const bas = el => { const h = har(el); if (h && MOBIL && !el._bol && /^[hap]$/.test(tur(el)) && el.closest('main')) return beklet(el); return h && h.bas(el); };
  const grupAc = (els, d = .3) => els.forEach((el, i) => ac(el, d + i * .1));

  const UST = q('.ust');
  let temaEl = qa('[data-tema]');
  let menuAcik = false;
  function tema(el, z) {
    if (menuAcik) return;
    el.classList.remove('t-acik', 't-renk', 't-koyu', 't-gok');
    el.classList.add('t-' + z);
  }
  function temaHepsi(z) { temaEl.forEach(el => tema(el, z)); }
  { const N = 128, harita = {}; let n = 0;
    const oku = ad => { if (harita[ad] !== undefined) return; harita[ad] = null; const im = new Image();
      im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, N, N); const d = x.getImageData(0, 0, N, N).data, o = new Uint8Array(N * N); for (let i = 0; i < o.length; i++) { o[i] = d[i * 4] > 127 ? 1 : 0; } harita[ad] = o; };
      im.src = `/cicek/m/${ad}.png`; };
    window.TOB.cicekOran = k => { let d = 0; const c = qa('.cicek [data-cicek]').map(e => ({ ad: e.dataset.cicek, r: e.getBoundingClientRect(), b: e.closest('.bolum') })).filter(x => x.r.width && x.r.bottom > k.top && x.r.top < k.bottom && x.r.right > k.left && x.r.left < k.right);
      if (!c.length) return 0; c.forEach(x => { oku(x.ad); x.alt = x.b ? x.b.getBoundingClientRect() : { top: -1e9, bottom: 1e9 }; });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 24; j++) { const x = k.left + k.width * (i + .5) / 4, y = k.top + k.height * (j + .5) / 24; if (c.some(({ ad, r, alt }) => { const h = harita[ad]; if (!h || y > alt.bottom || y < alt.top) return false; const u = (x - r.left) / r.width, v = (y - r.top) / r.height; return u >= 0 && u < 1 && v >= 0 && v < 1 && h[(v * N | 0) * N + (u * N | 0)]; })) d++; }
      return d / 96; };
    const parca = qa('.ust-p').map(el => ({ el, ust: el, acik: false }));
    const bak = () => {
      if (MOBIL || n++ % 6) return;
      const c = qa('.cicek [data-cicek]').map(e => { const b = e.closest('.bolum'); return { ad: e.dataset.cicek, r: e.getBoundingClientRect(), alt: b ? b.getBoundingClientRect().bottom : 1e9 }; }).filter(x => x.r.width && x.r.bottom > 0 && x.r.top < innerHeight);
      c.forEach(x => oku(x.ad));
      parca.forEach(p => {
        let dolu = 0, say = 0;
        if (c.length && (p.ust.classList.contains('t-acik') || p.ust.classList.contains('t-gok'))) {
          const k = p.el.getBoundingClientRect(), P8 = 12, m = { left: k.left - P8 * 2, top: k.top - P8, width: k.width && k.width + P8 * 3, height: k.height + P8 * 2 };
          if (m.width) for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) {
            const x = m.left + m.width * (i + .5) / 12, y = m.top + m.height * (j + .5) / 5; say++;
            if (c.some(({ ad, r, alt }) => { const h = harita[ad]; if (!h || alt < m.top + m.height + P8) return false; const u = (x - r.left) / r.width, v = (y - r.top) / r.height; return u >= 0 && u < 1 && v >= 0 && v < 1 && h[(v * N | 0) * N + (u * N | 0)]; })) dolu++;
          }
        }
        const o = say ? dolu / say : 0, ac2 = p.acik ? o > 0 : o > .01;
        if (ac2 !== p.acik) { p.acik = ac2; p.el.classList.toggle('cicekte', ac2); }
      });
    }; g.ticker.add(bak); }

  let acikPencere = [];
  function pencereAc(ad) {
    const p = q(`[data-pencere-ad="${ad}"]`); if (!p || acikPencere.includes(p)) return;
    if (menuAcik) menuKapa();
    acikPencere.push(p); kilit(true);
    p.style.display = 'block'; p.setAttribute('aria-hidden', 'false');
    const k = q('.pen-k, .yasal-k', p), o = q('.pen-ort', p);
    g.fromTo(o, { opacity: 0 }, { opacity: 1, duration: D.l, ease: 'Out' });
    g.fromTo(k, { scale: 0, rotateX: -90, yPercent: -100, rotate: -25 }, { scale: 1, rotateX: 0, yPercent: 0, rotate: 0, duration: D.l, ease: 'Out', clearProps: 'transform' });
    if (ad === 'talep') {
      const sol = qa('.frm-el .a2, .frm-orta i', p);
      sol.forEach(el => { if (!el.dataset.par) el.dataset.par = el.tagName === 'I' ? 'line' : 'a'; bas(el); });
      g.set(sol, { visibility: 'inherit' });
      grupAc(sol, .4);
      setTimeout(() => { const i = q('input:not([type=hidden])', p); if (i && !mob()) i.focus({ preventScroll: true }); }, 600);
    }
    const kp = q('[data-kapat].hap', p); if (ad === 'yasal' && kp) setTimeout(() => kp.focus({ preventScroll: true }), 300);
  }
  function pencereKapa(p) {
    p = p || acikPencere[acikPencere.length - 1]; if (!p) return;
    acikPencere = acikPencere.filter(x => x !== p);
    const k = q('.pen-k, .yasal-k', p), o = q('.pen-ort', p);
    g.to(k, { rotateX: 90, yPercent: 200, rotate: 25, duration: D.m, ease: 'In' });
    g.to(o, { opacity: 0, duration: D.m, ease: 'In', onComplete: () => { p.style.display = ''; p.setAttribute('aria-hidden', 'true'); g.set(k, { clearProps: 'all' }); kilit(false); } });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-pencere]');
    if (a) { e.preventDefault(); pencereAc(a.dataset.pencere); return; }
    const y = e.target.closest('[data-yasal]');
    if (y) {
      e.preventDefault();
      const t = q('#yasal-' + y.dataset.yasal);
      q('#yasal-baslik').textContent = t.dataset.baslik;
      q('[data-yasal-metin]').textContent = t.content ? t.content.textContent : t.textContent;
      q('.yasal-k').scrollTop = 0;
      pencereAc('yasal'); return;
    }
    const k = e.target.closest('[data-kapat]');
    if (k) { e.preventDefault(); pencereKapa(k.closest('.pencere')); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (acikPencere.length) pencereKapa(); else if (menuAcik) menuKapa(); } });

  const formKur = window.TOB.formKur = (f, k) => {
    const ok = q('.frm-ok', k), hata = q('.frm-hata', k), bilgi = q('.frm-bilgi', k);
    const UC = 'https://www.theonebodrum.com/wp-admin/admin-ajax.php?action=tobh_contact';
    const uc = () => window.TOB_FORM_UCU || (/(^|\.)theonebodrum\.com$/.test(location.hostname) ? UC : '');
    const goster = (el, metin) => {
      [hata, bilgi].forEach(x => { x.style.display = 'none'; });
      if (!el) return;
      q('p', el).textContent = metin; el.style.display = 'block';
      g.fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: D.m, ease: 'Out' });
    };
    f.addEventListener('input', e => { const a = e.target.closest('.alan, .onay'); if (a) a.classList.remove('hata'); });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      let bos = false;
      qa('[required]', f).forEach(i => {
        const yanlis = i.type === 'checkbox' ? !i.checked : i.type === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim()) : !i.value.trim();
        i.closest('.alan, .onay').classList.toggle('hata', yanlis); if (yanlis) bos = true;
      });
      if (bos) { goster(hata, M.uyari || 'Lütfen yıldızlı alanları doğru doldurun ve KVKK onayını işaretleyin.'); return; }
      const v = new FormData(f);
      if (v.get('website')) return;
      const adres = uc();
      if (!adres) {
        window.TOB.formOnizleme = (window.TOB.formOnizleme || 0) + 1;
        goster(bilgi, M.onizleme || 'Önizleme: form gönderilmedi.');
        return;
      }
      const d = q('button[type=submit]', f); d.disabled = true;
      try {
        const r = await fetch(adres, { method: 'POST', body: v, headers: { 'X-Requested-With': 'fetch' } });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.ok) throw new Error('yanıt');
        goster(null);
        g.to(f, { opacity: 0, duration: D.s, ease: 'In', onComplete: () => {
          f.style.display = 'none'; ok.style.display = 'flex';
          g.fromTo(ok.children, { opacity: 0, y: 3.333 * rem() }, { opacity: 1, y: 0, duration: D.l, ease: 'Out', stagger: .1 });
        } });
      } catch (_) {
        goster(hata, M.hata || 'Bir sorun oluştu, lütfen tekrar deneyin ya da +90 (252) 606 00 01 numarasını arayın.');
      } finally { d.disabled = false; }
    });
  };
  { const f = q('.pencere [data-form]'); f && formKur(f, f.closest('.pen-k')); }

  const MM = q('#mmenu'), MD = q('.mob-dugme'), MA = MM ? qa('[data-mm-alt]', MM) : [];
  function altListe(d) { MA.forEach(b => { const v = b === d && b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', v); q('#' + b.getAttribute('aria-controls')).classList.toggle('acik', v); }); }
  function menuDurum(v) {
    H.classList.toggle('menu-acik', v); MM.setAttribute('aria-hidden', !v); MD.setAttribute('aria-expanded', v);
    qa('.e', MD).forEach((x, i) => x.classList.toggle('acik', i === +v));
  }
  function menuAc() {
    if (!MM || menuAcik) return;
    temaHepsi('koyu'); menuAcik = true; kilit(true); altListe(); q('.mm-p', MM).scrollTop = 0; menuDurum(true);
  }
  function menuKapa() {
    if (!menuAcik) return;
    menuAcik = false; menuDurum(false); kilit(false); temaYenile();
  }
  MD && MD.addEventListener('click', () => (menuAcik ? menuKapa() : menuAc()));
  MM && MM.addEventListener('click', e => { const ab = e.target.closest('[data-mm-alt]'); if (ab) altListe(ab); else if (e.target.closest('a,[data-mm-kapat]')) menuKapa(); });
  MM && MM.addEventListener('touchmove', e => { const p = q('.mm-p', MM); if (!p.contains(e.target) || p.scrollHeight <= p.clientHeight) e.preventDefault(); }, { passive: false });
  let temaYenile = () => {};

  const acilista = () => !!q('#hero') && scrollY < innerHeight * .7;
  function cerez() {
    const c = q('[data-cerez]'); if (!c) return;
    let k; try { k = localStorage.getItem('tob-cerez'); } catch (_) { k = 'yok'; }
    if (k) return;
    if (acilista()) { const bak = () => { if (acilista()) return; removeEventListener('scroll', bak); cerez(); }; addEventListener('scroll', bak, { passive: true }); return; }
    c.hidden = false;
    g.fromTo(q('.cerez-k', c), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: D.m, ease: 'Out', delay: .3 });
    qa('[data-cerez-sec]', c).forEach(b => b.addEventListener('click', e => {
      e.preventDefault();
      try { localStorage.setItem('tob-cerez', b.dataset.cerezSec); } catch (_) {}
      g.to(q('.cerez-k', c), { yPercent: 110, opacity: 0, duration: D.m, ease: 'In', onComplete: () => { c.hidden = true; } });
    }));
  }

  const baglan = el => { el._hz = true; const k = new AbortController(); if (el.closest('main')) temizle.push(() => { k.abort(); delete el._hz; }); return { signal: k.signal }; };
  function yonHazirla(y) {
    if (y._hz) return; const s = baglan(y);
    const [a, b] = qa(':scope > .yon-k > .yon-t', y); if (!a || !b) return;
    const sa = SplitText.create(a, { type: 'words,chars', charsClass: 'harf', mask: 'words' });
    const sb = SplitText.create(b, { type: 'words,chars', charsClass: 'harf', mask: 'words' });
    g.set(b, { opacity: 1 }); g.set(sb.chars, { yPercent: 100, opacity: 0 });
    const w = y.offsetWidth || 1;
    const st = (i, t) => (t.offsetLeft / w) * .2;
    const tetik = y.closest('.daire, .hap') || y;
    const gir = () => { g.to(sa.chars, { yPercent: -100, opacity: 0, duration: D.m, ease: 'Ease', stagger: st, overwrite: true }); g.to(sb.chars, { yPercent: 0, opacity: 1, duration: D.m, ease: 'Ease', stagger: st, overwrite: true }); };
    const cik = () => { g.to(sa.chars, { yPercent: 0, opacity: 1, duration: D.m, ease: 'Ease', stagger: st, overwrite: true }); g.to(sb.chars, { yPercent: 100, opacity: 0, duration: D.m, ease: 'Ease', stagger: st, overwrite: true }); };
    tetik.addEventListener('mouseenter', gir, s); tetik.addEventListener('mouseleave', cik, s);
  }
  function bagHazirla(b) {
    if (b._hz) return; const s = baglan(b);
    const [a, c] = qa('.bag-t', b); if (!a || !c) return;
    const la = SplitText.create(a, { type: 'lines,chars', linesClass: 'satir', charsClass: 'harf' });
    const lc = SplitText.create(c, { type: 'lines,chars', linesClass: 'satir', charsClass: 'harf' });
    const ciz = la.lines.map(l => { const c = document.createElement('span'); c.className = 'bag-cizgi'; l.appendChild(c); return c; });
    b.classList.add('bolundu');
    g.set(lc.chars, { opacity: 0, x: '.4em', yPercent: 25, rotateY: 90 });
    b.addEventListener('mouseenter', () => {
      g.to(la.chars, { x: '-.4em', yPercent: -25, rotateY: -90, opacity: 0, duration: D.m, ease: 'Out', stagger: .025, overwrite: true });
      g.to(lc.chars, { x: 0, yPercent: 0, rotateY: 0, opacity: 1, duration: D.m, ease: 'Out', stagger: .025, delay: .2, overwrite: true });
      g.to(ciz, { scaleX: 0, transformOrigin: 'right center', duration: D.s, ease: 'In', overwrite: true });
      g.to(ciz, { scaleX: 1, transformOrigin: 'left center', duration: D.m, ease: 'Out', delay: D.s });
    }, s);
    b.addEventListener('mouseleave', () => {
      g.to(lc.chars, { x: '.4em', yPercent: 25, rotateY: 90, opacity: 0, duration: D.m, ease: 'Out', stagger: .025, overwrite: true });
      g.to(la.chars, { x: 0, yPercent: 0, rotateY: 0, opacity: 1, duration: D.m, ease: 'Out', stagger: .025, delay: .2, overwrite: true });
    }, s);
  }
  function daireHazirla(d) {
    if (d._hz) return; const s = baglan(d);
    const yay = qa('.yay', d), y = q('.daire-y', d), C = 2 * Math.PI * 103.5;
    const tl = g.timeline({ paused: true }).fromTo(yay, { strokeDasharray: `${C * .0417} ${C}` }, { strokeDasharray: `${C * .5} ${C}`, duration: D.m, ease: 'InOut' });
    d.addEventListener('mouseenter', () => tl.play(), s);
    d.addEventListener('mousemove', e => {
      if (mob()) return;
      const r = d.getBoundingClientRect(), f = parseFloat(getComputedStyle(d).fontSize) * 25 / 16;
      const x = ((e.clientX - r.left) / r.width - .5) * f * 2, yy = ((e.clientY - r.top) / r.height - .5) * f * 2;
      g.to(d, { x, y: yy, duration: 1.6, ease: 'power4.out', overwrite: 'auto' });
      g.to(y, { x: x * .5, y: yy * .5, duration: 2, ease: 'power4.out', overwrite: 'auto' });
    }, s);
    d.addEventListener('mouseleave', () => {
      tl.reverse();
      g.to([d, y], { x: 0, y: 0, duration: 1.6, ease: 'elastic.out(1,.3)', overwrite: 'auto' });
    }, s);
  }
  function hoverKur(k) {
    qa('.yon:not(.l2-yon)', k).forEach(yonHazirla);
    qa('.bag', k).forEach(bagHazirla);
    qa('.daire:not([data-balon])', k).forEach(daireHazirla);
  }

  let yakinIO = null;
  function ondenAc(k) {
    const sira = []; let mesgul = false;
    const ilerle = () => {
      if (mesgul) return; const im = sira.shift(); if (!im) return;
      mesgul = true; const son = () => { mesgul = false; ilerle(); };
      im.decode().then(son, son);
    };
    yakinIO = new IntersectionObserver((ks, io) => { ks.forEach(x => {
      if (!x.isIntersecting) return; io.unobserve(x.target);
      const yeni = qa('img', x.target).filter(im => im.offsetWidth); yeni.forEach(indir); sira.push(...yeni);
      if (!AZ && !MOBIL) qa('video[data-cicek]', x.target).filter(v => v.offsetWidth).forEach(cicekYukle);
    }); ilerle(); }, { rootMargin: '300% 0px' });
    qa('.bolum', k).forEach(b => yakinIO.observe(b));
    if (MOBIL || (navigator.connection || {}).saveData) return;
    let dur = false; temizle.push(() => { dur = true; });
    const isci = async l => { while (!dur && l.length) { const im = l.shift(); indir(im); if (!im.complete) await new Promise(r => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); }); } };
    const basla = () => setTimeout(() => { const s = im => (im.closest('[data-dk]') ? 0 : 1), l = qa('img[loading=lazy]', k).filter(im => im.offsetWidth).sort((a, b) => s(a) - s(b));   for (let i = 0; i < 4; i++) isci(l); }, 600);
    if (document.readyState === 'complete') basla(); else addEventListener('load', basla, { once: true });
  }
  const indir = im => { if (im.loading === 'lazy') im.loading = 'eager'; };
  const cicekYukle = v => { if (v.src) return; v.preload = 'auto'; v.src = `/cicek/${v.dataset.cicek}.${SAFARI ? 'mov' : 'webm'}`; v.load(); };

  let cicekIO = null;
  function cicekler(k) {
    if (AZ) return;
    if (MOBIL) { window.TobRuzgar && temizle.push(TobRuzgar(qa('video[data-cicek]', k).filter(v => v.offsetWidth), g)); return; }
    if (!cicekIO) cicekIO = new IntersectionObserver(ks => ks.forEach(x => {
      const v = x.target;
      if (x.isIntersecting) {
        cicekYukle(v);
        const p = v.play(); if (p) p.catch(() => {});
      } else if (!v.paused) v.pause();
    }), { rootMargin: '25% 25%' });
    qa('video[data-cicek]', k).forEach(v => { window.TobTuval && TobTuval(v); cicekIO.observe(v); });
  }

  let ctx = null, temizle = [], MOBIL = mob();
  let ham = document.implementation.createHTMLDocument('').importNode(q('main#icerik'), true);
  function kaydirici(k, oto = true, sekme = false) {
    const sl = qa(sekme ? '.oln-o' : '.slayt', k); const n = sl.length; if (n < 2) return;
    const say = q('.say', k), fill = say && q('.say-c i', say), sn = say && q('[data-simdi]', say), sk = say && q('[data-sonraki]', say);
    const btn = sekme ? qa('[data-sekme]', k) : [], vurgu = q('[data-vurgu]', k);
    let i = 0, mesgul = false, ilerle = null, gorunur = false;
    const yaz = () => { if (sn) { sn.textContent = iki(i + 1); sk.textContent = iki((i + 1) % n + 1); } };
    const vurguGit = (ani) => { if (!vurgu || !btn[i]) return; g.to(vurgu, { y: btn[i].offsetTop, height: btn[i].offsetHeight, duration: ani ? 0 : D.m, ease: 'InOut' }); btn.forEach((b, j) => { b.classList.toggle('acik', j === i); b.setAttribute('aria-selected', j === i); }); };
    const parca = s => qa('[data-rv]', s);
    const sayac = () => {
      if (!oto || !fill) return;
      ilerle && ilerle.kill();
      g.set(fill, { width: '0%' });
      if (!gorunur) return;
      ilerle = g.to(fill, { width: '100%', duration: 6, ease: 'none', onComplete: () => git((i + 1) % n) });
    };
    function git(j) {
      if (j === i || mesgul) return; mesgul = true;
      const a = sl[i], b = sl[j];
      g.set(b, { display: 'block', position: 'relative' }); g.set(a, { position: 'absolute', inset: 0 });
      parca(a).forEach(el => kapa(el, 0));
      const pb = parca(b);
      pb.forEach(el => { bas(el); g.set(el, { visibility: 'inherit' }); });
      pb.filter(el => el.dataset.rv === 'slide').forEach(el => ac(el, 0));
      const hp = pb.filter(el => el.dataset.rv === 'h' || el.dataset.rv === 'p' || el.dataset.rv === 'a');
      hp.forEach((el, x) => ac(el, .8 + x * .05));
      pb.filter(el => el.dataset.rv === 'ctn' || el.dataset.rv === 'line').forEach(el => ac(el, 1.2));
      g.delayedCall(1.2, () => { g.set(a, { display: 'none', position: 'absolute' }); mesgul = false; });
      i = j; yaz(); vurguGit(); sayac();
    }
    sl.forEach((s, x) => { if (x) { g.set(s, { display: 'none' }); parca(s).forEach(bas); } });
    yaz(); vurguGit(true);
    if (say) { q('.geri', say).addEventListener('click', () => git((i - 1 + n) % n)); q('.ileri', say).addEventListener('click', () => git((i + 1) % n)); }
    btn.forEach((b, x) => b.addEventListener('click', () => git(x)));
    if (oto && fill) {
      const io = new IntersectionObserver(([x]) => { gorunur = x.isIntersecting; sayac(); }, { threshold: .2 });
      io.observe(k); temizle.push(() => { io.disconnect(); ilerle && ilerle.kill(); });
    }
    k._git = git;
  }

  function sigdir(el) {
    el.style.fontSize = '';
    const pa = el.parentElement, pc = getComputedStyle(pa), kap = q('.kap');
    let w = pa.clientWidth - parseFloat(pc.paddingLeft) - parseFloat(pc.paddingRight);
    if (kap) w = Math.min(w, innerWidth - 2 * parseFloat(getComputedStyle(kap).paddingLeft));
    const s = el.offsetWidth;
    if (s > 0) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * w / s * .975) + "px";
  }


  function sahneGunduzGece(main) {
    const GECIS = D.m, ESIK_SOL = .6, NABIZ_OLCEK = 1.6, NABIZ_SURE = D.l, NABIZ_ARA = .2, NABIZ_BEKLE = .4, KART_TAKIP = 2.4;
    const gw = q('[data-gece-w]', main); if (!gw) return;
    const gece = q('.ac-gece', gw), cz = q('.ac-sekme i', main), dugme = qa('[data-gun]', main);
    dugme.forEach(b => b.addEventListener('click', () => {
      const gc = b.dataset.gun === 'gece';
      dugme.forEach(x => { x.classList.toggle('acik', x === b); x.setAttribute('aria-pressed', x === b); });
      cz && cz.classList.toggle('gece', gc);
      g.to(gece, { opacity: gc ? 1 : 0, duration: GECIS, ease: 'InOut' });
      H.classList.toggle('gece', gc);
    }));
    if (MOBIL) return;
    qa('.igne', main).forEach(p => {
      const h = qa('.igne-h i', p);
      g.timeline({ repeat: -1, repeatDelay: NABIZ_BEKLE }).fromTo(h, { scale: 1, opacity: 1 }, { scale: NABIZ_OLCEK, opacity: 0, duration: NABIZ_SURE, ease: 'In', stagger: NABIZ_ARA });
      const kart = q(`[data-ipucu-k="${p.dataset.ipucu}"]`, main); if (!kart) return;
      const qx = g.quickTo(kart, 'x', { duration: KART_TAKIP, ease: 'power3' }), qy = g.quickTo(kart, 'y', { duration: KART_TAKIP, ease: 'power3' });
      let sabit = false, y1 = 0; const yk = y => { const b = kart.firstElementChild.offsetHeight / 2 + 16; return Math.min(innerHeight - b, Math.max(b, y)); };
      const ac = (x, y) => { if (!kart.classList.contains('acik')) { g.set(kart, { x, y: yk(y) }); kart.classList.toggle('solda', x > innerWidth * ESIK_SOL); kart.classList.add('acik'); p.classList.add('acik'); } qx(x); qy(yk(y)); };
      const kapat = () => { sabit = false; kart.classList.remove('acik'); p.classList.remove('acik'); };
      p.addEventListener('mouseenter', e => { if (!sabit) ac(e.clientX, e.clientY); });
      p.addEventListener('mousemove', e => { if (!sabit) ac(e.clientX, e.clientY); });
      p.addEventListener('mouseleave', () => { if (!sabit) kapat(); });
      p.addEventListener('click', () => { if (sabit) { kapat(); return; } const r = p.getBoundingClientRect(); ac(r.left + r.width / 2, r.top + r.height / 2); sabit = true; y1 = scrollY; });
      const dis = e => { if (sabit && !p.contains(e.target)) kapat(); }, kay = () => { if (sabit && Math.abs(scrollY - y1) > 60) kapat(); };
      document.addEventListener('pointerdown', dis); addEventListener('scroll', kay, { passive: true }); temizle.push(() => { document.removeEventListener('pointerdown', dis); removeEventListener('scroll', kay); });
    });
  }

  function sahneAcilisKaydirma(main) {
    const akis = t => .75 * t + .25 * t * t;
    const aa = q('.ac-alan', main); if (!aa || MOBIL) return;
    const zem = q('[data-ac-zemin]', aa);
    const bolum = son => ({ trigger: aa, start: () => 'top+=' + HERO_BAS * innerHeight + ' top', end: () => '+=' + son(), scrub: true, invalidateOnRefresh: true });
    g.timeline({ scrollTrigger: bolum(() => aa.offsetHeight - innerHeight) }).to(zem, { y: () => -(zem.offsetHeight - innerHeight), ease: akis });
  }

  const HERO_BAS = 0, HERO_SON = 2, AC_DUGME = 1.1, DURUS_EKRAN = .95;
  const kahramanBoyu = () => AC_DUGME * innerHeight;
  const bulutBas = () => HERO_SON * innerHeight;
  window.TOB.acilis = { kahraman: () => kahramanBoyu(), bulut: () => bulutBas(), gecis: () => innerHeight, durus: () => DURUS_EKRAN * innerHeight };

  function sahneAcilisDugme(main) {
    const PAY = 0;
    const m = q('[data-ac-merkez]', main), h1 = q('.ac-alan h1', main), aa = q('.ac-alan', main); if (!m || !h1) return;
    const d = q('.daire', m); d.dataset.par = 'ctn'; bas(d); g.set(d, { visibility: 'inherit' });
    if (MOBIL) return;
    let acik = false;
    const bak = () => {
      const cikti = -aa.getBoundingClientRect().top >= kahramanBoyu(aa) - 2;
      if (cikti === acik) return; acik = cikti;
      d.classList.toggle('acik', acik);
      acik ? ac(d, 0) : kapa(d);
    };
    ST.create({ trigger: aa, start: 'top top', end: 'bottom top', onUpdate: bak, onLeaveBack: bak, onRefresh: bak });
  }

  function sahneHava(main) {
    const ORAN = 2880 / 2520, ODAK_Y = .46, TIKLANMAZ = .1, GENIS = 1.32, KAY_BAS = .12, KAY_SON = 1, AD_X = [.35, .64];
    const aa = q('.ac-alan', main), kr = q('[data-kr-alan]', main), kat = q('[data-hava-kat]', main); if (!kr || !kat) return;
    const hg = q('[data-hava-g]', kat), gw = q('[data-gece-w]', main);
    if (MOBIL) return;
    const ks = q('[data-ks]', kat);
    const sinir = (v, a, b) => Math.min(Math.max(v, a), b);
    let genis = 0, pencere = 0; const sz = { p: 0 };
    const suz = p => { const yer = i => sinir(AD_X[i] * genis - pencere / 2, 0, genis - pencere), x = yer(0) + (yer(1) - yer(0)) * p; hg.style.transform = `translate3d(${-x.toFixed(2)}px,0,0)`; };
    const yerlestir = () => {
      const W = kat.clientWidth, Hh = kat.clientHeight; if (!W || !Hh) return;
      const w = Math.max(W * GENIS, Hh * ORAN), h = w / ORAN;
      hg.style.width = w + 'px'; hg.style.height = h + 'px';
      hg.style.top = sinir(Hh / 2 - ODAK_Y * h, Hh - h, 0) + 'px';
      hg.style.left = '0px'; hg.style.translate = 'none'; genis = w; pencere = W; suz(sz.p);
    };
    yerlestir(); ST.addEventListener('refreshInit', yerlestir); addEventListener('resize', yerlestir);
    temizle.push(() => { ST.removeEventListener('refreshInit', yerlestir); removeEventListener('resize', yerlestir); });
    if (aa && gw) { ST.create({ trigger: aa, start: () => 'top+=' + (bulutBas() + TIKLANMAZ * innerHeight) + ' top', invalidateOnRefresh: true, onEnter: () => gw.classList.add('bulutta'), onLeaveBack: () => gw.classList.remove('bulutta') });
      temizle.push(() => gw.classList.remove('bulutta')); }
    g.to(sz, { p: 1, ease: 'InOut', onUpdate: () => { suz(sz.p); sz.izle && sz.izle(); }, scrollTrigger: { trigger: kr, start: () => 'top+=' + KAY_BAS * innerHeight + ' top', end: () => 'top+=' + KAY_SON * innerHeight + ' top', scrub: .4, invalidateOnRefresh: true } });
    if (ks) sz.izle = koleksiyonSecimi(kr, kat, ks, () => sz.p);
  }

  function koleksiyonSecimi(kr, kat, ks, suzulme) {
    const GIRIS = 'top -8%';
    const linkler = qa('[data-ks-a]', ks), kel = linkler.map(a => q('.bag', a));
    const yak = k => { k ? kat.setAttribute('data-ks-on', k) : kat.removeAttribute('data-ks-on'); };
    let ust = null, gorunur = false;
    const izle = () => { yak(!gorunur ? null : ust || (suzulme() < .5 ? 'grand-valley' : 'paradise')); };
    linkler.forEach((a, i) => {
      const gir = () => { ust = a.dataset.ksA; izle(); kel[i] && kel[i].dispatchEvent(new Event('mouseenter')); };
      const cik = () => { ust = null; izle(); kel[i] && kel[i].dispatchEvent(new Event('mouseleave')); };
      a.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') gir(); }); a.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') cik(); });
      a.addEventListener('focus', () => { if (a.matches(':focus-visible')) gir(); }); a.addEventListener('blur', cik);
    });
    const parca = qa('.ks-m > *', ks);
    g.set(parca, { yPercent: 110 }); ks.inert = true;
    const goster = v => {
      kat.classList.toggle('ks-acik', v); ks.inert = !v; gorunur = v; izle();
      g.to(parca, v ? { yPercent: 0, duration: D.l, ease: 'Out', stagger: .1, overwrite: true } : { yPercent: -110, duration: D.s, ease: 'In', stagger: .05, overwrite: true });
    };
    ST.create({ trigger: kr, start: GIRIS, end: () => 'top+=' + (DURUS_EKRAN + 1) * innerHeight + ' top', invalidateOnRefresh: true,
      onEnter: () => goster(true), onEnterBack: () => goster(true), onLeave: () => goster(false), onLeaveBack: () => goster(false), onUpdate: izle });
    temizle.push(() => { yak(null); kat.classList.remove('ks-acik'); ks.inert = false; });
    return izle;
  }

  function sahneYatay(main) {
    const SCRUB = .25, BASLIK_BAS = [-5, 25, -15], BASLIK_SON = [5, -25, 25], GIRIS_CICEK_X = -25, ROTA_CICEK_Y = 25;
    const BILGI_OLCEK = .75, BILGI_Y = -20, BILGI_SCRUB = .5, ROTA_SURE = 2.4, ROTA_GECIKME = .8;
    const ya = q('[data-yatay]', main); if (!ya) return null;
    const rt = q('.rota-cizgi', ya), r = q('[data-rota]', ya);
    qa('.yty-baslik .sat', ya).forEach(x => x.removeAttribute('style'));
    if (MOBIL) {
      qa('[data-par]', ya).forEach(el => { el.dataset.rv = el.dataset.par; delete el.dataset.par; temizle.push(() => { el.dataset.par = el.dataset.rv; delete el.dataset.rv; }); });
      return null;
    }
    g.set(rt, { clipPath: 'inset(0% 100% 0% 0%)' });
    const rotaCiz = () => g.to(rt, { clipPath: 'inset(0% 0% 0% 0%)', duration: ROTA_SURE, ease: 'Out', delay: ROTA_GECIKME });
    const ray = q('[data-ray]', ya), pad = () => parseFloat(getComputedStyle(ya.parentElement).paddingLeft);
    const boy = () => { ya.style.height = Math.round(ray.scrollWidth + pad()) + 'px'; };
    boy(); ST.addEventListener('refreshInit', boy); temizle.push(() => { ST.removeEventListener('refreshInit', boy); ya.style.height = ''; });
    const yatay = g.to(ray, { x: () => -(ray.scrollWidth + pad() - innerWidth), ease: 'horScroll',
      scrollTrigger: { trigger: ya, start: '2.5% top', end: '97.5% bottom', scrub: SCRUB, invalidateOnRefresh: true } });
    g.fromTo(qa('.yty-baslik .sat', ya), { xPercent: i => BASLIK_BAS[i] }, { xPercent: i => BASLIK_SON[i], ease: 'none', scrollTrigger: { trigger: ya, start: 'top top', end: 'bottom bottom', scrub: SCRUB } });
    const gc = q('[data-giris]', ya); gc && g.to(gc, { xPercent: GIRIS_CICEK_X, ease: 'none', scrollTrigger: { trigger: ya, start: 'top top', end: 'bottom bottom', scrub: SCRUB } });
    const rc = q('[data-rota-cicek]', ya); rc && g.to(rc, { yPercent: ROTA_CICEK_Y, ease: 'none', scrollTrigger: { trigger: ya, start: 'bottom bottom', end: 'bottom top', scrub: SCRUB } });
    const lb = q('[data-loc-bilgi]', ya), li = q('[data-loc-ic]', ya), lp = qa('[data-par]', lb);
    lp.forEach(bas); g.set(lp, { visibility: 'inherit' });
    g.fromTo(li, { yPercent: BILGI_Y }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: lb, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    g.fromTo(li, { opacity: 0, scale: BILGI_OLCEK }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: { trigger: lb, start: 'top 30%', end: 'bottom bottom', scrub: BILGI_SCRUB } });
    ST.create({ trigger: lb, start: 'top 30%', onEnter: () => grupAc(lp, .1), onLeaveBack: () => lp.forEach(el => kapa(el)) });
    ST.create({ trigger: r, containerAnimation: yatay, start: 'left right', once: true, onEnter: rotaCiz });
    return yatay;
  }

  function sahneAkordeon(main) {
    const SURE = D.l, IKON_SURE = D.m, ACIK_ACI = -45, KAPALI_ACI = -90;
    const ak = qa('[data-akordeon]', main);
    ak.forEach(o => {
      const b = q('.dgr-k', o), ic = q('.dgr-ic', o), ar = q('.dgr-arti', o);
      b.addEventListener('click', () => {
        const acik = b.getAttribute('aria-expanded') === 'true';
        ak.forEach(x => {
          const xb = q('.dgr-k', x); if (xb.getAttribute('aria-expanded') !== 'true') return;
          xb.setAttribute('aria-expanded', 'false');
          g.to(q('.dgr-ic', x), { height: 0, duration: SURE, ease: 'Out', onComplete: () => ST.refresh() });
          g.to(q('.dgr-arti svg', x), { rotate: KAPALI_ACI, duration: IKON_SURE, ease: 'InOut', onComplete() { g.set(this.targets(), { rotate: 0 }); } });
        });
        if (!acik) {
          b.setAttribute('aria-expanded', 'true');
          g.to(ic, { height: 'auto', duration: SURE, ease: 'Out', onComplete: () => ST.refresh() });
          g.to(q('svg', ar), { rotate: ACIK_ACI, duration: IKON_SURE, ease: 'InOut' });
        }
      });
    });
  }

  function sahneParallax(main) {
    const IMG = 15, OUT = 20, IN = 20, CTN = 10, SCRUB = .5;
    if (MOBIL) return;
    qa('[data-px]', main).forEach(el => {
      const t = el.dataset.px;
      if (el.dataset.masa === 'off') return;
      const tr = el.closest('.resim') || el;
      const o = st => ({ ease: 'none', scrollTrigger: st });
      if (t === 'img') g.fromTo(el, { yPercent: -IMG }, { yPercent: IMG, ...o({ trigger: tr, start: 'top bottom', end: 'bottom top', scrub: SCRUB }) });
      else if (t === 'img-out') g.fromTo(el, { yPercent: 0 }, { yPercent: OUT, ...o({ trigger: tr, start: 'bottom bottom', end: 'bottom top', scrub: SCRUB }) });
      else if (t === 'img-in') {
        const oa = el.closest('[data-oln-alan]');
        g.fromTo(el, { yPercent: -IN }, { yPercent: 0, ...o(oa ? { trigger: oa, start: 'top bottom', end: 'top top', scrub: true } : { trigger: tr, start: 'top bottom', end: 'bottom bottom', scrub: true }) });
      } else if (t === 'ctn-down') g.fromTo(el, { yPercent: -CTN }, { yPercent: CTN, ...o({ trigger: el, start: 'top 125%', end: 'bottom -25%', scrub: SCRUB }) });
      else if (t === 'ctn-up') g.fromTo(el, { yPercent: CTN }, { yPercent: -CTN, ...o({ trigger: el, start: 'top 125%', end: 'bottom -25%', scrub: SCRUB }) });
    });
  }


  function dilSigdir(main) {
    if (/^(tr|en)$/.test(H.lang)) return;
    const W = innerWidth, pay = rem() * (mob() ? 24 / 4.16 : 3), r = document.createRange(), l = [];
    qa('.h1,.h2,.h3,.h4,.h5,.h6,.a1,.a2,.kus-t .p1', main).forEach(el => {
      if (el._sig || !el.firstChild || el.closest('.ab-ad')) return; r.selectNodeContents(el); const k = r.getBoundingClientRect(); if (!k.width) return;
      const genis = W - 2 * pay, sol = k.left >= 0 && k.left < W && getComputedStyle(el).textAlign !== 'center' ? Math.min(genis, W - pay * .8 - k.left) : genis, o = Math.min(sol / k.width, el.clientWidth && el.scrollWidth > el.clientWidth + 2 ? el.clientWidth / el.scrollWidth : 1);
      if (o < 1) l.push([el, Math.max(.4, o) * parseFloat(getComputedStyle(el).fontSize)]);
    });
    l.forEach(([el, b]) => { el._sig = true; el.style.fontSize = (b / rem()).toFixed(4) + 'rem'; });
  }
  function sayfaKur(main, bekle) {
    MOBIL = mob();
    temizle = [];
    temaHepsi((main.dataset.ust || 't-renk').slice(2));
    qa('[data-sigdir]', main).forEach(sigdir);
    dilSigdir(main);
    let yatay = null;
    ctx = g.context(() => {
      sahneGunduzGece(main);
      sahneAcilisKaydirma(main);
      sahneAcilisDugme(main);
      sahneHava(main);
      qa('[data-kayan]', main).forEach(k => kaydirici(k, true));
      qa('[data-sekmeler]', main).forEach(k => kaydirici(k, false, true));
      yatay = sahneYatay(main);
      sahneFilmUst(main);
    const fl = q('[data-film]', main); if (fl && window.Film) { window.Film.kur(fl); temizle.push(() => window.Film.sok()); }
      window.TOB.sahneler.kur(main, { q, qa, g, ST, D, MOBIL, AZ, rem, temizle, bas, ac, kapa, grupAc, lenis, kaydirGit });
      ['ust', 'acilis', 'sahne1', 'sahne2', 'yan', 'mobil'].forEach(k => { const s = (window.TOB.s3 || {})[k]; s && s.kur && s.kur(main, { q, qa, g, ST, D, MOBIL, AZ, rem, temizle, bas, ac, kapa, grupAc, lenis, kaydirGit, bol, tema, UST: () => temaEl }); });
      sahneAkordeon(main);
      sahneParallax(main);
      const alt = window.TOB.sayfalar && window.TOB.sayfalar[main.dataset.sayfa]; if (alt) alt(main, { q, qa, g, ST, D, MOBIL, AZ, rem, temizle, bas, ac, kapa, grupAc, lenis, kaydirGit, kilit });
      qa('[data-rv]', main).forEach(el => { if (!el.closest('.slayt:not(:first-child), .oln-o:not(:first-child)')) bas(el); });
      H.classList.add('rv-hazir');
      hoverKur(main);
      cicekler(main);
      ondenAc(main);
      temaYenile = () => (MOBIL ? temaHepsi((main.dataset.ust || 't-renk').slice(2)) : temaKur(main));
    }, main);
    temaKur(main);

    const surec = () => main.isConnected && ctx.add(() => {
      const gruplar = new Map();
      qa('[data-rv]', main).forEach(el => {
        if (el.closest('.slayt:not(:first-child), .oln-o:not(:first-child)')) return;
        const k = el.closest('.izgara, .bolucu, .isaret-sirasi, .ac-yazi, .ac-alt, .rota-k, .yty-3b, .kus-t, .tip-s, .oln-s, .dgr-o, .ic-gal') || el.parentElement;
        if (!gruplar.has(k)) gruplar.set(k, []);
        gruplar.get(k).push(el);
      });
      gruplar.forEach((els, k) => {
        const yana = yatay && k.closest('.yty-2, .yty-3');
        ST.create({ trigger: k, start: yana ? 'left right' : MOBIL ? k.closest('[data-hava-kat]') ? 'top 62%' : 'top 90%' : 'top bottom', containerAnimation: yana ? yatay : undefined, once: true, onEnter: () => grupAc(els, MOBIL ? .05 : .3) });
      });
      ST.refresh();
    });
    if (bekle) bekle.then(surec); else surec();
  }

  function sahneFilmUst(main) {
    const z = q('.film-tema > [data-zemin="renk"]', main), f = q('[data-film]', main), logo = q('.ust-logo'); if (!z || !f || !logo) return;
    const ort = () => logo.offsetTop + logo.offsetHeight / 2;
    ST.create({ trigger: z, start: () => 'top ' + ort() + 'px', end: 'max', invalidateOnRefresh: true, onEnter: () => f.classList.add('ust-koyu'), onLeaveBack: () => f.classList.remove('ust-koyu') });
    temizle.push(() => f.classList.remove('ust-koyu'));
  }

  function temaKur(main) {
    if (!ctx || MOBIL) return;
    ctx.add(() => {
      const alanlar = qa('[data-zemin]', main), sira = q('[data-ust-sira]'), kay = sira ? sira.getBoundingClientRect().top : 0;
      temaEl.forEach(el => {
        const r = el.getBoundingClientRect(); if (!r.width) return; const cx = r.left + r.width / 2, cy = r.top + r.height / 2 - (sira && sira.contains(el) ? kay : 0);
        alanlar.forEach(a => {
          const ar = a.getBoundingClientRect(); if (!ar.width || !ar.height || cx < ar.left || cx > ar.right) return;
          const arka = a.dataset.kemer; let bas = `top top+=${cy}`;
          if (arka) {
            const R = ar.width / 2, x = Math.max(0, Math.abs(cx - ar.left - R) - r.width * .3);
            bas = `top+=${R - Math.sqrt(Math.max(0, R * R - x * x))} top+=${cy}`;
          }
          ST.create({ trigger: a, start: bas, end: `bottom top+=${cy}`, onToggle: s => {
            const z = s.isActive ? a.dataset.zemin : arka && s.direction < 0 ? arka : ''; if (!z) return;
            tema(el, z);
          } });
        });
      });
    });
  }

  function sayfaSok() {
    temizle.forEach(f => { try { f(); } catch (_) {} });
    temizle = [];
    if (ctx) ctx.revert();
    ctx = null;
    bolunen = bolunen.filter(el => { if (!el.closest('main')) return true; el._bol.revert(); delete el._bol; return false; });
    ST.getAll().forEach(s => s.kill());
    if (cicekIO) { cicekIO.disconnect(); cicekIO = null; }
    if (yakinIO) { yakinIO.disconnect(); yakinIO = null; }
    if (bekIO) { bekIO.disconnect(); bekIO = null; } sirada.length = 0;
  }

  function onYukleme() {
    return new Promise(bitti => {
      const o = q('[data-onyukleme]');
      if (!o) return bitti();
      if (AZ) { o.remove(); return bitti(); }
      let ilk = true;
      try { ilk = !sessionStorage.getItem('tob-ziyaret'); sessionStorage.setItem('tob-ziyaret', '1'); } catch (_) {}
      const sec = new URLSearchParams(location.search).get('giris'), kur = (window.TOB.girisler || {})[sec], bir = !kur && sec !== '0' && window.TOB.girisBir;
      if (sec === '1') ilk = true;
      if (!bir) o.classList.remove('gok');
      if (kur) { ilk = true; o.classList.add('secenek'); }
      H.classList.add('oy-' + (ilk ? 'uzun' : 'kisa'));
      kilit(true); scrollTo(0, 0); lenis && lenis.scrollTo(0, { immediate: true });
      const usta = q('[data-ac-usta]');
      usta && g.set(usta, { scale: kur || mob() ? 1.15 : .75, transformOrigin: 'center top' });
      g.set(o, { '--kw': mob() ? '40vw' : '24vw', '--ky': '104vh' });
      const desen = q('.oy-desen', o), cer = q('.oy-cerceve', o), dolu = q('.oy-cizgi b', o);
      const parcalar = qa('[data-par]', o);
      parcalar.forEach(bas); g.set(parcalar, { visibility: 'inherit' });
      let sayfa = false, son = false, topla = null;
      const basla = () => { if (!sayfa) { sayfa = true; bitti(); } };
      const bit = () => {
        if (son) return; son = true;
        tl.kill(); topla && topla(); kilit(false); o.remove(); usta && g.set(usta, { clearProps: 'transform' });
        H.classList.remove('oy-uzun', 'oy-kisa'); H.classList.add('oy-bitti');
        basla(); cerez();
      };
      const tl = g.timeline({ onComplete: bit });
      if (bir && usta) { window.TOB.girisTl = tl; topla = bir({ tl, o, usta, g, ilk, mob: mob(), basla, bas, ac, kapa }); setTimeout(bit, 14000); return; }
      if (kur) {
        const W = innerWidth, Hh = innerHeight, yz = qa('.oy-alt [data-par], .oy-s [data-par], .oy-g [data-par]', o);
        const delik = d => { o.style.clipPath = d ? `path(evenodd,"M-9 -9H${W + 9}V${Hh + 9}H-9Z${d}")` : 'none'; };
        tl.add(() => yz.forEach((el, i) => ac(el, i * .1)), .2).to(desen, { opacity: .05, duration: D.l, ease: 'Out' }, .2).to(cer, { opacity: 1, duration: D.l, ease: 'Out' }, .2);
        window.TOB.girisTl = tl; const an = kur({ tl, o, g, delik, W, H: Hh, mob: mob() });
        tl.to(qa('.oy-ic', o), { opacity: 0, duration: .5, ease: 'In' }, an - .75);
        if (usta) {
          const r = usta.getBoundingClientRect(), yuk = Math.min(Hh * .42, Math.max(0, r.height - Hh * .86));
          tl.fromTo(usta, { y: -yuk }, { y: 0, duration: 1.6, ease: 'InOut' }, an - .75).to(usta, { scale: 1, duration: 1.6, ease: 'InOut' }, an - .75);
        }
        tl.add(basla, an); setTimeout(bit, 12000); return;
      }
      if (ilk) {
        tl.add(() => parcalar.forEach((el, i) => ac(el, (el.dataset.par === 'ctn' ? .4 : 0) + i * .1)), 0)
          .to(desen, { opacity: .05, duration: D.l, ease: 'Out' }, 1.2).to(cer, { opacity: 1, duration: D.l, ease: 'Out' }, 1.2)
          .fromTo(dolu, { yPercent: -100 }, { yPercent: 0, duration: 4, ease: 'loaderEase' }, 1.2)
          .to(o, { '--kw': mob() ? '50vw' : '36vw', '--ky': '15vh', duration: 1.5, ease: 'InOut' });
      } else {
        tl.to(desen, { opacity: .05, duration: D.l, ease: 'Out' }, 0).to(cer, { opacity: 1, duration: D.l, ease: 'Out' }, 0)
          .to(o, { '--kw': mob() ? '50vw' : '36vw', '--ky': '15vh', duration: 1.5, ease: 'InOut' }, 0);
      }
      tl.to(o, { '--kw': '125vw', '--ky': '-100vh', duration: 2.4, ease: 'diveIn' }, '<90%');
      if (usta) tl.to(usta, { scale: 1, duration: 1.5, ease: 'InOut' }, '<');
      tl.add(basla, '<25%');
      setTimeout(bit, ilk ? 15000 : 8000);
    });
  }

  (() => {
    if (!lenis) return;
    let z = null, yapis = false;
    lenis.on('scroll', () => {
      clearTimeout(z);
      z = setTimeout(() => {
        if (yapis || window.TOB.yapismaKapali || mob() || kilitSay || lenis.isScrolling === 'smooth' && Math.abs(lenis.velocity) > .05) return;
        let en = null, eb = 0;
        qa('main [data-snap]').forEach(s => {
          const r = s.getBoundingClientRect(); const v = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / innerHeight;
          if (v > eb) { eb = v; en = s; }
        });
        if (!en || eb <= .5) return;
        const r = en.getBoundingClientRect(); if (Math.abs(r.top) < 2) return;
        const yap = v => { yapis = window.TOB.yapisiyor = v; }; yap(true);
        lenis.scrollTo(en, { duration: 1.2, easing: CustomEase.get('Ease'), onComplete: () => yap(false) });
        setTimeout(() => yap(false), 1600);
      }, 40);
    });
  })();

  const DO = new RegExp('^/(' + [...new Set(qa('[data-dil]').map(a => a.dataset.dil))].join('|') + ')(?=/)');
  const dilAdres = () => { const y = location.pathname.replace(DO, ''); qa('[data-dil]').forEach(a => { a.href = (a.dataset.dil === 'tr' ? '' : '/' + a.dataset.dil) + y + location.search; }); };
  const DK = q('[data-dil-kutu]'), DD = DK && q('.dil-d', DK); let dy = 0;
  const dilListe = v => { if (!DK || DK.classList.contains('acik') === v) return; dy = scrollY; DK.classList.toggle('acik', v); DD.setAttribute('aria-expanded', v); };
  if (DK) {
    DD.addEventListener('click', () => dilListe(!DK.classList.contains('acik')));
    document.addEventListener('pointerdown', e => { if (!DK.contains(e.target)) dilListe(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && DK.classList.contains('acik')) { dilListe(false); DD.focus(); } });
    addEventListener('scroll', () => { if (Math.abs(scrollY - dy) > 40) dilListe(false); }, { passive: true });
  }

  let gecis = false;
  async function sayfaGit(url, it) {
    if (gecis) return; gecis = true;
    try {
      const perde = AZ ? null : window.TOB.gecisPerde, ort = perde && perde.kapat();
      const r = await fetch(url, { headers: { 'X-Requested-With': 'tob-gecis' } });
      if (!r.ok) throw new Error(r.status);
      const d = new DOMParser().parseFromString(await r.text(), 'text/html');
      const yeni = d.querySelector('main#icerik'); if (!yeni) throw new Error('main yok');
      const eski = q('main#icerik');
      if (acikPencere.length) pencereKapa();
      if (menuAcik) menuKapa();
      if (ort) await ort; else await g.to(eski, { opacity: 0, duration: D.m, ease: 'In' });
      if (it) history.pushState({ tob: 1 }, '', url);
      sayfaSok();
      setTimeout(() => { lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0); }, 60);
      await new Promise(rs => setTimeout(rs, 80));
      document.title = d.title;
      ['meta[name="description"]', 'link[rel="canonical"]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]'].forEach(s => {
        const a = q(s), b = d.querySelector(s); if (a && b) a.replaceWith(b.cloneNode(true));
      });
      const kir = q('.kirinti'), kirY = d.querySelector('.kirinti');
      if (kir) kir.remove(); if (kirY) q('.ust').after(document.importNode(kirY, true));
      dilAdres();
      temaEl = qa('[data-tema]');
      const m = document.importNode(ham = yeni, true);
      eski.replaceWith(m);
      sayfaKur(m);
      hoverKur(q('.kirinti') || document.createElement('i'));
      const ilkFoto = qa('img', m).slice(0, 3).map(im => im.decode().catch(() => {}));
      await Promise.race([Promise.all(ilkFoto), new Promise(rs => setTimeout(rs, 800))]);
      if (perde) await perde.ac();
      window.TOB.sonGecis = url;
    } catch (_) {
      location.href = url;
    } finally { gecis = false; }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    if (a.dataset.dil) { dilAdres(); if (a.hasAttribute('aria-current')) e.preventDefault(); return; }
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || /^(mailto|tel):/.test(a.getAttribute('href'))) return;
    if (u.pathname === location.pathname && u.search === location.search) {
      e.preventDefault();
      if (u.hash === '#ust' || u.hash === '#hero' || !u.hash) kaydirGit(0, { duration: 2 });
      else { const h = q(u.hash); h && kaydirGit(h); }
      return;
    }
    if (/\.(pdf|jpe?g|png|webp|mp4|zip)$/i.test(u.pathname)) return;
    e.preventDefault();
    sayfaGit(u.href, true);
  });
  addEventListener('popstate', () => sayfaGit(location.href, false));
  history.scrollRestoration = 'manual';

  let boyZ = null, yerZ = null, yer = null;
  const BAKIS = .4, bolumler = m => qa('section,footer', m), alanlar = () => qa('main [data-form] :is(input,select,textarea)');
  addEventListener('scroll', () => {
    clearTimeout(yerZ);
    yerZ = setTimeout(() => {
      if (mob() !== MOBIL) return;
      yer = null; if (scrollY < 5) return;
      bolumler(q('main#icerik')).forEach((s, i) => { const r = s.getBoundingClientRect(), o = (innerHeight * BAKIS - r.top) / r.height; if (r.height && o >= 0 && o < 1) yer = { i, o }; });
    }, 150);
  }, { passive: true });
  function yenidenKur() {
    if (gecis) { boyZ = setTimeout(yenidenKur, 300); return; }
    if (mob() === MOBIL) return;
    const eski = q('main#icerik'), m = document.importNode(ham, true), don = yer, yazilan = alanlar().map(e => [e.value, e.checked]);
    menuKapa(); sayfaSok(); eski.replaceWith(m); sayfaKur(m);
    alanlar().forEach((e, i) => { const [v, c] = yazilan[i]; if (e.type === 'checkbox') e.checked = c; else e.value = v; });
    const s = don && bolumler(m)[don.i]; if (!s) return;
    const yapisik = getComputedStyle(s).position === 'sticky'; if (yapisik) s.style.position = 'static';
    const r = s.getBoundingClientRect(), y = Math.max(0, r.top + scrollY + don.o * r.height - innerHeight * BAKIS); if (yapisik) s.style.position = '';
    if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y);
  }
  addEventListener('resize', () => {
    clearTimeout(boyZ);
    boyZ = setTimeout(() => { if (mob() !== MOBIL) yenidenKur(); else qa('[data-sigdir]').forEach(sigdir); }, 250);
  });
  (async () => {
    try {
      await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);
      hoverKur(q('.ust')); hoverKur(q('.cerez')); hoverKur(q('.pencere')); hoverKur(MM);
      const main = q('main#icerik');
      const bekle = onYukleme();
      sayfaKur(main, bekle);
      if (!q('[data-onyukleme]')) bekle.then(cerez);
    } catch (err) {
      console.warn('site.js', err);
      H.classList.remove('js');
      const o = q('[data-onyukleme]'); o && o.remove();
      kilitSay = 1; kilit(false);
    }
  })();
})();
