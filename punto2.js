// 2. CALCULAR PRECIO DE ENTRADAS AL CINE.

// Pedimos la edad del cliente
let edad = parseInt(prompt("Ingresa tu edad:"));

// Preguntamos si es estudiante
let esEstudiante = prompt("¿Eres estudiante? (sí/no):").toLowerCase();

// Definimos la variable para el precio
let precio = 0;

// Determinamos el precio base según la edad
if (edad < 12) {
  precio = 5000;
} else if (edad >= 12 && edad <= 18) {
  precio = 8000;
} else {
  precio = 10000;
}

// Si es estudiante, aplicamos un 20% de descuento
if (esEstudiante === "sí" || esEstudiante === "si") {
  precio = precio * 0.8;
}

// Mostramos el precio final
console.log("El precio de tu entrada es: " + precio);
 

// Pregunta de análisis: ¿Qué estructura condicional usarías para resolver este caso: if-else if-else o switch? ¿Por qué?
// Usaría if - else if - else, porque las condiciones implican rangos de edad y evaluaciones lógicas,
// algo que se maneja mejor con if/else que con switch, ya que switch funciona mejor con valores exactos.
