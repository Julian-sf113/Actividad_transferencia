// Solicita la cantidad de kilómetros recorridos
let kilometrosRecorridos = prompt("4. Consumo: Ingrese la cantidad de kilómetros recorridos:");

// Solicita el consumo por kilómetro (litros/km)
let consumoPorKm = prompt("4. Consumo: Ingrese el consumo promedio por kilómetro (litros/km):");

// Convierte las entradas a números
kilometrosRecorridos = parseFloat(kilometrosRecorridos);
consumoPorKm = parseFloat(consumoPorKm);

// Calcula los litros totales consumidos
let litrosTotales = kilometrosRecorridos * consumoPorKm;

// Muestra el resultado final usando alert()
alert(" Resultado 4. Consumo de Gasolina:\n" +
      "Kilómetros: " + kilometrosRecorridos + " km\n" +
      "Consumo por km: " + consumoPorKm + " L/km\n" +
      "Litros totales consumidos: " + litrosTotales+ " litros");