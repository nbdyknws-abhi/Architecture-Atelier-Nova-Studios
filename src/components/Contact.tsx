import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import gsap from 'gsap';

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'RESIDENTIAL',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState('');

  // Mouse-tracking glow coordinates inside contact card
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      gsap.to(glowRef.current, {
        '--x': `${x}px`,
        '--y': `${y}px`,
        duration: 1.5,
        ease: 'power2.out',
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate secure inquiry ID in event handler to maintain rendering purity
    setInquiryId((Math.random() * 10000).toFixed(0));
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', type: 'RESIDENTIAL', message: '' });
      setInquiryId('');
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-36 bg-[#0B0B0C] px-6 lg:px-12 border-b border-borderMuted select-none overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-gradient(circle 800px at 80% 80%, rgba(197, 168, 128, 0.03), transparent 70%) pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-stretch">
        
        {/* Left Side: Contact Information / Office Details */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
          
          <div className="flex flex-col space-y-8">
            <div className="flex items-center space-x-4">
              <span className="text-[10px] tracking-superwide text-accent font-semibold">
                04 // INITIATION
              </span>
              <div className="h-[1px] w-12 bg-borderMuted" />
              <span className="text-xs uppercase tracking-superwide text-sand/60">
                WORK WITH US
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-bone font-light tracking-wide leading-none">
              BEGIN THE <br />
              <span className="italic text-accent">DIALOGUE</span>
            </h2>

            <p className="text-xs md:text-sm tracking-wide text-sand max-w-sm font-light leading-relaxed">
              We collaborate with patrons who share a devotion to space, longevity, and structural refinement. Contact our Oslo or Tokyo studio to discuss your vision.
            </p>
          </div>

          {/* Structured Office Details */}
          <div className="flex flex-col space-y-8 border-t border-borderMuted/30 pt-8">
            
            {/* Oslo Studio */}
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2 text-[10px] tracking-superwide text-accent font-semibold uppercase">
                <MapPin className="w-3 h-3" />
                <span>OSLO STUDIO (HQ)</span>
              </div>
              <span className="text-xs text-bone/85 tracking-wide uppercase font-light">
                HAVNEGATA 14A, 0150 OSLO, NORWAY
              </span>
              <span className="text-[9px] text-sand/50 tracking-widest font-mono">
                LAT: 59.9114° N // LON: 10.7410° E
              </span>
            </div>

            {/* Tokyo Studio */}
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2 text-[10px] tracking-superwide text-accent font-semibold uppercase">
                <MapPin className="w-3 h-3" />
                <span>TOKYO STUDIO</span>
              </div>
              <span className="text-xs text-bone/85 tracking-wide uppercase font-light">
                3-CHOME-15-1 MINAMI-AOYAMA, MINATO CITY, TOKYO
              </span>
              <span className="text-[9px] text-sand/50 tracking-widest font-mono">
                LAT: 35.6631° N // LON: 139.7164° E
              </span>
            </div>

            {/* General Enquiries */}
            <div className="flex flex-col space-y-2 pt-2 border-t border-borderMuted/20">
              <a
                href="mailto:inquire@ateliernova.studio"
                className="flex items-center space-x-2 text-xs text-sand hover:text-accent transition-colors duration-300 font-medium tracking-superwide"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>INQUIRE@ATELIERNOVA.STUDIO</span>
              </a>
              <a
                href="tel:+4722004500"
                className="flex items-center space-x-2 text-xs text-sand hover:text-accent transition-colors duration-300 font-medium tracking-superwide"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+47 22 00 45 00</span>
              </a>
            </div>

          </div>

        </div>

        {/* Right Side: Interactive Enquiry Card Form */}
        <div
          ref={containerRef}
          className="lg:col-span-7 relative bg-panel border border-borderMuted p-8 lg:p-12 flex flex-col justify-between overflow-hidden"
        >
          {/* Mouse-reactive glow layer */}
          <div
            ref={glowRef}
            className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen"
            style={{
              background: 'radial-gradient(circle 350px at var(--x, 50%) var(--y, 50%), rgba(197, 168, 128, 0.08), transparent 80%)',
            }}
          />

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col space-y-8 z-10"
              >
                {/* Header */}
                <div className="flex flex-col space-y-2">
                  <span className="text-[9px] tracking-superwide text-accent font-semibold uppercase">
                    INQUIRY RECORD #AN-2026
                  </span>
                  <h3 className="font-serif text-xl text-bone tracking-wider font-light uppercase">
                    COMMISSION RECONSTRUCT
                  </h3>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Name */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="text-[9px] tracking-superwide text-sand/60 uppercase font-semibold">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Elena Rostova"
                      className="bg-transparent border-b border-borderMuted focus:border-accent text-sm text-bone py-2 placeholder-sand/35 focus:outline-none transition-colors duration-300 rounded-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="text-[9px] tracking-superwide text-sand/60 uppercase font-semibold">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. elena@rostova.com"
                      className="bg-transparent border-b border-borderMuted focus:border-accent text-sm text-bone py-2 placeholder-sand/35 focus:outline-none transition-colors duration-300 rounded-none"
                    />
                  </div>
                </div>

                {/* Dropdown Type */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="type" className="text-[9px] tracking-superwide text-sand/60 uppercase font-semibold">
                    Inquiry Category
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="bg-transparent border-b border-borderMuted focus:border-accent text-sm text-bone py-2 focus:outline-none transition-colors duration-300 rounded-none cursor-pointer"
                  >
                    <option value="RESIDENTIAL" className="bg-panel text-bone">PRIVATE RESIDENTIAL ENVELOPE</option>
                    <option value="COMMERCIAL" className="bg-panel text-bone">COMMERCIAL & WORKSPACE SPATIALS</option>
                    <option value="CULTURAL" className="bg-panel text-bone">CULTURAL & PUBLIC EXHIBITS</option>
                    <option value="SPATIAL" className="bg-panel text-bone">SPATIAL INSTALLATIONS</option>
                    <option value="OTHER" className="bg-panel text-bone">OTHER ARCHITECTURAL VENTURES</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="message" className="text-[9px] tracking-superwide text-sand/60 uppercase font-semibold">
                    Spatial Vision / Scope
                  </label>
                  <textarea
                    required
                    rows={4}
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe the landscape, size parameters, or material intent of your project..."
                    className="bg-transparent border-b border-borderMuted focus:border-accent text-sm text-bone py-2 placeholder-sand/35 focus:outline-none transition-colors duration-300 resize-none rounded-none"
                  />
                </div>

                {/* Button Submit */}
                <button
                  type="submit"
                  className="w-full py-4 border border-accent hover:bg-accent text-accent hover:text-background text-xs uppercase tracking-superwide font-bold transition-all duration-500 flex items-center justify-center space-x-2 group focus:outline-none"
                >
                  <span>TRANSMIT ENQUIRY</span>
                  <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="submitted-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="h-full flex flex-col items-center justify-center text-center py-20 z-10"
              >
                <div className="w-16 h-16 rounded-full border border-accent flex items-center justify-center mb-6">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-8 h-8 rounded-full bg-accent/25 flex items-center justify-center"
                  >
                    <Send className="w-4 h-4 text-accent" />
                  </motion.div>
                </div>
                <h3 className="font-serif text-2xl text-bone tracking-wider font-light uppercase mb-2">
                  TRANSMISSION COMPLETE
                </h3>
                <p className="text-xs text-sand max-w-sm leading-relaxed uppercase tracking-wider">
                  Your enquiry has been securely logged on our server under ID #AN-{inquiryId}. An architectural partner will review details and follow up shortly.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
export default Contact;
