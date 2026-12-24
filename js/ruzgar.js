(function () {
  'use strict';
  var KIP = 6, SURE = 10, KARE = 1 / 30, GUC = 1.25, G = 128;
  var KENAR = { bilgi: [1, 1, 0, 0], diger: [0, 0, 1, 0], giris: [0, 0, 0, 1], ic: [0, 1, 1, 0], liste: [0, 1, 1, 0], mim_sag: [0, 0, 1, 1], mim_sol: [1, 0, 0, 1], rota: [0, 1, 1, 0], tip: [1, 0, 0, 1] };
  var VS = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var FS = ['#version 300 es', 'precision highp float;', 'in vec2 v;out vec4 o;',
    'uniform sampler2D uR,uA,uB,uC;uniform vec2 k[6];uniform vec4 uK;uniform float uT;',
    'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    'vec4 m(sampler2D s){return texture(s,v)*(255./127.)-128./127.;}',
    'void main(){',
    ' vec4 a=m(uA),b=m(uB),c=m(uC);',
    ' vec2 d=a.xy*k[0].x+a.zw*k[1].x+b.xy*k[2].x+b.zw*k[3].x+c.xy*k[4].x+c.zw*k[5].x;',
    ' vec2 y=vec2(n(v*24.+vec2(uT*1.1,uT*.3)),n(v*24.+vec2(7.3-uT*.9,uT*.5)))-.5;',
    ' y+=.45*(vec2(n(v*58.+vec2(-uT*1.9,3.1)),n(v*58.+vec2(9.7,uT*2.1)))-.5);',
    ' float e=.55+.45*n(v*2.2+vec2(-uT*.35,uT*.12));',
    ' d+=y*.0062*e;',
    ' vec4 w=smoothstep(vec4(0.),vec4(.08),vec4(v.x,v.y,1.-v.x,1.-v.y));w=mix(vec4(1.),w,uK);',
    ' d*=w.x*w.y*w.z*w.w;',
    ' vec4 r=texture(uR,v-d,-.6);',
    ' float s=1.+.16*(n(v*30.+vec2(uT*.8,-uT*.6))-.5)*e;',
    ' o=vec4(min(r.rgb*s,vec3(r.a)),r.a);',
    '}'].join('\n');

  var katsayi = null, dosya = {};
  function resim(u) { return dosya[u] || (dosya[u] = new Promise(function (ok, yok) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { ok(i); }, function () { ok(i); }); }; i.onerror = function () { delete dosya[u]; yok(); }; i.src = u; })); }
  function sayilar() { return katsayi || (katsayi = fetch('/cicek/h/ruzgar.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function (e) { katsayi = null; throw e; })); }

  var M = null, N = 16;
  function golge(gl, tur, kod) { var s = gl.createShader(tur); gl.shaderSource(s, kod); gl.compileShader(s); return s; }
  function motor() {
    if (M && !M.gl.isContextLost()) return M;
    var c = document.createElement('canvas'), gl = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    if (!gl || gl.isContextLost()) return null;
    var p = gl.createProgram(); gl.attachShader(p, golge(gl, gl.VERTEX_SHADER, VS)); gl.attachShader(p, golge(gl, gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { window.TOB && (window.TOB.ruzgarHata = gl.getProgramInfoLog(p) || 'program'); return null; }
    gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    ['uR', 'uA', 'uB', 'uC'].forEach(function (a, i) { gl.uniform1i(gl.getUniformLocation(p, a), i); });
    M = { c: c, gl: gl, nesil: (M ? M.nesil : 0) + 1, k: gl.getUniformLocation(p, 'k'), uT: gl.getUniformLocation(p, 'uT'), uK: gl.getUniformLocation(p, 'uK') }; c.width = c.height = 16;
    return M;
  }
  function doku(gl, mip) {
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t;
  }
  var kucuk = null;
  function saydamlik(kaynak, sx, sy, s) { kucuk = kucuk || (function () { var c = document.createElement('canvas'); c.width = c.height = N; return c.getContext('2d', { willReadFrequently: true }); })(); kucuk.globalCompositeOperation = 'copy'; kucuk.drawImage(kaynak, sx, sy, s, s, 0, 0, N, N); var d = kucuk.getImageData(0, 0, N, N).data, o = []; for (var i = 3; i < d.length; i += 4) o.push(d[i]); return o; }
  function kurResim(r, im) {
    var m = motor(); if (!m) return false; var gl = m.gl;
    while (gl.getError() !== gl.NO_ERROR && !gl.isContextLost());
    r.d = [doku(gl, true)]; r.nesil = m.nesil; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    return true;
  }
  function kur(r, im, harita, js) {
    var m = M; if (!m || !r.d || m.gl.isContextLost() || r.nesil !== m.nesil) { r.d = null; return false; } var gl = m.gl;
    var t = document.createElement('canvas'); t.width = 4 * G; t.height = 3 * G; var x = t.getContext('2d', { willReadFrequently: true }); x.drawImage(harita, 0, 0); var d = x.getImageData(0, 0, 4 * G, 3 * G).data;
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    for (var i = 0; i < 3; i++) {
      var u = new Uint8Array(G * G * 4);
      for (var y = 0; y < G; y++) for (var q = 0; q < G; q++) for (var k = 0; k < 4; k++) u[(y * G + q) * 4 + k] = d[((i * G + y) * 4 * G + k * G + q) * 4];
      r.d.push(doku(gl)); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, G, G, 0, gl.RGBA, gl.UNSIGNED_BYTE, u);
    }
    if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) { dokuSil(r); return false; }
    r.js = js; r.nesil = m.nesil; r.ilk = true; r.beklenen = saydamlik(im, 0, 0, im.naturalWidth);
    if (!r.c) { var c = r.c = document.createElement('canvas'); c.width = c.height = 1; c.className = 'cicek-t'; c.setAttribute('aria-hidden', 'true'); c.style.opacity = '0'; r.x = c.getContext('2d'); r.t0 = 0; r.v.after(c); }
    return true;
  }
  function dokuSil(r) { if (r.d && M && r.nesil === M.nesil && !M.gl.isContextLost()) r.d.forEach(function (t) { M.gl.deleteTexture(t); }); r.d = null; }
  function birak(r) {
    dokuSil(r); if (r.c) { r.v.style.opacity = ''; r.c.width = r.c.height = 0; r.c.remove(); r.c = r.x = null; }
    r.durum = 0;
  }
  function zaman(js, t) {
    var o = new Float32Array(KIP * 2), j, i, w = 2 * Math.PI * t / SURE;
    for (i = 0; i < KIP; i++) { var s = 0, a = js.s[i], b = js.c[i]; for (j = 0; j < a.length; j++) s += a[j] * Math.sin(w * (j + 1)) + b[j] * (Math.cos(w * (j + 1)) - 1); o[i * 2] = s * 1e-5 * GUC; }
    return o;
  }
  function ciz(r, n) {
    var m = M, en = r.en; if (!en) return;
    if (!m || m.gl.isContextLost() || r.nesil !== m.nesil) { r.d = null; r.durum = 0; return; }
    var gl = m.gl, b = Math.min(1080, Math.round(en * Math.min(devicePixelRatio || 1, 3))), i;
    if (m.c.width < b) m.c.width = m.c.height = b;
    if (!r.t0) r.t0 = n; var t = n - r.t0;
    for (i = 0; i < 4; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, r.d[i]); }
    gl.viewport(0, 0, b, b); gl.uniform4fv(m.uK, KENAR[r.ad] || [0, 0, 0, 0]); gl.uniform2fv(m.k, zaman(r.js, t % SURE)); gl.uniform1f(m.uT, t); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (gl.isContextLost()) { r.d = null; r.durum = 0; return; }
    if (r.ilk) {
      var o = saydamlik(m.c, 0, m.c.height - b, b), f = 0; for (i = 0; i < o.length; i++) f += Math.abs(o[i] - r.beklenen[i]);
      r.fark = f / o.length; if (r.fark > 24) { birak(r); r.durum = 3; return; }
    }
    if (r.c.width !== b) r.c.width = r.c.height = b;
    r.x.globalCompositeOperation = 'copy'; r.x.drawImage(m.c, 0, m.c.height - b, b, b, 0, 0, b, b);
    if (r.ilk) { r.ilk = false; r.c.style.opacity = ''; r.v.style.opacity = '0'; }
    r.kare = (r.kare || 0) + 1;
  }

  window.TobRuzgar = function (liste, g) {
    var gorunen = new Set(), son = 0, bitti = false, hepsi = [];
    var kare = function () { return new Promise(function (t) { requestAnimationFrame(t); }); };
    var hazirla = function (r) {
      if (r.durum || bitti) return Promise.resolve(); r.durum = 1; var tur = r.tur = (r.tur || 0) + 1, gecersiz = function () { return bitti || r.durum !== 1 || r.tur !== tur; };
      return Promise.all([resim('/cicek/' + r.ad + '.webp'), resim('/cicek/h/' + r.ad + '.webp'), sayilar()]).then(function (x) {
        if (gecersiz()) return; var olmadi = function () { r.durum = (r.dene = (r.dene || 0) + 1) < 3 ? 0 : 3; };
        if (!x[2][r.ad] || !kurResim(r, x[0])) return olmadi();
        return kare().then(kare).then(function () { if (gecersiz()) return; if (kur(r, x[0], x[1], x[2][r.ad])) r.durum = 2; else olmadi(); });
      }, function () { if (!gecersiz()) r.durum = 0; });
    };
    var bekleyen = [], mesgul = false, sonKay = 0, kaydi = function () { sonKay = performance.now(); };
    addEventListener('scroll', kaydi, { passive: true });
    var sirala = function () {
      if (mesgul || !bekleyen.length) return; var i = 0;
      if (performance.now() - sonKay < 150) { i = -1; bekleyen.some(function (r, j) { if (r.acil) { i = j; return true; } }); if (i < 0) return; }
      var r = bekleyen.splice(i, 1)[0], son = function () { mesgul = false; }; mesgul = true; hazirla(r).then(kare).then(son, son);
    };
    var cikar = function (r) { var i = bekleyen.indexOf(r); if (i >= 0) bekleyen.splice(i, 1); };
    var yakin = new IntersectionObserver(function (k) { k.forEach(function (x) { var r = x.target._rz; if (x.isIntersecting) { if (!r.durum && bekleyen.indexOf(r) < 0) bekleyen.push(r); } else { cikar(r); if (r.durum === 2 || r.durum === 1) birak(r); } }); }, { rootMargin: '220% 200%' });
    var acil = new IntersectionObserver(function (k) { k.forEach(function (x) { x.target._rz.acil = x.isIntersecting; }); }, { rootMargin: '70% 60%' });
    var gor = new IntersectionObserver(function (k) { k.forEach(function (x) { gorunen[x.isIntersecting ? 'add' : 'delete'](x.target._rz); }); }, { rootMargin: '3% 0px' });
    var olcu = new ResizeObserver(function (k) { k.forEach(function (x) { x.target._rz.en = x.contentRect.width; }); });
    liste.forEach(function (v) { var r = v._rz = { v: v, ad: v.dataset.cicek, durum: 0 }; hepsi.push(r); yakin.observe(v); acil.observe(v); gor.observe(v); olcu.observe(v); });
    var tik = function () { sirala(); var n = performance.now() / 1000; if (!gorunen.size || n - son < KARE - .004) return; son = n; gorunen.forEach(function (r) { if (r.durum === 2) ciz(r, n); else if (!r.durum) { cikar(r); hazirla(r); } }); };
    g.ticker.add(tik);
    window.TobRuzgar.liste = hepsi; window.TobRuzgar.motor = function () { return M; };
    return function () { bitti = true; g.ticker.remove(tik); removeEventListener('scroll', kaydi); bekleyen = []; yakin.disconnect(); acil.disconnect(); gor.disconnect(); olcu.disconnect(); hepsi.forEach(birak); };
  };
})();
