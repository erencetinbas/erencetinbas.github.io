// Hintergrund: Netz aus Punkten, das langsam driftet und auf die Maus reagiert
(function () {
  var box = document.querySelector(".bg-fx");
  if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var canvas = document.createElement("canvas");
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  box.appendChild(canvas);

  var colors = ["46,230,246", "155,107,255", "255,95,168"];
  var mouse = { x: -9999, y: -9999 };
  var points = [], w = 0, h = 0, last = 0, running = 0;

  function resize() {
    if (window.innerWidth === w && Math.abs(window.innerHeight - h) < 120) return;
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    points = [];
    var n = Math.min(90, Math.round(w * h / 15000));
    for (var i = 0; i < n; i++) {
      points.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 24, vy: (Math.random() - 0.5) * 24,
        r: 1 + Math.random() * 1.4, c: colors[i % 3]
      });
    }
  }

  function line(a, x, y, max, strength) {
    var d = Math.hypot(a.x - x, a.y - y);
    if (d > max) return;
    ctx.strokeStyle = "rgba(" + a.c + "," + (1 - d / max) * strength + ")";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function frame(t) {
    var dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    ctx.clearRect(0, 0, w, h);
    points.forEach(function (p, i) {
      p.x = (p.x + p.vx * dt + w) % w;
      p.y = (p.y + p.vy * dt + h) % h;
      for (var j = i + 1; j < points.length; j++) line(p, points[j].x, points[j].y, 130, 0.28);
      line(p, mouse.x, mouse.y, 190, 0.6);
      ctx.fillStyle = "rgba(" + p.c + ",.65)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.3);
      ctx.fill();
    });
    running = requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType === "mouse") { mouse.x = e.clientX; mouse.y = e.clientY; }
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", function () { mouse.x = mouse.y = -9999; });
  document.addEventListener("visibilitychange", function () {
    cancelAnimationFrame(running);
    if (!document.hidden) running = requestAnimationFrame(frame);
  });
  resize();
  running = requestAnimationFrame(frame);
})();
