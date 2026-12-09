// src/components/CornerSparkles.jsx
import React from 'react';

function SparkleCluster({ flipX = false, flipY = false }) {
  const transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;

  return (
    <svg
      viewBox="0 0 90 90"
      width="100%"
      height="100%"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible', display: 'block' }}
    >
      <g transform="translate(45, 45)">
        <g transform={transform}>
          <g transform="translate(-45, -45)">
            {/* 1. Destello principal celeste cristal */}
            <g
              style={{
                filter:
                  'drop-shadow(0 0 6px rgba(177, 222, 245, 0.95)) drop-shadow(0 0 14px rgba(59, 139, 189, 0.65))',
              }}
            >
              {/* Rayos principales de 4 puntas */}
              <path
                d="M28 4 L30.8 25.2 L52 28 L30.8 30.8 L28 52 L25.2 30.8 L4 28 L25.2 25.2 Z"
                fill="#ffffff"
              />
              {/* Rayos diagonales prismáticos */}
              <path
                d="M15 15 L26.8 26.2 L41 15 L29.8 26.8 L41 41 L29.2 29.8 L15 41 L26.2 29.2 Z"
                fill="#8CC5E8"
                fillOpacity="0.82"
              />
              {/* Faceta central */}
              <polygon points="28,20 34,28 28,36 22,28" fill="#D7EAF6" />
              <circle cx="28" cy="28" r="2.4" fill="#ffffff" />
            </g>

            {/* 2. Destello secundario dorado (derecha) */}
            <g
              style={{
                filter: 'drop-shadow(0 0 6px rgba(253, 227, 156, 0.9))',
              }}
            >
              <path
                d="M62 12 L63.6 22.4 L74 24 L63.6 25.6 L62 36 L60.4 25.6 L50 24 L60.4 22.4 Z"
                fill="#FFF6D6"
              />
              <polygon points="62,19 65.5,24 62,29 58.5,24" fill="#FDE39C" />
            </g>

            {/* 3. Destello pequeño celeste hielo (abajo) */}
            <g
              style={{
                filter: 'drop-shadow(0 0 5px rgba(215, 234, 246, 0.9))',
              }}
            >
              <path
                d="M22 55 L23.2 62.8 L31 64 L23.2 65.2 L22 73 L20.8 65.2 L13 64 L20.8 62.8 Z"
                fill="#D7EAF6"
              />
              <circle cx="22" cy="64" r="1.4" fill="#ffffff" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function CornerSparkles() {
  return (
    <>
      <div className="corner-sparkle-cluster corner-top-left" aria-hidden="true">
        <SparkleCluster />
      </div>
      <div className="corner-sparkle-cluster corner-top-right" aria-hidden="true">
        <SparkleCluster flipX />
      </div>
      <div className="corner-sparkle-cluster corner-bottom-left" aria-hidden="true">
        <SparkleCluster flipY />
      </div>
      <div className="corner-sparkle-cluster corner-bottom-right" aria-hidden="true">
        <SparkleCluster flipX flipY />
      </div>
    </>
  );
}