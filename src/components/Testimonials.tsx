import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  project: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Atelier Nova doesn't just assemble structures; they choreograph light. Living in the Solis Residence feels like residing inside a sundial—a constant, silent conversation between the path of the sun, raw travertine, and the ocean horizon.",
    author: "ELENA ROSTOVA",
    role: "PATRON",
    project: "SOLIS RESIDENCE",
    date: "OCTOBER 2025"
  },
  {
    quote: "Their precision is almost monastic. The Fjord Pavilion has become a sanctuary for our sculpture collection. They managed to achieve a weightless monumentalism that respects the water and grounds the artwork.",
    author: "MARCUS VANCE",
    role: "CURATOR",
    project: "VANCE ART FOUNDATION",
    date: "MARCH 2026"
  },
  {
    quote: "Every joint is hidden, every single structural element is intentional. They worked with local artisans for eighteen months, treating rough concrete like fine marble. The result is a masterpiece of thermal and visual serenity.",
    author: "HIDETOSHI KENZO",
    role: "FOUNDER",
    project: "OBSIDIAN BASALT MONOLITH",
    date: "DECEMBER 2025"
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0); // -1: Left, 1: Right

  const slideNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slidePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // Crossfade sliding variants
  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 30 : -30,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -30 : 30,
      transition: {
        duration: 0.6,
        ease: [0.7, 0, 0.84, 0] as const,
      },
    }),
  };

  return (
    <section id="testimonials" className="relative py-24 lg:py-36 bg-[#0B0B0C] px-6 lg:px-12 border-b border-borderMuted select-none overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col justify-between h-full min-h-[450px]">
        
        {/* Header Label */}
        <div className="flex items-center space-x-4 mb-16">
          <span className="text-[10px] tracking-superwide text-accent font-semibold">
            02 // RESONANCE
          </span>
          <div className="h-[1px] w-12 bg-borderMuted" />
          <span className="text-xs uppercase tracking-superwide text-sand/60">
            PATRON TESTIMONIALS
          </span>
        </div>

        {/* Carousel Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
          
          {/* Big Quote Symbol & Quote Text */}
          <div className="lg:col-span-8 relative flex flex-col">
            <span className="absolute -top-12 -left-4 font-serif text-[120px] leading-none text-accent/10 pointer-events-none select-none">
              “
            </span>
            
            <div className="relative min-h-[220px] md:min-h-[160px] flex items-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.p
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="font-serif text-xl md:text-2xl lg:text-3xl text-bone/90 font-light leading-relaxed tracking-wide italic"
                >
                  {testimonials[currentIndex].quote}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Author Credit */}
            <div className="mt-8 flex items-baseline space-x-4 border-t border-borderMuted/30 pt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:space-x-4"
                >
                  <span className="text-xs uppercase tracking-superwide text-accent font-semibold">
                    {testimonials[currentIndex].author}
                  </span>
                  <span className="text-[9px] tracking-widest text-sand/50 uppercase mt-1 sm:mt-0">
                    {testimonials[currentIndex].role} &mdash; {testimonials[currentIndex].project}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Dynamic Slider controls & numbers */}
          <div className="lg:col-span-4 flex flex-col lg:items-end justify-between self-end lg:self-center">
            
            {/* Number indicators */}
            <div className="flex items-baseline space-x-2 mb-8 lg:mb-12 font-mono">
              <span className="text-accent text-2xl font-light">0{currentIndex + 1}</span>
              <span className="text-sand/30 text-xs">/</span>
              <span className="text-sand/50 text-xs">0{testimonials.length}</span>
            </div>

            {/* Button Controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={slidePrev}
                className="w-12 h-12 rounded-full border border-borderMuted hover:border-accent hover:text-accent text-sand flex items-center justify-center transition-all duration-300 group focus:outline-none"
                aria-label="Previous quote"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-300" />
              </button>
              
              <button
                onClick={slideNext}
                className="w-12 h-12 rounded-full border border-borderMuted hover:border-accent hover:text-accent text-sand flex items-center justify-center transition-all duration-300 group focus:outline-none"
                aria-label="Next quote"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
              </button>
            </div>

            <div className="mt-8 hidden lg:block text-right">
              <span className="text-[8px] text-sand/40 tracking-superwide uppercase">
                PATRON STATEMENT // {testimonials[currentIndex].date}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
export default Testimonials;
