// src/components/Gifts.jsx
import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import CarriageIcon from './CarriageIcon';

export default function Gifts() {
  const [showToast, setShowToast] = useState(false);
  const aliasRina = "rina.xv.mp"; // Reemplazar por el alias real de Rina

  const copyAlias = () => {
    navigator.clipboard.writeText(aliasRina).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    });
  };

  return (
    <>
      <AnimatedSection>
        <div className="section-header-inline">
          <CarriageIcon className="section-header-icon carriage-icon" />
          <h2>Regalos</h2>
        </div>

        <p>El mejor regalo es tu presencia. Si deseas regalarme algo más que tu hermosa presencia...</p>
        <p style={{ marginTop: '14px', fontSize: '1.1rem', letterSpacing: '0.5px' }}>
          Alias: <strong>{aliasRina}</strong>
        </p>
        
        <button className="btn" onClick={copyAlias}>
          <i className="fas fa-copy"></i> Copiar Alias
        </button>
      </AnimatedSection>

      <div className={`toast ${showToast ? 'show' : ''}`}>
        ¡Alias copiado al portapapeles!
      </div>
    </>
  );
}