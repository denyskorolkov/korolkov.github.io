import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import NotesPage from './NotesPage.jsx';
import RuPage from './RuPage.jsx';

/* Used only at build time by scripts/prerender.mjs. */
export function render(page) {
  if (page === 'notes') return renderToString(<NotesPage />);
  if (page === 'ru') return renderToString(<RuPage />);
  return renderToString(<App />);
}
