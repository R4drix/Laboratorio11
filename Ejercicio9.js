/*
Ejercicio9 - Suma omitiendo múltiplos de 5
Colaboró: ChatGPT (IA)
Descripción:
Suma todos los números desde 1 hasta N, pero omite los múltiplos de 5.
Modo de uso: ejecutar en navegador; usa prompt y muestra resultado.
*/
(function sumaSinMultiplosDe5() {
  let N;
  do {
    N = parseInt(prompt("Ejercicio 9 - Suma omitiendo múltiplos de 5\nIngrese N (entero positivo):"), 10);
    if (isNaN(N) || N <= 0) alert("Ingrese un entero positivo válido.");
    else break;
  } while (true);

  let suma = 0;
  for (let i = 1; i <= N; i++) {
    if (i % 5 === 0) continue;
    suma += i;
  }

  const salida = `Suma de 1 a ${N} omitiendo múltiplos de 5: ${suma}`;
  alert(salida);
  console.log(salida);
})();
