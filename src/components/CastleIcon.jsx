// src/components/CastleIcon.jsx
import React, { useId } from 'react';

export default function CastleIcon({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const mainGrad = `castleMainGrad-${uid}`;
  const spireGrad = `castleSpireGrad-${uid}`;
  const goldGrad = `castleGoldGrad-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 180 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Castillo de Cenicienta"
    >
      <defs>
        <linearGradient id={mainGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D7EAF6" />
          <stop offset="35%" stopColor="#B1DEF5" />
          <stop offset="70%" stopColor="#8CC5E8" />
          <stop offset="100%" stopColor="#3B8BBD" />
        </linearGradient>

        <linearGradient id={spireGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#8CC5E8" />
          <stop offset="100%" stopColor="#286287" />
        </linearGradient>

        <linearGradient id={goldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF6D6" />
          <stop offset="50%" stopColor="#FDE39C" />
          <stop offset="100%" stopColor="#E6B840" />
        </linearGradient>
      </defs>

      {/* Banderines superiores */}
      <path d="M90 6 L101 10 L90 14 Z" fill={`url(#${goldGrad})`} />
      <path d="M56 26 L65 29 L56 32 Z" fill={`url(#${goldGrad})`} />
      <path d="M124 26 L133 29 L124 32 Z" fill={`url(#${goldGrad})`} />

      {/* Aguja central principal */}
      <line x1="90" y1="6" x2="90" y2="18" stroke="#FDE39C" strokeWidth="1.5" />
      <polygon
        points="90,17 77,48 103,48"
        fill={`url(#${spireGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect
        x="79"
        y="48"
        width="22"
        height="34"
        fill={`url(#${mainGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
      />

      {/* Torres intermedias izquierda y derecha */}
      <line x1="56" y1="26" x2="56" y2="36" stroke="#FDE39C" strokeWidth="1.3" />
      <polygon
        points="56,35 45,62 67,62"
        fill={`url(#${spireGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect
        x="47"
        y="62"
        width="18"
        height="36"
        fill={`url(#${mainGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
      />

      <line x1="124" y1="26" x2="124" y2="36" stroke="#FDE39C" strokeWidth="1.3" />
      <polygon
        points="124,35 113,62 135,62"
        fill={`url(#${spireGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect
        x="115"
        y="62"
        width="18"
        height="36"
        fill={`url(#${mainGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
      />

      {/* Torretas exteriores */}
      <polygon
        points="28,54 19,76 37,76"
        fill={`url(#${spireGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect
        x="21"
        y="76"
        width="14"
        height="46"
        fill={`url(#${mainGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
      />

      <polygon
        points="152,54 143,76 161,76"
        fill={`url(#${spireGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect
        x="145"
        y="76"
        width="14"
        height="46"
        fill={`url(#${mainGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1"
      />

      {/* Cuerpo central del palacio y almenas */}
      <path
        d="M35 86 H45 V81 H51 V86 H61 V81 H67 V86 H113 V81 H119 V86 H129 V81 H135 V86 H145 V122 H35 Z"
        fill={`url(#${mainGrad})`}
        stroke="#D7EAF6"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Ventanales iluminados */}
      <path d="M87 60 A3 3 0 0 1 93 60 V68 H87 Z" fill={`url(#${goldGrad})`} />
      <path d="M54 71 A2.2 2.2 0 0 1 58.4 71 V77 H54 Z" fill={`url(#${goldGrad})`} />
      <path d="M121.6 71 A2.2 2.2 0 0 1 126 71 V77 H121.6 Z" fill={`url(#${goldGrad})`} />
      <path d="M26 88 A2 2 0 0 1 30 88 V95 H26 Z" fill={`url(#${goldGrad})`} />
      <path d="M150 88 A2 2 0 0 1 154 88 V95 H150 Z" fill={`url(#${goldGrad})`} />

      {/* Portal arqueado central */}
      <path
        d="M78 122 V103 A12 12 0 0 1 102 103 V122 Z"
        fill="#081829"
        stroke="#FDE39C"
        strokeWidth="1.3"
      />
      <path
        d="M82 122 V104 A8 8 0 0 1 98 104 V122 Z"
        fill="#133452"
      />

      {/* Escalinata / Base del castillo */}
      <rect x="16" y="122" width="148" height="4" rx="2" fill={`url(#${mainGrad})`} />
      <rect x="26" y="128" width="128" height="3" rx="1.5" fill={`url(#${goldGrad})`} opacity="0.85" />
    </svg>
  );
}