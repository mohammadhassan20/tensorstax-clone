import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="flex flex-col justify-center px-8 py-24 md:py-32 lg:py-40 border-b border-neutral-900">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white max-w-5xl mb-16 leading-[0.9]">
        Data infrastructure <br className="hidden md:block" />
        that builds itself
      </h1>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        
        {/* Waitlist Input Group */}
        <div className="flex h-12 md:h-14">
          <div className="bg-neutral-100 text-black font-mono text-sm flex items-center px-6 uppercase tracking-wider h-full min-w-[140px]">
            Waitlist
          </div>
          <button className="bg-brand-orange h-full w-12 md:w-14 flex items-center justify-center hover:bg-orange-600 transition-colors">
            <ArrowRight className="text-white w-5 h-5" />
          </button>
        </div>

        {/* Book Demo Button Group */}
        <div className="flex h-12 md:h-14">
          <div className="bg-brand-orange text-white font-mono text-sm flex items-center px-6 uppercase tracking-wider h-full hover:bg-orange-600 transition-colors cursor-pointer">
            Book a Demo
          </div>
          <button className="bg-black border border-neutral-800 h-full w-12 md:w-14 flex items-center justify-center hover:border-neutral-600 transition-colors">
            <ArrowRight className="text-white w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};