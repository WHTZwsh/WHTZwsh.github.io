(function () {
  'use strict';

  var doc = document.documentElement;

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* 主题 */
  var toggle = document.getElementById('themeToggle');
  function syncTheme() {
    var t = doc.getAttribute('data-theme') || 'dark';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f8f7f3' : '#191a1c');
    if (toggle) toggle.textContent = t === 'light' ? '深色' : '浅色';
  }
  syncTheme();
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      doc.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncTheme();
    });
  }

  /* 移动端导航 */
  var menuBtn = document.getElementById('menuToggle');
  var nav = document.getElementById('primaryNav');
  function closeMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  /* 代码复制 */
  document.querySelectorAll('.prose pre').forEach(function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'code-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = '复制';
    wrap.appendChild(btn);
    function done() {
      btn.textContent = '已复制';
      setTimeout(function () { btn.textContent = '复制'; }, 1600);
    }
    function fallback(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
    btn.addEventListener('click', function () {
      var text = (pre.querySelector('code') || pre).innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text); });
      } else fallback(text);
    });
  });

  /* 文章标签筛选 */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filters button'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.post-list li[data-tags]'));
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      cards.forEach(function (li) {
        var tags = (li.getAttribute('data-tags') || '').split(/\s+/);
        li.classList.toggle('hidden', f !== 'all' && tags.indexOf(f) === -1);
      });
    });
  });

  /* 截图切换 */
  document.querySelectorAll('.shot-tabs').forEach(function (tabs) {
    var box = tabs.closest('.shots') || document;
    var buttons = Array.prototype.slice.call(tabs.querySelectorAll('button'));
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        box.querySelectorAll('.shot-pane').forEach(function (pane) {
          pane.classList.toggle('active', pane.id === btn.getAttribute('data-target'));
        });
      });
    });
  });
})();
