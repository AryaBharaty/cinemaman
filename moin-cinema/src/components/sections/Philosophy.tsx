'use client';

import { motion } from 'framer-motion';

const quotes = [
  "Cinema is not entertainment. It is the mirror we are too afraid to face.",
  "A story well told can heal more than any surgery.",
  "The best films do not give answers. They teach us to love the questions.",
  "Every human being is a story waiting to be witnessed."
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-[#050505] text-white">
      {/* Background Noise for Cinematic Feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

      <div className="flex flex-col">
        {quotes.map((quote, index) => (
          <div 
            key={index} 
            className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 md:px-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-200px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="max-w-4xl text-center relative z-10"
            >
              <div className="text-[#c9a96e] font-playfair text-6xl md:text-8xl opacity-50 mb-6 leading-none">
                "
              </div>
              <h2 className="font-cormorant text-3xl md:text-5xl lg:text-6xl leading-snug md:leading-tight italic font-light">
                {quote}
              </h2>
              
              {index === quotes.length - 1 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 1 }}
                  className="mt-12 text-[#c9a96e] font-inter text-sm tracking-[0.2em] uppercase"
                >
                  — Dr. Moinuddin Mohammed
                </motion.div>
              )}
            </motion.div>

            {/* Separator Line */}
            {index !== quotes.length - 1 && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
