// Ejemplos que se pueden cargar en la interfaz y también se usan en las pruebas.
export const EXAMPLES = {
  // Prueba console.log con texto, variables y varios argumentos.
  impresiones: `// Impresiones: cadenas, variables y expresiones
let mensaje = "Hola Mundo desde PHP";
let anio = 2026;
console.log("Bienvenido al transpilador");
console.log(mensaje);
console.log("Año actual:", anio);`,

  // Incluye variables sin valor y varios tipos básicos.
  variables: `// Variables: indefinidas, declaradas y tipos de datos
let sinDefinir;
let nombre = "Carlos";
const edad = 22;
let promedio = 9.5;
let activo = true;
let nulo = null;
console.log(nombre, edad, promedio, activo);`,

  // Muestra funciones normales, parámetros, return y una arrow function.
  funciones: `// Funciones: sencillas, con argumentos, retornos y mixtas
function saludar() {
  console.log("¡Hola desde una función sencilla!");
}

function sumar(a, b) {
  return a + b;
}

const multiplicar = (x, y) => x * y;

saludar();
let total = sumar(10, 15);
let producto = multiplicar(4, 5);
console.log("Suma:", total, "Producto:", producto);`,

  // Prueba if/else y switch/case.
  control: `// Estructuras de control: if / else if / else y switch
let calificacion = 85;

if (calificacion >= 90) {
  console.log("Excelente");
} else if (calificacion >= 70) {
  console.log("Aprobado");
} else {
  console.log("Reprobado");
}

let dia = 2;
switch (dia) {
  case 1:
    console.log("Lunes");
    break;
  case 2:
    console.log("Martes");
    break;
  default:
    console.log("Otro día");
    break;
}`,

  // Prueba los ciclos for y while.
  ciclos: `// Ciclos de repetición: for y while
for (let i = 1; i <= 5; i++) {
  console.log("Iteración for: " + i);
}

let contador = 3;
while (contador > 0) {
  console.log("Cuenta regresiva: " + contador);
  contador--;
}`,

  // Prueba arreglos, objetos, propiedades y métodos comunes.
  estructuras: `// Estructuras de datos: Array y Object
let frutas = ["Manzana", "Pera", "Uva"];
frutas.push("Mango");
console.log("Total de frutas: " + frutas.length);
console.log("Primera fruta: " + frutas[0]);

let persona = { nombre: "Ana", edad: 25, rol: "Estudiante" };
console.log("Nombre: " + persona.nombre);
console.log("Edad: " + persona.edad);`,

  // Prueba concatenación con + y con template literals.
  concatenacion: `// Concatenación de cadenas, variables y template literals
let nombre = "Laura";
let lenguaje = "PHP";
let saludo = "Hola " + nombre + ", bienvenido a " + lenguaje + "!";
let detalle = \`El usuario \${nombre} está usando \${lenguaje}\`;
console.log(saludo);
console.log(detalle);`,

  // Prueba try/catch, throw y el mensaje de un error.
  errores: `// Control de errores: try, catch y throw
function dividir(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero");
  }
  return a / b;
}

try {
  let resultado = dividir(10, 0);
  console.log("Resultado: " + resultado);
} catch (error) {
  console.log("Error capturado: " + error.message);
}`,
};
