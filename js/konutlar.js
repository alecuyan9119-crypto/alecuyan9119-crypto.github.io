const EN = document.documentElement.lang === 'en';
window.TOB = window.TOB || {}; window.TOB.sayfalar = window.TOB.sayfalar || {};

const KL = { ad: 'tob-konutlar', don: (performance.getEntriesByType('navigation')[0] || {}).type === 'back_forward', oku() { try { return JSON.parse(sessionStorage.getItem(this.ad)); } catch (_) { return null; } } };
addEventListener('popstate', () => { KL.don = /^(\/en)?\/konutlar\/$/.test(location.pathname); });
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (a) KL.don = a.hasAttribute('data-geri'); }, true);

window.TOB.sayfalar.konutlar = (main, o) => {
  const { q, qa, g, ST, D, MOBIL, AZ, rem, temizle, lenis } = o;
  const k = q('[data-konutlar]', main); if (!k) return;
  const sn = s => (AZ ? 0 : s), GIRIS_REM = 10, FOTO_SATIR = 2, FOTO_SATIR_MOB = 8, FOTO_SATIR_TAB = 4;
  const l = q('[data-kl-liste]', k), kart = qa('[data-kk]', l), foto = qa('[data-kf]', l), bos = q('[data-kl-bos]', k), say = q('[data-kl-say]', k), duyur = q('[data-kl-duyur]', k), sifir = q('[data-sifirla]', k);
  const suz = { koleksiyon: '*', oda: '*' }; let sira = 'sira', sayi = kart.length, yok = false;
  const uyan = c => (suz.koleksiyon === '*' || c.dataset.kol.split(' ').includes(suz.koleksiyon)) && (suz.oda === '*' || c.dataset.oda === suz.oda);

  function fotoDiz(n) {
    const sut = !MOBIL ? 3 : innerWidth < 600 ? 1 : 2, ad = [, FOTO_SATIR_MOB, FOTO_SATIR_TAB, FOTO_SATIR][sut], sutun = i => (i % 2 ? 1 : sut);
    let gor = 0;
    for (let sat = 1, yer = 0; yer < n; sat++) for (let s = 1; s <= sut && yer < n; s++) if (sat % ad === 0 && gor < foto.length && s === sutun(sat / ad - 1)) gor++; else yer++;
    foto.forEach((f, i) => { f.style.gridRow = ad * (i + 1); f.style.gridColumn = sutun(i); f.style.display = i < gor ? '' : 'none'; });
  }
  function yerlestir() {
    const s = [...kart].sort((a, b) => (sira === 'sira' ? a.dataset.sira - b.dataset.sira : (a.dataset.alan - b.dataset.alan) * (sira === 'az' ? 1 : -1) || a.dataset.sira - b.dataset.sira));
    s.forEach(c => l.appendChild(c)); foto.forEach(f => l.appendChild(f));
    let n = 0; kart.forEach(c => { const u = uyan(c); c.style.display = u ? '' : 'none'; n += u; });
    fotoDiz(n); bos.hidden = n > 0; return n;
  }
  function dugmeler() {
    qa('[data-sz]', k).forEach(z => {
      const ad = z.dataset.sz, d = ad === 'sirala' ? sira : suz[ad];
      qa('.sz-o', z).forEach(b => { const a = b.dataset.deger === d; b.classList.toggle('acik', a); b.setAttribute('aria-pressed', a); if (a) qa('.yon-t', z).forEach(t => { t.innerHTML = b.innerHTML; }); });
    });
    sifir.classList.toggle('kapali', suz.koleksiyon === '*' && suz.oda === '*' && sira === 'sira');
  }
  function goster() {
    const n = yerlestir(), t = { v: sayi }; sayi = n; duyur.textContent = n + (EN ? ' homes' : ' konut');
    g.to(t, { v: n, duration: sn(D.m), ease: 'Out', onUpdate: () => { say.textContent = Math.round(t.v); }, onComplete: () => { say.textContent = n; } });
    if (!n) g.fromTo(bos, { opacity: 0 }, { opacity: 1, duration: sn(D.m), ease: 'Out' });
    if (yok) return;
    g.fromTo(l, { opacity: 0, y: GIRIS_REM * rem() }, { opacity: 1, y: 0, duration: sn(D.l), ease: 'Out', clearProps: 'transform', overwrite: true, onComplete: () => ST.refresh() });
  }
  function degis() {
    dugmeler();
    const a = new URLSearchParams(); Object.entries(suz).forEach(([x, v]) => { if (v !== '*') a.set(x, v); });
    history.replaceState(history.state, '', a.toString() ? '?' + a : location.pathname);
    g.to(l, { opacity: 0, duration: sn(D.s), ease: 'Out', overwrite: true, onComplete: goster });
  }
  const sakla = () => { const a = new URLSearchParams(); Object.entries(suz).forEach(([x, v]) => { if (v !== '*') a.set(x, v); }); sessionStorage.setItem(KL.ad, JSON.stringify({ y: Math.round(scrollY), sira, ara: a.toString() })); };
  addEventListener('pagehide', sakla);
  temizle.push(() => { yok = true; g.killTweensOf(l); sakla(); removeEventListener('pagehide', sakla); });

  const acikler = qa('[data-sz]', k), kapat = h => acikler.forEach(z => { if (z !== h) { z.classList.remove('acik'); q('.sz-d', z).setAttribute('aria-expanded', 'false'); } });
  acikler.forEach(z => q('.sz-d', z).addEventListener('click', () => { kapat(z); q('.sz-d', z).setAttribute('aria-expanded', z.classList.toggle('acik')); }));
  const disari = e => { if (!e.target.closest('[data-sz]')) kapat(); }, tus = e => { if (e.key === 'Escape') kapat(); };
  document.addEventListener('click', disari); document.addEventListener('keydown', tus);
  temizle.push(() => { document.removeEventListener('click', disari); document.removeEventListener('keydown', tus); });
  qa('[data-suz]', k).forEach(b => b.addEventListener('click', () => { suz[b.dataset.suz] = b.dataset.deger; kapat(); degis(); }));
  qa('[data-sirala]', k).forEach(b => b.addEventListener('click', () => { sira = b.dataset.deger; kapat(); degis(); }));
  sifir.addEventListener('click', () => { suz.koleksiyon = suz.oda = '*'; sira = 'sira'; degis(); });

  const a = new URLSearchParams(location.search);
  ['koleksiyon', 'oda'].forEach(x => { const v = (a.get(x) || '').replace(' ', '+'); if (v && qa(`[data-suz="${x}"]`, k).some(b => b.dataset.deger === v)) suz[x] = v; });
  const don = KL.don && KL.oku(); KL.don = false;
  if (don) sira = don.sira;
  dugmeler(); sayi = yerlestir(); say.textContent = sayi;
  if (don && don.y) setTimeout(() => { if (yok) return; ST.refresh(); if (lenis) { lenis.resize(); lenis.scrollTo(don.y, { immediate: true, force: true }); } else scrollTo(0, don.y); }, 0);
  if (!AZ) g.fromTo(l, { opacity: 0, y: GIRIS_REM * rem() }, { opacity: 1, y: 0, duration: D.l, ease: 'Out', clearProps: 'transform' });
};

window.TOB.sayfalar.konut = (main, o) => {
  const { q, qa, g, ST, D, MOBIL, AZ, kilit, temizle } = o;
  const kt = q('[data-kt]', main); if (!kt) return;
  const sn = s => (AZ ? 0 : s);
  const ls = KL.oku(); if (ls && ls.ara) q('[data-geri]', kt).href += '?' + ls.ara;
  const vurgu = (w, b, s) => g.to(q('[data-sk-v]', w), { x: b.offsetLeft, width: b.offsetWidth, duration: sn(s), ease: 'InOut' });
  function sekme(w, ic, degis) {
    const b = qa('button', w); let i = 0; vurgu(w, b[0], 0);
    b.forEach((x, j) => x.addEventListener('click', () => {
      if (j === i) return;
      b.forEach((y, n) => y.setAttribute('aria-selected', n === j)); vurgu(w, x, D.m); degis(ic[i], ic[j]); i = j;
    }));
  }
  const kat = q('[data-sk="kat"]', kt), bilgi = q('[data-sk="bilgi"]', kt);
  if (kat) sekme(kat, qa('[data-kat-ic]', kt), (a, b) => {
    b.classList.add('acik'); a.classList.remove('acik');
    g.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: sn(D.m), ease: 'InOut', overwrite: true });
    g.fromTo(a, { autoAlpha: 1 }, { autoAlpha: 0, duration: sn(D.m), ease: 'InOut', overwrite: true });
  });
  if (bilgi) sekme(bilgi, qa('[data-bilgi-ic]', kt), (a, b) => { a.hidden = true; b.hidden = false; g.fromTo(b, { opacity: 0, y: '1rem' }, { opacity: 1, y: 0, duration: sn(D.l), ease: 'Out', clearProps: 'all' }); });

  if (!AZ && !MOBIL) qa('.kt-bt .igne', kt).forEach(p => g.fromTo(qa('.igne-h i', p), { scale: 1, opacity: 1 }, { scale: 1.6, opacity: 0, duration: D.l, ease: 'In', stagger: .2, repeat: -1 }));

  const ik = q('[data-ik]', main), im = q('[data-ik-g]', ik), hep = qa('[data-buyut]', kt), n2 = x => String(x).padStart(2, '0');
  const pag = q('.ik-s', ik), xd = q('.ik-x', ik); let no = 0, acikMi = false, gecis = false, odak = null, iste = 0;
  document.body.appendChild(ik); q('[data-ik-t]', ik).textContent = n2(hep.length);
  const koy = () => { const b = hep[no], s = q('img', b.parentElement); im.src = b.dataset.buyut; im.alt = s.alt; im.classList.toggle('plan', b.dataset.buyut.includes('/plan/')); im.width = s.getAttribute('width'); im.height = s.getAttribute('height'); q('[data-ik-n]', ik).textContent = n2(no + 1); };
  let olcek = 1, tx = 0, ty = 0, pay = 0, hedef = 0, yy = 0; const YUMUSAT = .08, DOKUN = 2.5, ENCOK = 5;
  const denetim = v => { g.to(pag, { yPercent: v ? 0 : 100, duration: sn(D.m), ease: 'Out' }); g.to(xd, { xPercent: v ? 0 : 250, duration: sn(D.m), ease: 'Out' }); };
  const tik = () => { yy += YUMUSAT * (hedef - yy); g.set(im, { y: yy }); }, gez = e => { hedef = pay * (1 - 2 * e.clientY / innerHeight); };
  function kucult(s) { g.ticker.remove(tik); document.removeEventListener('mousemove', gez); olcek = 1; tx = ty = yy = hedef = 0; im.style.cursor = ''; g.to(im, { scale: 1, x: 0, y: 0, duration: s, ease: 'Out' }); denetim(true); }
  function buyut() { olcek = innerWidth / im.offsetWidth; pay = Math.max(0, (im.offsetHeight * olcek - innerHeight) / 2); yy = hedef = 0; im.style.cursor = 'zoom-out'; g.to(im, { scale: olcek, duration: sn(D.m), ease: 'Out' }); g.ticker.add(tik); document.addEventListener('mousemove', gez); denetim(false); }
  function goster(i) { no = i; koy(); acikMi = true; odak = document.activeElement; kilit(true); ik.style.display = 'block'; g.fromTo(ik, { opacity: 0 }, { opacity: 1, duration: sn(D.m), ease: 'Out', overwrite: true }); g.fromTo(im, { opacity: 0, scale: .5, xPercent: 0 }, { opacity: 1, scale: 1, duration: sn(D.m), ease: 'Out' }); q('.hap', xd).focus({ preventScroll: true }); }
  function kapat() { if (!acikMi) return; acikMi = false; kucult(sn(D.s)); kilit(false); g.to(ik, { opacity: 0, duration: sn(D.s), ease: 'In', overwrite: true, onComplete: () => { ik.style.display = ''; } }); if (odak) odak.focus({ preventScroll: true }); }
  function git(y) { if (gecis || !acikMi) return; gecis = true; if (olcek !== 1) kucult(sn(D.s));
    g.to(im, { xPercent: -125 * y, duration: sn(D.s), ease: 'In', onComplete: () => { no = (no + y + hep.length) % hep.length; koy(); g.fromTo(im, { xPercent: 125 * y }, { xPercent: 0, duration: sn(D.m), ease: 'Out', onComplete: () => { gecis = false; } }); } }); }
  hep.forEach((b, i) => b.addEventListener('click', () => goster(i)));
  ik.addEventListener('click', e => { const y = e.target.closest('[data-ik-yon]'); if (y) git(+y.dataset.ikYon); else if (e.target === im) { if (!MOBIL) olcek === 1 ? buyut() : kucult(sn(D.m)); } else if (e.target.closest('[data-ik-kapat]')) kapat(); });
  const tus = e => { if (!acikMi) return; if (e.key === 'Escape') kapat(); else if (e.key === 'ArrowLeft') git(-1); else if (e.key === 'ArrowRight') git(1);
    else if (e.key === 'Tab') { const f = qa('button', ik), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } };
  document.addEventListener('keydown', tus);
  if (MOBIL) {
    let p0 = 0, o0 = 1, cx = 0, cy = 0, x0 = 0, y0 = 0; const ara = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY), orta = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2], uy = () => g.set(im, { scale: olcek, x: tx, y: ty });
    im.addEventListener('touchstart', e => { const t = e.touches; x0 = tx; y0 = ty;
      if (t.length === 2) { e.preventDefault(); p0 = ara(t); o0 = olcek; [cx, cy] = orta(t); denetim(false); }
      else { cx = t[0].clientX; cy = t[0].clientY; const s = Date.now(); if (s - iste < 300) { e.preventDefault(); iste = 0; if (olcek > 1) kucult(sn(D.m)); else { olcek = DOKUN; g.to(im, { scale: olcek, duration: sn(D.m), ease: 'Out' }); denetim(false); } } else iste = s; } }, { passive: false });
    im.addEventListener('touchmove', e => { const t = e.touches; if (t.length === 2) { e.preventDefault(); olcek = Math.max(1, Math.min(o0 * ara(t) / p0, ENCOK)); const [a, b] = orta(t); tx = x0 + a - cx; ty = y0 + b - cy; uy(); } else if (olcek > 1) { e.preventDefault(); tx = x0 + t[0].clientX - cx; ty = y0 + t[0].clientY - cy; uy(); } }, { passive: false });
    im.addEventListener('touchend', e => { if (e.touches.length) return; if (olcek <= 1.05) { if (olcek !== 1 || tx || ty) kucult(sn(D.m)); denetim(true); return; } const r = im.getBoundingClientRect(), k = im.parentElement.getBoundingClientRect(), mx = Math.max(0, (r.width - k.width) / 2), my = Math.max(0, (r.height - k.height) / 2); tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty)); g.to(im, { x: tx, y: ty, duration: sn(D.s), ease: 'Out' }); });
  }
  temizle.push(() => { g.ticker.remove(tik); document.removeEventListener('mousemove', gez); document.removeEventListener('keydown', tus); if (acikMi) kilit(false); ik.remove(); });
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-pencere="talep"]'); if (!b) return;
  const f = document.querySelector('.pencere [data-form]'); if (!f) return;
  const m = f.elements.message, s = f.elements.collection, yeni = b.dataset.konut ? (EN ? 'I am interested in: ' : 'İlgilendiğim konut: ') + b.dataset.konut : '';
  if (m.value && m.value !== m.dataset.hazir) return;
  if (!yeni && !m.dataset.hazir) return;
  m.value = m.dataset.hazir = yeni; s.selectedIndex = yeni ? +b.dataset.konutKol : 0;
}, true);
