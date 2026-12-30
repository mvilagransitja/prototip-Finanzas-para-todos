/* Demostración de asistente. NO hay un modelo de IA conectado: las respuestas están escritas
   de antemano y se eligen por palabras clave. Nada de lo que se escribe sale del navegador. */
(function () {
  "use strict";
  var WEB = "https://www.finanzasparatodos.es/";
  // k: palabras clave (sin tildes), r: párrafos, f: fuente o ampliación [texto, url], i: enlace interno [texto, url]
  var TEMAS = {
    recomendacion: { k: ["en que invierto", "donde invierto", "que compro", "que acciones", "que fondo", "me recomiendas", "mejor banco", "que banco", "deberia invertir", "deberia comprar"], peso: 3,
      r: ["No puedo recomendarte productos ni entidades concretas: dependería de tu situación, y eso le corresponde a un profesional autorizado.", "Sí puedo ayudarte a prepararlo. Antes de invertir, define para qué es el dinero, cuándo lo necesitarás y cuánto podrías perder sin problemas."], f: ["Cómo invertir tu dinero", WEB + "c-mo-invertir-tu-dinero"] },
    fraude: { k: ["fraude", "estafa", "timo", "phishing", "sms", "enlace", "han robado", "enganado", "sospechos", "chiringuito", "whatsapp"], peso: 2,
      r: ["Tres señales de alerta: te prometen mucha rentabilidad sin riesgo, te meten prisa o no puedes identificar a la empresa.", "No pulses enlaces ni des claves. Si ya las has dado, llama ahora a tu banco por su número oficial para bloquear la operación y denuncia ante la policía.", "En el 017, el teléfono gratuito de INCIBE, resuelven dudas de ciberseguridad."], f: ["Contenidos sobre fraude", WEB + "search?search=fraude"] },
    deudas: { k: ["deuda", "no puedo pagar", "no llego", "impago", "revolving", "tarjeta de credito", "embargo", "debo"], peso: 2,
      r: ["Haz una lista con cada deuda: cuánto debes, qué TAE tiene y qué cuota pagas. Suele salir a cuenta adelantar primero la que tiene la TAE más alta.", "Si ves que no podrás pagar una cuota, habla con tu entidad antes de que venza. Evita pedir un préstamo nuevo para tapar otro sin comparar el coste total."], f: ["Cómo gestionar tus deudas", WEB + "c-mo-gestionar-mis-deudas"] },
    presupuesto: { k: ["presupuesto", "gastos", "organizar", "organizo", "controlar", "llegar a fin de mes"],
      r: ["Apunta durante un mes lo que ingresas y lo que gastas. Separa los gastos en fijos (alquiler, luz), necesarios que varían (comida, transporte) y prescindibles.", "Resta los gastos a los ingresos. Si sobra, aparta el ahorro a principio de mes. Si falta, empieza a recortar por los prescindibles."], f: ["Herramienta oficial «Mi presupuesto»", WEB + "herramientas/mipresupuesto"] },
    emergencia: { k: ["emergencia", "imprevisto", "colchon", "cuanto ahorrar", "cuanto deberia ahorrar", "empezar a ahorrar", "como ahorro", "ahorrar"],
      r: ["Empieza por un fondo para imprevistos. Una referencia habitual es reunir entre tres y seis meses de gastos, en una cuenta de la que puedas sacar el dinero enseguida.", "Si te parece mucho, márcate primero un mes. Una transferencia automática el día que cobras ayuda a mantenerlo."], i: ["Simular mi ahorro", "simuladores.html#ahorro"] },
    inflacion: { k: ["inflacion", "ipc", "suben los precios", "subida de precios", "poder adquisitivo", "poder de compra", "precios"],
      r: ["La inflación es la subida general de los precios. Si tu dinero no crece al mismo ritmo, cada año compras menos con él.", "En noviembre de 2026 el IPC de España fue del 4,0 % anual, según el INE."], i: ["Ver cómo afecta a mi dinero", "simuladores.html#inflacion"], f: ["Nota de prensa del INE", "https://ine.es/dyngs/Prensa/IPC1126.htm"] },
    compuesto: { k: ["interes compuesto", "interes simple", "intereses sobre intereses", "compuesto"], peso: 2,
      r: ["En el interés compuesto, los intereses que ganas se suman a tu dinero y también generan intereses. Por eso el tiempo pesa tanto como la cantidad.", "Funciona igual en tu contra: una deuda que no pagas también crece así. Si me escribes una cantidad, un tipo y un plazo, hago la cuenta. Por ejemplo: 1.000 € al 3 % durante 10 años."], i: ["Abrir el simulador", "simuladores.html#compuesto"] },
    tae: { k: ["tae", "tin", "comparar prestamos", "tipo de interes nominal"], palabra: true, peso: 2,
      r: ["El TIN es solo el interés. La TAE añade comisiones, otros gastos y la frecuencia de los pagos.", "Para comparar dos préstamos con el mismo importe y plazo, mira la TAE."], f: ["Glosario oficial", WEB + "glosario"] },
    remunerada: { k: ["cuenta remunerada", "ahorro remunerado", "deposito", "plazo fijo", "remunerad"], peso: 2,
      r: ["Una cuenta remunerada te paga intereses y puedes sacar el dinero cuando quieras. Un depósito a plazo te pide dejarlo un tiempo y puede penalizarte si lo cancelas antes.", "Compara la TAE, cuánto dura la oferta, el importe máximo que remunera y las condiciones. En octubre de 2026 los nuevos depósitos a plazo de hogares pagaban de media un 2,35 %."], i: ["Simular ahorro remunerado", "simuladores.html#ahorro"], f: ["Dato del Banco de España, publicado por Finantres", "https://finantresnoticias.com/depositos/interes-medio-depositos-espana-235-por-ciento/"] },
    fgd: { k: ["fondo de garantia", "quiebra", "fgd", "esta seguro mi dinero", "100000", "100.000"], peso: 2,
      r: ["El Fondo de Garantía de Depósitos cubre en general hasta 100.000 € por titular y entidad si el banco no puede devolverlos.", "Cubre el dinero de cuentas y depósitos. No cubre las pérdidas de una inversión."], f: ["Cuánto cubre el FGD (Banco de España)", "https://clientebancario.bde.es/pcb/es/blog/cuanto-cubre-el-fgd-.html"] },
    riesgo: { k: ["riesgo", "diversific", "invertir", "inversion", "acciones", "bolsa", "fondos"],
      r: ["Riesgo y rentabilidad van juntos: si algo puede dar más, también puede perder más.", "Diversificar es repartir el dinero entre muchas empresas, sectores y países, para que un mal resultado no te arrastre. No elimina el riesgo, lo reduce.", "Si vas a necesitar el dinero pronto, invertirlo es más arriesgado, porque puede que no haya tiempo de recuperarse de una caída."], f: ["Cómo invertir tu dinero", WEB + "c-mo-invertir-tu-dinero"] },
    cripto: { k: ["cripto", "bitcoin", "ethereum"], peso: 3,
      r: ["Las criptomonedas cambian mucho de precio y puedes perder todo lo que pongas. El Fondo de Garantía de Depósitos no las cubre.", "Antes de usar una plataforma, comprueba que está autorizada."], f: ["Cómo comprobar un proveedor de criptos", WEB + "tu-proveedor-de-criptos-esta-autorizado-como-comprobarlo-y-que-hacer-si-no-lo-esta"] },
    hipoteca: { k: ["hipoteca", "comprar casa", "comprar un piso", "comprar piso", "vivienda", "alquilar", "alquiler"], peso: 2,
      r: ["Suma todas tus cuotas al mes. Una referencia habitual es que no pasen del 35 % de tus ingresos netos.", "Cuenta también la entrada y los gastos de compra. Compara varias ofertas por la TAE y mira qué pasaría con la cuota si suben los tipos."], f: ["Herramienta oficial «Alquilar o comprar»", WEB + "herramientas/comprar-o-alquilar"] },
    jubilacion: { k: ["jubil", "pension", "retiro"], peso: 2,
      r: ["Haz tres cuentas: cuánto cobrarás de pensión, cuánto gastarás y qué diferencia hay. Esa diferencia es lo que conviene ahorrar.", "Cuanto antes empieces, menos tienes que apartar cada mes, por el efecto del interés compuesto."], i: ["Itinerario para preparar la jubilación", "itinerarios.html#antes-jubilacion"], f: ["Cómo preparar tu jubilación", WEB + "como-preparar-mi-jubilacion"] },
    basica: { k: ["cuenta basica", "sin comisiones", "comision", "pocos recursos", "vulnerable"], peso: 2,
      r: ["Existe la cuenta de pago básica: los bancos deben ofrecerla a quien reside legalmente en la Unión Europea, con una comisión limitada.", "Si estás en situación de vulnerabilidad, puede ser gratuita. Pídela en tu entidad y pregunta qué documentos necesitas."], f: ["Portal del Cliente Bancario", "https://clientebancario.bde.es/"] },
    autonomo: { k: ["autonom", "empresa", "negocio", "pyme", "emprend", "factura"], peso: 1,
      r: ["Separa desde el principio tu dinero y el del negocio con cuentas distintas.", "Vigila la caja: puedes vender mucho y quedarte sin dinero si cobras tarde. Aparta de cada factura la parte de impuestos, porque ese dinero no es tuyo."], i: ["Itinerario para autónomos y pymes", "itinerarios.html#negocio"] },
    saludo: { k: ["hola", "buenos dias", "buenas", "que puedes hacer", "ayuda"], palabra: true, peso: .5,
      r: ["Hola. Puedo explicarte conceptos básicos de ahorro, deudas, inflación, inversión, vivienda, jubilación y fraude, y hacer cuentas de interés compuesto."] }
  };

  function limpiar(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function numero(t) { // "1.000,50" -> 1000.5 ; "3.5" -> 3.5
    if (t.indexOf(",") > -1) return parseFloat(t.replace(/\./g, "").replace(",", "."));
    return parseFloat(/^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, "") : t);
  }

  function responder(texto) {
    var t = limpiar(texto);
    if (/\b[a-z]{2}\d{2}[\s-]?(\d{4}[\s-]?){4,5}\d{0,4}\b/.test(t) || /\b(\d{4}[\s-]?){3}\d{4}\b/.test(t) || /\b\d{8}[\s-]?[a-z]\b/.test(t))
      return { r: ["Parece que has escrito un dato personal, como un IBAN, una tarjeta o un DNI. No lo compartas en ningún chat. Aquí no se ha enviado ni guardado.", "Hazme la pregunta sin ese dato."], sensible: true };

    var c = t.match(/(\d[\d.,]*)\s*(?:€|euros?)/), i = t.match(/(\d+(?:[.,]\d+)?)\s*(?:%|por ciento)/), a = t.match(/(\d+)\s*anos?/);
    if (c && i && a) {
      var cap = numero(c[1].replace(/[.,]$/, "")), tasa = numero(i[1]), n = +a[1];
      if (cap > 0 && cap <= 1e7 && tasa <= 50 && n > 0 && n <= 60) {
        var f = cap * Math.pow(1 + tasa / 100, n), s = cap * (1 + tasa / 100 * n);
        return { r: [FPT.euros(cap) + " al " + FPT.num(tasa) + " % anual durante " + FPT.anios(n) + " se convierten en " + FPT.euros(f, 2) + " con interés compuesto anual.", "Con interés simple serían " + FPT.euros(s, 2) + ". La diferencia son " + FPT.euros(f - s, 2) + ". No he contado impuestos ni inflación."], i: ["Probar otros números", "simuladores.html#compuesto"] };
      }
    }
    var mejor = null, max = 0;
    Object.keys(TEMAS).forEach(function (id) {
      var T = TEMAS[id], p = T.k.filter(function (k) {
        return T.palabra ? new RegExp("(^|[^a-z])" + k + "([^a-z]|$)").test(t) : t.indexOf(k) > -1;
      }).length * (T.peso || 1);
      if (p > max) { max = p; mejor = T; }
    });
    return mejor || { r: ["No tengo una respuesta preparada para eso, y prefiero decírtelo antes que inventarla.", "Prueba con ahorro, deudas, inflación, inversión, vivienda, jubilación o fraude."], f: ["Buscar en la web oficial", WEB + "search"] };
  }

  if (typeof document === "undefined") { module.exports = responder; return; }
  var caja = document.getElementById("mensajes"), campo = document.getElementById("consulta"), el = FPT.el;
  function enlace(par, prefijo) {
    var p = el("p", prefijo, prefijo ? "fuente" : ""), a = el("a", par[0]); a.href = par[1];
    if (/^https/.test(par[1])) a.rel = "noopener"; p.append(a); return p;
  }
  function anadir(nodo) { caja.append(nodo); caja.scrollTop = nodo.offsetTop - caja.offsetTop - 60; }
  function preguntar(texto) {
    var r = responder(texto), yo = el("div", null, "msj yo"), bot = el("div", null, "msj bot");
    yo.append(el("span", "Tú: ", "oculto"), el("p", r.sensible ? "[Dato personal oculto]" : texto));
    bot.append(el("span", "Asistente: ", "oculto"));
    r.r.forEach(function (p) { bot.append(el("p", p)); });
    if (r.i) bot.append(enlace(r.i)); if (r.f) bot.append(enlace(r.f, "Para ampliar: "));
    anadir(yo); anadir(bot);
  }
  document.getElementById("form-chat").addEventListener("submit", function (e) {
    e.preventDefault(); var t = campo.value.trim(); if (!t) return; campo.value = ""; preguntar(t); campo.focus();
  });
  document.querySelectorAll("#sugerencias button").forEach(function (b) { b.addEventListener("click", function () { preguntar(b.textContent); }); });
  var inicial = { riesgo: "¿Qué es el riesgo y cómo se diversifica?", presupuesto: "¿Cómo hago un presupuesto?", fraude: "¿Cómo detecto un fraude?", deudas: "¿Cómo ordeno mis deudas?", hipoteca: "¿Cuánta hipoteca me puedo permitir?", basica: "¿Qué es la cuenta básica?" }[new URLSearchParams(location.search).get("p")];
  if (inicial) preguntar(inicial);
})();
