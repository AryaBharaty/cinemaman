'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if device is touch
    const checkMobile = () => {
      setIsMobile(('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (isMobile) return;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(innerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
      });
      gsap.to(outerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button')) {
        gsap.to(outerRef.current, { scale: 1.5, borderColor: '#c9a96e', duration: 0.3 });
      } else {
        gsap.to(outerRef.current, { scale: 1, borderColor: '#c9a96e', duration: 0.3 });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleHover);
      gsap.killTweensOf(outerRef.current);
      gsap.killTweensOf(innerRef.current);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div 
        ref={outerRef} 
        className="pointer-events-none fixed top-0 left-0 z-[100] h-10 w-10 -ml-5 -mt-5 rounded-full border border-[#c9a96e] mix-blend-difference" 
      />
      <div 
        ref={innerRef} 
        className="pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 -ml-[3px] -mt-[3px] rounded-full bg-[#c9a96e]" 
      />
    </>
  );
}
