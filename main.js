const prompt = require("prompt-sync")();
const moneda = prompt("Ingrese las tres siglas de una moneda (por ejemplo, EUR, BRL, ARS): ").toUpperCase();
const url = `https://api.exchangerate.fun/latest?base=USD`;
async function datos() {
  const res = await fetch(url);
  const data = await res.json();
  console.log(`El valor del USD en ${moneda} es: ${data.rates[moneda]}`);
}
datos();