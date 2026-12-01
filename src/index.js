import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.css';
import App from './App';

// Busca el contenedor definido en public/index.html e inicia la aplicación React.
const rootEl = document.getElementById('root');
createRoot(rootEl).render(
  // StrictMode ayuda a detectar problemas comunes durante el desarrollo.
  <StrictMode>
    <App />
  </StrictMode>
);
