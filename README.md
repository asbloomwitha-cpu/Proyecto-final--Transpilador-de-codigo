# Transpilador básico de JavaScript a PHP

Proyecto estudiantil que usa React para mostrar dos áreas de código y un motor sencillo basado en expresiones regulares para reemplazar construcciones básicas de JavaScript por PHP.

## Archivos principales

- `src/App.jsx`: estructura principal de la página.
- `src/pages/TranspilerPage.jsx`: entrada, salida y botones.
- `src/transpiler/transpiler.js`: motor de conversión.
- `src/transpiler/validator.js`: validación básica del código.
- `src/transpiler/examples.js`: ejemplos de prueba.
- `tests/transpiler.test.mjs`: pruebas automatizadas.

## Comandos disponibles

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo (Webpack Dev Server)
npm run dev

# Compilar versión de producción en /dist
npm run build

# Ejecutar pruebas automatizadas
npm test
```

## Funcionalidades soportadas

- **Impresiones:** `console.log(...)` con cadenas, variables y múltiples argumentos.
- **Variables:** Indefinidas (`let x;`), declaradas (`let`, `const`, `var`) y tipos de datos (`string`, `number`, `boolean`, `null`, `undefined`).
- **Funciones:** Sencillas, con argumentos, con retornos y *arrow functions*.
- **Estructuras de control:** `if`, `else if`, `else`, `switch` / `case` / `default`.
- **Ciclos de repetición:** `for` y `while`.
- **Estructuras de datos:** `Array` (`.length`, `.push()`, índices) y `Object` (arreglos asociativos y acceso por propiedad).
- **Concatenación:** Operador `+` con cadenas/variables y *template literals* (`` `...${var}` ``).
- **Control de errores:** `try`, `catch`, `throw new Error(...)` y `error.message`.
