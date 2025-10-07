// 1. ACCESO A UN SISTEMA.

// Pedimos el nombre de usuario
let usuario = prompt("Ingresa tu nombre de usuario:");

// Pedimos la contraseña
let contrasena = prompt("Ingresa tu contraseña:");

// Verificamos que ambas condiciones se cumplan:
if (usuario === "admin" && contrasena === "1234") {
  // Si ambas condiciones son verdaderas
  console.log("Acceso concedido");
} else {
  // Si alguna de las dos no se cumple
  console.log("Acceso denegado");
}



// ¿Qué operador lógico usarías para verificar que se cumplan ambas condiciones?
// Usaría el operador lógico AND (&&), porque permite verificar que ambas condiciones sean verdaderas al mismo tiempo.