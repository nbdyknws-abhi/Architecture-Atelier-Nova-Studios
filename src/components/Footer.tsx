import React, { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-background border-t border-borderMuted pt-20 pb-12 px-6 lg:px-12 select-none overflow-hidden">
      
      {/* Background Subtle Lines */}
      <div className="absolute top-0 left-1/4 h-full w-[1px] bg-borderMuted/10 pointer-events-none" />
      <div className="absolute top-0 left-3/4 h-full w-[1px] bg-borderMuted/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col justify-between">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-borderMuted/30">
          
          {/* Brand Info (Col 1-4) */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <div className="flex flex-col select-none">
              <span className="font-serif text-2xl tracking-[0.25em] text-bone font-medium leading-none">
                ATELIER NOVA
              </span>
              <span className="text-[8px] uppercase tracking-[0.45em] text-sand/60 mt-2 leading-none">
                ARCHITECTURAL LABORATORY
              </span>
            </div>
            
            <p className="text-xs text-sand/80 max-w-xs leading-relaxed font-light">
              Crafting spatial envelopes that balance silent aesthetics, geometric precision, and material longevity for a quiet world.
            </p>

            <div className="text-[10px] tracking-widest text-sand/45 uppercase flex flex-col space-y-1">
              <span>LAT: 59.9139° N // LON: 10.7522° E</span>
              <span>OSLO // TOKYO // EST. 2018</span>
            </div>
          </div>

          {/* Quick Nav (Col 5-6) */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h4 className="text-[10px] tracking-superwide text-accent font-semibold uppercase">
              SECTIONS
            </h4>
            <ul className="flex flex-col space-y-2 text-xs text-sand font-light">
              <li><a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-bone transition-colors duration-300">Featured Projects</a></li>
              <li><a href="#philosophy" onClick={(e) => { e.preventDefault(); document.querySelector('#philosophy')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-bone transition-colors duration-300">Design Philosophy</a></li>
              <li><a href="#process" onClick={(e) => { e.preventDefault(); document.querySelector('#process')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-bone transition-colors duration-300">Studio Process</a></li>
              <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); document.querySelector('#testimonials')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-bone transition-colors duration-300">Patron Statements</a></li>
              <li><a href="#awards" onClick={(e) => { e.preventDefault(); document.querySelector('#awards')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-bone transition-colors duration-300">Awards & Honors</a></li>
            </ul>
          </div>

          {/* Location archives (Col 7-8) */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h4 className="text-[10px] tracking-superwide text-accent font-semibold uppercase">
              CREDENTIALS
            </h4>
            <ul className="flex flex-col space-y-2 text-xs text-sand font-light">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition-colors duration-300 flex items-center space-x-1">
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3 h-3 text-sand/40" />
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition-colors duration-300 flex items-center space-x-1">
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-sand/40" />
                </a>
              </li>
              <li>
                <a href="https://medium.com" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition-colors duration-300 flex items-center space-x-1">
                  <span>Journal</span>
                  <ArrowUpRight className="w-3 h-3 text-sand/40" />
                </a>
              </li>
              <li>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition-colors duration-300 flex items-center space-x-1">
                  <span>Pinterest</span>
                  <ArrowUpRight className="w-3 h-3 text-sand/40" />
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter signup (Col 9-12) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <h4 className="text-[10px] tracking-superwide text-accent font-semibold uppercase">
              NEWSLETTER
            </h4>
            <p className="text-xs text-sand font-light leading-relaxed">
              Subscribe to receive updates on our spatial research, material trials, and recently finalized archives.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <div className="flex border-b border-borderMuted py-1 focus-within:border-accent transition-colors duration-300">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER EMAIL ADDRESS"
                  className="bg-transparent text-xs text-bone w-full placeholder-sand/40 focus:outline-none py-1.5 uppercase tracking-wider rounded-none"
                />
                <button
                  type="submit"
                  className="text-sand/55 hover:text-accent p-1 focus:outline-none transition-colors duration-300"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {subscribed && (
                <span className="text-[9px] text-accent tracking-widest uppercase mt-1">
                  SUBSCRIPTION RECORDED
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-superwide text-sand/50 uppercase space-y-4 md:space-y-0">
          
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 text-center md:text-left">
            <span>© 2026 ATELIER NOVA. ALL RIGHTS RESERVED.</span>
            <span>OSLO REGISTRATION NO. 921 445 289</span>
          </div>

          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-bone transition-colors duration-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-bone transition-colors duration-300">Terms of Use</a>
            <a
              href="#hero"
              onClick={handleScrollToTop}
              className="hover:text-accent font-semibold transition-colors duration-300 flex items-center space-x-1"
            >
              <span>BACK TO TOP</span>
              <span className="font-sans">↑</span>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
export default Footer;
