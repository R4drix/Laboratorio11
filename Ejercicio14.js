/*
Ejercicio14 - Carrito con presupuesto límite
Colaboró: ChatGPT (IA)
Descripción:
Solicita presupuesto. Usuario agrega productos por precio. No se permite pasar del presupuesto:
si un producto haría que el total supere el presupuesto, no se considera ese último producto.
Modo de uso: ejecutar en navegador.
*/
(function carritoConPresupuesto() {
  let presupuesto;
  do {
    presupuesto = parseFloat(prompt("Ejercicio 14 - Presupuesto\nIngrese su presupuesto (positivo):"));
    if (isNaN(presupuesto) || presupuesto <= 0) alert("Presupuesto inválido.");
    else break;
  } while (true);

  const precios = [];
  while (true) {
    const entrada = prompt(`Presupuesto disponible: ${presupuesto.toFixed(2)}\nIngrese precio del producto (o cancelar/vacío para terminar):`);
    if (entrada === null || entrada.trim() === "") break;
    const p = parseFloat(entrada);
    if (isNaN(p) || p < 0) { alert("Precio inválido."); continue; }
    const sumaActual = precios.reduce((a,b) => a+b, 0);
    if (sumaActual + p > presupuesto) {
      alert("No puede agregar este producto: excede el presupuesto. No se considera el último producto.");
      continue;
    }
    precios.push(p);
  }

  const total = precios.reduce((a,b) => a+b, 0);
  alert(`Productos agregados: ${precios.length}\nTotal gastado: ${total.toFixed(2)}\nPresupuesto restante: ${(presupuesto - total).toFixed(2)}`);
  console.log(`Precios: ${precios.join(", ")}\nTotal: ${total}`);
})();
