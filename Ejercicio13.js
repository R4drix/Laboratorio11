/*
Ejercicio13 - Carrito de compras simple
Colaboró: ChatGPT (IA)
Descripción:
El usuario puede agregar productos indicando sólo su precio, hasta que decida no continuar.
Al terminar, muestra subtotal, aplica descuentos:
- total > 100 => 10% de descuento
- 50 <= total <= 100 => 5% de descuento (se muestra "gana un cupón de 5%")
- total < 50 => no aplica descuento
Modo de uso: ejecutar en navegador.
*/
(function carritoCompras() {
  const precios = [];
  while (true) {
    const entrada = prompt("Ejercicio 13 - Carrito\nIngrese el precio del producto (o deje vacío/cancele para terminar):");
    if (entrada === null || entrada.trim() === "") break;
    const p = parseFloat(entrada);
    if (isNaN(p) || p < 0) { alert("Precio inválido."); continue; }
    precios.push(p);
  }
  const subtotal = precios.reduce((a,b) => a+b, 0);
  let mensaje = `Total parcial: ${subtotal.toFixed(2)}\n`;
  let descuento = 0;
  if (subtotal > 100) {
    descuento = 0.10;
    mensaje += "Tiene un descuento del 10%\n";
  } else if (subtotal >= 50) {
    descuento = 0.05;
    mensaje += "Gana un cupón de 5%\n";
  } else {
    mensaje += "No aplica descuento\n";
  }
  const totalFinal = subtotal * (1 - descuento);
  mensaje += `Total final a pagar: ${totalFinal.toFixed(2)}`;
  alert(mensaje);
  console.log(mensaje);
})();
