import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ProcessStep {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  details: string[];
}

const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "SITE ARCHAEOLOGY",
    subtitle: "CONVENTIONAL CONTEXT & GEOLOGY",
    description: "Every structure is born from its landscape. We begin with a rigorous analysis of sunlight paths, regional soil geology, micro-climate fluctuations, and the cultural history of the geographic site.",
    image: "/gallery/solis_1_1779386069549.png",
    details: ["Topographical Vector Mapping", "Sunlight Trajectory Audits", "Locally-Sourced Material Audits"]
  },
  {
    num: "02",
    title: "SPATIAL CHOREOGRAPHY",
    subtitle: "SCHEMATIC GEOMETRY & VOLUMES",
    description: "We sculpt spaces to orchestrate human motion. By shaping volumes with physical plaster models and digital light models, we balance structural proportions, spatial transitions, and visual focus points.",
    image: "/gallery/aether_3_1779386204972.png",
    details: ["Scale Plaster Casting", "Natural Illumination Optimization", "Structural Load Path Schemes"]
  },
  {
    num: "03",
    title: "MATERIAL TECTONICS",
    subtitle: "EXPERIMENTATION & PROTOTYPING",
    description: "Architecture must be tactile. We experiment with custom limestone concretes, sandblasted timbers, and patinated metals. Each material is subjected to light and weathering test runs to predict aging.",
    image: "/gallery/obsidian_3_1779386154162.png",
    details: ["Limestone Aggregate Casting", "Acid Etch Texture Trials", "Micro-climate Durability Runs"]
  },
  {
    num: "04",
    title: "TECTONIC CURATION",
    subtitle: "PRECISION ASSEMBLY & DETAIL",
    description: "The execution phase is a choreography of craftsmanship. We coordinate tolerances down to the millimeter, ensuring seamless shadow-gaps, hidden structural joins, and tailored light recesses.",
    image: "/gallery/fjord_3_1779386050326.png",
    details: ["Millimeter Alignment Control", "Concealed Joints Detailing", "Bespoke Lighting Integration"]
  }
];

export const Process: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="process" className="relative py-24 lg:py-36 bg-background px-6 lg:px-12 border-b border-borderMuted select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 pb-8 border-b border-borderMuted/45">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-superwide text-accent font-semibold mb-2">
              METHODOLOGY
            </span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-bone font-light tracking-wide">
              STUDIO PROCESS
            </h2>
          </div>
          <p className="text-xs md:text-sm tracking-wide text-sand max-w-md mt-4 md:mt-0 font-light leading-relaxed">
            A meticulous journey from geological foundation to structural precision, detailing how thoughts solidify into permanence.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Side: Dynamic Structural Image Panel */}
          <div className="lg:col-span-6 xl:col-span-5 relative flex flex-col justify-between">
            <div className="relative lg:sticky lg:top-28 w-full aspect-video md:aspect-[16/9] lg:aspect-[4/5] bg-charcoal border border-borderMuted overflow-hidden flex items-center justify-center">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={processSteps[activeIndex].image}
                    alt={processSteps[activeIndex].title}
                    className="w-full h-full object-cover grayscale brightness-[0.45] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-black/20" />
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Technical Wire Overlay */}
              <div className="absolute top-6 left-6 z-10 flex flex-col space-y-1 font-mono text-[8px] text-accent tracking-widest font-semibold uppercase">
                <span>COORD SYSTEM ACTIVE</span>
                <span className="text-sand/40">NODE REFERENCE // {processSteps[activeIndex].num}</span>
              </div>

              <div className="absolute bottom-6 right-6 z-10 flex items-center space-x-2 text-[8px] text-sand/60 tracking-superwide uppercase">
                <span>0{activeIndex + 1}</span>
                <div className="w-8 h-[1px] bg-accent/50" />
                <span>0{processSteps.length}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Accordion Selector */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-start space-y-4">
            {processSteps.map((step, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={step.num}
                  className={`border-b border-borderMuted/40 transition-colors duration-500 py-6 cursor-pointer ${
                    isOpen ? 'border-accent/40' : 'hover:border-sand/45'
                  }`}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  {/* Accordion Trigger */}
                  <div className="flex items-center justify-between text-left">
                    <div className="flex items-start space-x-6">
                      <span className={`font-serif text-lg tracking-wider transition-colors duration-300 mt-1 ${
                        isOpen ? 'text-accent font-medium' : 'text-sand/55'
                      }`}>
                        {step.num}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-xs uppercase tracking-superwide text-sand/40 mb-1">
                          {step.subtitle}
                        </span>
                        <h3 className={`font-serif text-xl md:text-2xl tracking-wider font-light transition-colors duration-300 ${
                          isOpen ? 'text-bone font-medium' : 'text-bone/70'
                        }`}>
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="text-sand/50"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </div>

                  {/* Accordion Expansion */}
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pl-12 pr-6 pt-4 flex flex-col space-y-6">
                      <p className="text-xs md:text-sm text-sand leading-relaxed font-light">
                        {step.description}
                      </p>
                      
                      {/* Sub-parameters */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        {step.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex flex-col space-y-1">
                            <span className="text-[7px] text-accent tracking-widest uppercase font-mono font-semibold">
                              PARAMETER 0{dIdx + 1}
                            </span>
                            <span className="text-[10px] text-bone/85 tracking-wide uppercase font-light">
                              {detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
export default Process;
