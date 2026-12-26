import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/space-grotesk/wght.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import '@/styles/index.css';
import App from '@/App';

const container = document.getElementById('root');
if (!container) throw new Error('No se encontró el contenedor #root en index.html');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
