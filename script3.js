// Scroll effects for index3.html. With reduced motion (or if this file fails) the page stays a plain readable document.
(function () {
  var root = document.documentElement;
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("js");

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  var heroIn = document.querySelector(".hero-in");
  var cards = document.querySelectorAll(".pcard");
  var timeline = document.querySelector(".timeline");
  var contact = document.querySelector(".contact");
  var movers = document.querySelectorAll("[data-py]");
  var front = -1;

  // Only the front card's illustration animates; the others show a still poster, so covered cards cost nothing.
  function play(i, on) {
    var img = i >= 0 && cards[i].querySelector("img[data-anim]");
    if (!img) return;
    if (!img.dataset.poster) img.dataset.poster = img.getAttribute("src");
    img.src = on ? img.dataset.anim : img.dataset.poster;
  }

  function clamp(n) { return Math.max(0, Math.min(1, n)); }

  var queued = false;
  function frame() {
    queued = false;
    var vh = innerHeight;

    // Hero sinks back as the sheet covers it
    var h = clamp(scrollY / vh);
    heroIn.style.transform = "scale(" + (1 - h * 0.08) + ")";
    heroIn.style.opacity = 1 - h * 1.1;

    var now = -1;
    cards.forEach(function (card, i) {
      var r = card.getBoundingClientRect();
      if (r.top < vh * 0.6 && r.bottom > vh * 0.25) now = i; // later cards sit on top, so the last match is in front
    });
    if (now !== front) { play(front, false); play(now, true); front = now; }

    // Each card shrinks a little as the next one slides over it
    cards.forEach(function (card, i) {
      var next = cards[i + 1];
      if (!next) return;
      var gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
      card.style.transform = "scale(" + (1 - clamp(1 - gap / card.offsetHeight) * 0.05) + ")";
    });

    var t = timeline.getBoundingClientRect();
    timeline.style.setProperty("--p", clamp((vh * 0.65 - t.top) / t.height));

    // Measured on the parent so the element's own transform never feeds back
    var c = contact.parentElement.getBoundingClientRect();
    contact.style.transform = "scale(" + (0.9 + 0.1 * clamp((vh - c.top) / (vh * 0.7))) + ")";

    movers.forEach(function (el) {
      var b = el.parentElement.getBoundingClientRect();
      if (b.bottom < -200 || b.top > vh + 200) return;
      el.style.transform = "translate3d(0," + (b.top + b.height / 2 - vh / 2) * el.dataset.py + "px,0)";
    });
  }

  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  frame();
})();
