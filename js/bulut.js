(function () {
  'use strict';
  if (window.Bulut) return;
  var AZ = matchMedia('(prefers-reduced-motion: reduce)');
  var MOBIL = matchMedia('(max-width: 767px)');
  var KAYNAK = ['/gorsel/bulut-1.webp', '/gorsel/bulut-2.webp', '/gorsel/bulut-3.webp'];
  var kayit = new Map();

  var CSS = '.bulut-aktif>:not(.bulut-tuval){display:none!important}' +
    '.bulut-az>.kus-bulut{display:none!important}' +
    '.bulut-tuval{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}';
  function stilEkle() {
    if (document.getElementById('bulut-stil')) return;
    var s = document.createElement('style'); s.id = 'bulut-stil'; s.textContent = CSS; document.head.appendChild(s);
  }

  var VS = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}';
  function FS(N) {
    return [
      'precision highp float;',
      'varying vec2 v;',
      'uniform sampler2D uD;',
      'uniform float uT,uC,uO,uAsp,uGece;',
      'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
      ' return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
      'float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.1;a*=.5;}return s;}',
      'vec2 akis(vec2 p){float e=.05;float a=fbm(p+vec2(0.,e)),b=fbm(p-vec2(0.,e)),c=fbm(p+vec2(e,0.)),d=fbm(p-vec2(e,0.));',
      ' return vec2(a-b,-(c-d))/(2.*e);}',
      'float yog(vec2 q,float k,vec2 fl){',
      ' float T=uT/9.;float f1=fract(T),f2=fract(T+.5);float w=abs(1.-2.*f1);',
      ' vec2 d=fl*.010;',
      ' vec2 q1=q-d*f1,q2=q-d*f2;',
      ' vec4 a=texture2D(uD,q1),b=texture2D(uD,q2);',
      ' float A=k<.5?a.r:(k<1.5?a.g:a.b);float B=k<.5?b.r:(k<1.5?b.g:b.b);',
      ' return mix(A,B,1.-w);',
      '}',
      'void main(){',
      ' vec2 uv=v;vec2 sp=vec2(uv.x*uAsp,uv.y);',
      ' vec2 fl=akis(sp*.75+vec2(uT*.012,-uT*.008));',
      ' vec2 ce=(uv-.5)*vec2(uAsp,1.);float dm=length(ce)/length(vec2(uAsp,1.)*.5);',
      ' float ince=fbm(sp*9.+fl*.6+uT*.05);',
      ' vec3 col=vec3(0.);float al=0.;',
      ' vec2 L=normalize(vec2(-1.,-1.2));',
      ' for(int i=0;i<' + N + ';i++){',
      '  float z=float(i)/' + Math.max(1, N - 1) + '.;',
      '  float k=mod(float(i),3.);',
      '  float hz=.62+.38*z;float cu=uO>0.?1.:uC;',
      '  float cc=clamp(cu*hz,0.,1.);',
      '  float sc=mix(1.45,.8,z)*(1.-.2*cu*z)/(1.+uO*(.35+1.2*z));',
      '  vec2 q=vec2((uv.x-.5)*uAsp*sc*.42+.5+z*.31,(uv.y-.5)*sc*1.05+.5+cu*(.16+.5*z)+z*.23);',
      '  q.x+=uT*.0025*(z-.4);',
      '  vec2 f2=fl*(1.+z);',
      '  vec2 bq=q*vec2(2.2,3.)+f2*.04+vec2(z*3.1,-uT*.01);',
      '  float B=smoothstep(.35,.85,fbm(bq));',
      '  float D=max(yog(q,k,f2),B*.85);',
      '  vec2 lq=q-L*.03*sc;float Dl=max(yog(lq,k,f2),smoothstep(.35,.85,fbm(lq*vec2(2.2,3.)+f2*.04+vec2(z*3.1,-uT*.01)))*.85);',
      '  float fr=mix(1.08,-.5,pow(cc,1.15));',
      '  float yuk=smoothstep(fr,fr+.38,uv.y+(fbm(vec2(uv.x*uAsp*1.6+z*7.,uT*.025+z))-.5)*.36);',
      '  float t=mix(.78,-.25,pow(cc*yuk,1.9));',
      '  float ac=clamp(uO*(1.6+.2*z)-dm*.55+(fbm(ce*2.5+z*5.+uT*.03)-.5)*.25*uO,0.,1.);',
      '  t=mix(t,1.15,ac);',
      '  float kn=(ince-.5)*.10;',
      '  float a=smoothstep(t,t+.28,D+kn)*step(.001,cc+uO);',
      '  if(cc*yuk<.001&&uO<.001)a=0.;',
      '  float g=1.-.30*smoothstep(.3,1.,Dl)+.5*(D-Dl);',
      '  g-= .08*(1.-z)*(1.-cu);',
      '  vec3 c=mix(vec3(.80,.79,.778),vec3(1.,.996,.988),clamp(g,0.,1.));',
      '  col=col*(1.-a)+c*a;al=al*(1.-a)+a;',
      ' }',
      ' if(uC>=1.&&uO<=0.)al=1.;',
      ' vec3 ay=vec3(.56,.61,.70);',
      ' col=mix(col,col*ay,uGece*(1.-smoothstep(.55,1.,uC))*(1.-step(.001,uO)));col=min(col,vec3(al));',
      ' gl_FragColor=vec4(col,al);',
      '}'
    ].join('\n');
  }

  var doku = null;
  var dokuSoz = null;
  function dokuHazirla() {
    if (dokuSoz) return dokuSoz;
    dokuSoz = Promise.all(KAYNAK.map(function (u) {
      return new Promise(function (ok, red) { var n = 0; (function dene() { var i = new Image(); i.decoding = 'async'; i.onload = function () { ok(i); }; i.onerror = function () { if (n++ < 3) setTimeout(dene, 600 * n * n); else red(); }; i.src = n ? u + '?y=' + n : u; })(); });
    })).then(function (l) {
      var W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H;
      var x = c.getContext('2d', { willReadFrequently: true });
      var cikis = x.createImageData(W, H), o = cikis.data;
      l.forEach(function (im, kanal) {
        x.clearRect(0, 0, W, H); x.filter = 'blur(1.6px)'; x.drawImage(im, 0, 0, W, H); x.filter = 'none';
        var d = x.getImageData(0, 0, W, H).data;
        for (var j = 0; j < W * H; j++) {
          var a = d[j * 4 + 3] / 255, t = Math.min(1, Math.max(0, (a - .3) / .55));
          t = t * t * (3 - 2 * t);
          var lum = (d[j * 4] * .3 + d[j * 4 + 1] * .59 + d[j * 4 + 2] * .11) / 255;
          o[j * 4 + kanal] = Math.round(255 * t * (.7 + .3 * Math.min(1, Math.max(0, (lum - .78) / .2))));
        }
      });
      for (var j = 0; j < W * H; j++) o[j * 4 + 3] = 255;
      x.putImageData(cikis, 0, 0);
      doku = c; return c;
    });
    return dokuSoz;
  }

  function kur(el) {
    if (kayit.has(el)) return kayit.get(el);
    var k = { el: el, p: 0, t: Math.random() * 100, calis: false, gorunur: true };
    kayit.set(el, k);
    stilEkle();
    if (AZ.matches) { el.classList.add('bulut-az'); k.az = true; return k; }
    var cv = document.createElement('canvas');
    var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) { k.yok = true; return k; }
    function derle(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn('bulut', gl.getShaderInfoLog(o)); return null; } return o; }
    var N = MOBIL.matches ? 3 : 4;
    var vs = derle(gl.VERTEX_SHADER, VS), fs = derle(gl.FRAGMENT_SHADER, FS(N));
    if (!vs || !fs) { k.yok = true; return k; }
    var pg = gl.createProgram(); gl.attachShader(pg, vs); gl.attachShader(pg, fs); gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { k.yok = true; return k; }
    gl.useProgram(pg);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var aL = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(aL); gl.vertexAttribPointer(aL, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['uD', 'uT', 'uC', 'uO', 'uAsp', 'uGece'].forEach(function (n) { U[n] = gl.getUniformLocation(pg, n); });
    gl.uniform1i(U.uD, 0); gl.clearColor(0, 0, 0, 0);
    k.gl = gl; k.cv = cv; k.U = U;
    cv.className = 'bulut-tuval'; cv.setAttribute('aria-hidden', 'true');
    dokuHazirla().then(function (c) {
      if (!kayit.has(el)) return;
      var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      if (gl.getError() !== gl.NO_ERROR) { k.yok = true; return; }
      k.hazir = true;
      el.insertBefore(cv, el.firstChild);
      el.classList.add('bulut-aktif');
      uyan(k);
    }, function () { k.yok = true; });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); yoket(el); });
    k.io = new IntersectionObserver(function (g) { k.gorunur = g[g.length - 1].isIntersecting; uyan(k); });
    k.io.observe(el);
    k.gor = function () { uyan(k); }; document.addEventListener('visibilitychange', k.gor);
    return k;
  }

  function boyut(k) {
    var w = k.el.clientWidth || 1, h = k.el.clientHeight || 1;
    var olc = MOBIL.matches ? Math.min(devicePixelRatio || 1, 2) * .5 : .5;
    var W = Math.min(1100, Math.round(w * olc)), H = Math.round(W * h / w);
    if (k.cv.width !== W || k.cv.height !== H) { k.cv.width = W; k.cv.height = H; k.gl.viewport(0, 0, W, H); }
    return w / h;
  }

  function ciz(k) {
    var p = k.p, gl = k.gl, U = k.U;
    var c = p < .45 ? p / .45 : p <= .55 ? 1 : 1 - (p - .55) / .45;
    var o = p > .55 ? (p - .55) / .45 : 0;
    var asp = boyut(k);
    gl.uniform1f(U.uT, k.t); gl.uniform1f(U.uC, c); gl.uniform1f(U.uO, o); gl.uniform1f(U.uAsp, asp);
    gl.uniform1f(U.uGece, k.el.dataset.gece === '1' ? 1 : 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (p > 0 && p < 1) gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function uyan(k) {
    if (!k.hazir || k.calis) return;
    if (!(k.p > 0 && k.p < 1) || !k.gorunur || document.hidden) { if (k.hazir) ciz(k); return; }
    k.calis = true; k.son = performance.now();
    requestAnimationFrame(function dongu(now) {
      if (!kayit.has(k.el)) return;
      k.t += Math.min(.05, (now - k.son) / 1000); k.son = now;
      ciz(k);
      if (k.p > 0 && k.p < 1 && k.gorunur && !document.hidden) requestAnimationFrame(dongu); else k.calis = false;
    });
  }

  function ilerleme(el, p) {
    if (!el) return;
    var k = kur(el);
    k.p = Math.min(1, Math.max(0, +p || 0));
    if (k.hazir) { if (!k.calis) ciz(k); uyan(k); }
  }

  function yoket(el) {
    var k = kayit.get(el); if (!k) return;
    kayit.delete(el);
    k.io && k.io.disconnect(); k.gor && document.removeEventListener('visibilitychange', k.gor);
    if (k.gl) { var x = k.gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); }
    k.cv && k.cv.remove();
    el.classList.remove('bulut-aktif', 'bulut-az');
  }

  function olc(el, p) {
    var k = kayit.get(el); if (!k || !k.hazir) return null;
    var es = k.p; k.p = p; ciz(k); var gl = k.gl, W = k.cv.width, H = k.cv.height, px = new Uint8Array(W * H * 4);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px); k.p = es; ciz(k);
    var mn = 255, r = 0, g = 0, b = 0;
    for (var i = 0; i < px.length; i += 4) { if (px[i + 3] < mn) mn = px[i + 3]; r += px[i]; g += px[i + 1]; b += px[i + 2]; }
    var n = px.length / 4; return { minAlfa: mn, r: r / n, g: g / n, b: b / n, W: W, H: H };
  }
  window.Bulut = { ilerleme: ilerleme, kur: kur, yoket: yoket, olc: olc };
  function basla() { document.querySelectorAll('[data-bulut]').forEach(function (e) { kur(e); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
