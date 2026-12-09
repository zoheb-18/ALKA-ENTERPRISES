import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import ServicePage from './ServicePage';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ServicePage slug={document.body.dataset.service} />
  </StrictMode>
);
