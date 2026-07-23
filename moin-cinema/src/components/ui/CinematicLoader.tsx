'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicLoaderProps {
  onComplete?: () => void;
}

export default function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    // Unblock the main site rendering immediately
    if (onComplete) onComplete();

    // Keep the text visible for 5.5 seconds, then trigger the slow fade out
    const timer = setTimeout(() => {
      setShowOverlay(false);
    }, 5500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          className="fixed inset-0 z-[1000] pointer-events-none flex flex-col items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }} // 2-second slow fade out
        >
          <div className="absolute inset-0 flex flex-col justify-between py-10 opacity-20">
            <motion.div 
              className="w-full h-4 border-y border-white/20 flex gap-4 overflow-hidden px-4"
              animate={{ x: [0, -100] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            >
              {[...Array(20)].map((_, i) => (
                <div key={i} className="w-2 h-full border-r border-white/20" />
              ))}
            </motion.div>
            <motion.div 
              className="w-full h-4 border-y border-white/20 flex gap-4 overflow-hidden px-4"
              animate={{ x: [-100, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            >
              {[...Array(20)].map((_, i) => (
                <div key={i} className="w-2 h-full border-r border-white/20" />
              ))}
            </motion.div>
          </div>

          <motion.div 
            className="relative z-10 flex flex-col items-center text-center drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }} // Slow fade in
          >
            <h1 className="font-serif text-4xl md:text-6xl text-white mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
              Dr. Moinuddin Mohammed
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-[#e8e4df] drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
              Film Director · Screenwriter · Storyteller
            </p>
            <motion.div 
              className="mt-8 h-[1px] bg-[#c9a96e] shadow-[0_0_10px_rgba(201,169,110,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
