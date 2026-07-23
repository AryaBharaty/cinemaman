'use client';

import React from 'react';

export default function FilmGrain() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 h-screen w-screen overflow-hidden opacity-[0.04] mix-blend-overlay">
      <svg className="h-full w-full opacity-50 mix-blend-overlay">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          20% { transform: translate(-15%, 5%); }
          30% { transform: translate(7%, -25%); }
          40% { transform: translate(-5%, 25%); }
          50% { transform: translate(-15%, 10%); }
          60% { transform: translate(15%, 0%); }
          70% { transform: translate(0%, 15%); }
          80% { transform: translate(3%, 35%); }
          90% { transform: translate(-10%, 10%); }
        }
        .grain-animate {
          animation: grain 8s steps(10) infinite;
        }
      `}} />
    </div>
  );
}
