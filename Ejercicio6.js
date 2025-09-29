// Solicita un número de minutos
let minutosTotales = prompt("6. Conversión: Ingrese la cantidad total de minutos:");

// Convierte la entrada a un número entero
minutosTotales = parseInt(minutosTotales);

// Calcula las horas: se usa para la parte entera
let horas =(minutosTotales / 60);

// Calcula los minutos restantes: se usa el operador módulo (%)
let minutosRestantes = minutosTotales % 60;

// Muestra el resultado final usando alert()
alert("Resultado 6. Conversión:\n" +
      "Minutos ingresados: " + minutosTotales + " minutos\n" +
      "Equivalen a: " + horas + " horas y " + minutosRestantes + " minutos");