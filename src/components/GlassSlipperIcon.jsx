// src/components/GlassSlipperIcon.jsx
import React, { useId } from 'react';

export default function GlassSlipperIcon({ className = '', style = {} }) {
  const uid = useId().replace(/:/g, '');
  const outerGlassGrad = `slipperOuter-${uid}`;
  const innerGlassGrad = `slipperInner-${uid}`;
  const soleHighlightGrad = `slipperSole-${uid}`;
  const wingGrad = `slipperWing-${uid}`;
  const goldGrad = `slipperGold-${uid}`;

  return (
    <svg
      className={className}
      style={{
        filter:
          'drop-shadow(0 0 10px rgba(177, 222, 245, 0.8)) drop-shadow(0 0 22px rgba(59, 139, 189, 0.5))',
        ...style,
      }}
      viewBox="0 0 180 122"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Zapato de cristal con mariposa"
    >
      <defs>
        {/* Cristal exterior translúcido */}
        <linearGradient id={outerGlassGrad} x1="15%" y1="10%" x2="92%" y2="90%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#D7EAF6" stopOpacity="0.82" />
          <stop offset="68%" stopColor="#8CC5E8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#3B8BBD" stopOpacity="0.9" />
        </linearGradient>

        {/* Profundidad interior del zapato */}
        <linearGradient id={innerGlassGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#286287" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#3B8BBD" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#B1DEF5" stopOpacity="0.65" />
        </linearGradient>

        {/* Brillo de suela y arco */}
        <linearGradient id={soleHighlightGrad} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8CC5E8" />
          <stop offset="45%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#D7EAF6" />
        </linearGradient>

        {/* Alas de la mariposa */}
        <linearGradient id={wingGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#D7EAF6" />
          <stop offset="100%" stopColor="#8CC5E8" />
        </linearGradient>

        {/* Detalles dorados */}
        <linearGradient id={goldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF6D6" />
          <stop offset="50%" stopColor="#FDE39C" />
          <stop offset="100%" stopColor="#E6B840" />
        </linearGradient>
      </defs>

      {/* Interior hueco del zapato (lado opuesto para efecto 3D) */}
      <path
        d="M35 34 C56 39, 80 53, 102 74 C78 68, 52 52, 33 34 Z"
        fill={`url(#${innerGlassGrad})`}
        stroke="#B1DEF5"
        strokeWidth="0.9"
      />

      {/* Silueta principal del zapato de cristal */}
      <path
        d="M33 34 C29 48, 30 62, 34 73 C36 83, 36 93, 34 104 L40 104 C41 92, 43 80, 49 71 C58 61, 74 68, 92 86 C110 102, 134 103, 156 95 C140 83, 120 76, 102 74 C78 68, 52 52, 33 34 Z"
        fill={`url(#${outerGlassGrad})`}
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Facetas suaves de cristal tallado en el costado y puntera */}
      <path
        d="M36 45 C52 58, 72 70, 95 79 C75 73, 55 63, 41 59 Z"
        fill="#ffffff"
        fillOpacity="0.28"
      />
      <path
        d="M104 79 C121 81, 137 87, 150 94 C132 97, 114 95, 98 86 Z"
        fill="#ffffff"
        fillOpacity="0.32"
      />

      {/* Línea de brillo en el borde superior y en la curva del arco */}
      <path
        d="M34 35 C53 52, 78 68, 102 74"
        stroke="#ffffff"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M49 71 C58 61, 74 68, 92 86 C110 102, 134 103, 155 95"
        stroke={`url(#${soleHighlightGrad})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Reflejo fino en el taco */}
      <path
        d="M36 68 L36 101"
        stroke="#ffffff"
        strokeWidth="1"
        strokeOpacity="0.8"
        strokeLinecap="round"
      />

      {/* Mariposa de cristal posada en la punta del zapato */}
      <g transform="translate(135, 81) rotate(24)">
        {/* Ala izquierda superior e inferior */}
        <path
          d="M0 0 C-7 -16, -24 -14, -21 -1 C-19 4, -9 4, 0 1 Z"
          fill={`url(#${wingGrad})`}
          stroke="#286287"
          strokeWidth="0.9"
        />
        <path
          d="M0 2 C-10 3, -18 11, -11 17 C-6 20, -2 12, 0 3 Z"
          fill="#B1DEF5"
          fillOpacity="0.92"
          stroke="#286287"
          strokeWidth="0.8"
        />
        <path
          d="M-4 -2 C-10 -8, -16 -7, -15 -2"
          stroke="#ffffff"
          strokeWidth="0.7"
          strokeLinecap="round"
        />

        {/* Ala derecha superior e inferior */}
        <path
          d="M0 0 C7 -16, 24 -14, 21 -1 C19 4, 9 4, 0 1 Z"
          fill={`url(#${wingGrad})`}
          stroke="#286287"
          strokeWidth="0.9"
        />
        <path
          d="M0 2 C10 3, 18 11, 11 17 C6 20, 2 12, 0 3 Z"
          fill="#B1DEF5"
          fillOpacity="0.92"
          stroke="#286287"
          strokeWidth="0.8"
        />
        <path
          d="M4 -2 C10 -8, 16 -7, 15 -2"
          stroke="#ffffff"
          strokeWidth="0.7"
          strokeLinecap="round"
        />

        {/* Cuerpo y antenas doradas */}
        <path d="M-0.8 -4 Q-3 -10 -5.5 -11" stroke="#FDE39C" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M0.8 -4 Q3 -10 5.5 -11" stroke="#FDE39C" strokeWidth="0.9" strokeLinecap="round" />
        <ellipse cx="0" cy="2" rx="1.3" ry="6.5" fill={`url(#${goldGrad})`} />
      </g>

      {/* Destellos mágicos */}
      <path
        d="M159 69 L160.3 73.7 L165 75 L160.3 76.3 L159 81 L157.7 76.3 L153 75 L157.7 73.7 Z"
        fill="#FFF6D6"
      />
      <path
        d="M72 47 L73 50.5 L76.5 51.5 L73 52.5 L72 56 L71 52.5 L67.5 51.5 L71 50.5 Z"
        fill="#ffffff"
      />
    </svg>
  );
}