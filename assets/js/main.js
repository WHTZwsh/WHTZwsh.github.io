(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Theme toggle ---------- */
  function syncThemeMeta(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f4ee' : '#070a10');
    var btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-label', theme === 'light' ? '切换到深色主题' : '切换到浅色主题');
  }
  var themeToggle = document.getElementById('themeToggle');
  syncThemeMeta(doc.getAttribute('data-theme') || 'dark');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      doc.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncThemeMeta(next);
    });
  }

  /* ---------- Header shadow ---------- */
  var header = document.getElementById('siteHeader');
  function onScrollHeader() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var menuBtn = document.getElementById('menuToggle');
  var nav = document.getElementById('primaryNav');
  var backdrop = document.getElementById('navBackdrop');
  function closeMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.remove('open');
    menuBtn.classList.remove('active');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', '打开菜单');
    if (backdrop) backdrop.classList.remove('show');
    document.body.classList.remove('nav-open');
  }
  function toggleMenu() {
    if (!nav || !menuBtn) return;
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    menuBtn.classList.toggle('active', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    if (backdrop) backdrop.classList.toggle('show', open);
    document.body.classList.toggle('nav-open', open);
  }
  if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);
  if (nav) {
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) closeMenu();
  });

  /* ---------- Scroll reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -36px 0px' });
      reveals.forEach(function (el) { revealObserver.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---------- Copy code buttons ---------- */
  document.querySelectorAll('.prose pre').forEach(function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'code-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = '复制';
    btn.setAttribute('aria-label', '复制代码片段');
    wrap.appendChild(btn);

    function copied() {
      btn.textContent = '已复制';
      btn.classList.add('copied');
      window.setTimeout(function () {
        btn.textContent = '复制';
        btn.classList.remove('copied');
      }, 1800);
    }
    function fallbackCopy(text) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        copied();
      } catch (e) { /* clipboard unavailable */ }
    }
    btn.addEventListener('click', function () {
      var code = pre.querySelector('code') || pre;
      var text = code.innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied).catch(function () { fallbackCopy(text); });
      } else {
        fallbackCopy(text);
      }
    });
  });

  /* ---------- Project screenshot tabs ---------- */
  document.querySelectorAll('.shot-tabs').forEach(function (tabs) {
    var box = tabs.closest('.shot-box') || document;
    var buttons = Array.prototype.slice.call(tabs.querySelectorAll('.shot-tab'));
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-target');
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', String(on));
        });
        box.querySelectorAll('.shot-pane').forEach(function (pane) {
          pane.classList.toggle('active', pane.id === targetId);
        });
      });
    });
  });

  /* ---------- Blog tag filter ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var filterCards = Array.prototype.slice.call(document.querySelectorAll('.post-card[data-tags]'));
  var filterEmpty = document.querySelector('.filter-empty');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        var shown = 0;
        filterCards.forEach(function (card) {
          var tags = (card.getAttribute('data-tags') || '').split(/\s+/);
          var match = filter === 'all' || tags.indexOf(filter) !== -1;
          card.classList.toggle('hidden', !match);
          if (match) shown += 1;
        });
        if (filterEmpty) filterEmpty.classList.toggle('show', shown === 0);
      });
    });
  }

  /* ---------- Post reading progress + TOC highlight ---------- */
  var article = document.querySelector('.prose');
  var progressBar = document.getElementById('readingProgress');
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.post-toc a'));
  if (article) {
    var tocMap = {};
    tocLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) === '#') tocMap[decodeURIComponent(href.slice(1))] = a;
    });
    var headings = Array.prototype.slice.call(article.querySelectorAll('h2[id], h3[id]'));
    var ticking = false;

    function updatePostChrome() {
      ticking = false;
      if (progressBar) {
        var rect = article.getBoundingClientRect();
        var start = rect.top + window.scrollY - 140;
        var total = article.offsetHeight - window.innerHeight + 300;
        var p = total > 0 ? (window.scrollY - start) / total : 0;
        progressBar.style.width = (Math.max(0, Math.min(1, p)) * 100) + '%';
      }
      if (headings.length) {
        var current = null;
        for (var i = 0; i < headings.length; i++) {
          if (headings[i].getBoundingClientRect().top <= 150) current = headings[i];
        }
        if (!current && window.scrollY < 120) current = headings[0];
        tocLinks.forEach(function (a) {
          a.classList.toggle('active', !!current && a === tocMap[current.id]);
        });
      }
    }
    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updatePostChrome);
      }
    }
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updatePostChrome();
  }

  /* ---------- Physics canvas (illustrative 2D demo) ---------- */
  function initPhysics() {
    var canvas = document.getElementById('physicsCanvas');
    if (!canvas) return;
    var host = canvas.parentElement;
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    var colors = ['#5eead4', '#f472b6', '#fbbf24', '#e8edf6', '#7dd3fc'];
    var W = 0, H = 0, dpr = 1, balls = [], raf = 0, lastTime = 0;
    var visible = true;
    var GRAVITY = 340;
    var GAP = 0.6;

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function makeBalls() {
      var count = Math.max(8, Math.min(17, Math.round((W * H) / 16000)));
      balls = [];
      for (var i = 0; i < count; i++) {
        var r = rnd(7, 16);
        balls.push({
          x: rnd(r + 8, Math.max(r + 9, W - r - 8)),
          y: rnd(r + 8, Math.max(r + 9, H * 0.5)),
          vx: rnd(-150, 150),
          vy: rnd(-90, 40),
          r: r,
          mass: r * r,
          color: colors[i % colors.length]
        });
      }
    }

    function clampBalls() {
      balls.forEach(function (b) {
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.7; }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.7; }
        if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.7; }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * 0.7; }
      });
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      W = rect.width;
      H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!balls.length) makeBalls(); else clampBalls();
      draw();
    }

    function step(dt) {
      var i, j, b;
      for (i = 0; i < balls.length; i++) {
        b = balls[i];
        b.vy += GRAVITY * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.9; }
        if (b.x + b.r > W) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.9; }
        if (b.y + b.r > H) {
          b.y = H - b.r;
          b.vy = -Math.abs(b.vy) * 0.9;
          if (Math.abs(b.vy) < 24) b.vy = 0;
          b.vx *= 0.996;
        }
        if (b.y - b.r < 0) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.9; }
        var sp = Math.hypot(b.vx, b.vy);
        if (sp > 760) { b.vx *= 760 / sp; b.vy *= 760 / sp; }
      }
      for (i = 0; i < balls.length; i++) {
        for (j = i + 1; j < balls.length; j++) {
          var a = balls[i];
          var c = balls[j];
          var dx = c.x - a.x;
          var dy = c.y - a.y;
          var minD = a.r + c.r + GAP;
          var d2 = dx * dx + dy * dy;
          if (d2 > 0.0001 && d2 < minD * minD) {
            var d = Math.sqrt(d2);
            var nx = dx / d;
            var ny = dy / d;
            var overlap = minD - d;
            var total = a.mass + c.mass;
            a.x -= nx * overlap * (c.mass / total) * 0.8;
            a.y -= ny * overlap * (c.mass / total) * 0.8;
            c.x += nx * overlap * (a.mass / total) * 0.8;
            c.y += ny * overlap * (a.mass / total) * 0.8;
            var vn = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
            if (vn < 0) {
              var jImp = -(1 + 0.92) * vn / (1 / a.mass + 1 / c.mass);
              a.vx -= (jImp / a.mass) * nx;
              a.vy -= (jImp / a.mass) * ny;
              c.vx += (jImp / c.mass) * nx;
              c.vy += (jImp / c.mass) * ny;
            }
          }
        }
      }
      for (i = 0; i < balls.length; i++) {
        b = balls[i];
        if (b.x < b.r) b.x = b.r;
        if (b.x > W - b.r) b.x = W - b.r;
        if (b.y < b.r) b.y = b.r;
        if (b.y > H - b.r) b.y = H - b.r;
      }
    }

    function draw() {
      if (!W || !H) return;
      ctx.clearRect(0, 0, W, H);

      var bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#070b13');
      bg.addColorStop(1, '#0b1220');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(148,163,184,0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var x = 0.5; x < W; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (var y = 0.5; y < H; y += 40) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();

      var glow = ctx.createRadialGradient(W * 0.8, 0, 0, W * 0.8, 0, Math.max(W, H) * 0.8);
      glow.addColorStop(0, 'rgba(94,234,212,0.12)');
      glow.addColorStop(1, 'rgba(94,234,212,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      for (var i = 0; i < balls.length; i++) {
        var b = balls[i];
        ctx.save();
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 20;
        var grad = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.1, b.x, b.y, b.r);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.28, b.color);
        grad.addColorStop(1, b.color);
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function frame(t) {
      if (!visible || document.hidden) {
        raf = 0;
        lastTime = 0;
        return;
      }
      if (!lastTime) lastTime = t;
      var dt = Math.min((t - lastTime) / 1000, 0.033);
      lastTime = t;
      var sub = 2;
      for (var s = 0; s < sub; s++) step(dt / sub);
      draw();
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (reduceMotion.matches) { draw(); return; }
      if (!raf && visible && !document.hidden) {
        lastTime = 0;
        raf = window.requestAnimationFrame(frame);
      }
    }
    function stop() {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      lastTime = 0;
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(host);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.05 }).observe(host);
    } else {
      start();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (visible) start();
    });

    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener('change', function () {
        stop();
        if (reduceMotion.matches) draw(); else start();
      });
    }
  }

  initPhysics();
})();
