// Anpassungen fuer die Web-Version: Touch-Steuerung, kein Scrollen mit Pfeiltasten
(function () {
  var music = document.getElementById("backgroundMusic");
  music.play = function () { return Promise.resolve(); };
  // Ton stummschalten gilt auch fuer die Effekte
  document.getElementById("muteButton").addEventListener("click", function () {
    setTimeout(function () {
      ["eatingSound", "collisionSound"].forEach(function (id) { document.getElementById(id).muted = music.muted; });
    });
  });
  function press(code) {
    var e = new Event("keydown");
    e.keyCode = code;
    document.dispatchEvent(e);
  }
  document.querySelectorAll("#pad button").forEach(function (b) {
    b.addEventListener("pointerdown", function (e) { e.preventDefault(); press(+b.dataset.key); });
  });
  window.addEventListener("keydown", function (e) {
    if (/^Arrow/.test(e.key) && e.target.type !== "range") e.preventDefault();
  });
  var x, y, canvas = document.getElementById("gameCanvas");
  canvas.addEventListener("touchstart", function (e) { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  canvas.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    press(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 39 : 37) : (dy > 0 ? 40 : 38));
  });
  var game = document.getElementById("backToMenuButton");
  new MutationObserver(function () {
    document.body.classList.toggle("playing", game.style.display === "block");
  }).observe(game, { attributes: true, attributeFilter: ["style"] });
})();
