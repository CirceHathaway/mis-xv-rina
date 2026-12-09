// src/components/BackgroundEffects.jsx
import React, { useEffect, useRef } from 'react';

// Focos de luz ambientales a juego con la paleta Cenicienta (celestes cristal + toque dorado)
const BOKEH_ORBS = [
  { top: '10%', left: '12%', size: 220, duration: '18s', delay: '0s', variant: 'sky' },
  { top: '24%', left: '80%', size: 270, duration: '22s', delay: '-4s', variant: 'royal' },
  { top: '48%', left: '6%', size: 240, duration: '20s', delay: '-8s', variant: 'ice' },
  { top: '65%', left: '84%', size: 210, duration: '17s', delay: '-2s', variant: 'gold' },
  { top: '84%', left: '22%', size: 260, duration: '24s', delay: '-10s', variant: 'royal' },
  { top: '38%', left: '52%', size: 190, duration: '19s', delay: '-6s', variant: 'ice' },
];

export default function BackgroundEffects() {
  const butterfliesRef = useRef(null);
  const magicSwirlRef = useRef(null);
  const glassGlintsRef = useRef(null);

  useEffect(() => {
    // Paleta mágica de Cenicienta: celestes cristal + destellos dorados del Hada Madrina
    const magicPalette = [
      { bg: '#D7EAF6', glow: 'rgba(215, 234, 246, 0.95)' }, // Celeste hielo
      { bg: '#B1DEF5', glow: 'rgba(177, 222, 245, 0.95)' }, // Celeste pastel
      { bg: '#8CC5E8', glow: 'rgba(140, 197, 232, 0.9)' },  // Celeste Cenicienta
      { bg: '#FDE39C', glow: 'rgba(253, 227, 156, 0.95)' }, // Dorado suave (magia)
      { bg: '#E6B840', glow: 'rgba(230, 184, 64, 0.85)' }   // Dorado cálido
    ];

    // --- 1. PARTÍCULAS MÁGICAS ASCENDENTES (MÁS GRANDES) ---
    function createMagicParticle() {
      if (!magicSwirlRef.current) return;

      const particle = document.createElement('div');
      particle.classList.add('fairy-magic-particle');

      const color = magicPalette[Math.floor(Math.random() * magicPalette.length)];
      const size = Math.random() * 5.5 + 3.5; // Entre 3.5px y 9px
      const duration = Math.random() * 6 + 6;
      const swayX = (Math.random() * 120 - 60) + 'px';

      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.backgroundColor = color.bg;
      particle.style.boxShadow = `0 0 ${size * 3.4}px ${color.glow}`;
      particle.style.setProperty('--swayX', swayX);
      particle.style.animationDuration = duration + 's';

      magicSwirlRef.current.appendChild(particle);

      setTimeout(() => {
        if (particle.parentNode) particle.remove();
      }, (duration + 0.5) * 1000);
    }

    for (let i = 0; i < 24; i++) {
      setTimeout(createMagicParticle, i * 150);
    }
    const magicInterval = setInterval(createMagicParticle, 240);

    // --- 2. MARIPOSAS CELESTES DE CENICIENTA (MÁS GRANDES Y DETALLADAS) ---
    function createButterfly() {
      if (!butterfliesRef.current) return;

      const wrapper = document.createElement('div');
      wrapper.classList.add('cinderella-butterfly');

      const size = Math.random() * 24 + 34; // Entre 34px y 58px
      const duration = Math.random() * 8 + 11;
      const startLeft = Math.random() * 88 + 6;
      const driftX = (Math.random() * 260 - 130) + 'px';
      const isLightIce = Math.random() > 0.45;
      const wingColor = isLightIce ? '#B1DEF5' : '#8CC5E8';
      const innerColor = isLightIce ? '#D7EAF6' : '#B1DEF5';
      const borderColor = isLightIce ? '#ffffff' : '#3B8BBD';

      wrapper.style.left = startLeft + 'vw';
      wrapper.style.width = size + 'px';
      wrapper.style.height = size + 'px';
      wrapper.style.setProperty('--flyX', driftX);
      wrapper.style.animationDuration = duration + 's';

      wrapper.innerHTML = `
        <svg viewBox="0 0 48 48" width="100%" height="100%" style="overflow:visible;">
          <g class="butterfly-wing-left">
            <path d="M24 23 C15 6, 2 9, 5 22 C7 27, 15 27, 24 25 Z" fill="${wingColor}" fill-opacity="0.86" stroke="${borderColor}" stroke-width="0.9"/>
            <path d="M24 25 C14 27, 6 33, 11 40 C15 44, 21 36, 24 28 Z" fill="${innerColor}" fill-opacity="0.82" stroke="${borderColor}" stroke-width="0.8"/>
            <circle cx="12" cy="18" r="1.6" fill="#D7EAF6" fill-opacity="0.9" />
          </g>
          <g class="butterfly-wing-right">
            <path d="M24 23 C33 6, 46 9, 43 22 C41 27, 33 27, 24 25 Z" fill="${wingColor}" fill-opacity="0.86" stroke="${borderColor}" stroke-width="0.9"/>
            <path d="M24 25 C34 27, 42 33, 37 40 C33 44, 27 36, 24 28 Z" fill="${innerColor}" fill-opacity="0.82" stroke="${borderColor}" stroke-width="0.8"/>
            <circle cx="36" cy="18" r="1.6" fill="#D7EAF6" fill-opacity="0.9" />
          </g>
          <path d="M23 17 Q20 11 18 10" stroke="#D7EAF6" stroke-width="0.8" fill="none" stroke-linecap="round"/>
          <path d="M25 17 Q28 11 30 10" stroke="#D7EAF6" stroke-width="0.8" fill="none" stroke-linecap="round"/>
          <ellipse cx="24" cy="25" rx="1.3" ry="7.5" fill="#D7EAF6" />
        </svg>
      `;

      butterfliesRef.current.appendChild(wrapper);

      setTimeout(() => {
        if (wrapper.parentNode) wrapper.remove();
      }, (duration + 0.5) * 1000);
    }

    for (let i = 0; i < 4; i++) {
      setTimeout(createButterfly, i * 1200);
    }
    const butterflyInterval = setInterval(createButterfly, 2500);

    // --- 3. DESTELLOS PRISMÁTICOS DE ZAPATILLA DE CRISTAL ---
    function createGlassGlint() {
      if (!glassGlintsRef.current) return;

      const glint = document.createElement('div');
      glint.classList.add('crystal-glint');

      const size = Math.random() * 16 + 14; // Entre 14px y 30px
      const duration = Math.random() * 2.2 + 1.8;
      const isGoldAccent = Math.random() > 0.74;

      const primaryColor = isGoldAccent ? '#FFF6D6' : '#ffffff';
      const secondaryColor = isGoldAccent ? '#FDE39C' : '#8CC5E8';
      const glowColor = isGoldAccent
        ? 'rgba(253, 227, 156, 0.9)'
        : 'rgba(177, 222, 245, 0.95)';

      glint.style.left = Math.random() * 95 + 'vw';
      glint.style.top = Math.random() * 95 + 'vh';
      glint.style.width = size + 'px';
      glint.style.height = size + 'px';
      glint.style.filter = `drop-shadow(0 0 8px ${glowColor})`;
      glint.style.animationDuration = duration + 's';

      glint.innerHTML = `
        <svg viewBox="0 0 40 40" width="100%" height="100%" style="overflow:visible;">
          <!-- Rayos principales afilados de 4 puntas -->
          <path d="M20 0 L22.2 17.8 L40 20 L22.2 22.2 L20 40 L17.8 22.2 L0 20 L17.8 17.8 Z" fill="${primaryColor}" />
          <!-- Rayos diagonales prismáticos secundarios -->
          <path d="M9 9 L19 18.2 L31 9 L21.8 19 L31 31 L21 21.8 L9 31 L18.2 21 Z" fill="${secondaryColor}" fill-opacity="0.75" />
          <!-- Núcleo de diamante facetado -->
          <polygon points="20,13 25,20 20,27 15,20" fill="${secondaryColor}" fill-opacity="0.9" />
          <circle cx="20" cy="20" r="2.2" fill="#ffffff" />
        </svg>
      `;

      glassGlintsRef.current.appendChild(glint);

      setTimeout(() => {
        if (glint.parentNode) glint.remove();
      }, (duration + 0.3) * 1000);
    }

    for (let i = 0; i < 8; i++) {
      setTimeout(createGlassGlint, i * 280);
    }
    const glintInterval = setInterval(createGlassGlint, 500);

    return () => {
      clearInterval(magicInterval);
      clearInterval(butterflyInterval);
      clearInterval(glintInterval);
    };
  }, []);

  return (
    <>
      <div className="bokeh-container" aria-hidden="true">
        {BOKEH_ORBS.map((orb, idx) => (
          <div
            key={idx}
            className={`bokeh-orb bokeh-${orb.variant}`}
            style={{
              top: orb.top,
              left: orb.left,
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              animationDuration: orb.duration,
              animationDelay: orb.delay,
            }}
          />
        ))}
      </div>
      <div className="magic-swirl-container" ref={magicSwirlRef} aria-hidden="true"></div>
      <div className="butterfly-container" ref={butterfliesRef} aria-hidden="true"></div>
      <div className="crystal-glint-container" ref={glassGlintsRef} aria-hidden="true"></div>
    </>
  );
}