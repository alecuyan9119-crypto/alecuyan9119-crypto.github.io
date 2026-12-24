window.TobTuval = function (v, dolu) {
  'use strict';
  if (!v || v._tuval || !v.requestVideoFrameCallback || !/Chrome\//.test(navigator.userAgent)) return;
  var c = document.createElement('canvas'), x = null, ilk = true;
  c.className = 'v-tuval'; c.setAttribute('aria-hidden', 'true'); c.style.opacity = '0';
  v._tuval = c;
  function ciz() {
    if (!v.isConnected) return;
    if (!c.isConnected) v.after(c);
    var vw = v.videoWidth, vh = v.videoHeight;
    if (vw) {
      var p = Math.min(devicePixelRatio || 1, 2), o = Math.min(1, Math.max(v.clientWidth * p / vw, v.clientHeight * p / vh) || 1), w = Math.round(vw * o), h = Math.round(vh * o);
      if (!x) x = c.getContext('2d', { alpha: !dolu });
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      if (!dolu) x.clearRect(0, 0, w, h);
      x.drawImage(v, 0, 0, w, h);
      if (ilk) { ilk = false; c.style.opacity = ''; v.style.opacity = '0'; }
    }
    v.requestVideoFrameCallback(ciz);
  }
  v.requestVideoFrameCallback(ciz);
};
