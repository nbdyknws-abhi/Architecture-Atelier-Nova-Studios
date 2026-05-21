import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Philosophy: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Material panel parallax panning
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  const quoteText = "Space is only defined when light interacts with raw material. We do not impose form; we liberate structure, carving quiet voids out of concrete, limestone, and shadow to ground the human spirit.";

  // Stagger configurations for words
  const wordVariants = {
    hidden: { opacity: 0.15, y: 15 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: custom * 0.03,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  return (
    <section
      id="philosophy"
      ref={containerRef}
      className="relative py-28 lg:py-44 bg-background px-6 lg:px-12 border-b border-borderMuted select-none overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Manifesto Text */}
        <div className="lg:col-span-7 flex flex-col space-y-8">
          <div className="flex items-center space-x-4">
            <span className="text-[10px] tracking-superwide text-accent font-semibold">
              01 // ESSENCE
            </span>
            <div className="h-[1px] w-12 bg-borderMuted" />
          </div>
          
          <h2 className="font-serif text-xs md:text-sm uppercase tracking-superwide text-sand/60">
            DESIGN PHILOSOPHY
          </h2>

          <motion.div
            style={{ opacity: textOpacity }}
            viewport={{ once: false, margin: "-10%" }}
            className="flex flex-wrap text-2xl md:text-3xl lg:text-4xl font-serif font-light text-bone leading-relaxed tracking-wide"
          >
            {quoteText.split(' ').map((word, index) => (
              <motion.span
                key={index}
                custom={index}
                variants={wordVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-15%" }}
                className="mr-3 mb-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          <div className="border-t border-borderMuted/30 pt-6 mt-4 flex flex-col sm:flex-row justify-between text-[10px] tracking-superwide text-sand/50">
            <span>CORE PRINCIPLE: INTEGRITY OF SITE</span>
            <span className="mt-2 sm:mt-0">ESTABLISHED IN OSLO, 2018</span>
          </div>
        </div>

        {/* Right Side: Textured Concrete/Limestone Panel */}
        <div className="lg:col-span-5 w-full flex flex-col items-center">
          <div className="relative w-full aspect-[4/5] overflow-hidden bg-charcoal border border-borderMuted">
            
            {/* Texture parallax element */}
            <motion.img
              src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1500&auto=format&fit=crop"
              alt="Raw Architectural Concrete Texture"
              style={{ y: imgY }}
              className="absolute -top-[10%] left-0 w-full h-[120%] object-cover grayscale brightness-[0.55] contrast-[1.1] scale-105"
            />

            {/* Accent Shadow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-background/95 via-transparent to-transparent" />
            
            {/* Absolute positioning of coordinates label */}
            <div className="absolute bottom-6 left-6 z-10 flex flex-col space-y-1">
              <span className="font-mono text-[8px] text-accent tracking-widest font-semibold uppercase">
                MATERIAL STUDY 048B
              </span>
              <span className="text-[9px] text-bone/60 tracking-widest uppercase">
                LIGHT ON POROUS LIMESTONE
              </span>
            </div>
            
            {/* Top right label */}
            <div className="absolute top-6 right-6 z-10">
              <span className="text-[8px] text-sand/40 tracking-widest uppercase border border-borderMuted/60 px-2 py-1 rounded-[1px]">
                ATELIER STUDIOS
              </span>
            </div>
          </div>
          
          <span className="text-[9px] text-sand/40 tracking-superwide uppercase mt-4 text-center">
            FIGURE 01.3 &mdash; GEOMETRIC INTERACTION OF SHADOWS
          </span>
        </div>
        
      </div>
    </section>
  );
};
export default Philosophy;
