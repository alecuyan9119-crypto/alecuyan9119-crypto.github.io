(function () {
  'use strict';
  if (window.Film) return;
  var AZ = matchMedia('(prefers-reduced-motion: reduce)');
  var DAR = matchMedia('(max-width: 991px)');
  var GOMULU = 'https://www.youtube-nocookie.com/embed/hFdL8vn5OWg?autoplay=1&rel=0';
  var KAPANIS_MS = 400;
  var s = null;

  function tasarruf() { var c = navigator.connection; return !!(c && c.saveData); }
  function lenis() { var h = window.__hareket; return h && h.lenis; }

  function yukle() {
    var v = s.video;
    if (s.yuklendi || AZ.matches || tasarruf()) return;
    s.yuklendi = true;
    s.yukleMesafe = Math.round(s.kok.getBoundingClientRect().top / innerHeight * 100) / 100;
    v.src = DAR.matches ? v.getAttribute('data-src-m') : v.getAttribute('data-src');
    v.preload = 'auto';
    v.load();
  }
  function oynat() {
    if (!s.yuklendi || s.pencere || !s.acik || s.ortulu) return;
    var p = s.video.play(); if (p && p.catch) p.catch(function () {});
  }
  function durdur() { if (!s.video.paused) s.video.pause(); }

  function odaklanabilir() { return [s.pencere.querySelector('[data-film-kapat].hap'), s.pencere.querySelector('iframe')].filter(Boolean); }
  function tus(e) {
    if (!s || !s.pencere) return;
    if (e.key === 'Escape') { e.preventDefault(); kapa(); return; }
    if (e.key === 'Tab') {
      var l = odaklanabilir(), i = l.indexOf(document.activeElement);
      e.preventDefault();
      l[(i + (e.shiftKey ? l.length - 1 : 1)) % l.length].focus();
    }
  }
  function ac() {
    if (!s || s.pencere) return;
    var t = s.kok.closest('section').querySelector('template[data-film-pencere]') || document.querySelector('template[data-film-pencere]');
    if (!t) return false;
    var p = t.content.firstElementChild.cloneNode(true);
    var f = document.createElement('iframe');
    f.src = GOMULU; f.title = document.documentElement.lang === 'en' ? 'Promo Film' : 'Tanıtım Filmi'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    p.querySelector('[data-film-kutu]').appendChild(f);
    Array.prototype.forEach.call(p.querySelectorAll('[data-film-kapat]'), function (b) { b.addEventListener('click', kapa); });
    ['afterbegin', 'beforeend'].forEach(function (yer) {
      var n = document.createElement('span'); n.tabIndex = 0; n.className = 'film-nobet';
      n.addEventListener('focus', function () { var k = p.querySelector('.hap[data-film-kapat]'); k && k.focus({ preventScroll: true }); });
      p.insertAdjacentElement(yer, n);
    });
    document.body.appendChild(p);
    s.pencere = p;
    durdur();
    var l = lenis(); if (l) l.stop(); else { s.tasma = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; }
    document.addEventListener('keydown', tus, true);
    var k = p.querySelector('.hap[data-film-kapat]'); k && k.focus({ preventScroll: true });
    return true;
  }
  function kapa() {
    if (!s || !s.pencere || s.kapaniyor) return;
    var p = s.pencere; s.kapaniyor = true;
    document.removeEventListener('keydown', tus, true);
    var bitir = function () {
      var f = p.querySelector('iframe'); if (f) { f.src = 'about:blank'; f.remove(); }
      p.remove();
      if (!s || s.pencere !== p) return;
      s.pencere = null; s.kapaniyor = false;
      var l = lenis(); if (l) l.start(); else document.documentElement.style.overflow = s.tasma || '';
      s.dugme && s.dugme.focus({ preventScroll: true });
      if (s.gorunur) oynat();
    };
    if (AZ.matches) bitir();
    else { p.classList.add('kapaniyor'); setTimeout(bitir, KAPANIS_MS); }
  }

  function kur(kok) {
    kok = kok || document.querySelector('[data-film]');
    if (!kok) return null;
    if (s && s.kok === kok) return s;
    if (s) sok();
    var v = kok.querySelector('[data-film-video]'), b = kok.querySelector('[data-film-ac]');
    s = { kok: kok, video: v, dugme: b, yuklendi: false, gorunur: false, pencere: null, kapaniyor: false };
    s.tik = function (e) {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (ac()) e.preventDefault();
    };
    b && b.addEventListener('click', s.tik);
    s.ioYakin = new IntersectionObserver(function (g) { if (g[g.length - 1].isIntersecting) { yukle(); s.ioYakin.disconnect(); if (s.gorunur) oynat(); } }, { rootMargin: '100% 0px 100% 0px' });
    s.ioGor = new IntersectionObserver(function (g) { s.gorunur = g[g.length - 1].isIntersecting; s.gorunur && !document.hidden ? oynat() : durdur(); }, { threshold: 0 });
    s.acik = false;
    s.ioAc = new IntersectionObserver(function (g) { if (g[g.length - 1].isIntersecting) { s.acik = true; if (s.gorunur && !document.hidden) oynat(); } }, { rootMargin: '0px 0px -35% 0px' });
    s.ioAc.observe(b || v);
    if (window.TobTuval) TobTuval(v, true);
    s.ioYakin.observe(kok); s.ioGor.observe(v);
    s.gizli = function () { if (document.hidden) durdur(); else if (s.gorunur) oynat(); };
    document.addEventListener('visibilitychange', s.gizli);
    s.az = function () { if (AZ.matches) { durdur(); } };
    AZ.addEventListener ? AZ.addEventListener('change', s.az) : AZ.addListener(s.az);
    v.addEventListener('loadeddata', function () { if (s && s.video === v && s.gorunur) oynat(); });
    return s;
  }
  function sok() {
    if (!s) return;
    if (s.pencere) { var p = s.pencere; s.pencere = null; p.remove(); var l = lenis(); if (l) l.start(); document.removeEventListener('keydown', tus, true); }
    s.dugme && s.dugme.removeEventListener('click', s.tik);
    s.ioYakin.disconnect(); s.ioGor.disconnect(); s.ioAc.disconnect();
    document.removeEventListener('visibilitychange', s.gizli);
    AZ.removeEventListener ? AZ.removeEventListener('change', s.az) : AZ.removeListener(s.az);
    durdur();
    s = null;
  }
  function durum() {
    return s ? { yuklendi: s.yuklendi, yukleMesafe: s.yukleMesafe, gorunur: s.gorunur, oynuyor: !s.video.paused, t: s.video.currentTime, src: s.video.currentSrc || '', pencere: !!s.pencere } : null;
  }

  function ortu(v) { if (!s) return; s.ortulu = v; if (v) durdur(); else if (s.gorunur && !document.hidden) oynat(); }

  window.Film = { ortu: ortu, kur: kur, sok: sok, ac: ac, kapa: kapa, durum: durum };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { kur(); });
  else kur();
})();
