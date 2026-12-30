/* Cálculos financieros. Sin dependencias: se pueden probar por separado con Node. */
(function (raiz) {
  "use strict";
  // Poder de compra de una cantidad guardada sin remunerar, y coste futuro de lo que hoy vale esa cantidad.
  function inflacion(cantidad, tasa, anios) {
    var filas = [];
    for (var a = 0; a <= anios; a++) {
      var f = Math.pow(1 + tasa / 100, a);
      filas.push({ anio: a, poder: cantidad / f, coste: cantidad * f });
    }
    return filas;
  }

  // Ahorro remunerado: TAE convertida a tipo mensual, abono mensual y retención sobre cada abono.
  // La aportación se hace a final de mes.
  function ahorro(inicial, mensual, tae, anios, inflacionAnual, retencion) {
    var i = Math.pow(1 + tae / 100, 1 / 12) - 1;
    var saldo = inicial, aportado = inicial, brutos = 0, retenido = 0, aportadoReal = inicial;
    var filas = [{ anio: 0, saldo: saldo, aportado: aportado, brutos: 0, retenido: 0, real: saldo, aportadoReal: inicial }];
    for (var m = 1; m <= anios * 12; m++) {
      var interes = saldo * i, ret = interes * retencion / 100;
      brutos += interes; retenido += ret;
      saldo += interes - ret + mensual; aportado += mensual;
      aportadoReal += mensual / Math.pow(1 + inflacionAnual / 100, m / 12); // cada aportación, a precios de hoy
      if (m % 12 === 0) filas.push({
        anio: m / 12, saldo: saldo, aportado: aportado, brutos: brutos, retenido: retenido,
        aportadoReal: aportadoReal,
        real: saldo / Math.pow(1 + inflacionAnual / 100, m / 12)
      });
    }
    return filas;
  }

  // Interés compuesto frente a simple. 'veces' = capitalizaciones al año (1, 4 o 12).
  function compuesto(inicial, mensual, tasa, anios, veces) {
    var r = tasa / 1200, cada = 12 / veces;
    var saldo = inicial, pendiente = 0, aportado = inicial, simple = 0;
    var filas = [{ anio: 0, compuesto: inicial, simple: inicial, aportado: inicial }];
    for (var m = 1; m <= anios * 12; m++) {
      pendiente += saldo * r; simple += aportado * r;
      saldo += mensual; aportado += mensual;
      if (m % cada === 0) { saldo += pendiente; pendiente = 0; }
      if (m % 12 === 0) filas.push({ anio: m / 12, compuesto: saldo, simple: aportado + simple, aportado: aportado });
    }
    return filas;
  }

  function aniosParaDoblar(tasa, veces) {
    return tasa > 0 ? Math.log(2) / (veces * Math.log(1 + tasa / 100 / veces)) : Infinity;
  }

  var api = { inflacion: inflacion, ahorro: ahorro, compuesto: compuesto, aniosParaDoblar: aniosParaDoblar };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else raiz.Finanzas = api;
})(this);
