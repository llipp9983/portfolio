/* 모션 — 히어로 첫 등장 한 번 + 빨간 펜 자국이 그려지는 것 + 디자인 가로 스크롤.
   GSAP 이 없거나 '동작 줄이기' 설정이면 모든 요소는 그냥 보인다. */
(function (RD) {
  function initMotion() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var gsap = window.gsap, ST = window.ScrollTrigger;

    /* 부드러운 스크롤 (데스크톱만) */
    if (window.Lenis && fine && !reduce) {
      var lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
      RD.lenis = lenis;
      if (gsap && ST) {
        lenis.on('scroll', ST.update);
        gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
        gsap.ticker.lagSmoothing(0);
      } else {
        (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
      }
    }
    /* 페이지 안 링크 */
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      var target = id === '#' ? null : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (RD.lenis) RD.lenis.scrollTo(target, { offset: id === '#top' ? 0 : -60, duration: 1.2 });
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      if (id !== '#top') target.setAttribute('tabindex', '-1'), target.focus({ preventScroll: true });
    });

    if (!gsap || reduce) return;
    if (ST) gsap.registerPlugin(ST);

    var PEN = { strokeDasharray: 700, strokeDashoffset: 700 };

    /* 1. 히어로 — 한 번만 일어나는 등장 */
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.nav', { y: -20, opacity: 0, duration: 0.8 })
      .from('.hero__role', { y: 14, opacity: 0, duration: 0.8 }, 0.1)
      .from('.hero__title .line > span', { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.18)
      .from('.hero__sub', { y: 16, opacity: 0, duration: 0.9 }, 0.55)
      .from('.hero__cta > *', { y: 16, opacity: 0, duration: 0.8, stagger: 0.06 }, 0.65)
      .from('#arc', { y: 80, opacity: 0, duration: 1.4 }, 0.5)
      .from('.arc__hint', { opacity: 0, duration: 0.6 }, 1.3)
      .from('.note__text', { opacity: 0, y: 6, duration: 0.6, stagger: 0.25, ease: 'power2.out' }, 1.0)
      .fromTo('.hero .pen', PEN, { strokeDashoffset: 0, duration: 1.1, stagger: 0.25, ease: 'power2.inOut' }, 1.15);

    if (!ST) return;

    /* 2. 빨간 펜 — 화면에 들어올 때 그려진다 */
    var firstTitle = document.querySelector('.strength:first-child .strength__title');
    if (firstTitle) {
      var svgNS = 'http://www.w3.org/2000/svg';
      var u = document.createElementNS(svgNS, 'svg');
      u.setAttribute('class', 'pen pen--under');
      u.setAttribute('aria-hidden', 'true');
      u.innerHTML = '<use href="#pen-underline"/>';
      firstTitle.appendChild(u);
      gsap.fromTo(u, PEN, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: firstTitle, start: 'top 75%' } });
    }
    gsap.utils.toArray('.strength__flag, .step__human b, .ph__note').forEach(function (n) {
      gsap.from(n, { opacity: 0, rotate: -10, x: -6, duration: 0.7, ease: 'back.out(2)', scrollTrigger: { trigger: n, start: 'top 88%' } });
    });

    /* 3. 편집·웹디자인 — 데스크톱에서 세로 스크롤을 가로 이동으로 */
    var mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', function () {
      var vp = document.getElementById('design-viewport');
      var track = document.getElementById('design-track');
      if (!vp || !track) return;
      function dist() { return Math.max(0, track.scrollWidth - vp.clientWidth + 0); }
      if (dist() < 40) return;
      gsap.to(track, {
        x: function () { return -dist(); },
        ease: 'none',
        scrollTrigger: {
          trigger: '#design', start: 'top top', end: function () { return '+=' + dist(); },
          pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1
        }
      });
    });

    /* 글꼴·이미지가 늦게 로드돼도 위치 다시 계산 */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
    window.addEventListener('load', function () { ST.refresh(); });
  }

  RD.initMotion = initMotion;
})(window.RD = window.RD || {});
