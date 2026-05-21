import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Project } from './Projects';

export interface ProjectGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

export const ProjectGalleryModal: React.FC<ProjectGalleryModalProps> = ({ isOpen, onClose, project }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!project) return null;

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md select-none"
        >
          {/* Top Bar */}
          <div className="absolute top-0 w-full p-6 lg:p-12 flex justify-between items-center z-10">
            <div className="flex flex-col">
              <span className="text-[10px] tracking-superwide text-accent font-semibold">
                {project.id} // {project.location}
              </span>
              <h2 className="font-serif text-xl md:text-3xl text-bone tracking-widest font-light mt-1">
                {project.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="group p-3 hover:bg-white/5 rounded-full transition-colors duration-300"
            >
              <X className="w-6 h-6 text-sand group-hover:text-accent transition-colors duration-300" />
            </button>
          </div>

          {/* Center Image Slider */}
          <div className="relative w-full max-w-7xl mx-auto h-[60vh] md:h-[80vh] flex items-center justify-center px-6 md:px-24">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={project.images[currentIndex]}
                alt={`${project.title} slide ${currentIndex + 1}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-contain max-h-full drop-shadow-2xl"
              />
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          {project.images.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 p-3 group"
              >
                <ChevronLeft className="w-8 h-8 text-sand/50 group-hover:text-bone transition-colors duration-300" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 p-3 group"
              >
                <ChevronRight className="w-8 h-8 text-sand/50 group-hover:text-bone transition-colors duration-300" />
              </button>
            </>
          )}

          {/* Bottom Counter */}
          <div className="absolute bottom-6 md:bottom-12 w-full flex justify-center">
            <span className="text-[10px] tracking-superwide text-sand/60 font-mono">
              0{currentIndex + 1} / 0{project.images.length}
            </span>
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default ProjectGalleryModal;
