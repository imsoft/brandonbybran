/**
 * Lo que se pierde por no resolver un problema y en cuánto se paga la solución.
 * @param {number} veces veces que pasa al mes
 * @param {number} valor pesos que se pierden cada vez
 * @param {number} [precio] precio de la solución
 */
export function costoDeNoTenerlo(veces, valor, precio = 0) {
  const limpio = (/** @type {number} */ n) => (Number.isFinite(n) && n > 0 ? n : 0);
  const mes = limpio(veces) * limpio(valor);
  const p = limpio(precio);
  return { mes, anio: mes * 12, meses: mes && p ? Math.ceil(p / mes) : null };
}
