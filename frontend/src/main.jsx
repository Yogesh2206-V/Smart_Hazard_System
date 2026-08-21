import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './dashboard.css';
import './page-visual.css';
import './interactive-pages.css';
import './page-fill.css';
import './account-page.css';
import './page-filler-extra.css';

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>,
);
