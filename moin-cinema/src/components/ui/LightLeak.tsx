'use client';

import React from 'react';

export default function LightLeak() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden mix-blend-screen opacity-10">
        <div className="light-leak-element absolute h-[150vh] w-[150vw] -left-[25vw] -top-[25vh] opacity-80" />
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .light-leak-element {
          background: radial-gradient(circle at 50% 50%, rgba(201, 169, 110, 0.4) 0%, rgba(212, 98, 42, 0.1) 40%, transparent 60%);
          animation: lightLeakSweep 20s ease-in-out infinite alternate;
        }
        @keyframes lightLeakSweep {
          0% { transform: translate(-20%, -10%) scale(1); opacity: 0.5; }
          50% { transform: translate(10%, 20%) scale(1.2); opacity: 0.8; }
          100% { transform: translate(20%, -20%) scale(0.9); opacity: 0.4; }
        }
      `}} />
    </>
  );
}
