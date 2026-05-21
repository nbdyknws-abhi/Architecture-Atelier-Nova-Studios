import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectGalleryModal } from './ProjectGalleryModal';

export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  images: string[];
  size: string;
  gridClass: string;
  parallaxSpeed: number;
}

const projectsData: Project[] = [
  {
    id: "01",
    title: "FJORD PAVILION",
    location: "OSLO, NORWAY",
    year: "2026",
    images: [
      "/gallery/fjord_1_1779386017332.png",
      "/gallery/fjord_2_1779386034241.png",
      "/gallery/fjord_3_1779386050326.png"
    ],
    size: "820 m²",
    gridClass: "col-span-12 md:col-span-7 md:mt-0",
    parallaxSpeed: -60,
  },
  {
    id: "02",
    title: "SOLIS RESIDENCE",
    location: "MALLORCA, SPAIN",
    year: "2025",
    images: [
      "/gallery/solis_1_1779386069549.png",
      "/gallery/solis_2_1779386088550.png",
      "/gallery/solis_3_1779386107135.png"
    ],
    size: "1,240 m²",
    gridClass: "col-span-12 md:col-span-5 md:mt-24",
    parallaxSpeed: 40,
  },
  {
    id: "03",
    title: "THE OBSIDIAN MONOLITH",
    location: "HOKKAIDO, JAPAN",
    year: "2025",
    images: [
      "/gallery/obsidian_1_1779386122053.png",
      "/gallery/obsidian_2_1779386138067.png",
      "/gallery/obsidian_3_1779386154162.png"
    ],
    size: "450 m²",
    gridClass: "col-span-12 md:col-span-5 md:mt-0",
    parallaxSpeed: -30,
  },
  {
    id: "04",
    title: "AETHER GALLERY",
    location: "BERLIN, GERMANY",
    year: "2024",
    images: [
      "/gallery/aether_1_1779386170826.png",
      "/gallery/aether_2_1779386191801.png",
      "/gallery/aether_3_1779386204972.png"
    ],
    size: "3,100 m²",
    gridClass: "col-span-12 md:col-span-7 md:-mt-12",
    parallaxSpeed: 50,
  },
];

const ProjectCard: React.FC<{ project: Project, onClick: () => void }> = ({ project, onClick }) => {
  const cardRef = useRef<HTMLButtonElement>(null);

  // Core scroll linked parallax effect for images inside the container
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const yVal = useTransform(scrollYProgress, [0, 1], [-project.parallaxSpeed, project.parallaxSpeed]);

  return (
    <button
      onClick={onClick}
      ref={cardRef}
      className={`group relative flex flex-col justify-end w-full overflow-hidden mb-12 md:mb-0 cursor-pointer text-left ${project.gridClass}`}
    >
      {/* Aspect Ratio Container for Image */}
      <div className="relative aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden bg-charcoal border border-borderMuted">
        
        {/* Parallax Image */}
        <motion.img
          src={project.images[0]}
          alt={project.title}
          style={{ y: yVal }}
          className="absolute -top-[10%] left-0 w-full h-[120%] object-cover grayscale contrast-[1.05] brightness-[0.7] group-hover:brightness-[0.9] group-hover:scale-105 transition-all duration-[1.8s] ease-[0.16,1,0.3,1]"
        />

        {/* Dynamic Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-black/20 opacity-90 transition-opacity duration-700 group-hover:opacity-75" />

        {/* Hover-reactive visual accent line */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-accent scale-x-0 origin-left transition-transform duration-700 ease-[0.16,1,0.3,1] group-hover:scale-x-100" />
      </div>

      {/* Project Metadata Text */}
      <div className="mt-5 flex flex-col space-y-1 z-10 w-full">
        <div className="flex justify-between items-baseline">
          <span className="text-[10px] tracking-superwide text-sand/60">
            {project.id} &mdash; {project.location}
          </span>
          <span className="text-[9px] tracking-superwide text-sand/40 font-mono">
            {project.size}
          </span>
        </div>

        <div className="flex justify-between items-center group-hover:translate-x-1 transition-transform duration-500 ease-out">
          <h3 className="font-serif text-xl md:text-2xl text-bone tracking-wider font-light group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <div className="h-8 w-8 rounded-full border border-borderMuted group-hover:border-accent flex items-center justify-center transition-colors duration-500">
            <ArrowUpRight className="w-4 h-4 text-sand group-hover:text-accent transition-colors duration-300" />
          </div>
        </div>

        <div className="flex justify-between text-[10px] tracking-superwide text-sand/50 border-t border-borderMuted/30 pt-2 mt-2">
          <span>YEAR: {project.year}</span>
          <span className="text-accent/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            VIEW GALLERY
          </span>
        </div>
      </div>
    </button>
  );
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 lg:py-36 bg-background px-6 lg:px-12 border-b border-borderMuted">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 border-b border-borderMuted/45 pb-8">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-superwide text-accent font-semibold mb-2">
              PORTFOLIO
            </span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-bone font-light tracking-wide">
              FEATURED WORKS
            </h2>
          </div>
          <p className="text-xs md:text-sm tracking-wide text-sand max-w-md mt-4 md:mt-0 font-light leading-relaxed">
            A curated selection of spatial envelopes exploring structural clarity, landscape integration, and local material expressions.
          </p>
        </div>

        {/* Responsive Asymmetric Projects Grid */}
        <div className="grid grid-cols-12 gap-y-16 md:gap-x-12 lg:gap-x-20">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
          ))}
        </div>
        
      </div>

      <ProjectGalleryModal 
        key={selectedProject?.id || 'empty'}
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />
    </section>
  );
};
export default Projects;
