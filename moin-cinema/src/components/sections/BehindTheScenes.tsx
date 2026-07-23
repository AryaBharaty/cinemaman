'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const stories = [
  {
    id: 1,
    title: 'The Writing Process',
    image: '/images/bts/screenplay-desk.jpg',
    text: 'Every film begins not with a camera, but with a single word. In the quiet hours before dawn, stories take their first breath—scribbled in margins, whispered into voice memos, born from the collision of memory and imagination.',
    reverse: false,
  },
  {
    id: 2,
    title: 'On Location',
    image: '/images/films/cinematic-landscape.jpg',
    text: 'A location is never just a backdrop. It is a character—breathing, aging, remembering. The search for the right place is the search for the story\'s soul.',
    reverse: true,
  },
  {
    id: 3,
    title: 'In the Director\'s Chair',
    image: '/images/hero/director-on-set.jpg',
    text: 'Direction is not about control. It is about creating the conditions for truth to emerge—in a glance, a gesture, the space between two words that the script never wrote.',
    reverse: false,
  }
];

export default function BehindTheScenes() {
  return (
    <section id="bts" className="relative py-32 bg-[#050505] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <h2 className="font-playfair text-3xl md:text-4xl tracking-[0.2em] uppercase mb-4">
            BEHIND THE SCENES
          </h2>
          <div className="h-[1px] w-24 bg-[#c9a96e] mx-auto mb-6"></div>
          <p className="font-inter text-gray-400 text-sm md:text-base tracking-widest uppercase">
            Where the magic takes shape
          </p>
        </motion.div>

        {/* Stories List */}
        <div className="space-y-32">
          {stories.map((story, index) => (
            <div key={story.id}>
              <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${story.reverse ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Image Block */}
                <motion.div 
                  initial={{ opacity: 0, x: story.reverse ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full lg:w-3/5 relative aspect-[16/10] overflow-hidden group"
                >
                  <Image 
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale-[30%] contrast-[1.1] brightness-90"
                  />
                  {/* Subtle Film Grain Overlay */}
                  <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>
                </motion.div>

                {/* Text Block */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  className="w-full lg:w-2/5"
                >
                  <h3 className="font-cormorant text-3xl md:text-4xl lg:text-5xl italic mb-6 text-[#c9a96e]">
                    {story.title}
                  </h3>
                  <p className="font-inter text-gray-300 leading-relaxed font-light text-sm md:text-base">
                    {story.text}
                  </p>
                </motion.div>
                
              </div>

              {/* Divider (except after last) */}
              {index !== stories.length - 1 && (
                <div className="w-full h-16 flex items-center justify-center mt-32 opacity-20">
                  <div className="w-full max-w-md border-t border-dashed border-white/50 relative">
                    <div className="absolute left-0 -top-[3px] w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="absolute right-0 -top-[3px] w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
