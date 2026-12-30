/* Común a todas las páginas: menú, opciones de lectura, formato y almacenamiento local. */
(function () {
  "use strict";
  var html = document.documentElement;
  html.classList.add("js");

  window.FPT = {
    // Todo se guarda solo en el navegador de la persona usuaria.
    leer: function (clave, porDefecto) {
      try { var v = JSON.parse(localStorage.getItem("fpt." + clave)); return v === null ? porDefecto : v; } catch (e) { return porDefecto; }
    },
    guardar: function (clave, valor) { try { localStorage.setItem("fpt." + clave, JSON.stringify(valor)); } catch (e) { /* sin almacenamiento */ } },
    borrar: function (clave) { try { localStorage.removeItem("fpt." + clave); } catch (e) { /* sin almacenamiento */ } },
    euros: function (n, dec) {
      return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", useGrouping: "always", minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }).format(n);
    },
    num: function (n, dec) { return new Intl.NumberFormat("es-ES", { maximumFractionDigits: dec === undefined ? 2 : dec }).format(n); },
    anios: function (n) { return n + (n === 1 ? " año" : " años"); },
    // Crea un elemento con texto (nunca HTML) para no inyectar lo que escribe la persona usuaria.
    el: function (etiqueta, texto, clase) {
      var e = document.createElement(etiqueta);
      if (texto !== undefined && texto !== null) e.textContent = texto;
      if (clase) e.className = clase;
      return e;
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var menu = $("menu-boton"), nav = $("nav");
  menu.addEventListener("click", function () {
    menu.setAttribute("aria-expanded", String(nav.classList.toggle("abierto")));
  });

  // Tamaño de texto, contraste y versión sencilla
  var op = FPT.leer("lectura", { texto: 1, contraste: false, sencilla: false });
  function aplicar() {
    html.classList.toggle("texto-2", op.texto === 2);
    html.classList.toggle("texto-3", op.texto === 3);
    html.classList.toggle("contraste", op.contraste);
    $("op-texto").textContent = "Texto: " + ["normal", "grande", "muy grande"][op.texto - 1];
    $("op-contraste").setAttribute("aria-pressed", String(op.contraste));
    $("op-sencilla").setAttribute("aria-pressed", String(op.sencilla));
    document.querySelectorAll("[data-sencilla]").forEach(function (e) {
      if (!e.dataset.completa) e.dataset.completa = e.textContent;
      e.textContent = op.sencilla ? e.dataset.sencilla : e.dataset.completa;
    });
    FPT.guardar("lectura", op);
  }
  $("op-texto").addEventListener("click", function () { op.texto = op.texto % 3 + 1; aplicar(); });
  $("op-contraste").addEventListener("click", function () { op.contraste = !op.contraste; aplicar(); });
  $("op-sencilla").addEventListener("click", function () { op.sencilla = !op.sencilla; aplicar(); });
  aplicar();

  // Lectura en voz alta, párrafo a párrafo
  var voz = $("op-voz"), leyendo = false;
  if (!("speechSynthesis" in window)) voz.hidden = true;
  function parar() { leyendo = false; speechSynthesis.cancel(); voz.textContent = "Escuchar la página"; voz.setAttribute("aria-pressed", "false"); }
  voz.addEventListener("click", function () {
    if (leyendo) return parar();
    var partes = Array.from(document.querySelectorAll("main :is(h1,h2,h3,p,li,legend,dt,dd)"))
      .filter(function (e) { return e.offsetParent && !e.querySelector("h2,h3,p,li"); })
      .map(function (e) { return e.innerText.trim(); }).filter(Boolean);
    if (!partes.length) return;
    speechSynthesis.cancel(); leyendo = true;
    voz.textContent = "Parar la lectura"; voz.setAttribute("aria-pressed", "true");
    partes.forEach(function (t, i) {
      var u = new SpeechSynthesisUtterance(t); u.lang = "es-ES"; u.rate = .95;
      if (i === partes.length - 1) u.onend = parar;
      speechSynthesis.speak(u);
    });
  });
  window.addEventListener("pagehide", function () { if (leyendo) parar(); });
})();
