document
  .getElementById("btnCalcular")
  .addEventListener("click", calcularSPL);
function calcularSPL() {
  const valorIngresado =
    document.getElementById("presion").value;
  const resultado =
    document.getElementById("resultado");
  if (valorIngresado.trim() === "") {
    resultado.innerHTML =
      "Debe ingresar un valor.";
    return;
  }
  const presion = Number(valorIngresado);

  if (isNaN(presion)) {
    resultado.innerHTML =
      "El dato ingresado no es un número válido.";
    return;
  }
  const P0 = 0.00002;
  const PMAX = 20;

  if (presion < P0 || presion > PMAX) {
    resultado.innerHTML =
      `La presión debe estar entre ${P0} y ${PMAX} Pa.`;
    return;
  }
  const spl = 20 * Math.log10(presion / P0);
  resultado.innerHTML = `
    <strong>Resultado:</strong><br>
    Presión sonora: ${presion} Pa<br>
    Nivel de presión sonora (SPL): ${spl.toFixed(2)} dB
  `;
}