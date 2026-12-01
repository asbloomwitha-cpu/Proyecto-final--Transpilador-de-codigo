// Comprueba que haya código y que JavaScript pueda analizar su sintaxis.
export function validateJavaScript(code) {
  if (typeof code !== 'string' || !code.trim()) {
    return { valid: false, error: 'Escribe código JavaScript.' };
  }

  try {
    // Function analiza el texto, pero aquí no se llama ni se ejecuta el código.
    new Function(code);
    return { valid: true };
  } catch (error) {
    // Si hay un error de sintaxis, devuelve su mensaje a la interfaz.
    return { valid: false, error: `Error de sintaxis: ${error.message}` };
  }
}
