'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Link from 'next/link';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export default function MagneticButton({ children, className = '', href }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement | any>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = button.getBoundingClientRect();
      const x = (e.clientX - (left + width / 2)) * 0.3; // max displacement factor
      const y = (e.clientY - (top + height / 2)) * 0.3;

      gsap.to(button, {
        x: x,
        y: y,
        duration: 0.4,
        ease: 'power3.out'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)'
      });
    };

    button.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(button);
    };
  }, []);

  const combinedClass = `magnetic-btn inline-block ${className}`;

  if (href) {
    return (
      <Link href={href} ref={buttonRef} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button ref={buttonRef} className={combinedClass}>
      {children}
    </button>
  );
}
