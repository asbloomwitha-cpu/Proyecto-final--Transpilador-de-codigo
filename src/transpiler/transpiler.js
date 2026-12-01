// Motor sencillo: reemplaza una construcción JavaScript por su equivalente PHP.
function separarArgumentos(texto) {
  const argumentos = [];
  let actual = '';
  // Cuenta paréntesis, corchetes y llaves anidados para no separar comas internas.
  let nivel = 0;

  for (const caracter of texto) {
    if (caracter === '(' || caracter === '[' || caracter === '{') nivel++;
    if (caracter === ')' || caracter === ']' || caracter === '}') nivel--;

    if (caracter === ',' && nivel === 0) {
      argumentos.push(actual.trim());
      actual = '';
    } else {
      actual += caracter;
    }
  }
  if (actual.trim()) argumentos.push(actual.trim());
  return argumentos;
}

function convertirTemplateLiterals(codigo) {
  // Busca texto entre backticks y cambia cada ${...} por una concatenación PHP.
  return codigo.replace(/`([^`]*)`/g, (_, texto) => {
    const partes = [];
    let ultimo = 0;
    const expresiones = /\$\{([^}]+)\}/g;
    let coincidencia;

    while ((coincidencia = expresiones.exec(texto)) !== null) {
      // Guarda el texto anterior a la expresión como una cadena PHP.
      if (coincidencia.index > ultimo) {
        partes.push(`"${texto.slice(ultimo, coincidencia.index).replace(/"/g, '\\"')}"`);
      }
      partes.push(`(${coincidencia[1].trim()})`);
      ultimo = expresiones.lastIndex;
    }
    if (ultimo < texto.length) {
      partes.push(`"${texto.slice(ultimo).replace(/"/g, '\\"')}"`);
    }
    return partes.length ? partes.join(' . ') : '""';
  });
}

function protegerCadenas(codigo) {
  const cadenas = [];
  const comentarios = [];
  // Sustituye cadenas y comentarios por marcas temporales para evitar modificarlos.
  const protegido = codigo.replace(
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,
    (texto) => {
      if (texto.startsWith('//') || texto.startsWith('/*')) {
        comentarios.push(texto);
        return `__COMENTARIO_${comentarios.length - 1}__`;
      }
      cadenas.push(texto);
      return `__CADENA_${cadenas.length - 1}__`;
    }
  );
  // Las listas permiten recuperar el texto original al final de la conversión.
  return { protegido, cadenas, comentarios };
}

function recopilarVariables(codigo) {
  const variables = new Set();
  // Encuentra variables declaradas con let, const o var.
  for (const coincidencia of codigo.matchAll(/\b(?:let|const|var)\s+([a-zA-Z_$][\w$]*)/g)) {
    variables.add(coincidencia[1]);
  }
  // Los parámetros de funciones también necesitan el signo $ en PHP.
  for (const coincidencia of codigo.matchAll(/\bfunction\s+\w+\s*\(([^)]*)\)/g)) {
    separarArgumentos(coincidencia[1]).forEach((parametro) => {
      const nombre = parametro.split('=')[0].trim();
      if (/^[a-zA-Z_$][\w$]*$/.test(nombre)) variables.add(nombre);
    });
  }
  // Repite la búsqueda para los parámetros de arrow functions.
  for (const coincidencia of codigo.matchAll(/\(\s*([^)]*)\)\s*=>/g)) {
    separarArgumentos(coincidencia[1]).forEach((parametro) => {
      const nombre = parametro.split('=')[0].trim();
      if (/^[a-zA-Z_$][\w$]*$/.test(nombre)) variables.add(nombre);
    });
  }
  // El nombre recibido por catch también se convierte en variable PHP.
  for (const coincidencia of codigo.matchAll(/\bcatch\s*\(\s*(\w+)\s*\)/g)) {
    variables.add(coincidencia[1]);
  }
  return variables;
}

export function transpileJsToPhp(jsCode) {
  // Prepara el código y protege las cadenas antes de aplicar reemplazos.
  let codigo = convertirTemplateLiterals(jsCode.trim());
  const { protegido, cadenas, comentarios } = protegerCadenas(codigo);
  codigo = protegido;

  const variables = recopilarVariables(codigo);

  // Convierte arrow functions que tienen un bloque de instrucciones.
  codigo = codigo.replace(
    /\b(?:const|let|var)\s+(\w+)\s*=\s*\(([^)]*)\)\s*=>\s*\{/g,
    'function $1($2) {'
  );
  // Convierte arrow functions de una expresión en funciones con return.
  codigo = codigo.replace(
    /\b(?:const|let|var)\s+(\w+)\s*=\s*\(([^)]*)\)\s*=>\s*([^;\n]+);?/g,
    (_, nombre, parametros, expresion) =>
      `function ${nombre}(${parametros}) {\n  return ${expresion.trim()};\n}`
  );

  // PHP usa $ para las variables; undefined no existe y se representa con null.
  codigo = codigo.replace(/\b(?:let|var)\s+(\w+)\s*;/g, '$$$1 = null;');
  codigo = codigo.replace(/\b(?:let|const|var)\s+(\w+)\s*=/g, '$$$1 =');
  codigo = codigo.replace(/\bundefined\b/g, 'null');

  // Cambia las formas de error de JavaScript por las clases y variables de PHP.
  codigo = codigo.replace(/\bcatch\s*\(\s*(\w+)\s*\)/g, 'catch (Exception $$$1)');
  codigo = codigo.replace(/\bthrow\s+new\s+Error\s*\(/g, 'throw new Exception(');

  // Convierte un objeto sencillo de JavaScript en un arreglo asociativo de PHP.
  codigo = codigo.replace(/(\w+)\s*=\s*\{([^{}]*)\}/g, (_, nombre, contenido) => {
    const pares = separarArgumentos(contenido).map((par) => {
      const partes = par.split(':');
      return `"${partes[0].trim()}" => ${partes.slice(1).join(':').trim()}`;
    });
    return `$${nombre} = [${pares.join(', ')}]`;
  });

  // Adapta algunas propiedades y métodos conocidos a las funciones de PHP.
  codigo = codigo.replace(/\b(\w+)\.length\b/g, 'count($$$1)');
  codigo = codigo.replace(/\b(\w+)\.push\s*\(([^)]+)\)/g, 'array_push($$$1, $2)');
  codigo = codigo.replace(/\b(\w+)\.message\b/g, '$$$1->getMessage()');
  codigo = codigo.replace(/\b(\w+)\.toUpperCase\s*\(\)/g, 'strtoupper($$$1)');
  codigo = codigo.replace(/\b(\w+)\.toLowerCase\s*\(\)/g, 'strtolower($$$1)');
  codigo = codigo.replace(/\b(\w+)\.([a-zA-Z_]\w*)\b(?!\s*\()/g, (coincidencia, objeto, propiedad) => {
    // console y Math se dejan como están porque no son objetos de datos del usuario.
    if (objeto === 'console' || objeto === 'Math') return coincidencia;
    return `$${objeto}["${propiedad}"]`;
  });

  // En PHP, echo imprime el texto; el salto de línea se agrega al final.
  codigo = codigo.replace(/console\.log\s*\(([^;\n]*)\)\s*;?/g, (_, argumentos) => {
    const partes = separarArgumentos(argumentos);
    if (partes.length === 0) return 'echo "\\n";';
    if (partes.length === 1) return `echo ${partes[0]} . "\\n";`;
    return `echo ${partes.join(' . " " . ')} . "\\n";`;
  });

  // Agrega $ a las variables encontradas, sin volver a prefijar las existentes.
  for (const nombre of variables) {
    const expresion = new RegExp(`(?<![\\w$])\\b${nombre}\\b(?!\\s*\\()`, 'g');
    codigo = codigo.replace(expresion, () => `$${nombre}`);
  }
  codigo = codigo.replace(/\$\$+/g, '$');

  // En PHP el punto concatena cadenas; JavaScript usa el signo +.
  let anterior;
  do {
    anterior = codigo;
    codigo = codigo.replace(/(__CADENA_\d+__)\s*\+\s*/g, '$1 . ');
    codigo = codigo.replace(/\s*\+\s*(__CADENA_\d+)/g, ' . $1');
  } while (codigo !== anterior);

  // Devuelve las cadenas y comentarios originales al código convertido.
  codigo = codigo.replace(/__CADENA_(\d+)__/g, (_, i) => cadenas[Number(i)]);
  codigo = codigo.replace(/__COMENTARIO_(\d+)__/g, (_, i) => comentarios[Number(i)]);

  // Envuelve el resultado con las etiquetas necesarias para un archivo PHP.
  return `<?php\n${codigo}\n?>`;
}
