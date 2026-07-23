'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  direction?: 'left' | 'right' | 'up' | 'down';
}

export default function ImageReveal({ src, alt, className = '', direction = 'up' }: ImageRevealProps) {
  const getInitialMask = () => {
    switch (direction) {
      case 'left': return { x: '0%' };
      case 'right': return { x: '0%' };
      case 'up': return { y: '0%' };
      case 'down': return { y: '0%' };
    }
  };

  const getAnimateMask = () => {
    switch (direction) {
      case 'left': return { x: '100%' };
      case 'right': return { x: '-100%' };
      case 'up': return { y: '100%' };
      case 'down': return { y: '-100%' };
    }
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
      />
      <motion.div
        className="absolute inset-0 bg-[#121212] z-10 origin-left"
        initial={getInitialMask()}
        whileInView={getAnimateMask()}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.83, 0, 0.17, 1] as const }}
      />
    </div>
  );
}
