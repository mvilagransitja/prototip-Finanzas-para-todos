/* Conecta los formularios de los tres simuladores con los cálculos y los gráficos. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var AZUL = "var(--serie-1)", NARANJA = "var(--serie-2)";
  var RETENCION = 19; // % de retención del IRPF sobre intereses

  function valores(panel) {
    var v = {};
    panel.querySelectorAll("[data-campo]").forEach(function (c) { v[c.dataset.campo] = +c.querySelector("input[type=number],select").value; });
    return v;
  }
  function pon(panel, clave, texto) { panel.querySelector("[data-sale=" + clave + "]").textContent = texto; }

  var sims = {
    inflacion: function (p, v) {
      var f = Finanzas.inflacion(v.cantidad, v.tasa, v.anios), u = f[f.length - 1];
      pon(p, "principal", FPT.euros(u.poder));
      pon(p, "frase", "Es lo que podrás comprar, a precios de hoy, si guardas " + FPT.euros(v.cantidad) + " sin rentabilidad durante " + FPT.anios(v.anios) + ".");
      pon(p, "pierde", v.cantidad ? FPT.num((1 - u.poder / v.cantidad) * 100, 1) + " %" : "0 %");
      pon(p, "necesitas", FPT.euros(u.coste));
      return { filas: f, series: [{ clave: "coste", nombre: "Lo que costará la misma compra", color: NARANJA }, { clave: "poder", nombre: "Poder de compra de tu dinero", color: AZUL }],
        d: "Tras " + FPT.anios(v.anios) + ", el poder de compra es de " + FPT.euros(u.poder) + " y la misma compra cuesta " + FPT.euros(u.coste) + "." };
    },
    ahorro: function (p, v) {
      var f = Finanzas.ahorro(v.inicial, v.mensual, v.tae, v.anios, v.inflacion, RETENCION), u = f[f.length - 1];
      pon(p, "principal", FPT.euros(u.saldo));
      pon(p, "frase", "Es tu saldo al cabo de " + FPT.anios(v.anios) + ", después de la retención de impuestos.");
      pon(p, "aportado", FPT.euros(u.aportado)); pon(p, "brutos", FPT.euros(u.brutos)); pon(p, "retenido", FPT.euros(u.retenido)); pon(p, "real", FPT.euros(u.real));
      pon(p, "lectura", u.real < u.aportadoReal - 0.005
        ? "Con esta inflación, los intereses no llegan a compensar la subida de precios: tu ahorro pierde poder de compra."
        : "Con esta inflación, los intereses compensan la subida de precios: tu ahorro mantiene o gana poder de compra.");
      return { filas: f, series: [{ clave: "saldo", nombre: "Con remuneración", color: AZUL }, { clave: "aportado", nombre: "Sin remuneración", color: NARANJA }],
        extra: [{ clave: "real", nombre: "Saldo a precios de hoy" }],
        d: "Tras " + FPT.anios(v.anios) + ", el saldo remunerado es de " + FPT.euros(u.saldo) + " y sin remuneración sería de " + FPT.euros(u.aportado) + "." };
    },
    compuesto: function (p, v) {
      var f = Finanzas.compuesto(v.inicial, v.mensual, v.tasa, v.anios, v.veces), u = f[f.length - 1];
      pon(p, "principal", FPT.euros(u.compuesto));
      pon(p, "frase", "Es lo que tendrías en " + FPT.anios(v.anios) + " si los intereses se suman al capital y generan más intereses.");
      pon(p, "aportado", FPT.euros(u.aportado)); pon(p, "intereses", FPT.euros(u.compuesto - u.aportado)); pon(p, "ventaja", FPT.euros(u.compuesto - u.simple));
      var d = Finanzas.aniosParaDoblar(v.tasa, v.veces);
      pon(p, "doblar", isFinite(d) ? FPT.num(d, 1) + " años" : "Nunca, al 0 %");
      return { filas: f, series: [{ clave: "compuesto", nombre: "Interés compuesto", color: AZUL }, { clave: "simple", nombre: "Interés simple", color: NARANJA }],
        extra: [{ clave: "aportado", nombre: "Dinero puesto por ti" }],
        d: "Tras " + FPT.anios(v.anios) + ", con interés compuesto hay " + FPT.euros(u.compuesto) + " y con interés simple " + FPT.euros(u.simple) + "." };
    }
  };

  function pintar(nombre) {
    var p = $("panel-" + nombre); if (p.hidden) return;
    var r = sims[nombre](p, valores(p));
    dibujarGrafico(p.querySelector(".grafico"), r.filas, r.series, r.d);
    dibujarTabla(p.querySelector(".tabla"), r.filas, r.series.concat(r.extra || []));
  }

  Object.keys(sims).forEach(function (nombre) {
    var p = $("panel-" + nombre);
    p.querySelectorAll("[data-campo]").forEach(function (c) {
      var n = c.querySelector("input[type=number]"), r = c.querySelector("input[type=range]"), sel = c.querySelector("select");
      if (sel) return sel.addEventListener("change", function () { pintar(nombre); });
      var err = c.querySelector(".error"), min = +n.min, max = +n.max, entero = c.dataset.campo === "anios";
      function marca() { c.querySelectorAll(".chips button").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.valor === +n.value)); }); }
      function poner(v) { n.value = v; r.value = v; err.textContent = ""; n.removeAttribute("aria-invalid"); marca(); pintar(nombre); }
      r.addEventListener("input", function () { poner(r.value); });
      n.addEventListener("input", function () {
        var v = parseFloat(n.value);
        if (isNaN(v) || v < min || v > max || (entero && v % 1)) {
          err.textContent = "Escribe un número " + (entero ? "entero " : "") + "entre " + FPT.num(min) + " y " + FPT.num(max) + ".";
          n.setAttribute("aria-invalid", "true"); return;
        }
        err.textContent = ""; n.removeAttribute("aria-invalid"); r.value = v; marca(); pintar(nombre);
      });
      n.addEventListener("change", function () {
        var v = parseFloat(n.value); if (isNaN(v)) v = +r.value;
        if (entero) v = Math.round(v);
        poner(Math.min(max, Math.max(min, v)));
      });
      c.querySelectorAll(".chips button").forEach(function (b) { b.addEventListener("click", function () { poner(b.dataset.valor); }); });
      marca();
    });
  });

  var tabs = Array.from(document.querySelectorAll("[role=tab]"));
  function abrir(nombre, foco) {
    tabs.forEach(function (t) {
      var si = t.id === "tab-" + nombre;
      t.setAttribute("aria-selected", String(si)); t.tabIndex = si ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !si;
      if (si && foco) t.focus();
    });
    pintar(nombre);
  }
  tabs.forEach(function (t, i) {
    var ir = function (j, foco) { var nombre = tabs[(j + tabs.length) % tabs.length].id.slice(4); history.replaceState(null, "", "#" + nombre); abrir(nombre, foco); };
    t.addEventListener("click", function () { ir(i); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") ir(i + 1, true); else if (e.key === "ArrowLeft") ir(i - 1, true);
    });
  });
  function desdeHash() { var h = location.hash.slice(1); abrir(sims[h] ? h : "inflacion"); }
  window.addEventListener("hashchange", desdeHash);
  var espera; window.addEventListener("resize", function () { clearTimeout(espera); espera = setTimeout(function () { Object.keys(sims).forEach(pintar); }, 120); });
  $("op-texto").addEventListener("click", function () { Object.keys(sims).forEach(pintar); });
  desdeHash();
})();
