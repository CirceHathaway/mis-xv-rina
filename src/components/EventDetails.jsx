// src/components/EventDetails.jsx
import React from 'react';
import AnimatedSection from './AnimatedSection';
import CornerSparkles from './CornerSparkles';

export default function EventDetails({ onOpenModal }) {
  return (
    <>
      {/* SECCIÓN 1: Celebración */}
      <section id="detalles" className="section visible">
        <CornerSparkles />
        
        <h2>Celebración</h2>
        <div className="big-date-container">
          <div className="date-day-name">DOMINGO</div>
          <div className="date-number-big">7</div>
          <div className="date-month-year">de Febrero, 2027</div>
          <div className="time-box-styled"><div className="time-text">21:00 Hs</div></div>
          
          <button className="btn" style={{ marginTop: '15px', padding: '10px 30px', fontSize: '0.9rem' }} onClick={() => onOpenModal('calendar')}>
            <i className="far fa-calendar-alt"></i> Agendar
          </button>
        </div>
      </section>

      {/* SECCIÓN 2: Lugar de Encuentro (provisional) */}
      <AnimatedSection>
        <h2>Lugar de Encuentro</h2>
        <div className="venue-subtitle">Te espero en...</div>
        <div className="venue-name">Salón "Antimi Eventos"</div>
        <div className="venue-address">Rosario 4570, Adolfo Sourdeaux, Buenos Aires</div>
        
        <button className="btn" style={{ padding: '15px 35px', fontSize: '1rem' }} onClick={() => onOpenModal('map')}>
          ¿Cómo Llegar?
        </button>
      </AnimatedSection>
    </>
  );
}