import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';

export const Hero: React.FC = () => {
  const [time, setTime] = useState<string>('');
  const heroRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  // Live time ticker (Oslo Time CET/CEST)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/Oslo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Parallax scroll effect for background image
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacityBackground = useTransform(scrollYProgress, [0, 1], [0.95, 0.4]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '70%']);

  // Ambient mouse-move light trigger
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!lightRef.current || !heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      gsap.to(lightRef.current, {
        '--x': `${x}px`,
        '--y': `${y}px`,
        duration: 2,
        ease: 'power3.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Title Animation with Letter-by-Letter stagger
  const titleLine1 = "ARCHITECTURES";
  const titleLine2 = "OF SILENCE";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.6,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 30, rotateX: 45 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden bg-background flex flex-col justify-between pt-24 pb-12 px-6 lg:px-12 select-none"
    >
      {/* Background Image Container with Parallax & Slow Zoom */}
      <motion.div
        style={{ y: yBackground, opacity: opacityBackground }}
        className="absolute inset-0 w-full h-full scale-[1.05]"
      >
        <img
          src="/gallery/fjord_1_1779386017332.png"
          alt="Minimalist Architecture"
          className="w-full h-full object-cover grayscale brightness-[0.45] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </motion.div>

      {/* Ambient Lighting Overlay */}
      <div
        ref={lightRef}
        className="absolute inset-0 pointer-events-none opacity-60 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle 500px at var(--x, 50vw) var(--y, 45vh), rgba(197, 168, 128, 0.12), transparent 80%)',
        }}
      />

      {/* Atmospheric Vignette overlay */}
      <div className="absolute inset-0 vignette-overlay opacity-80" />

      {/* Top Details / Latitude */}
      <div className="z-10 flex flex-col sm:flex-row justify-between items-start space-y-4 sm:space-y-0 text-[10px] tracking-superwide text-sand/80 uppercase font-medium mt-4">
        <div className="flex flex-col gap-1">
          <span>OSLO ARCHIVE</span>
          <span className="text-[9px] text-sand/40">59.9139° N, 10.7522° E</span>
        </div>
        <div className="text-left sm:text-right flex flex-col gap-1">
          <span>LOCAL ARCHIVE TIME</span>
          <span className="text-accent tabular-nums font-semibold tracking-wider">
            OSLO // {time || "00:00:00"}
          </span>
        </div>
      </div>

      {/* Centered Large Typography */}
      <motion.div
        style={{ y: textY }}
        className="z-10 flex flex-col items-center justify-center text-center my-auto"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col"
        >
          {/* Main Headline Line 1 */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-9xl text-bone tracking-widest font-light leading-none">
            {titleLine1.split('').map((char, index) => (
              <motion.span
                key={index}
                className="inline-block"
                variants={letterVariants}
              >
                {char}
              </motion.span>
            ))}
          </h1>

          {/* Main Headline Line 2 */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-9xl text-accent tracking-widest font-light mt-4 italic">
            {titleLine2.split('').map((char, index) => (
              <motion.span
                key={index}
                className="inline-block"
                variants={letterVariants}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* Subtitle fading in slowly */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] as const, delay: 1.8 }}
          className="text-xs md:text-sm tracking-[0.35em] text-sand uppercase mt-8 max-w-xl text-center leading-relaxed"
        >
          We construct spaces that exist between silence, light, and material longevity.
        </motion.p>
      </motion.div>

      {/* Bottom Layout: Coordinates, coordinates graph and Scroll indicator */}
      <div className="z-10 flex justify-between items-end text-[10px] tracking-superwide text-sand/80 uppercase font-medium">
        <div className="hidden sm:flex flex-col gap-1">
          <span>NO. 001 — OSLO FJORD PAVILION</span>
          <span className="text-[9px] text-sand/40">COMPLETED / SPRING 2026</span>
        </div>

        {/* Scrolling indicator line */}
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-4 mx-auto sm:mx-0 group cursor-pointer"
        >
          <span className="text-[9px] tracking-superwide text-sand/60 group-hover:text-accent transition-colors duration-300">
            SCROLL TO EXPLORE
          </span>
          <div className="relative h-12 w-[1px] bg-borderMuted overflow-hidden">
            <motion.div
              animate={{
                y: ['-100%', '100%'],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-0 left-0 w-full h-1/2 bg-accent"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
export default Hero;
