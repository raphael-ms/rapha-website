import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles first so component styles can override shared primitives.
import './styles/global.css';
import App from './App';
import { initAnalytics } from './lib/analytics';

// The build prerenders static HTML into #root for crawlers. createRoot replaces it with the live app,
// so client-only state (theme, animations) never has to match the server output.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

initAnalytics();
