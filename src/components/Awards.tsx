import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface AwardItem {
  year: string;
  award: string;
  category: string;
  project: string;
}

const awardsData: AwardItem[] = [
  {
    year: "2026",
    award: "MIES VAN DER ROHE AWARD",
    category: "SHORTLISTED — OUTSTANDING ARCHITECTURE",
    project: "FJORD PAVILION"
  },
  {
    year: "2025",
    award: "AIA NATIONAL HONOR AWARDS",
    category: "WINNER — ARCHITECTURAL DESIGN",
    project: "SOLIS RESIDENCE"
  },
  {
    year: "2025",
    award: "ARCHITIZER A+ AWARDS",
    category: "JURY WINNER — PRIVATE RESIDENCES",
    project: "THE OBSIDIAN MONOLITH"
  },
  {
    year: "2024",
    award: "WALLPAPER* DESIGN AWARDS",
    category: "WINNER — BEST NEW STUDIO",
    project: "HONORARY RECOGNITION"
  },
  {
    year: "2023",
    award: "ARCHITECTURAL RECORD AWARDS",
    category: "WINNER — DESIGN VANGUARD",
    project: "PORTFOLIO SELECTION"
  }
];

export const Awards: React.FC = () => {
  return (
    <section id="awards" className="relative py-24 lg:py-36 bg-background px-6 lg:px-12 border-b border-borderMuted select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Label */}
        <div className="flex items-center space-x-4 mb-16">
          <span className="text-[10px] tracking-superwide text-accent font-semibold">
            03 // RECOGNITION
          </span>
          <div className="h-[1px] w-12 bg-borderMuted" />
          <span className="text-xs uppercase tracking-superwide text-sand/60">
            AWARDS & DISTINCTIONS
          </span>
        </div>

        {/* Column Headers */}
        <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-borderMuted/30 text-[10px] tracking-superwide text-sand/45 uppercase font-medium">
          <div className="col-span-2">YEAR</div>
          <div className="col-span-4">AWARD / BODY</div>
          <div className="col-span-4">CATEGORY</div>
          <div className="col-span-2 text-right">PROJECT</div>
        </div>

        {/* Awards list */}
        <div className="flex flex-col">
          {awardsData.map((item, idx) => (
            <a
              key={idx}
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4 py-8 border-b border-borderMuted/30 hover:border-accent/40 transition-colors duration-500 group items-center cursor-pointer"
            >
              {/* Year */}
              <div className="col-span-2 flex items-center justify-between md:justify-start">
                <span className="font-serif text-lg text-accent tracking-wider font-light">
                  {item.year}
                </span>
                <span className="md:hidden text-[9px] tracking-superwide text-sand/40 border border-borderMuted/60 px-2 py-0.5 rounded-[1px]">
                  AWARD
                </span>
              </div>

              {/* Award Body */}
              <div className="col-span-4 md:pl-2">
                <h4 className="text-sm md:text-base font-serif tracking-wider text-bone group-hover:text-accent transition-colors duration-300">
                  {item.award}
                </h4>
              </div>

              {/* Category */}
              <div className="col-span-4">
                <span className="text-xs tracking-wide text-sand/75 uppercase font-light">
                  {item.category}
                </span>
              </div>

              {/* Project Title / Detail link */}
              <div className="col-span-2 text-left md:text-right flex items-center justify-between md:justify-end space-x-2">
                <span className="text-xs tracking-superwide text-sand font-light uppercase">
                  {item.project}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-sand/40 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>
            </a>
          ))}
        </div>

        {/* Footer detail */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between text-[9px] tracking-superwide text-sand/40 uppercase">
          <span>* ALL RECORDS AUDITED AND REGISTERED</span>
          <span>© ATELIER NOVA ARCHITECTS INC.</span>
        </div>

      </div>
    </section>
  );
};
export default Awards;
