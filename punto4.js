// 4. MENÚ DE OPCIONES - CAJERO AUTOMÁTICO.

// Mostramos el menú al usuario
let opcion = parseInt(prompt(
  "Menú de opciones:\n" +
  "1. Consultar saldo\n" +
  "2. Retirar dinero\n" +
  "3. Depositar dinero\n" +
  "4. Salir\n" +
  "Elige una opción (1-4):"
));

// Usamos switch para ejecutar la acción correspondiente
switch (opcion) {
  case 1:
    console.log("Has seleccionado: Consultar saldo");
    break;
  case 2:
    console.log("Has seleccionado: Retirar dinero");
    break;
  case 3:
    console.log("Has seleccionado: Depositar dinero");
    break;
  case 4:
    console.log("Saliendo del sistema...");
    break;
  default:
    console.log("Opción no válida. Por favor elige un número entre 1 y 4.");
    break;
}


// Pregunta de análisis: ¿Por qué es adecuado usar switch en este caso?
// Porque se están evaluando valores exactos (1, 2, 3 o 4).o
// switch es ideal para este tipo de menús, ya que hace el código más claro y organizado
// cuando hay varias opciones fijas.

// Pregunta de análisis: ¿Qué pasaría si el usuario ingresa un número que no está entre 1 y 4?
// Se ejecutaría el caso default del switch, mostrando el mensaje "Opción no válida".
// Esto permite manejar entradas incorrectas y evitar que el programa quede sin respuesta.