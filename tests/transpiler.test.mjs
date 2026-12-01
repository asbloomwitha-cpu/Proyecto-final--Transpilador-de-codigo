import assert from 'node:assert/strict';
import { validateJavaScript } from '../src/transpiler/validator.js';
import { transpileJsToPhp } from '../src/transpiler/transpiler.js';
import { EXAMPLES } from '../src/transpiler/examples.js';

// Cuenta las pruebas que terminan sin errores.
let passed = 0;

// Ejecuta una prueba y muestra el resultado sin detener las siguientes.
function test(name, fn) {
  try {
    fn();
    console.log(`✅ PASS: ${name}`);
    passed += 1;
  } catch (err) {
    console.error(`❌ FAIL: ${name}`);
    console.error(err.message);
    process.exitCode = 1;
  }
}

// La validación debe rechazar entradas vacías y código con errores de sintaxis.
test('Validación: rechaza código vacío', () => {
  const res = validateJavaScript('   ');
  assert.equal(res.valid, false);
});

test('Validación: rechaza llaves desbalanceadas', () => {
  const res = validateJavaScript('if (true) { console.log("hola");');
  assert.equal(res.valid, false);
});

test('Validación: rechaza sintaxis inválida', () => {
  const res = validateJavaScript('let = ;');
  assert.equal(res.valid, false);
});

// Las impresiones deben convertirse a echo y conservar texto y variables.
test('Impresiones: cadenas, variables y argumentos múltiples', () => {
  const out = transpileJsToPhp(EXAMPLES.impresiones);
  assert.match(out, /<\?php/);
  assert.match(out, /echo "Bienvenido al transpilador" \. "\\n";/);
  assert.match(out, /echo \$mensaje \. "\\n";/);
  assert.match(out, /echo "Año actual:" \. " " \. \$anio \. "\\n";/);
});

// Comprueba declaraciones, valores y variables sin inicializar.
test('Variables: indefinidas, declaradas y tipos de datos', () => {
  const out = transpileJsToPhp(EXAMPLES.variables);
  assert.match(out, /\$sinDefinir = null;/);
  assert.match(out, /\$nombre = "Carlos";/);
  assert.match(out, /\$edad = 22;/);
  assert.match(out, /\$promedio = 9\.5;/);
  assert.match(out, /\$activo = true;/);
  assert.match(out, /\$nulo = null;/);
});

// Comprueba funciones normales, parámetros, retornos y arrow functions.
test('Funciones: sencillas, argumentos, retornos y arrow functions', () => {
  const out = transpileJsToPhp(EXAMPLES.funciones);
  assert.match(out, /function saludar\(\)/);
  assert.match(out, /function sumar\(\$a, \$b\)/);
  assert.match(out, /return \$a \+ \$b;/);
  assert.match(out, /function multiplicar\(\$x, \$y\)/);
  assert.match(out, /\$total = sumar\(10, 15\);/);
});

// Las condiciones y selecciones conservan su estructura en la salida.
test('Estructuras de control: if / else if / else y switch', () => {
  const out = transpileJsToPhp(EXAMPLES.control);
  assert.match(out, /if \(\$calificacion >= 90\)/);
  assert.match(out, /else if \(\$calificacion >= 70\)/);
  assert.match(out, /switch \(\$dia\)/);
  assert.match(out, /case 1:/);
  assert.match(out, /default:/);
});

// Comprueba que for, while y los cambios de variable se traduzcan.
test('Ciclos de repetición: for y while', () => {
  const out = transpileJsToPhp(EXAMPLES.ciclos);
  assert.match(out, /for \(\$i = 1; \$i <= 5; \$i\+\+\)/);
  assert.match(out, /while \(\$contador > 0\)/);
  assert.match(out, /\$contador--;/);
});

// Comprueba arreglos, objetos, acceso a propiedades y métodos sencillos.
test('Estructuras de datos: Array y Object', () => {
  const out = transpileJsToPhp(EXAMPLES.estructuras);
  assert.match(out, /\$frutas = \["Manzana", "Pera", "Uva"\];/);
  assert.match(out, /array_push\(\$frutas, "Mango"\);/);
  assert.match(out, /count\(\$frutas\)/);
  assert.match(out, /\$persona = \["nombre" => "Ana", "edad" => 25, "rol" => "Estudiante"\];/);
  assert.match(out, /\$persona\["nombre"\]/);
});

// Comprueba tanto el operador + como los template literals.
test('Concatenación: cadenas, variables y template literals', () => {
  const out = transpileJsToPhp(EXAMPLES.concatenacion);
  assert.match(out, /\$saludo = "Hola " \. \$nombre \. ", bienvenido a " \. \$lenguaje \. "!";/);
  assert.match(out, /\$detalle = "El usuario " \. \(\$nombre\) \. " está usando " \. \(\$lenguaje\);/);
});

// Comprueba la conversión de throw, catch y el mensaje del error.
test('Control de errores: try, catch y throw', () => {
  const out = transpileJsToPhp(EXAMPLES.errores);
  assert.match(out, /throw new Exception\("No se puede dividir entre cero"\);/);
  assert.match(out, /try \{/);
  assert.match(out, /catch \(Exception \$error\)/);
  assert.match(out, /\$error->getMessage\(\)/);
});

// Al final informa cuántas pruebas pasaron.
console.log(`\nTotal pruebas superadas: ${passed}/11`);
