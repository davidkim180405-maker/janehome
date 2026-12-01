/* 제인홈 — 스크롤 모션 + 사진 확대 (바닐라 JS, 외부 라이브러리 없음) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersLess = function () { return reduceMotion.matches; };

  /* ---------------------------------------------------------
     1. 스크롤 등장 모션 (IntersectionObserver)
     --------------------------------------------------------- */
  var revealTargets = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  function showAll() {
    revealTargets.forEach(function (el) { el.classList.add('is-in'); });
  }

  if (prefersLess() || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealTargets.forEach(function (el) { io.observe(el); });

    /* 모션 줄이기 설정이 도중에 바뀌면 바로 전부 표시 */
    var onMotionChange = function () {
      if (prefersLess()) { io.disconnect(); showAll(); }
    };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onMotionChange);
    else if (reduceMotion.addListener) reduceMotion.addListener(onMotionChange);
  }

  /* ---------------------------------------------------------
     2. 첫 화면 사진 아주 약한 패럴랙스
        - 스크롤 이벤트에 무거운 연산 없이 rAF에서 transform만 갱신
        - 좁은 화면 / 모션 줄이기에서는 동작하지 않음
     --------------------------------------------------------- */
  var heroImg = document.getElementById('heroImg');
  var heroSection = document.querySelector('.hero');
  var ticking = false;
  var PARALLAX_MAX = 26; /* px */

  function applyParallax() {
    ticking = false;
    if (!heroImg || !heroSection) return;
    var rect = heroSection.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > window.innerHeight) return;
    var progress = Math.min(Math.max(-rect.top / (rect.height || 1), 0), 1);
    var shift = -progress * PARALLAX_MAX;
    heroImg.style.transform = 'translate3d(0,' + shift.toFixed(2) + 'px,0)';
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(applyParallax);
  }

  var canParallax = function () {
    return heroImg && !prefersLess() && window.innerWidth >= 720;
  };

  if (heroImg) {
    if (canParallax()) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      applyParallax();
    }
    window.addEventListener('resize', function () {
      if (!canParallax()) {
        heroImg.style.transform = '';
      }
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     3. 사진 확대(라이트박스)
     --------------------------------------------------------- */
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  var lb = document.getElementById('lightbox');
  if (!lb || !triggers.length) return;

  var lbImage = document.getElementById('lbImage');
  var lbCaption = document.getElementById('lbCaption');
  var lbIndex = document.getElementById('lbIndex');
  var lbTotal = document.getElementById('lbTotal');
  var btnClose = lb.querySelector('[data-lb-close].lb-btn');
  var btnPrev = lb.querySelector('[data-lb-prev]');
  var btnNext = lb.querySelector('[data-lb-next]');
  var backdrop = lb.querySelector('.lightbox-backdrop');

  var items = triggers.map(function (btn) {
    var img = btn.querySelector('img');
    return {
      src: btn.getAttribute('data-lightbox'),
      caption: btn.getAttribute('data-caption') || '',
      alt: img ? img.getAttribute('alt') || '' : '',
      trigger: btn
    };
  });

  var current = 0;
  var lastFocused = null;
  var closeTimer = null;

  lbTotal.textContent = String(items.length);
  if (items.length < 2) {
    btnPrev.hidden = true;
    btnNext.hidden = true;
  }

  function render(index) {
    current = (index + items.length) % items.length;
    var item = items[current];
    if (lbImage.getAttribute('src') !== item.src) {
      lbImage.setAttribute('src', item.src);
    }
    lbImage.setAttribute('alt', item.alt);
    lbCaption.textContent = item.caption;
    lbIndex.textContent = String(current + 1);
  }

  function open(index) {
    lastFocused = document.activeElement;
    render(index);
    window.clearTimeout(closeTimer);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(function () { lb.classList.add('is-open'); });
    if (btnClose) btnClose.focus();
    document.addEventListener('keydown', onKeydown);
  }

  function close() {
    lb.classList.remove('is-open');
    document.removeEventListener('keydown', onKeydown);
    var finish = function () {
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    };
    if (prefersLess()) finish();
    else closeTimer = window.setTimeout(finish, 260);
  }

  function step(delta) { render(current + delta); }

  function onKeydown(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); return; }
    if (e.key === 'Tab') {
      /* 포커스 트랩: 라이트박스 안에서만 순환 */
      var focusables = Array.prototype.slice.call(
        lb.querySelectorAll('button:not([hidden])')
      ).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  }

  triggers.forEach(function (btn, i) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      open(i);
    });
  });

  if (btnClose) btnClose.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);
  if (btnPrev) btnPrev.addEventListener('click', function () { step(-1); });
  if (btnNext) btnNext.addEventListener('click', function () { step(1); });

  /* 좌우 스와이프 */
  var touchStartX = null;
  var touchStartY = null;
  lb.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  lb.addEventListener('touchend', function (e) {
    if (touchStartX === null) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - touchStartX;
    var dy = t.clientY - touchStartY;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
    }
    touchStartX = null;
    touchStartY = null;
  }, { passive: true });

  /* 화면 회전 등으로 열려 있는 상태가 어긋나지 않게 */
  window.addEventListener('resize', function () {
    if (!lb.hidden) lbImage.style.maxHeight = (window.innerHeight - 190) + 'px';
  }, { passive: true });
})();
