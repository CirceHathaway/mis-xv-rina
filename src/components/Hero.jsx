// src/components/Hero.jsx
import React from 'react';
import separadorHorizontal from '../assets/image_24.png';
import CastleIcon from './CastleIcon';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-center-layout">
        <div className="hero-text-content">
          <CastleIcon className="hero-castle" />

          <div className="top-title">Mis XV Años</div>
          <h1>Rina</h1>
          
          <div className="hero-quote">
            <i className="fas fa-quote-left"></i>
            Te invito a ser parte de la alegría de una noche que será mágica e inolvidable para mí.
            <i className="fas fa-quote-right"></i>
          </div>
        </div>
      </div>
      
      <div className="horizontal-separator-container">
        <img src={separadorHorizontal} className="horizontal-separator-img" alt="" />
      </div>
    </header>
  );
}