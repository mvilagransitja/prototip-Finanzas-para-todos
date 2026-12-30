/* Test de conocimientos: dos cuestionarios paralelos (inicial A y de seguimiento B), 5 bloques y 2 preguntas por bloque.
   Las preguntas de inflación, interés compuesto y diversificación adaptan las «Big Three» de Lusardi y Mitchell. */
(function () {
  "use strict";
  var BLOQUES = [
    { nombre: "Inflación y ahorro", ir: "simuladores.html#inflacion", texto: "Practica con el simulador de inflación" },
    { nombre: "Interés", ir: "simuladores.html#compuesto", texto: "Practica con el simulador de interés compuesto" },
    { nombre: "Riesgo e inversión", ir: "asistente.html?p=riesgo", texto: "Pregunta al asistente por el riesgo" },
    { nombre: "Presupuesto y crédito", ir: "asistente.html?p=presupuesto", texto: "Pregunta al asistente por el presupuesto" },
    { nombre: "Fraude y protección", ir: "asistente.html?p=fraude", texto: "Pregunta al asistente cómo detectar un fraude" }
  ];
  // b: bloque, p: pregunta, o: opciones, c: índice correcto, e: explicación
  var P = {
    A: [
      { b: 0, p: "Tu cuenta te da un 1 % al año y los precios suben un 2 %. Dentro de un año, con el dinero de esa cuenta podrás comprar…", o: ["Más que hoy", "Lo mismo que hoy", "Menos que hoy"], c: 2, e: "Los precios suben más que tu saldo, así que tu dinero pierde poder de compra." },
      { b: 0, p: "¿Para qué sirve sobre todo un fondo de emergencia?", o: ["Para cubrir gastos imprevistos sin endeudarte", "Para conseguir la máxima rentabilidad", "Para pagar menos impuestos"], c: 0, e: "Debe estar disponible y sin riesgo. Una referencia habitual es reunir entre tres y seis meses de gastos." },
      { b: 1, p: "Dejas 100 € en una cuenta al 2 % anual y no tocas nada, tampoco los intereses. ¿Cuánto tendrás a los cinco años, sin contar impuestos?", o: ["Menos de 110 €", "Exactamente 110 €", "Más de 110 €"], c: 2, e: "Tendrás 110,41 €. Los 41 céntimos de más son intereses generados por los propios intereses." },
      { b: 1, p: "¿Qué dato sirve mejor para comparar el coste total de dos préstamos del mismo importe y plazo?", o: ["El TIN", "La TAE", "La cuota del primer mes"], c: 1, e: "La TAE incluye el interés y, además, comisiones y otros gastos. El TIN solo refleja el interés." },
      { b: 2, p: "«Comprar acciones de una sola empresa suele ser más seguro que comprar un fondo con acciones de muchas empresas.» Esta frase es…", o: ["Verdadera", "Falsa"], c: 1, e: "Repartir el dinero entre muchas empresas reduce el daño si a una le va mal. Es la diversificación." },
      { b: 2, p: "Te ofrecen una inversión con una rentabilidad muy superior a la habitual. Lo más razonable es pensar que…", o: ["Tiene también más riesgo", "Es una oportunidad sin riesgo", "Está garantizada por el Estado"], c: 0, e: "Más rentabilidad esperada implica más riesgo. Si te prometen lo contrario, sospecha." },
      { b: 3, p: "Al hacer un presupuesto, ¿cuál de estos es un gasto fijo?", o: ["El alquiler", "Una cena con amigos", "Un regalo de cumpleaños"], c: 0, e: "Los gastos fijos se repiten cada mes por un importe parecido y cuesta más cambiarlos a corto plazo." },
      { b: 3, p: "Pagas la tarjeta de crédito con una cuota mensual muy baja en lugar de pagarla entera. ¿Qué ocurre?", o: ["Pagas menos intereses", "Tardas más en pagar y pagas más intereses", "La deuda no cambia"], c: 1, e: "Con cuotas bajas se amortiza poco cada mes, así que la deuda dura más y sale más cara." },
      { b: 4, p: "Recibes un SMS de «tu banco» con un enlace para desbloquear la cuenta. ¿Qué haces?", o: ["Entro en el enlace enseguida", "Contesto pidiendo más datos", "No pulso y llamo al banco por su teléfono oficial"], c: 2, e: "Tu banco no te pide claves por SMS. Entra siempre por la app o llama al número oficial." },
      { b: 4, p: "¿Hasta qué importe protege en general el Fondo de Garantía de Depósitos si un banco español quiebra?", o: ["20.000 € por cuenta", "100.000 € por titular y entidad", "Todo, sin límite"], c: 1, e: "El límite general es de 100.000 € por persona y banco, sumando todas sus cuentas en él." }
    ],
    B: [
      { b: 0, p: "Tu sueldo sube un 2 % este año y los precios suben un 4 %. Con tu sueldo podrás comprar…", o: ["Más que el año pasado", "Lo mismo que el año pasado", "Menos que el año pasado"], c: 2, e: "El sueldo crece menos que los precios: ganas más euros, pero compras menos cosas." },
      { b: 0, p: "¿Dónde tiene más sentido guardar el dinero para imprevistos?", o: ["En acciones de una empresa", "En una cuenta de la que puedas sacarlo enseguida", "En un producto a diez años"], c: 1, e: "Para emergencias importan la disponibilidad y la seguridad, más que la rentabilidad." },
      { b: 1, p: "Debes 1.000 € al 10 % anual y no pagas nada en dos años. Si los intereses se suman a la deuda, ¿cuánto deberás?", o: ["Menos de 1.200 €", "Exactamente 1.200 €", "Más de 1.200 €"], c: 2, e: "Deberás 1.210 €. El segundo año pagas intereses también sobre los 100 € del primero." },
      { b: 1, p: "Dos préstamos tienen el mismo TIN, importe y plazo, pero uno tiene una TAE más alta. ¿Qué indica eso?", o: ["Que tiene más gastos o comisiones", "Que es más barato", "Que no hay ninguna diferencia"], c: 0, e: "Si el interés es igual, la diferencia de TAE viene de comisiones y otros gastos incluidos." },
      { b: 2, p: "¿Qué ahorro reparte mejor el riesgo?", o: ["Todo en la empresa donde trabajas", "Todo en una sola criptomoneda", "Un poco en muchas empresas y países distintos"], c: 2, e: "Si dependes de un solo activo, un mal resultado te afecta por completo. Repartir lo reduce." },
      { b: 2, p: "Necesitarás el dinero dentro de seis meses. ¿Qué es lo más prudente?", o: ["Invertirlo en bolsa para ganar más", "Mantenerlo en un producto de bajo riesgo", "Comprar criptomonedas"], c: 1, e: "A corto plazo puede que no haya tiempo para recuperarse de una caída." },
      { b: 3, p: "Ingresas 1.500 € al mes y gastas 1.600 €. ¿Qué te dice tu presupuesto?", o: ["Que ahorras 100 €", "Que gastas más de lo que ingresas", "Que estás en equilibrio"], c: 1, e: "Hay un déficit de 100 € al mes que saldrá de tus ahorros o de deuda." },
      { b: 3, p: "Vas a pedir un préstamo. Si alargas el plazo con el mismo interés…", o: ["La cuota baja, pero pagas más intereses en total", "La cuota baja y pagas menos intereses en total", "No cambia nada"], c: 0, e: "Pagas menos cada mes, pero durante más tiempo, y el coste total aumenta." },
      { b: 4, p: "Un anuncio en redes promete un 20 % al mes sin riesgo y te pide decidir hoy. ¿Qué haces?", o: ["Pongo poco dinero para probar", "Desconfío y compruebo si la entidad está autorizada", "Lo comparto con mi familia"], c: 1, e: "Rentabilidad alta sin riesgo y prisa son dos señales claras de fraude. Consulta los registros oficiales." },
      { b: 4, p: "Tienes 150.000 € en un solo banco español, a tu nombre. ¿Cuánto cubre en general el Fondo de Garantía de Depósitos?", o: ["50.000 €", "100.000 €", "150.000 €"], c: 1, e: "Cubre hasta 100.000 € por titular y entidad. Los otros 50.000 € quedarían fuera del límite general." }
    ]
  };

  var zona = document.getElementById("zona-test"), el = FPT.el;
  var hist = FPT.leer("test", []), forma, i, resp;
  var titulo = { A: "Test inicial", B: "Test de seguimiento" };

  function boton(texto, clase, fn) { var b = el("button", texto, "boton " + (clase || "")); b.type = "button"; b.addEventListener("click", fn); return b; }
  function poner(nodos) {
    zona.replaceChildren.apply(zona, nodos);
    var h = zona.querySelector("[tabindex='-1']"); if (h) h.focus({ preventScroll: true });
    zona.scrollIntoView({ block: "start" });
  }
  function encabezado(t) { var h = el("h2", t); h.tabIndex = -1; h.style.outline = "none"; return h; }
  function ultimo(f) { return hist.filter(function (r) { return r.forma === f; }).pop(); }
  function suma(r) { return r.bloques.reduce(function (a, b) { return a + b; }, 0); }
  function acciones(lista) { var d = el("div", null, "acciones"); d.append.apply(d, lista); return d; }

  function empezar(f) { forma = f; i = 0; resp = []; pregunta(); }

  function pregunta() {
    var q = P[forma][i], form = el("form", null, "pregunta"), fs = el("fieldset"), lg = el("legend", q.p);
    lg.tabIndex = -1; lg.style.outline = "none"; fs.append(lg);
    q.o.concat("No lo sé").forEach(function (t, k) {
      var l = el("label", null, "opcion"), r = el("input"); r.type = "radio"; r.name = "r"; r.value = k === q.o.length ? -1 : k;
      if (resp[i] !== undefined && +r.value === resp[i]) r.checked = true;
      l.append(r, el("span", t)); fs.append(l);
    });
    var err = el("p", null, "mal"); err.setAttribute("role", "alert");
    var sig = el("button", i === 9 ? "Ver mi resultado" : "Siguiente", "boton"), ac = [sig];
    if (i) ac.push(boton("Anterior", "linea", function () { i--; pregunta(); }));
    var barra = el("div", null, "barra"), b = el("i"); b.style.width = i * 10 + "%"; barra.append(b); barra.setAttribute("aria-hidden", "true");
    form.append(el("p", titulo[forma] + ". Pregunta " + (i + 1) + " de 10. " + BLOQUES[q.b].nombre + ".", "nota"), barra, el("br"), fs, err, acciones(ac));
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = form.querySelector(":checked");
      if (!m) { err.textContent = "Elige una respuesta. Si dudas, marca «No lo sé»."; return; }
      resp[i] = +m.value;
      if (i < 9) { i++; pregunta(); } else terminar();
    });
    poner([form]);
  }

  function terminar() {
    var bl = [0, 0, 0, 0, 0];
    P[forma].forEach(function (q, k) { if (resp[k] === q.c) bl[q.b]++; });
    hist.push({ forma: forma, bloques: bl, fecha: new Date().toISOString().slice(0, 10) });
    FPT.guardar("test", hist);
    resultado(hist[hist.length - 1], true);
  }

  function resultado(r, conRepaso) {
    var n = suma(r), nodos = [encabezado(titulo[r.forma] + ": " + n + " de 10 aciertos")], antes = r.forma === "B" && ultimo("A");
    if (antes) {
      var d = n - suma(antes);
      nodos.push(el("p", d > 0 ? "Has mejorado " + d + (d === 1 ? " punto" : " puntos") + " desde el test inicial (" + suma(antes) + " de 10)." : d === 0 ? "Mantienes el resultado del test inicial. Repasa los bloques con menos aciertos." : "Has acertado " + -d + " menos que en el test inicial (" + suma(antes) + " de 10). Repasa los bloques marcados y vuelve a intentarlo."));
    } else if (r.forma === "A") nodos.push(el("p", "Este es tu punto de partida. Trabaja los bloques con menos aciertos y haz después el test de seguimiento, que tiene preguntas distintas."));

    var ul = el("ul", null, "bloques");
    BLOQUES.forEach(function (b, k) {
      var li = el("li"), ba = el("div", null, "barra"), f = el("i"); f.style.width = r.bloques[k] * 50 + "%"; ba.append(f); ba.setAttribute("aria-hidden", "true");
      li.append(el("strong", b.nombre), el("span", r.bloques[k] + " de 2" + (antes ? " (antes, " + antes.bloques[k] + ")" : "")), ba);
      if (r.bloques[k] < 2) { var a = el("a", b.texto); a.href = b.ir; li.append(a); }
      ul.append(li);
    });
    nodos.push(ul);
    nodos.push(el("h3", "Código para tu docente"), el("p", r.forma + "-" + r.bloques.join(""), "codigo"),
      el("p", "Solo contiene el tipo de test y tus aciertos por bloque. No incluye tu nombre ni ningún otro dato.", "nota"));

    if (conRepaso) {
      var det = el("details"), ol = el("ol", null, "repaso"); det.append(el("summary", "Repasar las diez respuestas"));
      P[r.forma].forEach(function (q, k) {
        var li = el("li"), ok = resp[k] === q.c, p = el("p");
        p.append(el("span", ok ? "Correcta. " : "A repasar. ", ok ? "bien" : "mal"), (ok ? "" : "Respuesta: " + q.o[q.c] + ". ") + q.e);
        li.append(el("h3", (k + 1) + ". " + q.p), p); ol.append(li);
      });
      det.append(ol); nodos.push(det);
    }
    var it = el("a", "Elegir un itinerario", "boton"); it.href = "itinerarios.html";
    nodos.push(acciones([it, boton(r.forma === "A" ? "Hacer el test de seguimiento" : "Repetir el seguimiento", "linea", function () { empezar("B"); }), boton("Volver a mi seguimiento", "linea", inicio)]));
    poner(nodos);
  }

  function inicio(primera) {
    var a = ultimo("A"), b = ultimo("B"), nodos = [];
    if (!hist.length) {
      nodos.push(encabezado("Empieza por el test inicial"), el("p", "Son 10 preguntas y puedes marcar «No lo sé». Al terminar verás tu resultado por bloques y qué repasar."),
        acciones([boton("Empezar el test inicial", "", function () { empezar("A"); })]));
    } else {
      nodos.push(encabezado("Tu seguimiento"));
      var caja = el("div", null, "tabla-caja"), t = el("table", null, "tabla"), h = el("thead"), tr = el("tr"), tb = el("tbody");
      ["Fecha", "Test", "Aciertos"].forEach(function (x) { var c = el("th", x); c.scope = "col"; tr.append(c); }); h.append(tr);
      hist.forEach(function (r) { var f = el("tr"); f.append(el("td", r.fecha.split("-").reverse().join("/")), el("td", titulo[r.forma]), el("td", suma(r) + " de 10")); tb.append(f); });
      t.append(h, tb); caja.append(t); nodos.push(caja);
      var ac = [boton(a ? "Hacer el test de seguimiento" : "Hacer el test inicial", "", function () { empezar(a ? "B" : "A"); }),
        boton("Ver el último resultado", "linea", function () { resultado(hist[hist.length - 1]); }),
        boton("Borrar mis datos", "linea", function () { hist = []; FPT.borrar("test"); inicio(); })];
      nodos.push(acciones(ac));
    }
    if (primera === true) zona.replaceChildren.apply(zona, nodos); else poner(nodos);
  }
  inicio(true);
})();
