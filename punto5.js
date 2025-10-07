// 5. SISTEMA DE CALIFICACIONES CON CONDICIONES LÓGICAS.

// Pedimos la nota final del estudiante
let nota = parseFloat(prompt("Ingresa la nota final del estudiante:"));

// Pedimos la asistencia en porcentaje
let asistencia = parseFloat(prompt("Ingresa el porcentaje de asistencia del estudiante:"));

// Verificamos ambas condiciones:
if (nota >= 60 && asistencia >= 80) {
  console.log("Aprobado");
} else {
  console.log("Reprobado");
}


// Pregunta de análisis: ¿Qué operador lógico garantiza que ambas condiciones se evalúen al mismo tiempo?
// El operador lógico AND (&&), porque permite que las dos condiciones se verifiquen simultáneamente
// y solo devuelve verdadero si ambas se cumplen.
