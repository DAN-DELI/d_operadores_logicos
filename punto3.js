// 3. CLASIFICACIÓN DE NÚMEROS.

// Pedimos un número entero al usuario
let numero = parseInt(prompt("Ingresa un número entero:"));

// Verificamos si es positivo, negativo o cero
if (numero > 0) {
  console.log("Número positivo");
} else if (numero < 0) {
  console.log("Número negativo");
} else {
  console.log("Cero");
}

// Extensión: Verificar si el número es par o impar
// Usamos el operador % (módulo) para saber si tiene residuo al dividir entre 2
if (numero % 2 === 0) {
  console.log("El número es par");
} else {
  console.log("El número es impar");
}


// Extensión: ¿Cómo cambiaría la solución si quieres que, además, se verifique si el número es par o impar?
// Se añadiría una segunda estructura condicional que use el operador módulo (%)
// para determinar si el número es divisible entre 2 (par) o no (impar).
// Esto se hace después de clasificar el número como positivo, negativo o cero.
