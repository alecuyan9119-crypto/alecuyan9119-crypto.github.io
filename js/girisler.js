(function () {
  'use strict';
  const T = window.TOB = window.TOB || {};
  const el = (cls, ic) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = ic || ''; return d; };
  const dikdortgen = (x, y, w, h) => `M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}v${h.toFixed(1)}h${(-w).toFixed(1)}z`;
  const cember = (x, y, r) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0z`;
  const ara = (a, b, t) => a + (b - a) * t;

  const MX = -36.61, MY = 2.35, R0 = 108.35, ADIM = 6.72, TABAN = 402.5;
  const DIK = Array.from({ length: 9 }, (_, k) => { const x = 71.5 + 6.75 * k; return { x, ust: k === 8 ? 0 : MY + Math.sqrt(162.1 ** 2 - (x - MX) ** 2) }; });
  const YAY = Array.from({ length: 9 }, (_, k) => { const r = R0 + ADIM * k; return `M${(MX + r).toFixed(2)} -3V${MY}A${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 -5 ${(MY + Math.sqrt(r * r - (-5 - MX) ** 2)).toFixed(2)}`; });
  T.birSvg = () => `<svg viewBox="0 0 129 404" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><defs><clipPath id="gk-kes"><path d="M0 0H129V404H0z"/></clipPath></defs><g class="dik">${DIK.map(d => `<line x1="${d.x}" x2="${d.x}" y1="${d.ust.toFixed(2)}" y2="${TABAN}"/>`).join('')}</g><g clip-path="url(#gk-kes)">${YAY.map(d => `<path d="${d}" pathLength="1"/>`).join('')}</g></svg>`;

  const kenarTonu = im => {
    const r = im.getBoundingClientRect(), s = Math.max(r.width / im.naturalWidth, r.height / im.naturalHeight), c = document.createElement('canvas'); c.width = 16; c.height = 1;
    const x = c.getContext('2d'); x.drawImage(im, 0, Math.max(0, im.naturalHeight - r.height / s), im.naturalWidth, 6, 0, 0, 16, 1); const v = x.getImageData(0, 0, 16, 1).data, t = [0, 0, 0];
    for (let i = 0; i < 64; i++) if (i % 4 < 3) t[i % 4] += v[i] / 16; return `rgb(${t.map(Math.round)})`;
  };

  T.girisBir = ({ tl, o, usta, g, ilk, mob, basla, bas, ac, kapa }) => {
    const W = innerWidth, H = innerHeight, K = document.documentElement, menuLogo = document.querySelector('.ust-logo .isaret');
    K.classList.add('gk'); g.set(usta, { scale: 1 });
    const perde = getComputedStyle(q(usta, '.perde.ustten')), ton = (perde.backgroundImage.match(/rgba?\([^)]*\)/) || ['rgba(0,0,0,0)'])[0];
    const ek = el('gk-ek'); ek.style.backgroundImage = `linear-gradient(to top,#0000,#00000047),linear-gradient(${ton},${ton})`; usta.append(ek);
    const S = Math.round(H * (mob ? .6 : .64)); ek.style.height = S + 4 + 'px'; g.set(usta, { y: S });
    const b = Math.min(H * .46, W * .9 / 1.63), s0 = b / 404, y0 = H * .47 - b / 2; let x0 = W / 2 - 64.5 * s0;
    const k = el('gr gk-bir', T.birSvg()); Object.assign(k.style, { left: x0 + 'px', top: y0 + 'px', width: 129 * s0 + 'px', height: b + 'px' }); o.append(k);
    const the = el('gr gk-soz h1', 'The'), bod = el('gr gk-soz h1', 'Bodrum'); [the, bod].forEach(e => { e.lang = 'en'; e.dataset.par = 'h'; o.append(e); });
    const yerles = () => {
      const olc = f => { the.style.fontSize = bod.style.fontSize = f + 'px'; return the.offsetWidth + bod.offsetWidth; };
      const ara0 = b * .075, govde = 58 * s0, f0 = 100, w0 = olc(f0), f = Math.min(b * .4, (W * .9 - govde - 2 * ara0) / w0 * f0); olc(f);
      const toplam = the.offsetWidth + bod.offsetWidth + govde + 2 * ara0, sol = (W - toplam) / 2, gx = sol + the.offsetWidth + ara0;
      x0 = gx - 69.5 * s0; k.style.left = x0 + 'px';
      const p = document.createElement('i'); p.style.cssText = 'display:inline-block;width:0;height:0'; the.append(p); const taban = p.getBoundingClientRect().bottom - the.getBoundingClientRect().top; p.remove();
      [[the, sol], [bod, gx + govde + ara0]].forEach(([e, x]) => Object.assign(e.style, { left: x + 'px', top: y0 + TABAN * s0 - taban + 'px' }));
    };
    const dik = [...k.querySelectorAll('line')], yay = [...k.querySelectorAll('path[pathLength]')], alt = TABAN + (H - y0 - TABAN * s0) / s0 + 12;
    dik.forEach((l, i) => {
      const n = { bas: alt, son: alt }, yaz = () => { l.setAttribute('y1', n.bas.toFixed(2)); l.setAttribute('y2', Math.max(n.son, n.bas).toFixed(2)); }; yaz();
      const t = i * .07;
      tl.to(n, { bas: DIK[i].ust, duration: 1.35, ease: 'InOut', onUpdate: yaz }, t).to(n, { son: TABAN, duration: 1.25, ease: 'InOut', onUpdate: yaz }, t + .5);
    });
    g.set(yay, { strokeDasharray: '1 1.1', strokeDashoffset: 1.05 });
    yay.forEach((p, i) => tl.to(p, { strokeDashoffset: 0, duration: 1.05, ease: 'InOut' }, 1.05 + (8 - i) * .06));
    tl.add(() => { ac(the, 0); ac(bod, .12); }, 1.55);
    const IN = 3.35, UC = 1.75;
    tl.to(usta, { y: 0, duration: 2.1, ease: 'InOut' }, IN).add(() => { kapa(the, 0); kapa(bod, .05); }, IN - .1);
    const n = { x: 0, y: 0, s: 0 }, ucus = () => {
      const logo = document.querySelector('.yan .isaret') || menuLogo, r = logo.getBoundingClientRect(), hb = parseFloat(getComputedStyle(logo, '::before').height), s1 = hb / b, s = Math.pow(s1, n.s);
      const hx = r.left + r.width / 2 - (x0 + 64.5 * s0), ust = y0 + (r.top + r.height / 2 - hb / 2 - y0) * n.y;
      k.style.transform = `translate3d(${(hx * n.x).toFixed(2)}px,${(ust + b * s / 2 - y0 - b / 2).toFixed(2)}px,0) scale(${s.toFixed(5)})`;
    };
    tl.to(n, { y: 1, duration: UC, ease: 'InOut', onUpdate: ucus }, IN + .05).to(n, { s: 1, duration: UC, ease: 'InOut' }, IN + .05).to(n, { x: 1, duration: UC - .1, ease: 'InOut', onUpdate: ucus }, IN + .15);
    tl.add(() => { K.classList.add('gk-gel'); K.classList.remove('gk'); }, IN + .05 + UC).to(k, { opacity: 0, duration: .5, ease: 'none' }, IN + .05 + UC).add(basla, IN + 1.5).to({}, { duration: 1 }, IN + 1.9);
    if (!ilk) tl.timeScale(1.7);
    tl.pause(); const im = q(usta, '.ac-gun img');
    Promise.race([Promise.all([im.decode().catch(() => {}), document.fonts.load('100px ' + getComputedStyle(the).fontFamily).catch(() => {})]), new Promise(r => setTimeout(r, 5000))]).then(() => { if (mob && W >= 600 && im.naturalWidth) ek.style.backgroundColor = kenarTonu(im); yerles(); [the, bod].forEach(bas); g.set([the, bod], { visibility: 'inherit' }); g.to(o.querySelector('.oy-z'), { opacity: 0, duration: .5, ease: 'Out' }); tl.play(); });
    return () => { K.classList.remove('gk'); ek.remove(); setTimeout(() => K.classList.remove('gk-gel'), 1400); };
  };

  T.girisler = {
    2({ tl, o, g, delik, W, H, mob }) {
      const R = Math.min(W * (mob ? .39 : .2), H * .31), cx = W / 2, cy = H * .47, SON = Math.hypot(W / 2, Math.max(cy, H - cy)) * 1.03;
      const svg = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="gr-yol" d="M60 60m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"/></defs><g class="don"><text><textPath href="#gr-yol" textLength="314.16" lengthAdjust="spacing" lang="en">The One Bodrum · Yalıkavak · Bodrum · </textPath></text></g><circle class="iz" cx="60" cy="60" r="45.5"/><circle class="dol" cx="60" cy="60" r="45.5" pathLength="1" transform="rotate(-90 60 60)"/></svg>`;
      const k = el('gr gr-halka', svg), kenar = R * 120 / 50; Object.assign(k.style, { left: cx - kenar / 2 + 'px', top: cy - kenar / 2 + 'px', width: kenar + 'px', height: kenar + 'px' }); o.append(k);
      const m = el('gr gr-bir', '<i class="dolu"></i>'), mb = R * .95; Object.assign(m.style, { left: cx - mb * 129 / 808 + 'px', top: cy - mb / 2 + 'px', width: mb * 129 / 404 + 'px', height: mb + 'px' }); o.append(m);
      const r0 = R * 45.5 / 50, n = { r: 0 }, ciz = () => delik(n.r > 0 ? cember(cx, cy, n.r) : '');
      tl.fromTo(k, { opacity: 0 }, { opacity: 1, duration: .8, ease: 'Out' }, .1).fromTo(m, { opacity: 0 }, { opacity: 1, duration: .8, ease: 'Out' }, .25)
        .fromTo(q(k, '.don'), { rotation: -70, svgOrigin: '60 60' }, { rotation: 60, duration: 6, ease: 'none' }, 0)
        .fromTo(q(k, '.dol'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: 'loaderEase' }, .6)
        .to(n, { r: r0, duration: 1.1, ease: 'InOut', onUpdate: ciz }, 3)
        .to(n, { r: SON, duration: 1.5, ease: 'InOut', onUpdate: ciz }, 4.25).to(k, { scale: SON / r0, duration: 1.5, ease: 'InOut' }, 4.25)
        .to(m, { opacity: 0, duration: .5, ease: 'In' }, 4.15);
      return 5;
    },
    3({ tl, o, g, delik, W, H, bas, ac }) {
      const k = el('gr gr-ufuk', '<div class="yu"><div class="h1 orta" lang="en"><span>The One</span></div></div><i><b></b></i><div class="as"><div class="h1 orta" lang="en"><span>Bodrum</span></div></div>'); o.append(k);
      const n = { a: 0 }, y = H / 2, yu = q(k, '.yu'), as = q(k, '.as');
      const ciz = () => { const h = y * n.a * 1.01; delik(n.a > 0 ? dikdortgen(0, y - h, W, 2 * h) : ''); yu.style.transform = `translateY(${-h}px)`; as.style.transform = `translateY(${h}px)`; };
      tl.fromTo(q(yu, 'span'), { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: 'Out' }, .5).fromTo(q(as, 'span'), { yPercent: -115 }, { yPercent: 0, duration: 1.2, ease: 'Out' }, .5)
        .fromTo(q(k, 'b'), { scaleX: 0 }, { scaleX: 1, duration: 2.6, ease: 'loaderEase' }, .2)
        .to(n, { a: .16, duration: 1, ease: 'InOut', onUpdate: ciz }, 2.9).to(q(k, 'i'), { opacity: 0, duration: .3, ease: 'none' }, 2.95)
        .to(n, { a: 1, duration: 1.5, ease: 'InOut', onUpdate: ciz }, 3.8);
      return 4.5;
    },
    4({ tl, o, g, delik, W, H, mob }) {
      const F = ['/gorsel/y/koy.webp', '/gorsel/olanak-plaj.webp', '/gorsel/mimari.webp', '/gorsel/ic-buyuk.webp'];
      const w = mob ? W * .56 : W * .2, h = mob ? w * 1.3 : Math.min(H * .46, w * 1.28), cx = W / 2, cy = H * .5, x = cx - w / 2, y = cy - h / 2;
      const k = el('gr gr-pen', F.map(s => `<span><img src="${s}" alt=""></span>`).join('')); Object.assign(k.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
      const s = el('gr gr-pen-y', '<div class="h1" lang="en"><span>The One</span></div><div class="h1" lang="en"><span>Bodrum</span></div>'); s.style.setProperty('--pw', w + 'px'); s.style.setProperty('--ph', h + 'px'); o.append(k, s);
      const sp = [...k.children], yz = [...s.children], n = { a: 0, b: 0 };
      const ciz = () => { const ww = ara(w, W, n.b), hh = ara(h, H, n.b), a = n.a * hh; delik(n.a > 0 ? dikdortgen(cx - ww / 2, cy + hh / 2 - a, ww, a) : ''); const d = mob ? (hh - h) / 2 : (ww - w) / 2; yz[0].style.transform = mob ? `translateY(${-d}px)` : `translateX(${-d}px)`; yz[1].style.transform = mob ? `translateY(${d}px)` : `translateX(${d}px)`; };
      tl.fromTo(q(yz[0], 'span'), { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: 'Out' }, .3).fromTo(q(yz[1], 'span'), { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: 'Out' }, .4);
      sp.forEach((e, i) => { tl.fromTo(e, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, ease: 'InOut' }, .3 + i * .7).fromTo(e.firstChild, { scale: 1.25 }, { scale: 1, duration: 1.4, ease: 'Out' }, .3 + i * .7); });
      tl.to(n, { a: 1, duration: .8, ease: 'InOut', onUpdate: ciz }, 3.1).to(n, { b: 1, duration: 1.6, ease: 'InOut', onUpdate: ciz }, 3.95);
      return 4.7;
    }
  };
  const q = (e, s) => e.querySelector(s);
})();
