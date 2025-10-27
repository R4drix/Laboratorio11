/*
Ejercicio7 - Cajero automático
Colaboró: ChatGPT (IA)
Descripción:
El usuario ingresa un monto a retirar. El programa indica la menor cantidad
de billetes de 100, 50, 20 y 10 que se entregan.
Validaciones: monto positivo y múltiplo de 10.
Modo de uso: ejecutar en navegador; se usa prompt para entrada y alert/console.log para salida.
*/
(function cajeroAutomatico() {
  let monto;
  do {
    monto = parseInt(prompt("Ejercicio 7 - Cajero automático\nIngrese el monto a retirar (múltiplo de 10):"), 10);
    if (isNaN(monto)) {
      alert("Por favor ingrese un número válido.");
      continue;
    }
    if (monto <= 0) {
      alert("El monto debe ser mayor que 0.");
      continue;
    }
    if (monto % 10 !== 0) {
      alert("El monto debe ser múltiplo de 10.");
      continue;
    }
    break;
  } while (true);

  const billetes = [100, 50, 20, 10];
  const resultado = {};
  let restante = monto;
  for (const b of billetes) {
    resultado[b] = Math.floor(restante / b);
    restante = restante % b;
  }

  const salida = `Monto: ${monto}\nBilletes entregados:\n100: ${resultado[100]}\n50: ${resultado[50]}\n20: ${resultado[20]}\n10: ${resultado[10]}`;
  alert(salida);
  console.log(salida);
})();
