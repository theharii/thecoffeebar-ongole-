/* ==========================================================================
   THE COFFEE BAR · Ongole — interactions & motion
   GSAP 3 + ScrollTrigger. Graceful fallback for reduced motion.
   ========================================================================== */

(function () {
  "use strict";

  /* Confirm JS is running so CSS may safely hide pre-animation states. */
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var noAnim = reduceMotion || !hasGsap;

  /* ---------- Tiny helpers ---------- */
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Footer year ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Preloader ---------- */
  var preloader = $("#preloader");
  function killPreloader() {
    if (!preloader) return;
    preloader.classList.add("preloader--done");
    setTimeout(function () { if (preloader.parentNode) preloader.parentNode.removeChild(preloader); }, 950);
  }

  /* ---------- Mobile menu ---------- */
  var burger = $("#burger");
  var mobileMenu = $("#mobileMenu");
  var menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    if (burger) {
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (mobileMenu) mobileMenu.setAttribute("aria-hidden", String(!open));

    if (noAnim) {
      if (mobileMenu) mobileMenu.classList.toggle("is-open", open);
      return;
    }
    if (!mobileMenu) return;

    if (open) {
      mobileMenu.classList.add("is-open");
      gsap.to(mobileMenu, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo($$(".mobile-menu__link"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, delay: 0.3, ease: "power3.out" });
      gsap.fromTo($(".mobile-menu__foot"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 0.6, ease: "power3.out" });
    } else {
      gsap.to(mobileMenu, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.55,
        ease: "expo.inOut",
        onComplete: function () { mobileMenu.classList.remove("is-open"); }
      });
    }
  }

  if (burger) {
    burger.addEventListener("click", function () { setMenu(!menuOpen); });
    if (mobileMenu) {
      $$("a", mobileMenu).forEach(function (a) {
        a.addEventListener("click", function () { setMenu(false); });
      });
    }
  }

  /* ---------- Nav scroll state + to-top ---------- */
  var nav = $("#nav");
  var toTop = $("#toTop");

  function onScroll() {
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle("nav--scrolled", y > 60);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Map lazy load ---------- */
  var mapFrame = $("#mapFrame");
  function loadMap() {
    if (mapFrame && mapFrame.getAttribute("src") === "about:blank") {
      mapFrame.setAttribute("src", mapFrame.getAttribute("data-src"));
    }
  }

  /* ---------- Lightbox ---------- */
  var lightbox = $("#lightbox");
  var lbImg = lightbox ? $(".lightbox__img", lightbox) : null;
  var lbItems = $$("[data-lightbox]");
  var lbIdx = 0;
  var lbTrigger = null;

  function openLB(i) {
    if (!lightbox || !lbItems.length) return;
    lbIdx = (i + lbItems.length) % lbItems.length;
    lbTrigger = document.activeElement;
    lbImg.src = lbItems[lbIdx].getAttribute("data-lightbox");
    lbImg.alt = lbItems[lbIdx].querySelector("img").alt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var closeBtn = $(".lightbox__close", lightbox);
    if (closeBtn) closeBtn.focus();
  }
  function closeLB() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lbTrigger && typeof lbTrigger.focus === "function") lbTrigger.focus();
  }

  if (lightbox) {
    lbItems.forEach(function (el, i) {
      el.addEventListener("click", function () { openLB(i); });
    });
    $(".lightbox__close", lightbox).addEventListener("click", closeLB);
    $(".lightbox__prev", lightbox).addEventListener("click", function () { openLB(lbIdx - 1); });
    $(".lightbox__next", lightbox).addEventListener("click", function () { openLB(lbIdx + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLB(); });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") openLB(lbIdx - 1);
      if (e.key === "ArrowRight") openLB(lbIdx + 1);
    });
  }

  /* ---------- Contact form (UI demo — wire to your email/backend) ---------- */
  var form = $("#contactForm");
  var formOk = $("#formOk");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (formOk) formOk.classList.add("is-visible");
      form.reset();
      if (formOk) setTimeout(function () { formOk.classList.remove("is-visible"); }, 6000);
    });
  }

  /* ==========================================================
     FALLBACK PATH — no GSAP / reduced motion
     ========================================================== */
  if (noAnim) {
    document.documentElement.classList.add("no-anim");
    killPreloader();
    loadMap();
    // Set counters to final values
    $$("[data-count]").forEach(function (el) {
      var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
      el.textContent = Number(el.getAttribute("data-count")).toFixed(dec) + (el.getAttribute("data-suffix") || "");
    });
    return;
  }

  /* ==========================================================
     GSAP PATH — full motion
     ========================================================== */
  gsap.registerPlugin(ScrollTrigger);
  var EXP = "expo.inOut";
  var EASE = "power3.out";

  /* ----- Preloader + hero intro ----- */
  var brand = $(".preloader__brand");
  if (brand) {
    brand.innerHTML = brand.textContent
      .split("")
      .map(function (c) { return "<span>" + (c === " " ? "&nbsp;" : c) + "</span>"; })
      .join("");
  }

  function heroIntro() {
    gsap.to(".hero__title .line-mask > span", { yPercent: 0, duration: 1.15, stagger: 0.14, delay: 0.1, ease: EASE });
    gsap.fromTo("[data-hero='eyebrow']", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.6, ease: EASE });
    gsap.fromTo("[data-hero='sub']", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.75, ease: EASE });
    gsap.fromTo("[data-hero='cta'] > *", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, delay: 0.9, ease: EASE });
    gsap.fromTo("[data-hero='chips'] > *", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 1.05, ease: EASE });
    gsap.fromTo(".hero__scroll", { opacity: 0 }, { opacity: 1, duration: 0.7, delay: 1.2 });
  }

  var preTl = gsap.timeline({
    onComplete: function () {
      killPreloader();
      heroIntro();
    }
  });
  preTl
    .to(".preloader__brand span", { yPercent: -110, opacity: 1, duration: 0.6, stagger: 0.045, ease: EASE }, 0.1)
    .to(".preloader__bar", { opacity: 0, duration: 0.3 }, 1.0)
    .to(".preloader", { yPercent: -100, duration: 0.9, ease: EXP }, 1.05);

  /* ----- Hero parallax ----- */
  var heroImg = $("#heroImg");
  if (heroImg) {
    gsap.to(heroImg, {
      yPercent: 14,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* ----- Scroll reveals (with stagger inside groups) ----- */
  var revealEls = $$(".reveal");
  var groupMap = new Map();
  revealEls.forEach(function (el) {
    var parent = el.parentElement;
    if (!groupMap.has(parent)) groupMap.set(parent, []);
    groupMap.get(parent).push(el);
  });

  groupMap.forEach(function (items) {
    if (!items.length) return;
    if (items.length === 1) {
      gsap.fromTo(items[0], { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: EASE,
        scrollTrigger: { trigger: items[0], start: "top 88%", once: true }
      });
    } else {
      gsap.fromTo(items, { y: 44, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: EASE,
        scrollTrigger: { trigger: items[0].parentElement, start: "top 86%", once: true }
      });
    }
  });

  /* ----- About — scrubbing word reveal ----- */
  var scrubCopy = $("#scrubCopy");
  if (scrubCopy) {
    var words = scrubCopy.textContent.trim().split(/\s+/);
    scrubCopy.innerHTML = words
      .map(function (w) { return '<span class="w"><span>' + w + "</span></span>"; })
      .join(" ");
    gsap.fromTo($$(".w > span", scrubCopy), { opacity: 0.14 }, {
      opacity: 1,
      stagger: 0.08,
      ease: "none",
      scrollTrigger: { trigger: scrubCopy, start: "top 82%", end: "bottom 55%", scrub: true }
    });
  }

  /* ----- Counters ----- */
  $$("[data-count]").forEach(function (el) {
    var end = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var state = { v: 0 };
    gsap.to(state, {
      v: end,
      duration: 1.9,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: function () { el.textContent = state.v.toFixed(dec) + suffix; }
    });
  });

  /* ----- Media frame reveals (scale-in) ----- */
  gsap.from(".about__frame", {
    scale: 1.06,
    duration: 1.2,
    ease: EASE,
    scrollTrigger: { trigger: ".about__frame", start: "top 85%", once: true }
  });

  /* ----- Map lazy load ----- */
  ScrollTrigger.create({
    trigger: "#mapWrap",
    start: "top 88%",
    once: true,
    onEnter: loadMap
  });

  /* ----- Reward card 3D tilt ----- */
  var qrCard = $("#qrCard");
  if (qrCard) {
    qrCard.addEventListener("mousemove", function (e) {
      var r = qrCard.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(qrCard, { rotateY: x * 14, rotateX: -y * 12, transformPerspective: 700, duration: 0.5, ease: "power2.out" });
    });
    qrCard.addEventListener("mouseleave", function () {
      gsap.to(qrCard, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out" });
    });
  }

  /* ----- Nav — hide on scroll down, show on scroll up ----- */
  var lastY = window.scrollY;
  window.addEventListener("scroll", function () {
    var y = window.scrollY || 0;
    if (nav && y > 240 && y > lastY && !menuOpen) {
      nav.style.transform = "translateY(-110%)";
    } else if (nav) {
      nav.style.transform = "translateY(0)";
    }
    lastY = y;
  }, { passive: true });
})();
