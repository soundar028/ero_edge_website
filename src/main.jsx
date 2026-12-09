import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/schibsted-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/caveat/latin-500.css';
import './styles.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages are prerendered at build time; attach to that HTML instead of rebuilding it.
if (root.hasChildNodes() && !import.meta.env.VITE_HASH_ROUTER) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
