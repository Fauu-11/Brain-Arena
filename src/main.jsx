import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import './styles/arena.css';
import './styles/game-theme.css';
import './styles/theme.css';
import './styles/page-dark.css';
import './styles/game-dark.css';
import './styles/responsive.css';
import './styles/simple.css';
import App from './App.jsx';
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const workerUrl = new URL('service-worker.js', document.baseURI);
    navigator.serviceWorker.register(workerUrl.href).catch(() => {});
  });
}
