/*
Ejercicio8 - Números primos en rango
Colaboró: ChatGPT (IA)
Descripción:
Pide un número N y muestra todos los números primos entre 1 y N (inclusivo).
Modo de uso: ejecutar en navegador; usa prompt y muestra resultados en consola/alert.
*/
(function primosEnRango() {
  function esPrimo(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0) return false;
    const limite = Math.floor(Math.sqrt(n));
    for (let i = 3; i <= limite; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  let N;
  do {
    N = parseInt(prompt("Ejercicio 8 - Números primos\nIngrese un número entero positivo N:"), 10);
    if (isNaN(N) || N <= 0) alert("Ingrese un entero positivo válido.");
    else break;
  } while (true);

  const primos = [];
  for (let i = 2; i <= N; i++) {
    if (esPrimo(i)) primos.push(i);
  }

  const salida = `Primos entre 1 y ${N}: ${primos.join(", ") || "No hay primos"}`;
  alert(salida);
  console.log(salida);
})();
