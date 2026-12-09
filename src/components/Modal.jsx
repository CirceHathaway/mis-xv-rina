// src/components/Modal.jsx
import React from 'react';
import CornerSparkles from './CornerSparkles';

export default function Modal({ title, onClose, children }) {
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay active" onClick={handleOverlayClick}>
      <div className="modal-content">
        <CornerSparkles />

        {/* Botón de cierre */}
        <div className="close-modal" onClick={onClose}>
          <i className="fas fa-times"></i>
        </div>
        
        {/* Título dinámico */}
        <h2 className="modal-title">{title}</h2>
        
        {/* Contenido inyectado (el mapa o el calendario) */}
        {children}
        
      </div>
    </div>
  );
}