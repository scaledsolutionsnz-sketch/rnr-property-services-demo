/* ===== RNR Property Services ===== */
(function () {
  "use strict";

  // Intro overlay
  window.addEventListener("load", function () {
    setTimeout(function () { document.body.classList.add("intro-done"); }, 1400);
  });
  // Fallback in case load already fired
  setTimeout(function () { document.body.classList.add("intro-done"); }, 2600);

  document.addEventListener("DOMContentLoaded", function () {
    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Nav scroll state
    var nav = document.querySelector(".nav");
    if (nav) {
      var onScroll = function () {
        if (window.scrollY > 40) nav.classList.add("scrolled");
        else nav.classList.remove("scrolled");
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    // Mobile menu
    var burger = document.querySelector(".burger");
    var menu = document.querySelector(".mobile-menu");
    if (burger && menu) {
      burger.addEventListener("click", function () { menu.classList.add("open"); });
      menu.querySelectorAll("a, .close").forEach(function (el) {
        el.addEventListener("click", function () { menu.classList.remove("open"); });
      });
    }

    // Hero rolling slides
    var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
    if (slides.length > 1 && !prefersReduced) {
      var idx = 0;
      setInterval(function () {
        slides[idx].classList.remove("active");
        idx = (idx + 1) % slides.length;
        slides[idx].classList.add("active");
      }, 6000);
    }

    // Reveal on scroll
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !prefersReduced) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(function (r) { io.observe(r); });
    } else {
      reveals.forEach(function (r) { r.classList.add("in"); });
    }

    // Footer year
    var yr = document.getElementById("year");
    if (yr) yr.textContent = new Date().getFullYear();
  });
})();
