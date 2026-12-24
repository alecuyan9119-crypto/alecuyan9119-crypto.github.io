(function () {
  'use strict';
  if (window.Balon) return;
  var AZ = matchMedia('(prefers-reduced-motion: reduce)');
  var kayit = new Map();
  var TAU = Math.PI * 2;

  var CSS = '.balon-aktif{transform:none!important}' +
    '.balon-aktif::before{opacity:0!important}' +
    '.balon-aktif>.daire-h{display:none!important}' +
    '.balon-aktif>.daire-y{visibility:hidden!important}' +
    '.balon-tuval{position:absolute;pointer-events:none;z-index:0;display:block}' +
    '.balon-yazi{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;align-items:center;pointer-events:none;color:#fff;text-align:center;white-space:nowrap;text-transform:none!important;line-height:1.32;padding-top:.08em;text-shadow:0 0 .55em rgba(12,20,32,.45),0 1px 2px rgba(0,0,0,.22)}' +
    '.balon-yazi>span{display:block}' +
    '.balon-aktif>.daire-b{outline:none}' +
    '.balon-aktif>.daire-b:focus-visible{outline:1px solid #fff;outline-offset:6px}';
  function stilEkle() {
    if (document.getElementById('balon-stil')) return;
    var s = document.createElement('style'); s.id = 'balon-stil'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform sampler2D uT;uniform sampler2D uT2;uniform vec4 uFoto2;uniform float uGece;',
    'uniform vec2 uRes;uniform float uDpr;',
    'uniform vec4 uKan;uniform float uSk;',
    'uniform vec4 uFoto;',
    'uniform vec4 uKlip;',
    'uniform vec2 uC;uniform float uR;',
    'uniform vec3 uH;uniform vec3 uF;',
    'uniform vec3 uSis;',
    'uniform vec3 uGer;',
    'uniform vec2 uL;',
    'uniform float uLens;uniform float uKar;uniform float uA;',
    'uniform vec4 uBas;',
    'uniform vec4 uPA;uniform vec4 uPB;uniform vec2 uPY;',
    'float sekil(vec2 p){',
    ' vec2 q=p-uC;',
    ' vec2 ax=uGer.xy;float al=dot(q,ax);vec2 pr=q-al*ax;',
    ' q=ax*al/(1.+uGer.z)+pr*(1.+uGer.z);',
    ' float r=length(q)+1e-4;float th=atan(q.y,q.x);',
    ' float d=uH.x*sin(2.*th+uF.x)+uH.y*sin(3.*th+uF.y)+uH.z*sin(4.*th+uF.z);',
    ' d+=uSis.z*pow(max(0.,dot(q/r,uSis.xy)),3.);',
    ' vec2 bp=uBas.xy;float bl=length(bp);',
    ' if(bl>1.)d-=uBas.w*.03*pow(max(0.,dot(q/r,bp/bl)),4.);',
    ' return r-uR*(1.+d);',
    '}',
    'vec3 orn(vec2 s,vec2 dsp){',
    ' vec2 e=uKan.xy+(s+dsp)*uSk;e=clamp(e,uKlip.xy,uKlip.zw);',
    ' vec2 uv=(e-uFoto.xy)/uFoto.zw;',
    ' vec3 c=texture2D(uT,uv).rgb;',
    ' if(uGece>0.){vec2 uv2=(e-uFoto2.xy)/uFoto2.zw;c=mix(c,texture2D(uT2,uv2).rgb,uGece);}',
    ' float t=clamp((e.y-uPY.x)/max(uPY.y-uPY.x,1.),0.,1.);vec4 o=mix(uPA,uPB,t);',
    ' return c*(1.-o.a)+o.rgb*o.a;',
    '}',
    'void main(){',
    ' vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;',
    ' float d=sekil(p);',
    ' float sg=sekil(p-vec2(0.,uR*.11));',
    ' float golge=.2*uA*(1.-smoothstep(-uR*.12,uR*.34,sg));',
    ' float kap=clamp(.5-d*uDpr,0.,1.);',
    ' if(kap<=0.){gl_FragColor=vec4(0.,0.,0.,golge);return;}',
    ' float h=.75;',
    ' vec2 n=normalize(vec2(sekil(p+vec2(h,0.))-sekil(p-vec2(h,0.)),sekil(p+vec2(0.,h))-sekil(p-vec2(0.,h)))+1e-5);',
    ' float e=max(-d,0.);',
    ' float b=1.-clamp(e/(uR*.19),0.,1.);',
    ' float rho=length(p-uC)/uR;',
    ' float mag=1.+.075*uLens;',
    ' vec2 off=-(p-uC)*(1.-1./mag);',
    ' off+=n*uR*.24*uLens*pow(b,2.4);',
    ' if(uBas.z>=0.){float tt=uBas.z;vec2 v=p-uC-uBas.xy;float dl=length(v)+1e-3;',
    '  float on=uR*2.6*tt;float w=exp(-pow((dl-on)/(uR*.16),2.))*(1.-tt)*(1.-tt);',
    '  off+=v/dl*w*uR*.045;}',
    ' vec2 ca=n*.7*pow(b,3.);',
    ' vec3 col=vec3(orn(p,off+ca).r,orn(p,off).g,orn(p,off-ca).b);',
    ' vec2 qe=(p-uC)/(uR*vec2(1.,.86));col*=mix(vec3(1.),uKar*vec3(.86,.94,1.10),1.-smoothstep(.2,1.02,dot(qe,qe)));',
    ' vec3 gok=mix(vec3(.88,.92,.96),vec3(.55,.62,.74),uGece);float gk=1.-.55*uGece;',
    ' float yans=.075*smoothstep(.5,.97,rho)*smoothstep(.05,.85,-n.y);',
    ' col=mix(col,gok,(yans+.06*pow(b,3.))*gk);',
    ' float fa=.5+.5*dot(n,uL);',
    ' float gen=mix(1.1,3.4,fa*fa);',
    ' float kenar=exp(-(e*e)/(gen*gen))*mix(.05,.34,pow(fa,2.2))*gk;',
    ' float ic=.035*exp(-e/(uR*.09))*pow(max(0.,dot(n,-uL)),2.)*gk;',
    ' vec3 isk=mix(vec3(1.),vec3(.78,.85,1.),uGece);col=mix(col,isk,clamp(kenar+ic,0.,1.));',
    ' vec2 hp=uC+uL*uR*.58;float ser=.03*gk*exp(-dot(p-hp,p-hp)/(uR*uR*.12));',
    ' col+=ser*(1.-col);',
    ' float a=kap*uA;',
    ' gl_FragColor=vec4(col*a,a+(1.-a)*golge);',
    '}'
  ].join('\n');

  function sayi(v) { return parseFloat(v) || 0; }
  function renkler(s) {
    var m = s.match(/rgba?\([^)]+\)/g) || [];
    return m.map(function (c) {
      var v = c.replace(/rgba?\(|\)/g, '').split(',').map(sayi);
      return [v[0] / 255, v[1] / 255, v[2] / 255, v.length > 3 ? v[3] : 1];
    });
  }
  function perdeBul(el, foto) {
    var kok = foto.closest('section') || foto.parentElement || document.body;
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var adaylar = kok.querySelectorAll('.perde');
    for (var i = 0; i < adaylar.length; i++) {
      var p = adaylar[i];
      if (el.contains(p) || (p.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING)) continue;
      var pr = p.getBoundingClientRect();
      if (cx < pr.left || cx > pr.right || cy < pr.top - r.height || cy > pr.bottom + r.height) continue;
      var cs = getComputedStyle(p), bi = cs.backgroundImage, rk = renkler(bi);
      if (!rk.length) continue;
      var A = rk[0], B = rk[rk.length - 1];
      if (/to top|\b0deg/.test(bi)) { var t = A; A = B; B = t; }
      return { el: p, A: A, B: B };
    }
    return null;
  }

  function fotoDikd(img) {
    var r = img.getBoundingClientRect(), cs = getComputedStyle(img);
    var ow = img.offsetWidth || r.width, oh = img.offsetHeight || r.height;
    var sx = r.width / ow, sy = r.height / oh;
    var bl = sayi(cs.borderLeftWidth) + sayi(cs.paddingLeft), bt = sayi(cs.borderTopWidth) + sayi(cs.paddingTop);
    var cw = ow - bl - sayi(cs.borderRightWidth) - sayi(cs.paddingRight), ch = oh - bt - sayi(cs.borderBottomWidth) - sayi(cs.paddingBottom);
    var dg = dogal(img), nw = dg[0] || 1, nh = dg[1] || 1, fit = cs.objectFit, w = cw, h = ch, s;
    if (fit !== 'fill') {
      if (fit === 'cover') s = Math.max(cw / nw, ch / nh);
      else if (fit === 'contain') s = Math.min(cw / nw, ch / nh);
      else if (fit === 'none') s = 1;
      else s = Math.min(1, Math.min(cw / nw, ch / nh));
      w = nw * s; h = nh * s;
    }
    var pos = (cs.objectPosition || '50% 50%').split(/\s+/);
    function konum(v, bos) { if (!v) return bos * .5; if (/%$/.test(v)) return bos * sayi(v) / 100; if (v === 'left' || v === 'top') return 0; if (v === 'right' || v === 'bottom') return bos; if (v === 'center') return bos * .5; return sayi(v); }
    var ox = konum(pos[0], cw - w), oy = konum(pos[1], ch - h);
    return [r.left + (bl + ox) * sx, r.top + (bt + oy) * sy, w * sx, h * sy, r];
  }

  function gorunurluk(ust, alt) {
    var a = 1, n = ust;
    while (n && n.nodeType === 1 && !n.contains(alt)) {
      var cs = getComputedStyle(n);
      if (cs.visibility === 'hidden' || cs.display === 'none') return 0;
      a *= parseFloat(cs.opacity); n = n.parentElement;
    }
    return Math.max(0, Math.min(1, a));
  }

  function dogal(f) {
    if (f.tagName === 'VIDEO') return f.videoWidth && (f._dokuVideo || !f._afis) ? [f.videoWidth, f.videoHeight] : (f._afis ? [f._afis.naturalWidth, f._afis.naturalHeight] : [0, 0]);
    return [f.naturalWidth, f.naturalHeight];
  }
  function kareVar(f) {
    if (f._kareVar) return true;
    if (!f._kareBek) { f._kareBek = true;
      if (f.requestVideoFrameCallback) f.requestVideoFrameCallback(function () { f._kareVar = true; });
      else f.addEventListener('timeupdate', function () { if (f.currentTime > .05) f._kareVar = true; }); }
    return false;
  }
  function kaynakAl(k) {
    var f = k.foto;
    if (!k.video) return f.naturalWidth ? f : null;
    f._afis = k.poster || null;
    if (f.readyState >= 2 && f.videoWidth && (kareVar(f) || !k.poster)) return f;
    return k.poster || null;
  }

  function klipler(img) {
    var l = [], n = img.parentElement;
    while (n && n !== document.documentElement) {
      var cs = getComputedStyle(n);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') l.push(n);
      n = n.parentElement;
    }
    return l;
  }

  var LIN = new Float64Array(256);
  for (var li = 0; li < 256; li++) { var lv = li / 255; LIN[li] = lv <= .04045 ? lv / 12.92 : Math.pow((lv + .055) / 1.055, 2.4); }
  function lumHarita(img, gen) {
    var dg = img.tagName === 'VIDEO' ? [img.videoWidth, img.videoHeight] : [img.naturalWidth, img.naturalHeight];
    if (!dg[0]) return null;
    var W = gen || 320, H = Math.max(1, Math.round(W * dg[1] / dg[0]));
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H);
    var d; try { d = x.getImageData(0, 0, W, H).data; } catch (e) { return null; }
    var L = new Float32Array(W * H);
    for (var i = 0; i < W * H; i++) L[i] = .2126 * LIN[d[i * 4]] + .7152 * LIN[d[i * 4 + 1]] + .0722 * LIN[d[i * 4 + 2]];
    return { W: W, H: H, L: L };
  }

  var serit = {};
  function filmIsik(v) {
    var mobil = v.videoHeight > v.videoWidth, ad = mobil ? '/video/isik-m.jpg' : '/video/isik.jpg', N = 18, s = serit[ad];
    if (!s) {
      s = serit[ad] = { m: null }; var im = new Image();
      im.onload = function () { var h = lumHarita(im, im.naturalWidth); if (!h) return; var b = im.naturalHeight / N; s.m = []; for (var i = 0; i < N; i++) s.m.push({ W: h.W, H: b, L: h.L.subarray(i * b * h.W, (i + 1) * b * h.W) }); };
      im.src = ad;
    }
    if (!s.m) return null;
    return s.m[Math.min(Math.max(0, Math.floor(v.duration || 1) - 1), Math.floor(v.currentTime))];
  }

  function yay(x, v, hedef, w, dt) {
    var a = w * w * (hedef - x) - 2 * w * v;
    v += a * dt; x += v * dt; return [x, v];
  }

  function Kurulum(el, foto) {
    this.el = el; this.foto = foto;
  }

  function kur(el, ops) {
    if (!el || kayit.has(el)) return kayit.get(el);
    if (!el.getClientRects().length) return null;
    ops = ops || {};
    var liste = ops.foto ? (ops.foto.length !== undefined ? Array.prototype.slice.call(ops.foto) : [ops.foto]) :
      (el.dataset.balonFoto ? Array.prototype.slice.call(document.querySelectorAll(el.dataset.balonFoto)) : []);
    liste = liste.filter(function (f) { return f && (f.tagName === 'IMG' || f.tagName === 'VIDEO'); });
    var foto = liste[0];
    if (!foto) return null;
    var k = new Kurulum(el, foto);
    k.foto2 = liste[1] || null;
    kayit.set(el, k);
    function basla() {
      if (!kayit.has(el) || k.hazir) return;
      if (!kaynakAl(k)) return;
      if (!hazirla(k)) { kayit.delete(el); }
    }
    if (foto.tagName === 'VIDEO') {
      k.video = true;
      k.yukle = function () { basla(); };
      foto.addEventListener('loadeddata', k.yukle);
      if (foto.poster) { var pi = new Image(); pi.onload = function () { k.poster = pi; basla(); }; pi.src = foto.poster; }
      basla();
    } else if (foto.complete && foto.naturalWidth) basla();
    else {
      k.yukle = function () { foto.decode ? foto.decode().then(basla, basla) : basla(); };
      foto.addEventListener('load', k.yukle, { once: true });
      if (foto.loading === 'lazy') { try { foto.loading = 'eager'; } catch (e) {} }
    }
    return k;
  }

  function hazirla(k) {
    var el = k.el, foto = k.foto;
    var cv = document.createElement('canvas');
    var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return false;
    function derle(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn('balon', gl.getShaderInfoLog(o)); return null; } return o; }
    var vs = derle(gl.VERTEX_SHADER, VS), fs = derle(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return false;
    var pg = gl.createProgram(); gl.attachShader(pg, vs); gl.attachShader(pg, fs); gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return false;
    gl.useProgram(pg);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var aL = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(aL); gl.vertexAttribPointer(aL, 2, gl.FLOAT, false, 0, 0);
    var kaynak = kaynakAl(k), mx = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    var lim = Math.min(mx, 4096), kd = kaynak.tagName === 'VIDEO' ? [kaynak.videoWidth, kaynak.videoHeight] : [kaynak.naturalWidth, kaynak.naturalHeight];
    if (kd[0] > lim || kd[1] > lim) {
      var s = lim / Math.max(kd[0], kd[1]), c2 = document.createElement('canvas');
      c2.width = Math.round(kd[0] * s); c2.height = Math.round(kd[1] * s);
      c2.getContext('2d').drawImage(kaynak, 0, 0, c2.width, c2.height); kaynak = c2;
    }
    k.vidYuklu = kaynak.tagName === 'VIDEO'; if (k.video) foto._dokuVideo = k.vidYuklu;
    var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, kaynak); } catch (e) { return false; }
    if (gl.getError() !== gl.NO_ERROR) return false;
    var tx2 = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tx2);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q, gl.LINEAR); });
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    gl.activeTexture(gl.TEXTURE0);
    k.doku2 = function () {
      var f = k.foto2; if (!f || !f.naturalWidth || !k.d) return;
      var src = f;
      if (f.naturalWidth > lim || f.naturalHeight > lim) { var sc = lim / Math.max(f.naturalWidth, f.naturalHeight), c3 = document.createElement('canvas'); c3.width = Math.round(f.naturalWidth * sc); c3.height = Math.round(f.naturalHeight * sc); c3.getContext('2d').drawImage(f, 0, 0, c3.width, c3.height); src = c3; }
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tx2);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); k.d.hazir2 = true; k.d.lum2 = lumHarita(f); } catch (e) {}
      gl.activeTexture(gl.TEXTURE0);
    };
    var U = {};
    ['uSk', 'uT', 'uT2', 'uFoto2', 'uGece', 'uRes', 'uDpr', 'uKan', 'uFoto', 'uKlip', 'uC', 'uR', 'uH', 'uF', 'uSis', 'uGer', 'uL', 'uLens', 'uKar', 'uA', 'uBas', 'uPA', 'uPB', 'uPY'].forEach(function (n) { U[n] = gl.getUniformLocation(pg, n); });
    gl.uniform1i(U.uT, 0); gl.uniform1i(U.uT2, 1);
    gl.clearColor(0, 0, 0, 0);

    stilEkle();
    cv.className = 'balon-tuval'; cv.setAttribute('aria-hidden', 'true');
    el.insertBefore(cv, el.firstChild);
    var kaynakYazi = el.querySelector('.yon-t') || el.querySelector('.daire-y');
    var etiket = (el.querySelector('.daire-b') && el.querySelector('.daire-b').getAttribute('aria-label')) || (kaynakYazi ? kaynakYazi.textContent : '');
    var yazi = document.createElement('span'); yazi.className = 'balon-yazi'; yazi.setAttribute('aria-hidden', 'true');
    var dil = (el.closest('[lang]') && el.closest('[lang]').getAttribute('lang')) || 'tr';
    etiket.trim().split(/\s+/).forEach(function (s) { var sp = document.createElement('span'); sp.textContent = s.toLocaleUpperCase(dil); yazi.appendChild(sp); });
    if (kaynakYazi) {
      var ks = getComputedStyle(kaynakYazi);
      yazi.style.fontFamily = ks.fontFamily; yazi.style.fontWeight = ks.fontWeight; yazi.style.letterSpacing = '.06em';
    }
    var link = el.querySelector('.daire-b');
    link ? el.insertBefore(yazi, link) : el.appendChild(yazi);

    var gate = el.hasAttribute('data-balon-acik') || !!el.closest('[data-ac-merkez]');
    var dur = {
      gl: gl, cv: cv, U: U, tx: tx, yazi: yazi, link: link,
      perde: perdeBul(el, foto), klip: klipler(foto), lum: lumHarita(kaynakAl(k)),
      t: Math.random() * 60, son: 0, kare: 0, gorunur: false, calis: false,
      gate: gate, acik: gate ? el.classList.contains('acik') : true, g: 0,
      lag: [0, 0], ger: [0, 0], egX: [0, 0], egY: [0, 0], sis: 0, Lx: -.64, Ly: -.77,
      lens: 1, ust: false, basK: [0, 0], basHedef: 0, basT: -1, basX: 0, basY: 0,
      kar: .8, sy: window.scrollY, hiz: 0, fare: null, D: 0
    };
    if (AZ.matches || !gate) dur.g = dur.acik ? 1 : 0;
    k.d = dur; k.hazir = true;
    el.classList.add('balon-aktif');

    k.ev = {
      move: function (e) { if (e.pointerType === 'mouse') dur.fare = [e.clientX, e.clientY]; },
      cikis: function () { dur.fare = null; },
      gir: function (e) { if (e.pointerType === 'mouse') dur.ust = true; },
      ayr: function () { dur.ust = false; },
      bas: function (e) {
        var r = cv.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        dur.basX = e.clientX - cx; dur.basY = e.clientY - cy; dur.basT = 0; dur.basHedef = 1; uyan(k);
      },
      birak: function () { dur.basHedef = 0; },
      scroll: function () { uyan(k); },
      odak: function () { dur.ust = true; }, bulan: function () { dur.ust = false; }
    };
    window.addEventListener('pointermove', k.ev.move, { passive: true });
    document.addEventListener('pointerleave', k.ev.cikis);
    el.addEventListener('pointerenter', k.ev.gir); el.addEventListener('pointerleave', k.ev.ayr);
    el.addEventListener('pointerdown', k.ev.bas, { passive: true });
    window.addEventListener('pointerup', k.ev.birak); window.addEventListener('pointercancel', k.ev.birak);
    window.addEventListener('scroll', k.ev.scroll, { passive: true });
    window.addEventListener('resize', k.ev.scroll);
    if (link) { link.addEventListener('focus', k.ev.odak); link.addEventListener('blur', k.ev.bulan); }
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); yoket(el); });
    if (gate) {
      k.mo = new MutationObserver(function () { var a = el.classList.contains('acik'); if (a !== dur.acik) { dur.acik = a; if (AZ.matches) dur.g = a ? 1 : 0; uyan(k); } });
      k.mo.observe(el, { attributes: true, attributeFilter: ['class'] });
    }
    k.io = new IntersectionObserver(function (g) { dur.gorunur = g[g.length - 1].isIntersecting; if (dur.gorunur) uyan(k); }, { rootMargin: '10% 0px' });
    k.io.observe(el);
    k.gor = function () { if (!document.hidden) uyan(k); };
    document.addEventListener('visibilitychange', k.gor);
    if (k.foto2) { if (k.foto2.complete && k.foto2.naturalWidth) k.doku2(); else { if (k.foto2.loading === 'lazy') { try { k.foto2.loading = 'eager'; } catch (e) {} } k.foto2.addEventListener('load', k.doku2, { once: true }); } }
    boyut(k); ciz(k, 0);
    return true;
  }

  function boyut(k) {
    var d = k.d, el = k.el, D = el.offsetWidth || 1;
    if (D === d.D && d.dpr === Math.min(devicePixelRatio || 1, 2)) return;
    d.D = D; d.dpr = Math.min(devicePixelRatio || 1, 2);
    var W = Math.round(D * 1.4), o = (el.offsetWidth - W) / 2, oy = (el.offsetHeight - W) / 2;
    d.W = W;
    d.cv.style.width = W + 'px'; d.cv.style.height = W + 'px'; d.cv.style.left = o + 'px'; d.cv.style.top = oy + 'px';
    d.cv.width = Math.round(W * d.dpr); d.cv.height = Math.round(W * d.dpr);
    d.gl.viewport(0, 0, d.cv.width, d.cv.height);
    d.yazi.style.fontSize = (D * 17 / 260) + 'px';
  }

  function uyan(k) {
    var d = k.d; if (!d || d.calis) return;
    if (!d.gorunur || document.hidden) return;
    d.calis = true; d.son = performance.now();
    requestAnimationFrame(function dongu(now) {
      if (!k.d) return;
      var dt = Math.min(.05, Math.max(0, (now - d.son) / 1000)); d.son = now;
      var devam = ciz(k, dt);
      if (devam && d.gorunur && !document.hidden) requestAnimationFrame(dongu); else d.calis = false;
    });
  }

  function karartma(d, m, ft, cx, cy, yw, yh) { if (!m) return .72;
    var x0 = (cx - yw / 2 - ft[0]) / ft[2] * m.W, x1 = (cx + yw / 2 - ft[0]) / ft[2] * m.W;
    var y0 = (cy - yh / 2 - ft[1]) / ft[3] * m.H, y1 = (cy + yh / 2 - ft[1]) / ft[3] * m.H;
    x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(m.W - 1, Math.ceil(x1));
    y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(m.H - 1, Math.ceil(y1));
    var v = [];
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) v.push(m.L[y * m.W + x]);
    if (!v.length) return .72;
    v.sort(function (a, b) { return a - b; });
    var L = v[v.length - 1];
    if (d.perde) { var pr = d.perde.el.getBoundingClientRect(), t = Math.min(1, Math.max(0, (cy - pr.top) / Math.max(1, pr.height))); var a = d.perde.A[3] + (d.perde.B[3] - d.perde.A[3]) * t; L *= (1 - a); }
    return Math.max(.36, Math.min(.94, Math.pow(.1 / Math.max(L, 1e-3), 1 / 2.2)));
  }

  function videoGuncelle(k) {
    var d = k.d, v = k.foto, gl = d.gl;
    if (!(v.readyState >= 2 && v.videoWidth && kareVar(v))) return;
    if (v.requestVideoFrameCallback) {
      if (!k.rvfc) { var kb = function () { k.yeni = true; k.rvfc = v.requestVideoFrameCallback(kb); }; k.rvfc = v.requestVideoFrameCallback(kb); k.yeni = true; }
    } else if (!v.paused) k.yeni = true;
    if (!k.vidYuklu) k.yeni = true;
    if (!k.yeni) return;
    k.yeni = false;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.tx);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); k.vidYuklu = v._dokuVideo = true; } catch (e) { return; }
    if (!d.lumKare || d.kare - d.lumKare > 90) { d.lumKare = d.kare; d.lum = filmIsik(v) || d.lum; }
  }

  function ciz(k, dt) {
    var d = k.d, el = k.el, gl = d.gl, U = d.U, az = AZ.matches;
    if (k.video) videoGuncelle(k);
    boyut(k);
    var D = d.D, R = D / 2, u = D / 260;
    if (!az) d.t += dt;
    var t = d.t;
    var hedefG = d.acik ? 1 : 0;
    if (az) d.g = hedefG;
    else if (d.g < hedefG) d.g = Math.min(1, d.g + dt / 1.4);
    else if (d.g > hedefG) d.g = Math.max(0, d.g - dt / .6);
    var gE = d.acik ? 1 - Math.pow(1 - d.g, 3.2) : d.g * d.g * (3 - 2 * d.g);
    var sy = window.scrollY, hz = dt > 0 ? (sy - d.sy) / dt : 0; d.sy = sy;
    var hv = window.__hareket && window.__hareket.lenis; if (hv && typeof hv.velocity === 'number' && dt > 0) hz = hv.velocity * 60;
    d.hiz += (hz - d.hiz) * Math.min(1, dt * 10);
    var lagH = az ? 0 : Math.max(-.07 * R, Math.min(.07 * R, d.hiz * .012 * u));
    var gerH = az ? 0 : .07 * Math.tanh(Math.abs(d.hiz) / 2600);
    if (dt > 0) { d.lag = yay(d.lag[0], d.lag[1], lagH, TAU / 1.0, dt); d.ger = yay(d.ger[0], d.ger[1], gerH, TAU / .9, dt); }
    var gerA = Math.max(0, Math.min(.07, d.ger[0]));
    var kr = d.cv.getBoundingClientRect(), cxE = kr.left + kr.width / 2, cyE = kr.top + kr.height / 2;
    var exH = 0, eyH = 0, yak = 0, dx = 0, dy = 0;
    if (d.fare && !az && d.g > .5) {
      dx = d.fare[0] - cxE; dy = d.fare[1] - cyE; var ds = Math.hypot(dx, dy) || 1;
      yak = 1 - Math.min(1, Math.max(0, (ds - .7 * R) / (1.6 * R)));
      yak = yak * yak * (3 - 2 * yak);
      var m = 14 * u * yak * Math.min(1, ds / (.7 * R));
      exH = dx / ds * m; eyH = dy / ds * m;
    }
    if (dt > 0) { d.egX = yay(d.egX[0], d.egX[1], exH, TAU / 1.3, dt); d.egY = yay(d.egY[0], d.egY[1], eyH, TAU / 1.3, dt); }
    d.sis += (yak * .011 - d.sis) * Math.min(1, dt * 3);
    var ldx = -.64, ldy = -.77;
    if (yak > 0) { var dl = Math.hypot(dx, dy) || 1; ldx = ldx * (1 - .6 * yak) + dx / dl * .6 * yak; ldy = ldy * (1 - .6 * yak) + dy / dl * .6 * yak; }
    d.Lx += (ldx - d.Lx) * Math.min(1, dt * 3); d.Ly += (ldy - d.Ly) * Math.min(1, dt * 3);
    var ll = Math.hypot(d.Lx, d.Ly) || 1;
    d.lens += ((d.ust ? 1.18 : 1) - d.lens) * Math.min(1, dt / .2);
    if (dt > 0) d.basK = yay(d.basK[0], d.basK[1], d.basHedef, TAU / .5, dt);
    if (d.basT >= 0) { d.basT += dt / .9; if (d.basT >= 1) d.basT = -1; }
    var fy = az ? 0 : 4 * u * Math.sin(TAU * t / 8.6), fx = az ? 0 : 2 * u * Math.sin(TAU * t / 11.3 + 1);
    var h2 = .011 * (.75 + .25 * Math.sin(TAU * t / 23.7)), h3 = .008 * (.7 + .3 * Math.sin(TAU * t / 19.1 + 2)), h4 = .005 * (.7 + .3 * Math.sin(TAU * t / 29.3 + 4));
    var f2 = TAU * t / 9.3, f3 = -TAU * t / 7.4 + 1.3, f4 = TAU * t / 11.8 + 2.1;
    var olcek = (.12 + .88 * gE) * (1 - .022 * Math.max(0, d.basK[0]));
    var W = d.W, ccx = W / 2 + fx + d.egX[0], ccy = W / 2 + fy + d.lag[0] + d.egY[0];
    var ft = fotoDikd(k.foto), x0 = ft[4].left, y0 = ft[4].top, x1 = ft[4].right, y1 = ft[4].bottom;
    for (var i = 0; i < d.klip.length; i++) { var c = d.klip[i].getBoundingClientRect(); x0 = Math.max(x0, c.left); y0 = Math.max(y0, c.top); x1 = Math.min(x1, c.right); y1 = Math.min(y1, c.bottom); }
    var gece = 0, ft2 = ft;
    if (d.hazir2) { gece = gorunurluk(k.foto2, k.foto); if (gece > 0) ft2 = fotoDikd(k.foto2); }
    if ((d.kare++ % 8) === 0 || dt === 0) {
      var kg = karartma(d, d.lum, ft, cxE, cyE, D * .56 * (kr.width / d.W), D * .26 * (kr.width / d.W));
      if (gece > 0) kg = Math.min(kg, karartma(d, d.lum2, ft2, cxE, cyE, D * .56 * (kr.width / d.W), D * .26 * (kr.width / d.W)) * gece + kg * (1 - gece));
      d.karH = kg;
    }
    gl.uniform1f(U.uGece, gece); gl.uniform4f(U.uFoto2, ft2[0], ft2[1], ft2[2], ft2[3]);
    d.kar += (d.karH - d.kar) * (dt === 0 ? 1 : Math.min(1, dt * 4));
    gl.uniform2f(U.uRes, d.cv.width, d.cv.height); gl.uniform1f(U.uDpr, d.cv.width / W);
    gl.uniform4f(U.uKan, kr.left, kr.top, kr.width, kr.height); gl.uniform1f(U.uSk, kr.width / W);
    gl.uniform4f(U.uFoto, ft[0], ft[1], ft[2], ft[3]);
    gl.uniform4f(U.uKlip, x0 + .5, y0 + .5, x1 - .5, y1 - .5);
    gl.uniform2f(U.uC, ccx, ccy); gl.uniform1f(U.uR, R * olcek);
    gl.uniform3f(U.uH, h2, h3, h4); gl.uniform3f(U.uF, f2, f3, f4);
    var sl = Math.hypot(dx, dy) || 1; gl.uniform3f(U.uSis, dx / sl, dy / sl, d.sis);
    gl.uniform3f(U.uGer, 0, 1, gerA);
    gl.uniform2f(U.uL, d.Lx / ll, d.Ly / ll);
    gl.uniform1f(U.uLens, d.lens); gl.uniform1f(U.uKar, d.kar); gl.uniform1f(U.uA, Math.min(1, gE * 1.6));
    gl.uniform4f(U.uBas, d.basX, d.basY, d.basT, Math.max(0, d.basK[0]));
    if (d.perde) {
      var pr = d.perde.el.getBoundingClientRect(), A = d.perde.A, B = d.perde.B;
      gl.uniform4f(U.uPA, A[0], A[1], A[2], A[3]); gl.uniform4f(U.uPB, B[0], B[1], B[2], B[3]); gl.uniform2f(U.uPY, pr.top, pr.bottom);
    } else { gl.uniform4f(U.uPA, 0, 0, 0, 0); gl.uniform4f(U.uPB, 0, 0, 0, 0); gl.uniform2f(U.uPY, 0, 1); }
    var tyx = fx + d.egX[0] * .4, tyy = fy + d.lag[0] + d.egY[0] * .4;
    d.yazi.style.translate = tyx.toFixed(2) + 'px ' + tyy.toFixed(2) + 'px';
    d.yazi.style.opacity = Math.max(0, Math.min(1, (d.g - .45) / .45)).toFixed(3);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (d.g > 0) gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (az) return !!k.video;
    return !(d.g === 0 && !d.acik);
  }

  function yoket(el) {
    var k = kayit.get(el); if (!k) return;
    kayit.delete(el);
    if (k.yukle) { k.foto.removeEventListener('load', k.yukle); k.foto.removeEventListener('loadeddata', k.yukle); }
    if (k.rvfc && k.foto.cancelVideoFrameCallback) k.foto.cancelVideoFrameCallback(k.rvfc);
    if (k.foto2 && k.doku2) k.foto2.removeEventListener('load', k.doku2);
    var d = k.d; if (!d) return;
    k.d = null;
    window.removeEventListener('pointermove', k.ev.move); document.removeEventListener('pointerleave', k.ev.cikis);
    el.removeEventListener('pointerenter', k.ev.gir); el.removeEventListener('pointerleave', k.ev.ayr);
    el.removeEventListener('pointerdown', k.ev.bas);
    window.removeEventListener('pointerup', k.ev.birak); window.removeEventListener('pointercancel', k.ev.birak);
    window.removeEventListener('scroll', k.ev.scroll); window.removeEventListener('resize', k.ev.scroll);
    if (d.link) { d.link.removeEventListener('focus', k.ev.odak); d.link.removeEventListener('blur', k.ev.bulan); }
    document.removeEventListener('visibilitychange', k.gor);
    k.io && k.io.disconnect(); k.mo && k.mo.disconnect();
    var ext = d.gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext();
    d.cv.remove(); d.yazi.remove();
    el.classList.remove('balon-aktif');
  }

  function tara(kok) {
    if (kok.nodeType !== 1) return;
    if (kok.hasAttribute('data-balon')) kur(kok);
    kok.querySelectorAll && kok.querySelectorAll('[data-balon]').forEach(function (e) { kur(e); });
  }
  function basla() {
    tara(document.body);
    new MutationObserver(function (l) {
      l.forEach(function (m) {
        if (m.type === 'attributes') { if (m.target.hasAttribute('data-balon')) kur(m.target); else yoket(m.target); }
        else { m.addedNodes.forEach(tara); m.removedNodes.forEach(function (n) { if (n.nodeType === 1) { if (kayit.has(n)) yoket(n); n.querySelectorAll && n.querySelectorAll('[data-balon]').forEach(yoket); } }); }
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-balon'] });
  }
  window.Balon = { kur: kur, yoket: yoket };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
