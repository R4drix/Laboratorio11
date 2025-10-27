/*
Ejercicio11 - Verificación de número Armstrong
Colaboró: ChatGPT (IA)
Descripción:
Verifica si un número es Armstrong (n dígitos, suma de dígitos^n igual al número).
Modo de uso: ejecutar en navegador.
*/
(function armstrong() {
  let num;
  do {
    num = prompt("Ejercicio 11 - Número Armstrong\nIngrese un número entero no negativo:");
    if (num === null) return;
    if (!/^-?\d+$/.test(num)) { alert("Ingrese un entero válido."); continue; }
    num = parseInt(num, 10);
    if (num < 0) { alert("Ingrese un entero no negativo."); continue; }
    break;
  } while (true);

  const str = String(num);
  const n = str.length;
  let suma = 0;
  for (const ch of str) {
    suma += Math.pow(parseInt(ch, 10), n);
  }

  const esArmstrong = suma === num;
  const salida = `${num} ${esArmstrong ? "es" : "no es"} un número Armstrong (suma=${suma}).`;
  alert(salida);
  console.log(salida);
})();
