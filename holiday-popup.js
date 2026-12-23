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
    '#csl-holiday-card{position:relative;max-width:min(680px,90vw);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.45);background:#fff;padding:6px;line-height:0;animation:cslHolPop .4s cubic-bezier(.2,.9,.3,1.2) both}',
    '#csl-holiday-card img{display:block;max-width:100%;max-height:88vh;width:auto;height:auto;object-fit:contain;border-radius:12px}',
    '#csl-holiday-close{position:absolute;top:-16px;right:-16px;width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:#9b1c2e;color:#fff;font:700 28px/40px Arial,Helvetica,sans-serif;text-align:center;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.4);padding:0;-webkit-tap-highlight-color:transparent}',
    '#csl-holiday-close:hover,#csl-holiday-close:focus{background:#c8102e;outline:3px solid #f2c14e;outline-offset:2px}',
    '#csl-holiday-fx{position:fixed;inset:0;z-index:99995;pointer-events:none;width:100%;height:100%}',
    '#csl-holiday-msg{position:fixed;left:50%;top:46%;transform:translate(-50%,-50%) scale(.85);z-index:99996;pointer-events:none;white-space:nowrap;font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:700;font-size:clamp(24px,5.2vw,56px);color:#f7d77a;padding:.45em 1em;border-radius:999px;background:rgba(14,26,56,.82);border:2px solid rgba(242,193,78,.85);box-shadow:0 0 28px rgba(242,193,78,.55),0 6px 22px rgba(0,0,0,.45);text-shadow:0 2px 4px rgba(0,0,0,.7),0 0 12px rgba(242,193,78,.6);opacity:0;transition:opacity .45s ease,transform .6s cubic-bezier(.2,.9,.3,1.2)}',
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

    var DUR = 5800;            // everything removed by ~5.8s
    var mobile = W < 520;
    var scale = mobile ? Math.max(0.68, Math.min(1.0, Math.min(W / 500, H / 700))) : Math.min(2.1, Math.max(1.35, Math.min(W / 900, H / 650) * 1.45));

    // red, yellow, gold only
    var PALETTES = {
      red:    { main: '#e0102f', hot: '#ff6b7f', tip: '#ffd2a1', glow: 'rgba(224,16,47,', halo: 'rgba(255,80,100,' },
      yellow: { main: '#ffd21f', hot: '#fff07a', tip: '#fffbd6', glow: 'rgba(255,210,31,', halo: 'rgba(255,225,90,' },
      gold:   { main: '#e8a92a', hot: '#ffd98a', tip: '#fff1c9', glow: 'rgba(232,169,42,', halo: 'rgba(255,205,110,' }
    };

    // 7 rockets, one after another: launch, trail up ~0.5s, explode
    // burst spots spread around "Happy New Year 2027!"
    var spots = mobile
      ? [[0.22, 0.16], [0.78, 0.15], [0.50, 0.29], [0.18, 0.66], [0.82, 0.67], [0.30, 0.80], [0.72, 0.80]]
      : [[0.15, 0.27], [0.85, 0.27], [0.50, 0.22], [0.22, 0.68], [0.78, 0.68], [0.35, 0.24], [0.66, 0.80]];
    var colors = ['red', 'gold', 'yellow', 'gold', 'red', 'yellow', 'gold'];
    var launches = [0, 600, 1200, 1800, 2400, 3000, 3600];
    var flights = [500, 520, 490, 530, 500, 520, 510];
    var N = launches.length;

    var rockets = [], bursts = [], sparks = [];
    for (var q = 0; q < N; q++) {
      var tx = W * spots[q][0], ty = H * spots[q][1];
      var sx = W * (0.5 + (spots[q][0] - 0.5) * 0.3) + (Math.random() - 0.5) * 20;
      rockets.push({
        sx: sx, sy: H + 14, tx: tx, ty: ty,
        launch: launches[q], flight: flights[q],
        drift: (Math.random() - 0.5) * 26 * scale, // slight curved drift
        hist: [], state: 'wait', pal: PALETTES[colors[q]], endT: 0
      });
    }

    function explode(r, t) {
      var n = (mobile ? 52 : 76) + ((Math.random() * 10) | 0);
      var pal = r.pal;
      var speedBase = (mobile ? 5.6 : 9.4) * scale;
      for (var i = 0; i < n; i++) {
        var a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.22;
        var sp = speedBase * (0.55 + Math.random() * 0.6);
        var tone = Math.random();
        sparks.push({
          x: r.tx, y: r.ty, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          hist: [{ x: r.tx, y: r.ty }],
          life: 1, decay: 0.0056 + Math.random() * 0.0034,
          c: tone < 0.62 ? pal.main : tone < 0.86 ? pal.hot : pal.tip,
          w: (2.0 + Math.random() * 1.4) * Math.max(0.8, scale),
          tw: Math.random() < 0.45, born: t
        });
      }
      bursts.push({ x: r.tx, y: r.ty, t0: t, pal: pal, R: (mobile ? 120 : 230) * scale, heart: (mobile ? 36 + Math.random() * 8 : (66 + Math.random() * 14) * Math.min(1.3, scale / 1.35)) });
    }

    var start = performance.now(), last = start, done = false, msgIn = false, firstBurst = Infinity, rafId = 0;

    // click / tap anywhere clears the fireworks right away
    function dismiss() { cleanup(); }
    function cleanup() {
      if (done) return;
      done = true;
      if (rafId) cancelAnimationFrame(rafId);
      cv.remove(); msg.remove();
      window.removeEventListener('resize', size);
      document.removeEventListener('pointerdown', dismiss, true);
      document.removeEventListener('click', dismiss, true);
    }
    // short delay so the click/tap that closed the holiday card doesn't cancel the show
    setTimeout(function () {
      if (done) return;
      document.addEventListener('pointerdown', dismiss, true);
      document.addEventListener('click', dismiss, true);
    }, 120);

    function drawRocket(r, t, fadeAll) {
      var u = Math.min(1, (t - r.launch) / r.flight);
      var e = 1 - Math.pow(1 - u, 1.7); // fast launch, slowing as it climbs
      var curve = Math.sin(u * Math.PI) * r.drift;
      var rx = r.sx + (r.tx - r.sx) * e + curve;
      var ry = r.sy + (r.ty - r.sy) * e;
      r.hist.push({ x: rx, y: ry });
      if (r.hist.length > 26) r.hist.shift();
      // sparkling tail
      ctx.lineCap = 'round';
      for (var s = 1; s < r.hist.length; s++) {
        var f = s / r.hist.length;
        ctx.globalAlpha = f * 0.35 * fadeAll;
        ctx.strokeStyle = '#ff9f1c';
        ctx.lineWidth = (3 + 7 * f) * Math.max(0.8, scale);
        ctx.beginPath(); ctx.moveTo(r.hist[s - 1].x, r.hist[s - 1].y); ctx.lineTo(r.hist[s].x, r.hist[s].y); ctx.stroke();
        ctx.globalAlpha = f * fadeAll;
        ctx.strokeStyle = f > 0.6 ? '#fff3bf' : '#f5a623';
        ctx.lineWidth = (1.2 + 3.2 * f) * Math.max(0.8, scale);
        ctx.beginPath(); ctx.moveTo(r.hist[s - 1].x, r.hist[s - 1].y); ctx.lineTo(r.hist[s].x, r.hist[s].y); ctx.stroke();
      }
      for (var sp = 0; sp < 3; sp++) {
        ctx.globalAlpha = (0.3 + Math.random() * 0.65) * fadeAll;
        ctx.fillStyle = Math.random() < 0.5 ? '#fff4c8' : '#ffbf47';
        ctx.beginPath(); ctx.arc(rx + (Math.random() - 0.5) * 10, ry + 8 + Math.random() * 26, 0.7 + Math.random() * 1.5, 0, Math.PI * 2); ctx.fill();
      }
      // bright glowing head
      var hr = 13 * Math.max(0.8, scale);
      var g = ctx.createRadialGradient(rx, ry, 0, rx, ry, hr);
      g.addColorStop(0, 'rgba(255,255,245,1)'); g.addColorStop(0.3, 'rgba(255,214,90,.95)'); g.addColorStop(0.7, 'rgba(255,150,40,.35)'); g.addColorStop(1, 'rgba(255,150,40,0)');
      ctx.globalAlpha = fadeAll; ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(rx, ry, hr, 0, Math.PI * 2); ctx.fill();
      if (u >= 1) { r.state = 'done'; r.endT = t; explode(r, t); if (t < firstBurst) firstBurst = t; }
    }

    function drawRocketTrailFade(r, t) {
      var age = t - r.endT;
      if (age > 420 || r.hist.length < 2) return;
      var al = 1 - age / 420;
      for (var s = 1; s < r.hist.length; s++) {
        ctx.globalAlpha = (s / r.hist.length) * 0.45 * al;
        ctx.strokeStyle = '#f2b632'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(r.hist[s - 1].x, r.hist[s - 1].y); ctx.lineTo(r.hist[s].x, r.hist[s].y); ctx.stroke();
      }
    }

    function frame(now) {
      var t = now - start;
      var dt = Math.min(2.5, Math.max(0.3, (now - last) / 16.67));
      last = now;
      ctx.clearRect(0, 0, W, H);
      var fadeAll = t > DUR - 700 ? Math.max(0, (DUR - 100 - t) / 600) : 1;

      // rockets: staggered, one at a time
      if (!reduce) {
        for (var i = 0; i < rockets.length; i++) {
          var r = rockets[i];
          if (r.state === 'wait' && t >= r.launch) r.state = 'fly';
          if (r.state === 'fly') drawRocket(r, t, fadeAll);
          else if (r.state === 'done') drawRocketTrailFade(r, t);
        }
      } else if (!bursts.length) {
        for (var z = 0; z < rockets.length; z++) explode(rockets[z], 0);
        firstBurst = 0;
      }

      // soft dark glow behind each burst (local, not whole page)
      for (var b = 0; b < bursts.length; b++) {
        var bu = bursts[b];
        var age = t - bu.t0;
        var bl = Math.max(0, 1 - age / 2500);
        if (bl <= 0) continue;
        var haloR = bu.R * 1.15;
        var hg = ctx.createRadialGradient(bu.x, bu.y, 0, bu.x, bu.y, haloR);
        hg.addColorStop(0, 'rgba(10,14,30,' + (0.40 * bl * fadeAll).toFixed(3) + ')');
        hg.addColorStop(0.5, 'rgba(10,14,30,' + (0.20 * bl * fadeAll).toFixed(3) + ')');
        hg.addColorStop(1, 'rgba(10,14,30,0)');
        ctx.globalAlpha = 1; ctx.fillStyle = hg;
        ctx.beginPath(); ctx.arc(bu.x, bu.y, haloR, 0, Math.PI * 2); ctx.fill();
      }

      // sparks with curved fading trails
      ctx.lineCap = 'round';
      for (var j = sparks.length - 1; j >= 0; j--) {
        var p = sparks[j];
        var drag = Math.pow(0.966, dt);
        p.vx *= drag; p.vy *= drag;
        p.vy += 0.048 * dt * scale; // gentle gravity droop
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.hist.push({ x: p.x, y: p.y });
        if (p.hist.length > 16) p.hist.shift();
        p.life -= p.decay * dt;
        if (p.life <= 0) { sparks.splice(j, 1); continue; }
        var al = fadeAll * Math.max(0, Math.min(1, p.life * 1.25));
        var twinkle = p.tw && p.life < 0.55 && ((now / 55 + j) | 0) % 2 ? 0.35 : 1;
        al *= twinkle;
        // trail segments fading toward the tail
        var hn = p.hist.length;
        for (var k = 1; k < hn; k++) {
          var seg = k / hn;
          ctx.globalAlpha = al * seg * 0.9;
          ctx.strokeStyle = p.c;
          ctx.lineWidth = p.w * (0.45 + 0.55 * seg) * (0.65 + 0.35 * p.life);
          ctx.beginPath(); ctx.moveTo(p.hist[k - 1].x, p.hist[k - 1].y); ctx.lineTo(p.hist[k].x, p.hist[k].y); ctx.stroke();
        }
        // glowing head
        ctx.globalAlpha = al * 0.35;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.w * 1.9, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = al;
        ctx.fillStyle = p.life > 0.6 ? '#fff6dc' : p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.w * 0.75, 0, Math.PI * 2); ctx.fill();
        // crackle / glitter near the end
        if (p.life < 0.4 && Math.random() < 0.25) {
          ctx.globalAlpha = al * 0.9;
          ctx.fillStyle = '#fff3c4';
          ctx.beginPath(); ctx.arc(p.x + (Math.random() - 0.5) * 9, p.y + (Math.random() - 0.5) * 9, 0.6 + Math.random() * 0.9, 0, Math.PI * 2); ctx.fill();
        }
      }

      // initial flash + exactly ONE CSL logo heart at the center of each burst
      var ready = heartImg && heartImg.complete && heartImg.naturalWidth > 0;
      for (var c = 0; c < bursts.length; c++) {
        var bb = bursts[c];
        var bage = t - bb.t0;
        var life = Math.max(0, 1 - bage / 2500);
        if (life <= 0) continue;
        // bright radial flash
        if (bage < 260) {
          var fa = (1 - bage / 260) * fadeAll;
          var fr = bb.R * (0.18 + 0.3 * (bage / 260));
          var fg = ctx.createRadialGradient(bb.x, bb.y, 0, bb.x, bb.y, fr);
          fg.addColorStop(0, 'rgba(255,255,245,' + (0.95 * fa).toFixed(3) + ')');
          fg.addColorStop(0.35, bb.pal.glow + (0.7 * fa).toFixed(3) + ')');
          fg.addColorStop(1, bb.pal.glow + '0)');
          ctx.globalAlpha = 1; ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(bb.x, bb.y, fr, 0, Math.PI * 2); ctx.fill();
        }
        if (!ready) continue;
        var pop = 1 - Math.pow(1 - Math.min(1, bage / 300), 3);
        var bounce = bage < 420 ? 1 + 0.12 * Math.sin(Math.min(1, bage / 420) * Math.PI) : 1;
        var sz = bb.heart * (0.25 + 0.75 * pop) * bounce;
        var sh = sz * heartImg.naturalHeight / heartImg.naturalWidth;
        var ha = fadeAll * (life < 0.45 ? life / 0.45 : 1) * Math.min(1, pop * 1.5);
        // gentle glow behind the logo
        var gr = sz * 0.95;
        var gg = ctx.createRadialGradient(bb.x, bb.y, 0, bb.x, bb.y, gr);
        gg.addColorStop(0, bb.pal.halo + (0.55 * ha).toFixed(3) + ')');
        gg.addColorStop(1, bb.pal.halo + '0)');
        ctx.globalAlpha = 1; ctx.fillStyle = gg;
        ctx.beginPath(); ctx.arc(bb.x, bb.y, gr, 0, Math.PI * 2); ctx.fill();
        ctx.save();
        ctx.globalAlpha = ha;
        ctx.shadowColor = 'rgba(255,226,140,.9)'; ctx.shadowBlur = 10;
        ctx.drawImage(heartImg, bb.x - sz / 2, bb.y - sh / 2, sz, sh);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (!msgIn && t >= firstBurst - 20) { msgIn = true; msg.classList.add('csl-in'); }
      if (t >= DUR - 800 && !msg.classList.contains('csl-out')) msg.classList.add('csl-out');

      if (done) return;
      if (t < DUR) { rafId = requestAnimationFrame(frame); }
      else cleanup();
    }
    window.addEventListener('resize', size);
    rafId = requestAnimationFrame(frame);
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
