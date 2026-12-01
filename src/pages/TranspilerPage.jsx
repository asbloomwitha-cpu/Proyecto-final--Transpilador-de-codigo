import { useState } from 'react';
import { validateJavaScript } from '../transpiler/validator';
import { transpileJsToPhp } from '../transpiler/transpiler';
import { EXAMPLES } from '../transpiler/examples';

// Texto que aparece en el selector para cada ejemplo del archivo examples.js.
const EXAMPLE_NAMES = {
  impresiones: 'Impresiones',
  variables: 'Variables',
  funciones: 'Funciones',
  control: 'If / Switch',
  ciclos: 'For / While',
  estructuras: 'Array / Object',
  concatenacion: 'Concatenación',
  errores: 'Try / Catch',
};

export default function TranspilerPage() {
  // Estados que guardan los textos y el mensaje mostrado en la pantalla.
  const [jsCode, setJsCode] = useState('');
  const [phpCode, setPhpCode] = useState('');
  const [selectedExample, setSelectedExample] = useState('');
  const [message, setMessage] = useState('');

  // Primero valida la entrada y, si no hay errores, la convierte a PHP.
  const handleTranspile = () => {
    const validation = validateJavaScript(jsCode);
    if (!validation.valid) {
      // Borra una salida anterior para no mostrarla como si fuera el resultado nuevo.
      setPhpCode('');
      setMessage(validation.error);
      return;
    }

    try {
      const result = transpileJsToPhp(jsCode);
      setPhpCode(result);
      setMessage('Transpilación terminada.');
    } catch (err) {
      setPhpCode('');
      setMessage(err.message || 'No se pudo transpilar el código.');
    }
  };

  // Deja vacías las dos áreas y quita el mensaje.
  const handleClear = () => {
    setJsCode('');
    setPhpCode('');
    setMessage('');
  };

  // Carga el ejemplo elegido y limpia la salida anterior.
  const handleLoadExample = (key) => {
    setSelectedExample(key);
    setJsCode(EXAMPLES[key]);
    setPhpCode('');
    setMessage('');
  };

  return (
    <div className="transpiler-page">
      <label className="example-picker">
        Ejemplo:
        <select value={selectedExample} onChange={(e) => handleLoadExample(e.target.value)}>
          <option value="">Selecciona un ejemplo</option>
          {/* Crea una opción por cada ejemplo disponible. */}
          {Object.entries(EXAMPLE_NAMES).map(([key, name]) => (
            <option key={key} value={key}>{name}</option>
          ))}
        </select>
      </label>

      <main className="workspace">
        <label className="editor-card">
          <span>JavaScript</span>
          {/* value y onChange mantienen el texto sincronizado con el estado jsCode. */}
          <textarea
            id="js-input"
            className="code-area"
            spellCheck="false"
            value={jsCode}
            onChange={(e) => setJsCode(e.target.value)}
            placeholder={'let nombre = "Mundo";\nconsole.log("Hola " + nombre);'}
          />
        </label>

        <label className="editor-card">
          <span>PHP</span>
          {/* readOnly hace que esta área solo muestre el resultado generado. */}
          <textarea
            id="php-output"
            className="code-area code-output"
            readOnly
            spellCheck="false"
            value={phpCode}
            placeholder="El resultado aparecerá aquí."
          />
        </label>
      </main>

      <div className="actions">
        <button type="button" onClick={handleTranspile}>
          Transpilar
        </button>
        <button type="button" className="clear-button" onClick={handleClear}>
          Limpiar
        </button>
      </div>
      {message && <p className="message" role="status">{message}</p>}
    </div>
  );
}
