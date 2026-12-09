// src/components/DressCode.jsx
import React from 'react';
import AnimatedSection from './AnimatedSection';
import GlassSlipperIcon from './GlassSlipperIcon';

export default function DressCode() {
  return (
    <AnimatedSection>
      <div className="section-header-inline">
        <GlassSlipperIcon className="section-header-icon slipper-icon" />
        <h2>Dress Code</h2>
      </div>

      <p>Para esta noche tan especial, el código de vestimenta es:</p>
      <div style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: '1.5rem', color: 'var(--silver-glow)', marginTop: '10px' }}>
        Elegante Sport
      </div>
    </AnimatedSection>
  );
}