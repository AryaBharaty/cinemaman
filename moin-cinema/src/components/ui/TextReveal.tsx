'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}

export default function TextReveal({ children, className = '', delay = 0, as: Component = 'p' }: TextRevealProps) {
  const MotionComponent = motion(Component);

  return (
    <div className="overflow-hidden">
      <MotionComponent
        className={className}
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, delay: delay, ease: [0.33, 1, 0.68, 1] as const }}
      >
        {children}
      </MotionComponent>
    </div>
  );
}
