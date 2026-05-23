import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// 🚨 Sab se zaroori line: Iske bagair Tailwind CSS kabhi kaam nahi karegi!
import './index.css'; 

// React app ko DOM ke sath mount karna
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Sirf App component load hoga, kyunki MainLayout iske andar pehle se maujood hai */}
    <App />
  </StrictMode>
);