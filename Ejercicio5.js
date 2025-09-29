// Solicita la distancia del recorrido (km)
let distancia = prompt("5. Tiempo: Ingrese la distancia total del recorrido (en km):");

// Solicita la velocidad promedio (km/h)
let velocidadPromedio = prompt("5. Tiempo: Ingrese la velocidad promedio esperada (en km/h):");

// Convierte las entradas a números
distancia = parseFloat(distancia);
velocidadPromedio = parseFloat(velocidadPromedio);

// Calcula el tiempo estimado del viaje en horas: Tiempo = Distancia / Velocidad
let tiempoEnHoras = distancia / velocidadPromedio;

// Muestra el resultado final usando alert()
alert("Resultado 5. Tiempo de Viaje:\n" +
      "Distancia: " + distancia + " km\n" +
      "Velocidad: " + velocidadPromedio + " km/h\n" +
      "Tiempo estimado del viaje: " + tiempoEnHoras+ " horas");