/*
Ejercicio12 - Menú con múltiples opciones (estadísticas, conteos, tabla, etc.)
Colaboró: ChatGPT (IA)
Descripción:
- Calcular estadísticas de N notas (promedio, max, min, pares/impares, cuantos encima del promedio)
- Contar pares e impares en un rango
- Generar tabla de multiplicar
- Salir
Modo de uso: ejecutar en navegador.
*/
(function menuComplejo() {
  function ingresarNotas() {
    let n;
    do {
      n = parseInt(prompt("Ingrese la cantidad de notas (entero positivo):"), 10);
      if (isNaN(n) || n <= 0) alert("Cantidad inválida.");
      else break;
    } while (true);
    const notas = [];
    for (let i = 0; i < n; i++) {
      let val;
      do {
        val = parseFloat(prompt(`Ingrese nota ${i+1} (0-20):`));
        if (isNaN(val) || val < 0 || val > 20) alert("Nota inválida (debe estar entre 0 y 20).");
        else break;
      } while (true);
      notas.push(val);
    }
    return notas;
  }

  function estadisticasNotas() {
    const notas = ingresarNotas();
    const suma = notas.reduce((a,b) => a+b, 0);
    const promedio = suma / notas.length;
    const max = Math.max(...notas);
    const min = Math.min(...notas);
    let pares = 0;
    let impares = 0;
    for (const v of notas) {
      if (Math.floor(v) % 2 === 0) pares++; else impares++;
    }
    const encima = notas.filter(x => x > promedio).length;
    alert(`Estadísticas:\nPromedio: ${promedio.toFixed(2)}\nMáx: ${max}\nMín: ${min}\nPares (entero): ${pares}\nImpares (entero): ${impares}\nSobre el promedio: ${encima}`);
  }

  function contarParesImparesEnRango() {
    let a = parseInt(prompt("Ingrese el inicio del rango (entero):"), 10);
    let b = parseInt(prompt("Ingrese el fin del rango (entero):"), 10);
    if (isNaN(a) || isNaN(b)) { alert("Rangos inválidos."); return; }
    if (a > b) [a,b] = [b,a];
    let pares = 0, impares = 0;
    for (let i = a; i <= b; i++) {
      if (i % 2 === 0) pares++; else impares++;
    }
    alert(`Rango ${a}..${b}\nPares: ${pares}\nImpares: ${impares}`);
  }

  function generarTabla() {
    let num = parseInt(prompt("Ingrese el número para generar su tabla (1..n):"), 10);
    if (isNaN(num)) { alert("Número inválido."); return; }
    let hasta = parseInt(prompt("¿Hasta qué multiplicador? (ej: 12):"), 10);
    if (isNaN(hasta) || hasta <= 0) { alert("Multiplicador inválido."); return; }
    let texto = `Tabla del ${num} hasta ${hasta}:\n`;
    for (let i = 1; i <= hasta; i++) texto += `${num} x ${i} = ${num*i}\n`;
    alert(texto);
    console.log(texto);
  }

  let opcion;
  do {
    opcion = prompt("Ejercicio 12 - Menú\n1) Calcular estadísticas de N notas\n2) Contar pares e impares en un rango\n3) Generar una tabla de multiplicar\n4) Salir\nElija una opción (1-4):");
    if (opcion === null) break;
    switch (opcion.trim()) {
      case "1": estadisticasNotas(); break;
      case "2": contarParesImparesEnRango(); break;
      case "3": generarTabla(); break;
      case "4": alert("Saliendo."); break;
      default: alert("Opción inválida.");
    }
  } while (opcion !== "4");
})();
