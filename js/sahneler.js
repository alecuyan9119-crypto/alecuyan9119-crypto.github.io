(function () {
  'use strict';
  const T = window.TOB = window.TOB || {};
  const SURE = 1.2;
  const sinir = (v, a, b) => Math.min(Math.max(v, a), b);
  const yumusak = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const ustte = (a, b) => { const g = window.gsap; g.set(a, { zIndex: 1, visibility: 'inherit' }); g.set(b, { zIndex: 2, visibility: 'inherit' }); };
  const bitir = (a, b) => { const g = window.gsap; g.set(a, { zIndex: 0, visibility: 'hidden' }); g.set(b, { clipPath: 'none' }); };
  function serit(a, b, yon, n) {
    const YAY = .55, o = { t: 0 }; n = n || 26;
    const ciz = () => {
      const p = [];
      for (let k = 0; k < n; k++) {
        const sira = yon > 0 ? (n - 1 - k) / (n - 1) : k / (n - 1), x = yumusak(sinir((o.t - sira * YAY) / (1 - YAY), 0, 1));
        if (x <= 0) continue;
        const y0 = k / n * 100, y1 = (k + 1) / n * 100, h = (y1 - y0) * x + (x === 1 ? .06 : 0), u = yon > 0 ? y1 - h : y0, l = yon > 0 ? y1 + (x === 1 ? .06 : 0) : y0 + h;
        p.push(`0% ${u.toFixed(3)}%,100% ${u.toFixed(3)}%,100% ${l.toFixed(3)}%,0% ${l.toFixed(3)}%`);
      }
      b.style.clipPath = p.length ? `polygon(${p.join(',')})` : 'polygon(0 0,0 0,0 0)';
    };
    ustte(a, b); ciz();
    return window.gsap.to(o, { t: 1, duration: SURE, ease: 'none', onUpdate: ciz, onComplete: () => bitir(a, b) });
  }
  function silme(a, b, yon) {
    ustte(a, b);
    return window.gsap.fromTo(b, { clipPath: yon > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, ease: 'InOut', onComplete: () => bitir(a, b) });
  }
  function adimlar(gecis) {
    let i = 0, hedef = 0, mesgul = false;
    const yuru = () => {
      if (mesgul || hedef === i) return;
      const a = i, b = hedef; mesgul = true; i = b; gecis(a, b, b > a ? 1 : -1);
      window.gsap.delayedCall(SURE + .02, () => { mesgul = false; yuru(); });
    };
    return { git: j => { hedef = j; yuru(); }, get i() { return i; } };
  }
  const iki = n => String(n).padStart(2, '0');

  T.sahneler = { kur(main, o) {
    const { q, qa, g, ST, MOBIL, AZ, rem, temizle, bas, ac, kapa, kaydirGit } = o;
    const u = () => rem() / (MOBIL ? 4.16 : 16);
    const parca = el => qa('[data-par]', el);
    const hazirla = (kap, ilkDahil) => { const l = parca(kap); l.forEach(bas); g.set(l, { visibility: 'inherit' }); return l; };
    const yaziDegis = (a, b, bekle = .5) => {
      parca(a).forEach(el => kapa(el, 0));
      g.delayedCall(bekle, () => { g.set(a, { visibility: 'hidden' }); });
      g.set(b, { visibility: 'inherit' }); parca(b).forEach((el, i) => { bas(el); ac(el, bekle + i * .07); });
    };
    const gorunce = (kap, l, start = 'top 85%') => { l.forEach(bas); g.set(l, { visibility: 'inherit' }); ST.create({ trigger: kap, start, once: true, onEnter: () => l.forEach((el, i) => ac(el, i * .07)) }); };
    const kartAc = (f, t) => {
      const l = hazirla(t); let t0 = -1e9;
      if (!AZ) { g.set(f, { clipPath: 'inset(100% 0% 0% 0%)' }); ST.create({ trigger: f, start: 'top 97%', once: true, onEnter: () => { t0 = performance.now(); g.to(f, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, ease: 'InOut', onComplete: () => g.set(f, { clipPath: 'none' }) }); } }); }
      ST.create({ trigger: t, start: 'top 92%', once: true, onEnter: () => { const bekle = sinir(.7 - (performance.now() - t0) / 1000, 0, .7); l.forEach((el, i) => ac(el, bekle + i * .1)); } });
    };
    const kendi = (gor, t, git, dokun) => {
      if (AZ) return; let sayici = null, durdu = false, acik = false, i = 0;
      const bekle = () => Math.max(5, 2.5 + t[i].textContent.trim().split(/\s+/).length / 3);
      const kur = () => { sayici && sayici.kill(); sayici = acik && !durdu ? g.delayedCall(bekle(), () => { i = (i + 1) % t.length; git(i); kur(); }) : null; };
      const dur = () => { durdu = true; kur(); };
      dokun.forEach(e => e.addEventListener('click', dur));
      const io = new IntersectionObserver(([x]) => { acik = x.isIntersecting; kur(); }, { threshold: .55 }); io.observe(gor);
      temizle.push(() => { io.disconnect(); sayici && sayici.kill(); dokun.forEach(e => e.removeEventListener('click', dur)); });
    };
    const sayac = (kap, n, git) => {
      const s = q('.say', kap); if (!s) return () => {};
      const a = q('[data-simdi]', s), b = q('[data-sonraki]', s), c = q('.say-c i', s); let i = 0; b.textContent = iki(n);
      q('.geri', s).addEventListener('click', () => git(Math.max(0, i - 1))); q('.ileri', s).addEventListener('click', () => git(Math.min(n - 1, i + 1)));
      const yaz = (j, p) => { i = j; a.textContent = iki(j + 1); c.style.width = (p === undefined ? (j + 1) / n : p) * 100 + '%'; };
      yaz(0, 0); return yaz;
    };
    const kademeli = (alan, n, basEkran, yurut, yazSay) => {
      if (MOBIL) return j => { yurut.git(j); yazSay(j); };
      const bas0 = () => basEkran * innerHeight, boy = () => alan.offsetHeight - innerHeight - bas0();
      ST.create({ trigger: alan, start: () => 'top+=' + bas0() + ' top', end: () => '+=' + boy(), invalidateOnRefresh: true,
        onUpdate: s => { const j = sinir(Math.floor(s.progress * n), 0, n - 1); yurut.git(j); yazSay(j, s.progress); },
        onLeaveBack: () => { yurut.git(0); yazSay(0, 0); }, onLeave: () => { yurut.git(n - 1); yazSay(n - 1, 1); } });
      return j => kaydirGit(alan.getBoundingClientRect().top + scrollY + bas0() + boy() * (j + .5) / n, { duration: 1 });
    };

    (() => {
      const kr = q('[data-kr-alan]', main), kat = q('[data-hava-kat]', main); if (!kr || !kat) return;
      const bl = qa('[data-hv-b]', kat);
      if (MOBIL) {
        if (!AZ) bl.forEach((el, i) => g.fromTo(el, { x: 0 }, { x: () => (i ? 1.15 : -1.25) * innerWidth, ease: 'none', scrollTrigger: { trigger: kr, start: 'top 72%', end: 'top 12%', scrub: .5, invalidateOnRefresh: true } }));
        else g.set(bl, { visibility: 'hidden' });
        return;
      }
      bl.forEach((el, i) => g.fromTo(el, { x: 0 }, { x: () => (i ? .75 : -.4) * innerWidth, ease: 'none', scrollTrigger: { trigger: kr, start: 'top 40%', end: () => 'top+=' + 1.5 * innerHeight + ' top', scrub: .6, invalidateOnRefresh: true } }));
    })();

    (() => {
      const k = q('[data-nd]', main); if (!k) return;
      if (MOBIL) {
        const f = qa('.nd-mi', k), c = q('.c-ndm', k); qa('[data-nd-t]', k).forEach((t, i) => kartAc(f[i], t));
        if (c && !AZ) g.fromTo(c, { '--cik': '102%' }, { '--cik': '0%', duration: 1.9, delay: SURE * .85, ease: 'Out', scrollTrigger: { trigger: f[0], start: 'top 84%', once: true } });
        return;
      }
      const OTO = 6, fb = qa('.nd-b .nd-i', k), fk = qa('.nd-k .nd-i', k), y = qa('[data-nd-t]', k), yk = q('.nd-y', k), n = y.length, s = q('.nd-s', k), c = q('.say-c i', s);
      let yan = 0, ilerle = null, gorunur = false, acildi = false;
      y.forEach(t => hazirla(t)); bas(s); g.set(s, { visibility: 'inherit' });
      const sn = q('[data-simdi]', s), sk = q('[data-sonraki]', s);
      const say = i => {
        sn.textContent = iki(i + 1); sk.textContent = iki((i + 1) % n + 1);
        ilerle && ilerle.kill(); g.set(c, { width: '0%' });
        if (gorunur) ilerle = g.to(c, { width: '100%', duration: OTO, ease: 'none', onComplete: () => git(i + 1) });
      };
      const yurut = adimlar((a, b, yon) => {
        yan = yan ? 0 : 1;
        g.to(k, { '--yan': yan, duration: SURE, ease: 'InOut' });
        silme(fb[a], fb[b], yon); g.delayedCall(.1, () => silme(fk[a], fk[b], -yon));
        parca(y[a]).forEach(el => kapa(el, 0));
        g.delayedCall(.62, () => {
          g.set(y[a], { visibility: 'hidden' }); g.set(y[b], { visibility: 'inherit' }); g.set(k, { '--yan2': yan });
          parca(y[b]).forEach((el, i) => { bas(el); ac(el, i * .15); });
        });
        say(b);
      });
      const git = j => yurut.git((j + n) % n);
      q('.geri', s).addEventListener('click', () => git(yurut.i - 1)); q('.ileri', s).addEventListener('click', () => git(yurut.i + 1));
      ST.create({ trigger: k, start: 'top 60%', once: true, onEnter: () => { acildi = true; parca(y[0]).forEach((el, i) => ac(el, .1 + i * .15)); ac(s, .6); } });
      g.fromTo(fb[0], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, ease: 'InOut', scrollTrigger: { trigger: k, start: 'top 60%', once: true } });
      g.fromTo(fk[0], { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, delay: .2, ease: 'InOut', scrollTrigger: { trigger: k, start: 'top 60%', once: true } });
      const io = new IntersectionObserver(([x]) => { gorunur = x.isIntersecting; if (!AZ) say(yurut.i); }, { threshold: .5 });
      io.observe(k); temizle.push(() => { io.disconnect(); ilerle && ilerle.kill(); });
    })();

    (() => {
      const ft = q('[data-ft]', main), tp = q('[data-tp]', main); if (!ft || !tp) return;
      if (MOBIL) { const f = qa('[data-tp-i]', tp), b = q('.tp-bas', tp); gorunce(b, parca(b), 'top 72%'); qa('[data-tp-t]', tp).forEach((t, i) => kartAc(f[i], t));
        const fk = q('#film-baslik', ft).parentElement; !AZ && g.to(fk, { opacity: 0, y: () => -8 * rem(), ease: 'none', scrollTrigger: { trigger: tp, start: 'top 94%', end: 'top 80%', scrub: true, invalidateOnRefresh: true } });
        const fb = q('[data-ft-film]', ft), ortu = v => { fb.style.visibility = v ? 'hidden' : ''; window.Film && Film.ortu && Film.ortu(v); };
        ST.create({ trigger: tp, start: () => 'top -' + innerHeight * .15, end: 'max', invalidateOnRefresh: true, onToggle: s => ortu(s.isActive) }); temizle.push(() => ortu(false));
        return;
      }
      const KUCUL = .85, YAZI_SON = .22, KART_BAS = .72;
      const fb = q('[data-ft-film]', ft), kart = q('[data-tp-kart]', tp), pen = q('[data-tp-pen]', tp), v = q('[data-film-video]', fb);
      const bg = qa('[data-tp-f]', tp), kf = qa('[data-tp-i]', tp), yz = qa('[data-tp-t]', tp), sol = qa('.film-orta, .kus-y, .film-ust, .film-ortu', fb), cck = q('.c-tp', tp), altS = q('.tp-s', tp);
      yz.forEach(t => hazirla(t)); bas(altS); g.set(altS, { visibility: 'inherit' });
      let H = 0, R = null, p = 0, sil = { k: 0 }, acik = false;
      const olc = () => {
        fb.style.transform = ''; fb.style.clipPath = ''; H = fb.offsetHeight;
        fb.style.setProperty('--ft-ust', innerHeight - H + 'px'); fb.style.setProperty('--ft-mer', H - innerHeight / 2 + 'px');
        const kr = kart.getBoundingClientRect(), e = q('.tp-ekran', tp).getBoundingClientRect(), pr = pen.getBoundingClientRect();
        R = { x: pr.left - e.left, y: pr.top - e.top, w: pr.width, h: pr.height, ku: pr.top - kr.top, ka: kr.bottom - pr.bottom, ks: pr.left - kr.left };
      };
      const ciz = () => {
        if (!R) return;
        if (AZ) { p = 1; sil.k = 0; }
        const W = ft.clientWidth, V = innerHeight, t = yumusak(p), L = (a, b) => a + (b - a) * t;
        if (AZ) {   }
        else if (p <= 0) { fb.style.transform = ''; fb.style.clipPath = ''; }
        else {
          const w = L(W, R.w), h = L(V, R.h), cx = L(W / 2, R.x + R.w / 2), cy = L(V / 2, R.y + R.h / 2), s = Math.max(w / W, h / V);
          const yx = (W - w / s) / 2, yy = (V - h / s) / 2;
          fb.style.transform = `translate3d(${(cx - W / 2).toFixed(2)}px,${(cy - V / 2).toFixed(2)}px,0) scale(${s.toFixed(5)})`;
          fb.style.clipPath = `inset(${(H - V + yy).toFixed(2)}px ${yx.toFixed(2)}px ${(yy + sil.k * h / s).toFixed(2)}px ${yx.toFixed(2)}px)`;
        }
        if (!AZ) {
          fb.classList.toggle('ft-kucuk', p > .02);
          fb.style.visibility = sil.k >= 1 ? 'hidden' : '';
          g.set(sol, { opacity: p <= 0 ? '' : sinir(1 - p / YAZI_SON, 0, 1) });
        }
        const c = yumusak(sinir((p - KART_BAS) / (1 - KART_BAS), 0, 1));
        kart.style.clipPath = c >= 1 ? 'none' : `inset(${(R.ku * (1 - c)).toFixed(1)}px ${(R.ks * (1 - c)).toFixed(1)}px ${(R.ka * (1 - c)).toFixed(1)}px ${(R.ks * (1 - c)).toFixed(1)}px)`;
        kart.style.visibility = p >= KART_BAS ? 'inherit' : 'hidden';
        const a = p > .9; if (a !== acik) { acik = a; const l = [...parca(yz[0])]; if (a) { l.forEach((el, i) => ac(el, i * .07)); ac(altS, .4); } else { l.forEach(el => kapa(el, 0)); kapa(altS, 0); } }
      };
      olc(); ciz(); ST.addEventListener('refreshInit', olc); ST.addEventListener('refresh', ciz);
      temizle.push(() => { ST.removeEventListener('refreshInit', olc); ST.removeEventListener('refresh', ciz); });
      if (!AZ) ST.create({ trigger: tp, start: 'top top', end: () => '+=' + KUCUL * innerHeight, invalidateOnRefresh: true, onUpdate: s => { p = s.progress; ciz(); }, onLeave: () => { p = 1; ciz(); }, onLeaveBack: () => { p = 0; ciz(); } });
      cck && g.fromTo(cck, { xPercent: 60, yPercent: 30 }, { xPercent: 0, yPercent: 0, ease: 'none', scrollTrigger: { trigger: tp, start: 'top top', end: () => '+=' + 1.1 * innerHeight, scrub: .5, invalidateOnRefresh: true } });
      const yurut = adimlar((a, b, yon) => {
        serit(bg[a], bg[b], yon); yaziDegis(yz[a], yz[b]);
        if (!AZ && (a === 0 || b === 0)) {
          g.set(kf, { visibility: 'hidden', zIndex: 0 }); g.set(kf[a === 0 ? b : a], { visibility: 'inherit', zIndex: 1, clipPath: 'none' });
          g.to(sil, { k: a === 0 ? 1 : 0, duration: SURE, ease: 'InOut', onUpdate: ciz, onComplete: ciz });
          if (b === 0) { v && v.play && v.play().catch(() => {}); } else g.delayedCall(SURE, () => { if (yurut.i !== 0 && v) v.pause(); });
        } else silme(kf[a], kf[b], yon);
      });
      let git = () => {}; const say = sayac(kart, yz.length, j => git(j));
      git = kademeli(tp, yz.length, AZ ? 0 : KUCUL, yurut, say);
    })();

    (() => {
      const k = q('[data-dk]', main); if (!k || MOBIL || AZ) return;
      const s = qa('.dk-s', k), y = qa('[data-dk-y]', k), v = () => innerHeight;
      const HIZ = [.62, .2, .46, .95, .3, .74, .12], SIRA = [2, 4, 1, 0, 3, 1, 5];
      const BIR = 1.5, ARA = .09, AC = .7, GEC = .35, SON = 3.9;
      y.forEach(bas); g.set(y, { visibility: 'inherit' });
      const t = g.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: k, start: 'top bottom', end: () => '+=' + SON * v(), scrub: .7, invalidateOnRefresh: true } });
      s.forEach((el, i) => {
        const p = q('[data-dk-p]', el), a = q('.dk-a', p), b = q('.dk-b', p), b0 = BIR + SIRA[i] * ARA, c = getComputedStyle(el), T = c.getPropertyValue('--t').trim(), D = c.getPropertyValue('--d').trim(), ara = 10 * u();
        t.fromTo(el, { y: () => HIZ[i] * v() }, { y: () => HIZ[i] * -.1 * v(), duration: BIR }, 0).to(el, { y: 0, duration: AC, ease: 'InOut' }, BIR);
        t.fromTo(p, { clipPath: `inset(${T} ${ara}px ${D} ${ara}px)` }, { clipPath: 'inset(0% 0px 0% 0px)', duration: AC, ease: 'InOut' }, b0);
        t.fromTo(b, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: AC, ease: 'InOut' }, b0 + GEC).fromTo(a, { yPercent: 0 }, { yPercent: -22, duration: AC, ease: 'InOut' }, b0 + GEC).set(a, { visibility: 'hidden' }, b0 + GEC + AC);
      });
      t.set(q('[data-dk-tum]', k), { visibility: 'inherit' }, BIR + Math.max(...SIRA) * ARA + GEC + AC);
      t.fromTo(qa('.dk-b img,.dk-tum img', k), { yPercent: 0 }, { yPercent: -9, duration: SON - BIR }, BIR);
      t.fromTo(q('.c-dk', k), { y: () => .25 * v() }, { y: 0, duration: BIR }, 0).to(q('.c-dk', k), { yPercent: -115, duration: .8, ease: 'In' }, BIR);
      ST.create({ trigger: k, start: 'top 38%', end: () => '+=' + .92 * v(), onToggle: x => y.forEach((el, i) => x.isActive ? ac(el, i * .12) : kapa(el, 0)) });
    })();

    (() => {
      const k = q('[data-ss]', main); if (!k) return;
      const f = qa('[data-ss-f]', k), t = qa('[data-ss-t]', k), bt = qa('[data-ss-b]', k), sag = q('[data-ss-sag]', k), dg = q('.ss-d', k);
      const adlar = bt.map(b => q('[data-par]', b)); adlar.forEach(bas); t.forEach(x => hazirla(x)); bas(dg); g.set([...adlar, dg], { visibility: 'inherit' });
      const isaretle = i => bt.forEach((b, j) => { b.classList.toggle('acik', i === j); b.setAttribute('aria-selected', i === j); }); isaretle(0);
      if (!AZ && !MOBIL) g.fromTo(sag, { yPercent: -161.3 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: k, start: 'top 62%', end: 'top top', scrub: true, onEnter: () => { sag.style.visibility = ''; }, onLeaveBack: () => { sag.style.visibility = 'hidden'; } } });
      if (!AZ && !MOBIL) sag.style.visibility = k.getBoundingClientRect().top < innerHeight * .62 ? '' : 'hidden';
      let acik = false; const ilk = a => { if (a === acik) return; acik = a; const l = [...adlar, ...parca(t[yurut.i]), dg]; a ? l.forEach((el, i) => ac(el, i * .06)) : l.forEach(el => kapa(el, 0)); };
      const yurut = adimlar((a, b, yon) => {
        isaretle(b); ustte(f[a], f[b]);
        g.fromTo(f[b], { yPercent: 100 * yon }, { yPercent: 0, duration: SURE, ease: 'InOut' }); g.fromTo(f[a], { yPercent: 0 }, { yPercent: -35 * yon, duration: SURE, ease: 'InOut', onComplete: () => { g.set(f[a], { visibility: 'hidden', yPercent: 0, zIndex: 0 }); } });
        yaziDegis(t[a], t[b], .4);
      });
      ST.create(MOBIL ? { trigger: sag, start: 'top 85%', once: true, onEnter: () => ilk(true) } : { trigger: k, start: 'top 25%', onEnter: () => ilk(true), onLeaveBack: () => ilk(false) });
      const git = kademeli(k, f.length, 0, yurut, () => {});
      if (MOBIL) { const sol = q('.ss-sol', k); if (!AZ) g.fromTo(sol, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, ease: 'InOut', scrollTrigger: { trigger: sol, start: 'top 96%', once: true } }); kendi(sol, t, git, bt); }
      bt.forEach((b, j) => {
        b.addEventListener('click', () => git(j));
        b.addEventListener('keydown', e => { const y = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!y) return; e.preventDefault(); const h = (j + y + bt.length) % bt.length; bt[h].focus({ preventScroll: true }); git(h); });
      });
    })();

    (() => {
      const k = q('[data-im]', main); if (!k) return;
      const fb = qa('[data-im-b]', k), fk = qa('[data-im-k]', k), t = qa('[data-im-t]', k), bu = q('.im-bu', k), ku = q('.im-ku', k);
      t.forEach(x => hazirla(x));
      if (!MOBIL) g.fromTo(bu, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, ease: 'InOut', scrollTrigger: { trigger: k, start: 'top 55%', toggleActions: 'play none none reverse' } });
      if (!MOBIL) g.fromTo(ku, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, delay: .15, ease: 'InOut', scrollTrigger: { trigger: k, start: 'top 55%', toggleActions: 'play none none reverse' } });
      ST.create({ trigger: MOBIL ? t[0] : k, start: MOBIL ? 'top 85%' : 'top 45%', once: true, onEnter: () => parca(t[0]).forEach((el, i) => ac(el, .4 + i * .1)) });
      const ci = q('.c-im', k); if (ci && !MOBIL && !AZ) g.to(ci, { xPercent: -30, yPercent: 100, ease: 'none', scrollTrigger: { trigger: k, start: () => 'bottom-=' + innerHeight * .4 + ' bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
      const yurut = adimlar((a, b, yon) => { serit(fb[a], fb[b], yon); silme(fk[a], fk[b], yon); yaziDegis(t[a], t[b]); });
      let git = () => {}; const say = sayac(k, t.length, j => git(j)); git = kademeli(k, t.length, 0, yurut, say);
      if (MOBIL) { if (!AZ) g.fromTo(bu, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: SURE, ease: 'InOut', scrollTrigger: { trigger: bu, start: 'top 82%', once: true } }); kendi(bu, t, git, qa('.say button', k)); }
    })();

    (() => {
      const k = q('[data-kp]', main); if (!k) return;
      const b = q('[data-kp-b]', k), pn = q('[data-kp-panel]', k), cc = q('.c-kp', k);
      g.to(b, { opacity: 0, y: () => -8 * rem(), ease: 'none', scrollTrigger: { trigger: pn, start: MOBIL ? 'top 42%' : 'top bottom', end: MOBIL ? 'top 22%' : 'top 74%', scrub: true, invalidateOnRefresh: true } });
      const yz = qa('[data-par]', b); if (!AZ) yz.forEach(bas); g.set(yz, { visibility: 'inherit' });
      if (!AZ) ST.create({ trigger: k, start: MOBIL ? 'top 92%' : 'top 50%', once: true, onEnter: () => yz.forEach(el => { const t = ac(el, 0); t && t.timeScale && t.timeScale(1.9); }) });
      cc && !MOBIL && g.fromTo(cc, { xPercent: 45 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: k, start: 'top 80%', end: 'top top', scrub: .5 } });
      if (MOBIL) { const l = [['.kp-sol .a2', 'a'], ['.kp-sol .h5', 'p'], ['.kp-sol .l1', 'p']].map(([s, t]) => { const e = q(s, k); e.dataset.par = t; return e; }); l.forEach(bas); g.set(l, { visibility: 'inherit' }); ST.create({ trigger: l[0], start: 'top 82%', once: true, onEnter: () => l.forEach((el, i) => ac(el, i * .25)) }); }
      const f = q('[data-form]', k); f && window.TOB.formKur(f, pn);
    })();

    if (MOBIL && !AZ) {
      qa('.nd-mi img,.tp-i img,.ln-f img', main).forEach(i => g.fromTo(i, { yPercent: -11.5, y: 0 }, { yPercent: 0, y: 0, ease: 'none', scrollTrigger: { trigger: i.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      qa('.k-c').forEach(c => { if (!c.offsetWidth) return; const s = c.closest('.kmr,.dzg'), yv = s.classList.contains('kmr'); g.fromTo(c, { yPercent: yv ? 34 : 64 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: yv ? 'top 30%' : 'top 56%', scrub: true } }); });
    }
  } };

  T.gecisPerde = {
    kapat() { const z = document.querySelector('[data-gz]'), i = [...z.children]; z.classList.add('acik');
      return window.gsap.fromTo(i, { scaleY: 0, transformOrigin: 'center bottom' }, { scaleY: 1, duration: .6, ease: 'InOut', stagger: { each: .028, from: 'end' } }).then(); },
    ac() { const z = document.querySelector('[data-gz]'), i = [...z.children];
      return window.gsap.fromTo(i, { scaleY: 1, transformOrigin: 'center top' }, { scaleY: 0, duration: .6, ease: 'InOut', stagger: { each: .028, from: 'end' } }).then(() => z.classList.remove('acik')); }
  };
})();
