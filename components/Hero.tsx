import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-48 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute -bottom-64 -left-32 h-[520px] w-[520px] rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="relative px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">Portfolio · UI/UX · Brand systems</p>

        <h1 className="mt-5 text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] max-w-4xl">
          Designing products people love to use.
        </h1>

        <p className="mt-6 text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
          I'm Ava, a product designer focused on clear interfaces, thoughtful motion, and scalable design systems. I work
          end-to-end from discovery to visual polish.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center">
          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-full bg-brand-orange text-black px-6 py-3 text-base font-medium hover:bg-orange-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View selected work
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-white px-6 py-3 text-base font-medium hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get in touch
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-3xl">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <dt className="text-xs font-mono uppercase tracking-widest text-neutral-400">Focus</dt>
            <dd className="mt-2 text-sm text-neutral-200">Product UI, UX strategy, design systems</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <dt className="text-xs font-mono uppercase tracking-widest text-neutral-400">Tools</dt>
            <dd className="mt-2 text-sm text-neutral-200">Figma, Framer, After Effects, Notion</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 col-span-2 sm:col-span-1">
            <dt className="text-xs font-mono uppercase tracking-widest text-neutral-400">Availability</dt>
            <dd className="mt-2 text-sm text-neutral-200">Open for freelance · 2026</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
