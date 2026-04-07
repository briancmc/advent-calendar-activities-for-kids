// SnowOverlay.tsx
import React from 'react';
import './snow.css';

export default function SnowOverlay() {
  const flakes = Array.from({ length: 40 }); // number of flakes

  return (
    <div className="snow-container">
      {flakes.map((_, i) => {
        const size = 4 + Math.random() * 8; // random size 4–12px
        const left = Math.random() * 100;   // random horizontal position
        const duration = 6 + Math.random() * 10; // random fall speed
        const delay = Math.random() * 5;    // stagger start

        return (
          <div
            key={i}
            className="snowflake"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`
            }}
          ></div>
        );
      })}
    </div>
  );
}
