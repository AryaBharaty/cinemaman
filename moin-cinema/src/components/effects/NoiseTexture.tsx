'use client';

import React from 'react';

export default function NoiseTexture() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-screen w-screen opacity-[0.03]">
      <svg className="h-full w-full">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
