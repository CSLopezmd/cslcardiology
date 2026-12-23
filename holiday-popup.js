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

  function fireworks() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cv = document.createElement('canvas');
    cv.id = 'csl-holiday-fx';
    cv.setAttribute('aria-hidden', 'true');
    var msg = document.createElement('div');
    msg.id = 'csl-holiday-msg';
    msg.setAttribute('role', 'status');
    msg.textContent = 'Happy New Year 2027!';
    document.body.appendChild(cv);
    document.body.appendChild(msg);
    requestAnimationFrame(function () { msg.classList.add('csl-in'); });

    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    function size() { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size();
    var COLORS = ['#f2c14e', '#ffd97a', '#c8102e', '#9b1c2e', '#ffffff', '#1f3a6e', '#f5e6c8', '#ffe9b0'];
    var parts = [], rockets = [];
    function burst(x, y, n, power) {
      for (var i = 0; i < n; i++) {
        var a = (Math.PI * 2 * i) / n + Math.random() * 0.2;
        var sp = (3.2 + Math.random() * 5.2) * power * Math.min(1.4, Math.max(0.75, Math.min(W, H * 1.3) / 800));
        parts.push({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: 0.007 + Math.random() * 0.007, c: COLORS[(Math.random() * COLORS.length) | 0], r: 2.8 + Math.random() * 2.4, spark: Math.random() < 0.3 });
      }
    }
    function launch(tx, ty, delay) { rockets.push({ x: tx + (Math.random() - 0.5) * 40, y: H + 10, tx: tx, ty: ty, t: -delay }); }
    var cx = W / 2, cy = H * 0.46;
    if (!reduce) {
      burst(W * 0.18, H * 0.36, 80, 1.25);
      burst(W * 0.82, H * 0.34, 80, 1.25);
      burst(cx, H * 0.17, 64, 1.0);
      launch(W * 0.30, H * 0.74, 8);
      launch(W * 0.72, H * 0.76, 14);
      launch(W * 0.50, H * 0.84, 22);
      launch(W * 0.12, H * 0.66, 28);
      launch(W * 0.88, H * 0.64, 32);
    }
    var DUR = 2400, start = performance.now(), done = false;
    function frame(now) {
      var t = now - start;
      ctx.clearRect(0, 0, W, H);
      var fade = t > DUR - 900 ? Math.max(0, (DUR - t) / 900) : 1;
      ctx.globalAlpha = fade;
      for (var i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        r.t++;
        if (r.t < 0) continue;
        r.y += (r.ty - r.y) * 0.12 - 1;
        r.x += (r.tx - r.x) * 0.12;
        ctx.fillStyle = '#ffe9b0';
        ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2); ctx.fill();
        if (Math.abs(r.y - r.ty) < 6) { burst(r.tx, r.ty, 70, 1.15); rockets.splice(i, 1); }
      }
      for (var j = parts.length - 1; j >= 0; j--) {
        var p = parts[j];
        p.vy += 0.035; p.vx *= 0.985; p.vy *= 0.985;
        p.px = p.x; p.py = p.y; p.x += p.vx; p.y += p.vy;
        p.life -= p.decay;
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
      ctx.globalAlpha = 1;
      if (t >= DUR - 950 && !msg.classList.contains('csl-out')) msg.classList.add('csl-out');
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
