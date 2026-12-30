/* Portada: ticket de la compra que se encarece con los años. */
(function () {
  "use strict";
  var filas = Array.from(document.querySelectorAll("#ticket tbody tr"));
  var anios = document.getElementById("t-anios"), OBJETIVO = 2;
  function pintar() {
    var a = +anios.value, factor = Math.pow(1 + OBJETIVO / 100, a), hoy = 0, total = 0;
    filas.forEach(function (tr) {
      var base = +tr.dataset.precio, p = Math.round(base * factor * 100) / 100;
      hoy += base; total += p;
      tr.cells[1].textContent = FPT.euros(p, 2);
    });
    document.getElementById("t-total").textContent = FPT.euros(total, 2);
    document.getElementById("t-cuando").textContent = a ? "Dentro de " + FPT.anios(a) : "Hoy";
    anios.setAttribute("aria-valuetext", a ? "Dentro de " + FPT.anios(a) + ": " + FPT.euros(total, 2) : "Hoy: " + FPT.euros(total, 2));
    document.getElementById("t-frase").textContent = a
      ? "Con los " + FPT.euros(hoy, 2) + " de hoy pagarías solo el " + Math.round(hoy / total * 100) + " % de esta compra."
      : "Mueve el control para ver cuánto costaría más adelante.";
  }
  anios.addEventListener("input", pintar);
  pintar();
})();
