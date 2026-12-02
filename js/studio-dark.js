// =========================================================
// 멘피디 AI — 다크 톤 메인 (index.html 전용)
// 외부 라이브러리 없이 동작합니다.
// =========================================================
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 1. 로딩 화면: 한 번 본 뒤에는 같은 탭에서 다시 띄우지 않습니다 ----
  var loader = document.getElementById('loader');
  var seen = false;
  try { seen = sessionStorage.getItem('menpdLoaderSeen') === '1'; } catch (e) {}

  function enter() {
    body.classList.remove('pre-in', 'is-locked');
    startSlider();
  }

  if (!loader || seen || reduce) {
    root.classList.add('no-loader');
    requestAnimationFrame(function () { requestAnimationFrame(enter); });
  } else {
    body.classList.add('is-locked');
    var countEl = document.getElementById('loaderCount');
    var t0 = performance.now();
    var DUR = 1300;
    (function tick(now) {
      var p = Math.min(1, (now - t0) / DUR);
      var eased = 1 - Math.pow(1 - p, 3);
      countEl.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      if (p < 1) { requestAnimationFrame(tick); return; }
      loader.classList.add('is-done');
      try { sessionStorage.setItem('menpdLoaderSeen', '1'); } catch (e) {}
      setTimeout(enter, 350);
      setTimeout(function () { loader.hidden = true; }, 1100);
    })(t0);
  }

  // ---- 2. 히어로 슬라이드: 느린 줌 + 옆에서 열리는 전환 ----
  var slides = [].slice.call(document.querySelectorAll('.hero-slide'));
  var placeEl = document.getElementById('heroPlace');
  var nowEl = document.getElementById('heroNow');
  var barEl = document.getElementById('heroBar');
  var INTERVAL = 5500;
  var index = 0;
  var timer = null;
  var started = false;

  function runBar() {
    if (!barEl) return;
    barEl.classList.remove('is-run');
    void barEl.offsetWidth; // 진행선을 처음부터 다시 그립니다
    barEl.style.setProperty('--hero-dur', INTERVAL + 'ms');
    barEl.classList.add('is-run');
  }

  function go(next) {
    if (!slides.length) return;
    next = (next + slides.length) % slides.length;
    if (next === index) return;
    slides.forEach(function (s) { s.classList.remove('is-prev'); });
    slides[index].classList.remove('is-on');
    slides[index].classList.add('is-prev');
    slides[next].classList.add('is-on');
    index = next;

    if (nowEl) nowEl.textContent = String(index + 1).padStart(2, '0');
    if (placeEl) {
      placeEl.classList.add('is-swap');
      placeEl.firstElementChild.textContent = slides[index].getAttribute('data-place') || '';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { placeEl.classList.remove('is-swap'); });
      });
    }
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    if (reduce || slides.length < 2) return;
    runBar();
    timer = setTimeout(function () { go(index + 1); }, INTERVAL);
  }

  function startSlider() {
    if (started) return;
    started = true;
    schedule();
  }

  var prevBtn = document.getElementById('heroPrev');
  var nextBtn = document.getElementById('heroNext');
  if (prevBtn) prevBtn.addEventListener('click', function () { go(index - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { go(index + 1); });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { clearTimeout(timer); }
    else if (started) { schedule(); }
  });

  // ---- 3. 헤더: 히어로를 지나면 배경을 깔아 글자를 보호합니다 ----
  var top = document.getElementById('top');
  function onScroll() {
    if (top) top.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- 4. 전체 메뉴 ----
  var menuBtn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    body.classList.toggle('is-locked', open);
    if (top) top.classList.toggle('is-solid', !open && window.scrollY > window.innerHeight * 0.6);
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
  }
  if (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // ---- 5. 제목 줄 단위 등장 ----
  var targets = [].slice.call(document.querySelectorAll('.rv'));
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // ---- 6. 이메일·전화: 누르면 값이 보이고, 한 번 더 누르면 메일·전화 앱이 열립니다 ----
  [].slice.call(document.querySelectorAll('[data-reveal]')).forEach(function (rowEl) {
    rowEl.addEventListener('click', function (e) {
      if (rowEl.getAttribute('data-shown') === '1') return;
      e.preventDefault();
      rowEl.querySelector('.v').textContent = rowEl.getAttribute('data-reveal');
      rowEl.querySelector('.go').textContent = rowEl.getAttribute('data-go') || '';
      rowEl.setAttribute('data-shown', '1');
    });
  });

  // ---- 7. 과정별 문의: 버튼을 누르면 문의 양식에 과정명이 들어갑니다 ----
  var inqText = document.getElementById('inqText');
  var inqMsg = document.getElementById('inqMsg');
  function say(msg) { if (inqMsg) inqMsg.textContent = msg; }
  [].slice.call(document.querySelectorAll('[data-course]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!inqText) return;
      var name = btn.getAttribute('data-course');
      var line = '· 과정: ' + name;
      inqText.value = /^· 과정:.*$/m.test(inqText.value)
        ? inqText.value.replace(/^· 과정:.*$/m, line)
        : line + '\n' + inqText.value;
      say('‘' + name + '’ 과정으로 양식을 채웠습니다.');
      document.getElementById('inquiry').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
  });

  var inqCopy = document.getElementById('inqCopy');
  if (inqCopy && inqText) {
    inqCopy.addEventListener('click', function () {
      function done() { say('복사했습니다. 카카오톡이나 이메일에 붙여넣어 보내 주세요.'); }
      function fallback() {
        inqText.focus(); inqText.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { say('복사하지 못했습니다. 양식을 직접 선택해 복사해 주세요.'); }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(inqText.value).then(done, fallback);
      } else { fallback(); }
    });
  }
})();
