/* CSL Cardiology holiday card pop-up (runs only through Jan 7, 2027, America/Phoenix) */
(function () {
  'use strict';
  var END = new Date('2027-01-07T23:59:59-07:00').getTime();
  var KEY = 'csl_holiday_card_idx';
  var CARDS = ['images/holiday-card-1.jpg', 'images/holiday-card-2.jpg', 'images/holiday-card-3.jpg', 'images/holiday-card-4.jpg'];
  if (Date.now() > END) return;

  var overlay = null, lastFocus = null;

  var css = [
    '#csl-holiday-overlay{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:rgba(12,20,40,.62);padding:16px;box-sizing:border-box;animation:cslHolFade .35s ease both}',
    '#csl-holiday-card{position:relative;max-width:min(400px,88vw);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.45);background:#fff;padding:6px;line-height:0;animation:cslHolPop .4s cubic-bezier(.2,.9,.3,1.2) both}',
    '#csl-holiday-card img{display:block;max-width:100%;max-height:80vh;width:auto;height:auto;object-fit:contain;border-radius:12px}',
    '#csl-holiday-close{position:absolute;top:-16px;right:-16px;width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:#9b1c2e;color:#fff;font:700 28px/40px Arial,Helvetica,sans-serif;text-align:center;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.4);padding:0;-webkit-tap-highlight-color:transparent}',
    '#csl-holiday-close:hover,#csl-holiday-close:focus{background:#c8102e;outline:3px solid #f2c14e;outline-offset:2px}',
    '#csl-holiday-fx{position:fixed;inset:0;z-index:99995;pointer-events:none;width:100%;height:100%}',
    '#csl-holiday-msg{position:fixed;left:50%;top:46%;transform:translate(-50%,-50%) scale(.85);z-index:99996;pointer-events:none;white-space:nowrap;font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:700;font-size:clamp(22px,5.2vw,46px);color:#f7d77a;padding:.45em 1em;border-radius:999px;background:rgba(14,26,56,.82);border:2px solid rgba(242,193,78,.85);box-shadow:0 0 28px rgba(242,193,78,.55),0 6px 22px rgba(0,0,0,.45);text-shadow:0 2px 4px rgba(0,0,0,.7),0 0 12px rgba(242,193,78,.6);opacity:0;transition:opacity .45s ease,transform .6s cubic-bezier(.2,.9,.3,1.2)}',
    '#csl-holiday-msg.csl-in{opacity:1;transform:translate(-50%,-50%) scale(1)}',
    '#csl-holiday-msg.csl-out{opacity:0;transform:translate(-50%,-58%) scale(1.04);transition:opacity .9s ease,transform 1s ease}',
    '@keyframes cslHolFade{from{opacity:0}to{opacity:1}}',
    '@keyframes cslHolPop{from{opacity:0;transform:scale(.9) translateY(14px)}to{opacity:1;transform:none}}',
    '@media (max-width:480px){#csl-holiday-close{top:-12px;right:-8px}#csl-holiday-msg{white-space:normal;text-align:center;max-width:86vw}}',
    '@media (prefers-reduced-motion:reduce){#csl-holiday-overlay,#csl-holiday-card{animation:none}}'
  ].join('\n');

  function injectCss() {
    if (document.getElementById('csl-holiday-css')) return;
    var s = document.createElement('style');
    s.id = 'csl-holiday-css';
    s.textContent = css;
    document.head.appendChild(s);
  }

  function nextIndex() {
    var last = -1;
    try { var v = localStorage.getItem(KEY); if (v !== null && v !== '' && !isNaN(parseInt(v, 10))) last = parseInt(v, 10); } catch (e) {}
    var idx = (last + 1) % CARDS.length;
    if (idx < 0) idx = 0;
    try { localStorage.setItem(KEY, String(idx)); } catch (e) {}
    return idx;
  }

  function closePopup() {
    if (!overlay) return;
    overlay.parentNode && overlay.parentNode.removeChild(overlay);
    overlay = null;
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    fireworks();
  }

  function onKey(e) {
    if (e.key === 'Escape' || e.key === 'Esc') closePopup();
  }

  function showPopup(idx) {
    if (overlay) { overlay.parentNode && overlay.parentNode.removeChild(overlay); overlay = null; }
    injectCss();
    preloadHeart();
    lastFocus = document.activeElement;
    overlay = document.createElement('div');
    overlay.id = 'csl-holiday-overlay';
    var card = document.createElement('div');
    card.id = 'csl-holiday-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', 'Holiday card from CSL Cardiology');
    var img = document.createElement('img');
    img.src = CARDS[idx];
    img.alt = 'Happy Holidays from Christian S. Lopez, MD, FACC, CSL Cardiology, PLLC';
    img.decoding = 'async';
    var btn = document.createElement('button');
    btn.id = 'csl-holiday-close';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Close holiday card');
    btn.innerHTML = '&times;';
    card.appendChild(img);
    card.appendChild(btn);
    overlay.appendChild(card);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closePopup(); });
    btn.addEventListener('click', closePopup);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); }
  }

  var HEART_SRC = 'images/csl-logo-heart.png';
  var heartImg = null;
  function preloadHeart() {
    if (heartImg) return;
    heartImg = new Image();
    heartImg.decoding = 'async';
    heartImg.src = HEART_SRC;
  }

  function fireworks() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    preloadHeart();
    var cv = document.createElement('canvas');
    cv.id = 'csl-holiday-fx';
    cv.setAttribute('aria-hidden', 'true');
    var msg = document.createElement('div');
    msg.id = 'csl-holiday-msg';
    msg.setAttribute('role', 'status');
    msg.textContent = 'Happy New Year 2027!';
    document.body.appendChild(cv);
    document.body.appendChild(msg);

    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    function size() { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size();

    var COLORS = ['#f2c14e', '#ffd97a', '#c8102e', '#e63950', '#ffffff', '#f5e6c8', '#ffe9b0', '#1f3a6e'];
    var LAUNCH = 450;          // phase 1: rockets shoot up (ms)
    var DUR = 2900;            // everything gone by ~2.9s
    var FADE_START = 2050;     // hearts + sparkles begin to dissipate
    var parts = [], hearts = [], rockets = [];
    var scale = Math.min(1.15, Math.max(0.7, Math.min(W, H) / 750));

    function burst(x, y) {
      // warm sparkle spray with trails
      var n = 46;
      for (var i = 0; i < n; i++) {
        var a = (Math.PI * 2 * i) / n + Math.random() * 0.2;
        var sp = (2.2 + Math.random() * 4.4) * scale;
        parts.push({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: 0.010 + Math.random() * 0.008, c: COLORS[(Math.random() * COLORS.length) | 0], r: 2.2 + Math.random() * 2.2, spark: Math.random() < 0.35 });
      }
      // little CSL logo hearts
      var m = W < 520 ? 6 : 8;
      for (var k = 0; k < m; k++) {
        var ha = (Math.PI * 2 * k) / m + Math.random() * 0.5 - Math.PI / 2;
        var hs = (2.6 + Math.random() * 3.2) * scale;
        hearts.push({ x: x, y: y, vx: Math.cos(ha) * hs, vy: Math.sin(ha) * hs - 1.2, size: (24 + Math.random() * 22) * (W < 520 ? 0.8 : 1), rot: (Math.random() - 0.5) * 0.6, vr: (Math.random() - 0.5) * 0.05, born: null });
      }
    }

    // 4 rockets from the bottom toward upper-left, upper-center-left, upper-center-right, upper-right
    var targets = [[0.15, 0.30], [0.38, 0.19], [0.62, 0.19], [0.85, 0.30]];
    var starts = [0.24, 0.42, 0.58, 0.76];
    if (!reduce) {
      for (var q = 0; q < 4; q++) {
        rockets.push({ sx: W * starts[q], sy: H + 14, tx: W * targets[q][0], ty: H * targets[q][1], delay: q % 2 ? 40 : 0, trail: [], burst: false, c: q % 2 ? '#ffd97a' : '#f2c14e' });
      }
    }

    var start = performance.now(), last = start, done = false, msgIn = false;
    function frame(now) {
      var t = now - start;
      var dt = Math.min(2.5, Math.max(0.3, (now - last) / 16.67));
      last = now;
      ctx.clearRect(0, 0, W, H);
      var fade = t > FADE_START ? Math.max(0, (DUR - 150 - t) / (DUR - 150 - FADE_START)) : 1;

      // message fades in as the rockets burst
      if (!msgIn && t >= LAUNCH - 20) { msgIn = true; msg.classList.add('csl-in'); }
      if (t >= DUR - 850 && !msg.classList.contains('csl-out')) msg.classList.add('csl-out');

      // rockets
      for (var i = 0; i < rockets.length; i++) {
        var r = rockets[i];
        if (r.burst) continue;
        var u = Math.max(0, Math.min(1, (t - r.delay) / (LAUNCH - r.delay)));
        var e = 1 - Math.pow(1 - u, 2.2); // fast launch, gentle arrival
        var rx = r.sx + (r.tx - r.sx) * e;
        var ry = r.sy + (r.ty - r.sy) * e;
        if (t >= r.delay) {
          r.trail.push({ x: rx, y: ry });
          if (r.trail.length > 16) r.trail.shift();
          // sparkling tail
          for (var s = 1; s < r.trail.length; s++) {
            var p0 = r.trail[s - 1], p1 = r.trail[s];
            ctx.globalAlpha = (s / r.trail.length) * 0.85;
            ctx.strokeStyle = s % 3 === 0 ? '#e63950' : '#ffd97a';
            ctx.lineWidth = 1 + 2.4 * (s / r.trail.length);
            ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
          }
          for (var sp2 = 0; sp2 < 2; sp2++) {
            ctx.globalAlpha = 0.35 + Math.random() * 0.6;
            ctx.fillStyle = Math.random() < 0.5 ? '#fff4c8' : '#f2c14e';
            ctx.beginPath(); ctx.arc(rx + (Math.random() - 0.5) * 12, ry + 6 + Math.random() * 22, 0.8 + Math.random() * 1.6, 0, Math.PI * 2); ctx.fill();
          }
          // glowing head
          var g = ctx.createRadialGradient(rx, ry, 0, rx, ry, 11);
          g.addColorStop(0, 'rgba(255,250,230,1)'); g.addColorStop(0.35, 'rgba(242,193,78,.85)'); g.addColorStop(1, 'rgba(242,193,78,0)');
          ctx.globalAlpha = 1; ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(rx, ry, 11, 0, Math.PI * 2); ctx.fill();
        }
        if (u >= 1) { r.burst = true; burst(r.tx, r.ty); }
      }

      // sparkles
      for (var j = parts.length - 1; j >= 0; j--) {
        var p = parts[j];
        p.vy += 0.035 * dt; p.vx *= Math.pow(0.985, dt); p.vy *= Math.pow(0.985, dt);
        p.px = p.x; p.py = p.y; p.x += p.vx * dt; p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) { parts.splice(j, 1); continue; }
        var al = fade * Math.max(0, p.life) * (p.spark && ((now / 60) | 0) % 2 ? 0.5 : 1);
        var rr = p.r * (0.55 + p.life * 0.45);
        ctx.strokeStyle = p.c; ctx.lineCap = 'round';
        ctx.globalAlpha = al * 0.55; ctx.lineWidth = rr * 1.1;
        ctx.beginPath(); ctx.moveTo(p.px - p.vx * 2.2, p.py - p.vy * 2.2); ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.globalAlpha = al * 0.28; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, rr * 2.1, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = al; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = al * 0.8; ctx.fillStyle = '#fffdf2';
        ctx.beginPath(); ctx.arc(p.x, p.y, rr * 0.4, 0, Math.PI * 2); ctx.fill();
      }

      // little CSL logo hearts
      var ready = heartImg && heartImg.complete && heartImg.naturalWidth > 0;
      for (var h = hearts.length - 1; h >= 0; h--) {
        var hh = hearts[h];
        hh.vy += 0.075 * dt;
        hh.vx *= Math.pow(0.982, dt); hh.vy *= Math.pow(0.992, dt);
        hh.x += hh.vx * dt; hh.y += hh.vy * dt;
        hh.rot += hh.vr * dt;
        var age = t - LAUNCH;
        var pop = Math.min(1, Math.max(0, age / 220));
        pop = 1 - Math.pow(1 - pop, 3);
        var sz = hh.size * (0.35 + 0.65 * pop) * (0.85 + 0.15 * fade);
        if (!ready || fade <= 0) continue;
        ctx.save();
        ctx.globalAlpha = fade * Math.min(1, pop * 1.5);
        ctx.translate(hh.x, hh.y);
        ctx.rotate(hh.rot);
        ctx.shadowColor = 'rgba(242,193,78,.55)'; ctx.shadowBlur = 8;
        ctx.drawImage(heartImg, -sz / 2, -sz * heartImg.naturalHeight / heartImg.naturalWidth / 2, sz, sz * heartImg.naturalHeight / heartImg.naturalWidth);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (t < DUR) { requestAnimationFrame(frame); }
      else if (!done) { done = true; cv.remove(); msg.remove(); window.removeEventListener('resize', size); }
    }
    window.addEventListener('resize', size);
    requestAnimationFrame(frame);
  }

  var lastRun = 0;
  function run() {
    if (Date.now() > END) return;
    var now = Date.now();
    if (now - lastRun < 300) return; // guard against duplicate events in one navigation
    lastRun = now;
    showPopup(nextIndex());
  }

  window.addEventListener('pageshow', function () {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
    else run();
  });
})();
