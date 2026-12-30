/* Gráfico de líneas accesible en SVG: leyenda, valor final, lectura al pasar por encima y tabla aparte. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  function s(tag, at, texto) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (texto !== undefined) e.textContent = texto;
    return e;
  }
  function pasoRedondo(max, n) {
    var b = max / n, p = Math.pow(10, Math.floor(Math.log10(b))), r = b / p;
    return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * p;
  }
  // series: [{clave, nombre, color}]
  window.dibujarGrafico = function (caja, filas, series, descripcion) {
    var W = Math.max(300, caja.clientWidth), H = W < 480 ? 250 : 310;
    var max = Math.max.apply(null, filas.map(function (f) { return Math.max.apply(null, series.map(function (c) { return f[c.clave]; })); })) || 1;
    var paso = pasoRedondo(max, 4), techo = Math.ceil(max / paso - 1e-9) * paso, n = filas.length - 1;
    var eje = function (v) { return paso < 1 ? FPT.euros(v, 2) : FPT.euros(v); };
    var izq = eje(techo).length * 7.6 + 12, der = FPT.euros(max).length * 8 + 16, arr = 14, aba = 32;
    var x = function (i) { return izq + i / n * (W - izq - der); }, y = function (v) { return H - aba - v / techo * (H - aba - arr); };
    var svg = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": descripcion });
    for (var v = 0; v <= techo + paso / 2; v += paso) {
      svg.append(s("line", { x1: izq, x2: W - der, y1: y(v), y2: y(v), stroke: "var(--linea)", "stroke-width": 1 }),
        s("text", { x: izq - 8, y: y(v) + 5, "text-anchor": "end" }, eje(v)));
    }
    var cada = Math.max(1, Math.ceil(n / (W < 480 ? 4 : 8)));
    for (var i = 0; i < n; i += cada) if (i === 0 || n - i > cada * .7) svg.append(s("text", { x: x(i), y: H - 8, "text-anchor": "middle" }, i === 0 ? "Hoy" : i));
    svg.append(s("text", { x: x(n), y: H - 8, "text-anchor": "middle" }, FPT.anios(n)));
    var finales = [];
    series.forEach(function (c) {
      svg.append(s("path", { d: filas.map(function (f, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(f[c.clave]).toFixed(1); }).join(""), fill: "none", stroke: c.color, "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }));
      svg.append(s("circle", { cx: x(n), cy: y(filas[n][c.clave]), r: 5, fill: c.color, stroke: "var(--fondo)", "stroke-width": 2 }));
      var yy = y(filas[n][c.clave]);
      if (finales.every(function (o) { return Math.abs(o - yy) > 18; })) { finales.push(yy); svg.append(s("text", { x: x(n) + 10, y: yy + 5, "class": "fin" }, FPT.euros(filas[n][c.clave]))); }
    });
    var guia = s("line", { y1: arr, y2: H - aba, stroke: "var(--tinta)", "stroke-width": 1, visibility: "hidden" });
    svg.append(guia);
    var tip = FPT.el("div", null, "tip"); tip.hidden = true;
    var ley = FPT.el("ul", null, "leyenda");
    series.forEach(function (c) { var li = FPT.el("li"), m = FPT.el("i"); m.style.background = c.color; li.append(m, c.nombre); ley.append(li); });
    caja.replaceChildren(ley, svg, tip);
    function salir() { tip.hidden = true; guia.setAttribute("visibility", "hidden"); }
    svg.addEventListener("pointermove", function (e) {
      var r = svg.getBoundingClientRect(), i = Math.round(((e.clientX - r.left) * W / r.width - izq) / (W - izq - der) * n);
      i = Math.max(0, Math.min(n, i));
      guia.setAttribute("x1", x(i)); guia.setAttribute("x2", x(i)); guia.setAttribute("visibility", "visible");
      tip.replaceChildren(FPT.el("strong", i ? "Año " + i : "Hoy"));
      series.forEach(function (c) { tip.append(FPT.el("div", c.nombre + ": " + FPT.euros(filas[i][c.clave]))); });
      tip.hidden = false; tip.style.top = ley.offsetHeight + 8 + "px";
      var px = x(i) * r.width / W, izquierda = px > r.width / 2 ? px - tip.offsetWidth - 12 : px + 12;
      tip.style.left = Math.max(0, Math.min(r.width - tip.offsetWidth, izquierda)) + "px";
    });
    svg.addEventListener("pointerleave", salir);
  };
  window.dibujarTabla = function (tabla, filas, columnas) {
    var th = FPT.el("thead"), tr = FPT.el("tr"), tb = FPT.el("tbody");
    tr.append(FPT.el("th", "Año")); columnas.forEach(function (c) { tr.append(FPT.el("th", c.nombre)); });
    tr.querySelectorAll("th").forEach(function (h) { h.scope = "col"; });
    th.append(tr);
    filas.forEach(function (f) {
      var r = FPT.el("tr"), h = FPT.el("th", f.anio === 0 ? "Hoy" : f.anio); h.scope = "row"; r.append(h);
      columnas.forEach(function (c) { r.append(FPT.el("td", FPT.euros(f[c.clave]))); });
      tb.append(r);
    });
    tabla.replaceChildren(th, tb);
  };
})();
