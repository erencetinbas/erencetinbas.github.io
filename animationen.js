(function () {
  var root = document.documentElement;
  var all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fortschrittsbalken oben
  var bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  function progress() {
    var max = root.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
  }
  window.addEventListener("scroll", progress, { passive: true });
  window.addEventListener("resize", progress);
  progress();

  if (!("IntersectionObserver" in window)) return;

  // Aktiven Menüpunkt markieren
  var links = all(".nav ul a");
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      links.forEach(function (a) {
        if (a.hash === "#" + e.target.id) a.classList.toggle("active", e.isIntersecting);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  all("#projekte, #skills, #kontakt").forEach(function (s) { spy.observe(s); });

  // Lichtschein folgt der Maus
  all(".p-card, .sk, .stat").forEach(function (card) {
    card.classList.add("glow");
    card.style.position = "relative";
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  if (reduce) return;
  root.classList.add("anim");
  all("pre.code .l").forEach(function (l, i) { l.style.setProperty("--i", i); });

  // Zahlen hochzählen, z. B. "12+" oder "7."
  function countUp(el) {
    var m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m) return;
    var start = null;
    requestAnimationFrame(function step(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / 1100);
      el.textContent = Math.round(m[1] * (1 - Math.pow(1 - p, 3))) + m[2];
      if (p < 1) requestAnimationFrame(step);
    });
  }

  // Inhalte beim Scrollen einblenden, Nachbarn leicht versetzt
  var show = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      show.unobserve(e.target);
      e.target.classList.add("in");
      if (e.target.classList.contains("stat")) countUp(e.target.querySelector("b"));
    });
  }, { threshold: 0.12 });
  all(".stat, .sec-head, .road li, .p-card, .sk, .contact").forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.classList.add("reveal");
    if (el.matches(".stat, .road li, .sk")) el.style.setProperty("--d", i * 0.09 + "s");
    show.observe(el);
  });
  all(".road").forEach(function (el) { show.observe(el); });
})();
