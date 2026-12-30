/* Itinerarios: muestra la etapa elegida y guarda los pasos hechos. */
(function () {
  "use strict";
  var etapas = Array.from(document.querySelectorAll(".etapa")), enlaces = Array.from(document.querySelectorAll(".selector a"));
  var hechos = FPT.leer("pasos", {});
  function progreso(sec) {
    var c = sec.querySelectorAll(".hecho input"), n = Array.from(c).filter(function (x) { return x.checked; }).length;
    sec.querySelector(".barra i").style.width = n / c.length * 100 + "%";
    sec.querySelector(".cuenta").textContent = n + " de " + c.length + " pasos hechos";
  }
  function mostrar() {
    var id = location.hash.slice(1);
    if (!etapas.some(function (s) { return s.id === id; })) id = etapas[0].id;
    etapas.forEach(function (s) { s.hidden = s.id !== id; });
    enlaces.forEach(function (a) { if (a.hash === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  etapas.forEach(function (s) {
    s.querySelectorAll(".hecho input").forEach(function (c) {
      c.checked = !!hechos[c.id];
      c.addEventListener("change", function () { hechos[c.id] = c.checked; FPT.guardar("pasos", hechos); progreso(s); });
    });
    progreso(s);
  });
  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
