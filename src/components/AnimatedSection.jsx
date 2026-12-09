// src/components/AnimatedSection.jsx
import React, { useEffect, useRef } from 'react';
import CornerSparkles from './CornerSparkles';

export default function AnimatedSection({ children, id, style }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <section id={id} ref={sectionRef} className="section" style={style}>
      <CornerSparkles />
      {children}
    </section>
  );
}