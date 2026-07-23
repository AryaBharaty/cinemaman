'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GradientOrbProps {
  color: string;
  size: number;
  position: { top?: string | number, left?: string | number, right?: string | number, bottom?: string | number };
  delay?: number;
}

export default function GradientOrb({ color, size, position, delay = 0 }: GradientOrbProps) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none opacity-[0.12]"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(80px)',
        ...position
      }}
      animate={{
        y: [0, -30, 0, 20, 0],
        x: [0, 20, 0, -20, 0],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear",
        delay: delay
      }}
    />
  );
}
