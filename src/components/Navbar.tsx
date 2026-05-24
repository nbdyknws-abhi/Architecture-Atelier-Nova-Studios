import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ href, label, onClick }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    if (onClick) onClick();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="text-xs uppercase tracking-superwide text-sand hover:text-bone font-medium transition-colors duration-300 link-underline"
    >
      {label}
    </a>
  );
};

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Full-screen overlay menu animations
  const menuVariants = {
    initial: { opacity: 0, y: '-100%' },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const, // easeOutExpo
      },
    },
    exit: {
      opacity: 0,
      y: '-100%',
      transition: {
        duration: 0.6,
        ease: [0.7, 0, 0.84, 0] as const, // easeInExpo
      },
    },
  };

  const linkContainerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const linkItemVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          scrolled
            ? 'bg-background/80 border-borderMuted backdrop-blur-md py-4'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo / Studio Name */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col select-none group"
          >
            <span className="font-serif text-lg tracking-[0.25em] text-bone font-medium leading-none transition-colors duration-300 group-hover:text-accent">
              ATELIER NOVA
            </span>
            <span className="text-[7px] uppercase tracking-[0.45em] text-sand/60 mt-1 leading-none">
              ARCHITECTURAL LABORATORY
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-10">
            <NavLink href="#projects" label="Projects" />
            <NavLink href="#philosophy" label="Philosophy" />
            <NavLink href="#process" label="Process" />
            <NavLink href="#testimonials" label="Patrons" />
            <NavLink href="#awards" label="Awards" />
            <NavLink href="#contact" label="Contact" />
          </div>

          {/* Live Studio Status Indicator */}
          <div className="hidden lg:flex items-center space-x-3 text-[10px] tracking-widest text-sand uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
            </span>
            <span>OSLO // TOKYO // ACTIVE</span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="relative w-10 h-10 flex items-center justify-center md:hidden text-bone focus:outline-none hover:text-accent transition-colors duration-300 z-50"
            aria-label="Toggle navigation menu"
          >
            <motion.div
              animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute"
            >
              <Menu className="w-6 h-6" />
            </motion.div>
            <motion.div
              animate={{ rotate: isOpen ? 0 : -90, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute"
            >
              <X className="w-6 h-6" />
            </motion.div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-[#0C0C0D] z-40 flex flex-col justify-between px-8 py-24 md:hidden"
          >
            <div className="film-grain opacity-40"></div>
            
            {/* Nav List */}
            <motion.div
              variants={linkContainerVariants}
              className="flex flex-col space-y-6 mt-8"
            >
              {[
                { href: '#projects', label: 'Featured Projects' },
                { href: '#philosophy', label: 'Philosophy' },
                { href: '#process', label: 'Our Process' },
                { href: '#testimonials', label: 'Patrons' },
                { href: '#awards', label: 'Awards & Honors' },
                { href: '#contact', label: 'Work With Us' },
              ].map((link) => (
                <motion.div key={link.href} variants={linkItemVariants}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsOpen(false);
                      setTimeout(() => {
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      }, 400);
                    }}
                    className="font-serif text-3xl tracking-wide text-sand hover:text-accent transition-colors duration-300 flex items-center group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="ml-2 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-accent" />
                  </a>
                </motion.div>
              ))}
            </motion.div>

            {/* Bottom info section in Overlay */}
            <div className="border-t border-borderMuted pt-6 flex flex-col space-y-4">
              <div className="text-[10px] tracking-superwide text-sand uppercase">
                Studio Status: Active
              </div>
              <div className="text-xs text-sand/80 font-serif italic">
                “Crafting architectures that serve as portals to silence and structure.”
              </div>
              <div className="flex justify-between text-[9px] tracking-widest text-sand/60">
                <span>LAT: 59.9139° N</span>
                <span>LON: 10.7522° E</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
