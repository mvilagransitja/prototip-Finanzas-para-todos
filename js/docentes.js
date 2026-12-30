/* Docentes: preparador de sesiones (plantillas, sin IA conectada) y resumen de clase a partir de los códigos del test. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); }, el = FPT.el;
  var BLOQUES = ["Inflación y ahorro", "Interés", "Riesgo e inversión", "Presupuesto y crédito", "Fraude y protección"];
  var ETAPAS = {
    primaria: { n: "Primaria (3.er ciclo)", grupo: "por parejas, con ayuda para leer los resultados", cierre: "Cada alumno dibuja o escribe en una frase lo que contaría en casa." },
    eso: { n: "ESO", grupo: "en grupos de tres o cuatro", cierre: "Cada grupo resume su conclusión en una frase y la defiende ante la clase." },
    bach: { n: "Bachillerato", grupo: "en grupos, repitiendo el cálculo con una hoja de cálculo", cierre: "Cada grupo escribe un párrafo que explique el resultado y una limitación del modelo." },
    fp: { n: "Formación Profesional", grupo: "por parejas, con el sueldo de entrada de su sector", cierre: "Cada pareja anota una decisión que tomaría con su primer sueldo y por qué." }
  };
  var TEMAS = {
    inflacion: { n: "Inflación y ahorro", obj: "Explicar por qué el dinero parado pierde poder de compra.", prim: "¿Cuánto costaba una bolsa de patatas cuando tus abuelos eran pequeños? ¿Por qué ahora cuesta más?", ab: "Si guardas 1.000 € en un cajón diez años, ¿sigues teniendo lo mismo?",
      act: "Abrid el simulador de inflación con 1.000 € y 10 años. Comparad el resultado al 2 % y al 4 %, y anotad cuánto poder de compra se pierde en cada caso.", ir: ["Simulador de inflación", "simuladores.html#inflacion"], ev: "Con una cuenta al 1 % y precios que suben un 2 %, ¿compras más o menos al cabo de un año? Justifica la respuesta." },
    interes: { n: "Interés compuesto", obj: "Distinguir interés simple y compuesto, y reconocer el efecto del tiempo.", prim: "Si plantas una semilla y cada planta da dos semillas nuevas, ¿qué pasa después de cinco veces?", ab: "¿Qué prefieres: ahorrar 50 € al mes desde los 20 años o 100 € al mes desde los 40, hasta los 60?",
      act: "Abrid el simulador de interés compuesto. Probad 50 € al mes durante 40 años y 100 € al mes durante 20, con el mismo tipo. En los dos casos se aportan 24.000 €: comparad el resultado.", ir: ["Simulador de interés compuesto", "simuladores.html#compuesto"], ev: "Explica con un ejemplo por qué 100 € al 2 % dan más de 110 € en cinco años." },
    riesgo: { n: "Riesgo e inversión", obj: "Relacionar rentabilidad y riesgo, y entender la diversificación.", prim: "Si llevas todos los huevos en una cesta y se cae, ¿qué pasa? ¿Y si llevas tres cestas?", ab: "Un anuncio promete doblar tu dinero sin riesgo. ¿Qué no encaja?",
      act: "Repartid 10 fichas entre cinco empresas inventadas. Lanzad un dado por cada una: con 1 o 2 pierde sus fichas, con 3 o 4 las mantiene y con 5 o 6 las dobla. Comparad a quien lo apostó todo a una con quien repartió.", ir: ["Preguntar al asistente por el riesgo", "asistente.html?p=riesgo"], ev: "¿Por qué un fondo con muchas empresas suele ser menos arriesgado que una sola acción?" },
    presupuesto: { n: "Presupuesto y crédito", obj: "Elaborar un presupuesto sencillo y valorar el coste de endeudarse.", prim: "Tienes 10 € para una merienda con dos amigos. ¿Qué compras primero?", ab: "¿En qué se va un sueldo de 1.500 € al mes?",
      act: "Con unos ingresos de 1.500 € al mes, clasificad los gastos en fijos, necesarios que varían y prescindibles. Después aparece una avería de 400 €: decidid cómo pagarla.", ir: ["Preguntar al asistente por el presupuesto", "asistente.html?p=presupuesto"], ev: "Con el mismo interés, ¿qué ocurre con la cuota y con el coste total si alargas el plazo de un préstamo?" },
    fraude: { n: "Fraude y protección", obj: "Reconocer señales de fraude y saber cómo reaccionar.", prim: "Alguien te escribe en un juego y te pide la contraseña para darte un premio. ¿Qué haces?", ab: "¿Quién ha recibido un mensaje falso de un banco o de una empresa de paquetería?",
      act: "Escribid tres mensajes: uno real y dos falsos. Intercambiadlos con otro grupo, que debe encontrar los falsos y señalar la prisa, el enlace o la promesa que los delata.", ir: ["Preguntar al asistente por el fraude", "asistente.html?p=fraude"], ev: "Enumera tres señales de alerta y el primer paso si ya has dado tus claves." }
  };

  function sesion() {
    var e = $("s-etapa").value, E = ETAPAS[e], T = TEMAS[$("s-tema").value], min = +$("s-tiempo").value, t = min === 30 ? [5, 15, 10] : [10, 30, 15];
    var ol = el("ol");
    [["Apertura, " + t[0] + " minutos. ", e === "primaria" ? T.prim : T.ab], ["Actividad, " + t[1] + " minutos, " + E.grupo + ". ", T.act], ["Cierre, " + t[2] + " minutos. ", E.cierre]].forEach(function (x) {
      var li = el("li"); li.append(el("strong", x[0]), x[1]); ol.append(li);
    });
    var a = el("a", T.ir[0]), p = el("p"); a.href = T.ir[1]; p.append(el("strong", "Recurso: "), a);
    var o = el("p"), v = el("p"); o.append(el("strong", "Objetivo: "), T.obj); v.append(el("strong", "Pregunta para evaluar: "), T.ev);
    $("ficha").replaceChildren(el("h3", T.n + ". " + E.n + ", " + min + " minutos"), o, ol, p, v, el("p", "Borrador generado con plantillas en un prototipo académico no oficial. Revísalo y adáptalo a tu grupo.", "nota"));
  }
  $("form-sesion").addEventListener("change", sesion);
  $("imprimir").addEventListener("click", function () { window.print(); });
  sesion();

  function resumen() {
    var txt = $("codigos").value.toUpperCase(), g = { A: [], B: [] }, re = /\b([AB])-([0-2]{5})\b/g, m;
    while ((m = re.exec(txt))) g[m[1]].push(m[2].split("").map(Number));
    var sobran = txt.split(/[\s,;]+/).filter(function (x) { return x && !/^[AB]-[0-2]{5}$/.test(x); }).length, sal = $("resumen");
    if (!g.A.length && !g.B.length) return sal.replaceChildren(el("p", "No he encontrado ningún código válido. Tienen esta forma: A-21012.", "mal"));
    var media = function (l, k) { return l.length ? l.reduce(function (s, r) { return s + r[k]; }, 0) / l.length / 2 * 100 : null; };
    var pct = function (v) { return v === null ? "Sin datos" : Math.round(v) + " %"; };
    var t = el("table", null, "tabla numeros"), h = el("thead"), tr = el("tr"), tb = el("tbody");
    ["Aciertos por bloque", "Inicial (" + g.A.length + ")", "Seguimiento (" + g.B.length + ")", "Cambio"].forEach(function (x) { var c = el("th", x); c.scope = "col"; tr.append(c); }); h.append(tr);
    BLOQUES.concat("Total").forEach(function (b, k) {
      var f = function (l) { return k < 5 ? media(l, k) : l.length ? l.reduce(function (s, r) { return s + r.reduce(function (a, c) { return a + c; }, 0); }, 0) / l.length * 10 : null; };
      var a = f(g.A), d = f(g.B), r = el("tr"), th = el("th", b); th.scope = "row";
      var c = a === null || d === null ? null : Math.round(d) - Math.round(a);
      r.append(th, el("td", pct(a)), el("td", pct(d)), el("td", c === null ? "Sin datos" : (c > 0 ? "+" : c < 0 ? "−" : "") + Math.abs(c) + " puntos")); tb.append(r);
    });
    t.append(h, tb); var caja = el("div", null, "tabla-caja"); caja.append(t);
    sal.replaceChildren(caja, el("p", (sobran ? "He ignorado " + sobran + (sobran === 1 ? " texto que no es un código. " : " textos que no son códigos. ") : "") + "El cambio compara las medias del grupo. Sin un grupo de control no demuestra que la mejora se deba a la clase.", "nota"));
  }
  $("form-codigos").addEventListener("submit", function (e) { e.preventDefault(); resumen(); });
  $("ejemplo").addEventListener("click", function () { $("codigos").value = "A-10110 A-21011 A-00121 A-11020 A-10111\nB-21121 B-22112 B-11122 B-21121 B-20212"; resumen(); });
})();
