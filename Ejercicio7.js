// Solicita el precio del producto
let precioOriginal = prompt("7. Descuento: Ingrese el precio original del producto:");

// Convierte la entrada a número
precioOriginal = parseFloat(precioOriginal);

// Calcula el precio final: 10% de descuento significa pagar el 90% (0.90)
let precioFinal = precioOriginal * 0.90;

// Muestra el resultado final usando alert()
alert("Resultado 7. Descuento (10%):\n" +
      "Precio original: $" + precioOriginal + "\n" +
      "Descuento: 10%\n" +
      "Precio Final a pagar: $" + precioFinal);