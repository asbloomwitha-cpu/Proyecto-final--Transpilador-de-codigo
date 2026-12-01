import TranspilerPage from './pages/TranspilerPage';

// Componente principal: muestra el título y la página del transpilador.
export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Transpilador JS a PHP</h1>
        <p>Escribe JavaScript y conviértelo a PHP.</p>
      </header>
      <TranspilerPage />
    </div>
  );
}
