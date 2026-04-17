'use client';

import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-up">
      <div className="max-w-4xl mx-auto glass-card p-6 flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-gray-400 flex-1">
          Usamos cookies para mejorar tu experiencia y mostrar anuncios
          relevantes. Al continuar, aceptas nuestra{' '}
          <a href="/privacy" className="text-purple-400 hover:underline">
            politica de privacidad
          </a>
          .
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="glow-btn-outline px-4 py-2 text-sm rounded-lg"
          >
            Rechazar
          </button>
          <button
            onClick={accept}
            className="glow-btn px-4 py-2 text-sm rounded-lg"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
