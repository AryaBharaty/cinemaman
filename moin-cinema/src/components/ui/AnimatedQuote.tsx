'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedQuoteProps {
  quote: string;
  author?: string;
  className?: string;
}

export default function AnimatedQuote({ quote, author, className = '' }: AnimatedQuoteProps) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <motion.div
        className="text-[#c9a96e] text-6xl font-serif mb-4"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        "
      </motion.div>
      <motion.p
        className="font-serif text-3xl md:text-5xl text-white leading-tight"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
      >
        {quote}
      </motion.p>
      {author && (
        <motion.p
          className="mt-6 font-sans text-sm tracking-[0.2em] uppercase text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          — {author}
        </motion.p>
      )}
    </div>
  );
}
