import React from 'react';
import { createRoot } from 'react-dom/client';

const app = React.createElement(
  'main',
  {
    style: {
      alignItems: 'center',
      background: '#f8fafc',
      color: '#0f172a',
      display: 'flex',
      fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '2rem',
      textAlign: 'center',
    },
  },
  React.createElement(
    'section',
    null,
    React.createElement('h1', { style: { color: '#0f766e', marginBottom: '0.75rem' } }, 'MediPulse'),
    React.createElement('p', { style: { margin: 0 } }, 'Hospital Management System')
  )
);

createRoot(document.getElementById('root')).render(app);
