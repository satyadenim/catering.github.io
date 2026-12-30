import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { applyThemeToDocument } from '@/stores/usePreferencesStore';
import './index.css';

// Apply saved theme immediately on startup to avoid theme flash
try {
  const raw = localStorage.getItem('sbc-preferences-v1');
  if (raw) {
    const parsed = JSON.parse(raw);
    if (parsed?.state?.theme === 'light' || parsed?.state?.theme === 'dark') {
      applyThemeToDocument(parsed.state.theme);
    }
  } else {
    applyThemeToDocument('dark');
  }
} catch {
  applyThemeToDocument('dark');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
