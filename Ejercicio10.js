/*
Ejercicio10 - Menú: área círculo / área rectángulo / salir
Colaboró: ChatGPT (IA)
Descripción:
Muestra un menú y repite hasta que el usuario elija salir.
Modo de uso: ejecutar en navegador; usa prompt y alert.
*/
(function menuAreas() {
  function areaCirculo() {
    let r = parseFloat(prompt("Área del círculo\nIngrese el radio:"));
    if (isNaN(r) || r < 0) { alert("Radio inválido."); return; }
    const area = Math.PI * r * r;
    alert(`Área del círculo (radio=${r}): ${area.toFixed(4)}`);
  }
  function areaRectangulo() {
    let base = parseFloat(prompt("Área del rectángulo\nIngrese la base:"));
    let altura = parseFloat(prompt("Ingrese la altura:"));
    if (isNaN(base) || isNaN(altura) || base < 0 || altura < 0) { alert("Dimensiones inválidas."); return; }
    const area = base * altura;
    alert(`Área del rectángulo (base=${base}, altura=${altura}): ${area.toFixed(4)}`);
  }

  let opcion;
  do {
    opcion = prompt("Ejercicio 10 - Menú\n1) Calcular área del círculo\n2) Calcular área del rectángulo\n3) Salir\nElija una opción (1-3):");
    if (opcion === null) break; // cancelar
    switch (opcion.trim()) {
      case "1":
        areaCirculo();
        break;
      case "2":
        areaRectangulo();
        break;
      case "3":
        alert("Saliendo del menú.");
        break;
      default:
        alert("Opción inválida. Intente de nuevo.");
    }
  } while (opcion !== "3");
})();
