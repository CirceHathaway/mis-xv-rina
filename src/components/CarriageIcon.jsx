// src/components/CarriageIcon.jsx
import React, { useId } from 'react';

export default function CarriageIcon({ className = '', style = {} }) {
  const uid = useId().replace(/:/g, '');
  const coachGrad = `carriageCoachGrad-${uid}`;
  const goldGrad = `carriageGoldGrad-${uid}`;
  const windowGlow = `carriageWindowGlow-${uid}`;

  return (
    <svg
      className={className}
      style={{
        filter: 'drop-shadow(0 0 12px rgba(177, 222, 245, 0.72)) drop-shadow(0 0 24px rgba(253, 227, 156, 0.35))',
        ...style,
      }}
      viewBox="0 0 180 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Carruaje real de Cenicienta"
    >
      <defs>
        <linearGradient id={coachGrad} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#D7EAF6" stopOpacity="0.88" />
          <stop offset="72%" stopColor="#8CC5E8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#3B8BBD" stopOpacity="0.92" />
        </linearGradient>

        <linearGradient id={goldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF6D6" />
          <stop offset="50%" stopColor="#FDE39C" />
          <stop offset="100%" stopColor="#E6B840" />
        </linearGradient>

        <radialGradient id={windowGlow} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#FDE39C" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#3B8BBD" stopOpacity="0.25" />
        </radialGradient>
      </defs>

      {/* Corona y volutas reales en el techo del carruaje */}
      <path d="M90 22 L85 13 L90 8 L95 13 Z" fill={`url(#${goldGrad})`} />
      <path
        d="M86 21 Q77 13, 72 18 M94 21 Q103 13, 108 18"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Cabina principal forma calabaza real */}
      <path
        d="M90 22 C58 22, 46 42, 48 64 C50 82, 66 90, 90 90 C114 90, 130 82, 132 64 C134 42, 122 22, 90 22 Z"
        fill={`url(#${coachGrad})`}
        stroke="#ffffff"
        strokeWidth="1.5"
      />

      {/* Gajos curvos característicos de la calabaza */}
      <path
        d="M90 22 C68 24, 60 44, 62 64 C63 80, 74 89, 90 90"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.2"
      />
      <path
        d="M90 22 C112 24, 120 44, 118 64 C117 80, 106 89, 90 90"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.2"
      />
      <path
        d="M90 22 C78 26, 74 45, 75 64 C76 79, 82 88, 90 90"
        stroke="#D7EAF6"
        strokeWidth="1"
      />
      <path
        d="M90 22 C102 26, 106 45, 105 64 C104 79, 98 88, 90 90"
        stroke="#D7EAF6"
        strokeWidth="1"
      />

      {/* Puerta y ventanal central iluminado */}
      <path
        d="M79 88 V49 A11 11 0 0 1 101 49 V88 Z"
        fill={`url(#${windowGlow})`}
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.6"
      />
      <line x1="79" y1="64" x2="101" y2="64" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
      <line x1="90" y1="38" x2="90" y2="88" stroke={`url(#${goldGrad})`} strokeWidth="1" />

      {/* Voluta trasera del lacayo (izquierda) */}
      <path
        d="M52 74 C33 74, 23 64, 27 54 C30 48, 37 51, 35 57"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Chasis curvo ornamental */}
      <path
        d="M34 74 C46 92, 66 96, 90 94 C114 96, 134 92, 146 74"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Pescante delantero y farol mágico (derecha) */}
      <path
        d="M128 70 C142 68, 152 58, 150 48 L143 48 L143 56"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="154" cy="54" r="2.6" fill="#FFF6D6" stroke="#E6B840" strokeWidth="1" />

      {/* Rueda trasera grande */}
      <g>
        <circle cx="54" cy="94" r="21" fill="rgba(19, 52, 82, 0.45)" stroke={`url(#${goldGrad})`} strokeWidth="2.4" />
        <circle cx="54" cy="94" r="16.5" stroke="#D7EAF6" strokeWidth="1" />
        <line x1="54" y1="73" x2="54" y2="115" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <line x1="33" y1="94" x2="75" y2="94" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <line x1="39.2" y1="79.2" x2="68.8" y2="108.8" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <line x1="68.8" y1="79.2" x2="39.2" y2="108.8" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <circle cx="54" cy="94" r="3.5" fill={`url(#${goldGrad})`} />
      </g>

      {/* Rueda delantera */}
      <g>
        <circle cx="128" cy="98" r="17" fill="rgba(19, 52, 82, 0.45)" stroke={`url(#${goldGrad})`} strokeWidth="2.2" />
        <circle cx="128" cy="98" r="13" stroke="#D7EAF6" strokeWidth="1" />
        <line x1="128" y1="81" x2="128" y2="115" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <line x1="111" y1="98" x2="145" y2="98" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <line x1="116" y1="86" x2="140" y2="110" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <line x1="140" y1="86" x2="116" y2="110" stroke={`url(#${goldGrad})`} strokeWidth="1.2" />
        <circle cx="128" cy="98" r="3" fill={`url(#${goldGrad})`} />
      </g>
    </svg>
  );
}