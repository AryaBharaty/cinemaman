'use client';

import React, { useEffect, useRef } from 'react';

export default function MouseLight() {
  const lightRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Check if it's a mobile device
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let reqId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;

      if (lightRef.current) {
        lightRef.current.style.transform = `translate(${currentX}px, ${currentY}px)`;
      }

      reqId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    reqId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(reqId);
    };
  }, []);

  return (
    <div 
      ref={lightRef}
      className="pointer-events-none fixed top-0 left-0 z-1 hidden md:block w-[400px] h-[400px] rounded-full -ml-[200px] -mt-[200px] opacity-[0.04]"
      style={{
        background: 'radial-gradient(circle, #c9a96e 0%, transparent 70%)',
        willChange: 'transform'
      }}
    />
  );
}
