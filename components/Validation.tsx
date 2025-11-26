
import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Validation = () => {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex flex-col justify-between border-b border-neutral-900 overflow-hidden group">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1614728853913-1e32005e30b1?q=80&w=2670&auto=format&fit=crop" 
          alt="Mars Landscape" 
          className="w-full h-full object-cover opacity-60 transition-transform duration-[3s] group-hover:scale-105"
        />
        {/* Overlays for text readability and mood */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90"></div>
        <div className="absolute inset-0 bg-brand-orange/10 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 w-full h-full flex flex-col justify-between p-8 md:p-16 lg:p-24 max-w-[1600px] mx-auto">
        
        {/* Top Content Row */}
        <div className="flex flex-col md:flex-row justify-between items-start w-full gap-12">
          {/* Main Headline */}
          <div className="max-w-4xl">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[0.95]">
              <span className="text-white block">Pipelines that fix themselves.</span>
              <span className="text-brand-orange block">Validated before you deploy</span>
            </h2>
            
            {/* CTA Button */}
            <div className="mt-12 flex h-14 w-fit group/btn cursor-pointer">
              <div className="bg-brand-orange text-white font-mono text-sm font-medium flex items-center px-8 uppercase tracking-wider h-full hover:bg-orange-600 transition-colors">
                Request a Demo
              </div>
              <div className="bg-black border border-l-0 border-neutral-800 h-full w-14 flex items-center justify-center group-hover/btn:bg-neutral-900 transition-colors">
                <ArrowRight className="text-white w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Top Right Technical Text */}
          <div className="md:text-right max-w-xs mt-2 md:mt-4">
            <p className="font-mono text-xs md:text-sm text-neutral-400 uppercase tracking-widest leading-relaxed">
              Automated validation, instant testing, zero guesswork.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
