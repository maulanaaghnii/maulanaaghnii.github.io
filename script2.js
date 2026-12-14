document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector("header");
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id], main#top")
  );

  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", function (event) {
    if (!nav || !nav.classList.contains("is-open")) return;
    if (!nav.contains(event.target)) closeMenu();
  });

  function scrollToHash(hash) {
    var target = document.querySelector(hash);
    if (!target) return;

    var offset = header ? header.offsetHeight : 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;

    var hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    if (!document.querySelector(hash)) return;

    event.preventDefault();
    closeMenu();
    scrollToHash(hash);
    history.replaceState(null, "", hash);
  });

  function setActiveLink() {
    var offset = (header ? header.offsetHeight : 0) + 24;
    var current = "top";

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top - offset <= 0) {
        current = section.id || "top";
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href").slice(1);
      link.classList.toggle("is-active", href === current);
    });
  }

  setActiveLink();
  window.addEventListener("scroll", setActiveLink, { passive: true });
  window.addEventListener("resize", closeMenu);

  var yearNode = document.querySelector("[data-year]");
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());
});
