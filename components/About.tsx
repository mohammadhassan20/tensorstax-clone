import React from 'react';

const tools = ['Figma', 'Framer', 'Illustrator', 'After Effects', 'Notion', 'React-friendly systems'];

export const About = () => {
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-white/10">
      <div className="px-5 sm:px-8 py-16 sm:py-20">
        <h2 id="about-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">
          About
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-7">
            <p className="text-neutral-300 leading-relaxed">
              I'm a product designer with a background in visual design and front-end collaboration. I care about
              simplicity, accessibility, and the details that make a UI feel effortless.
            </p>
            <p className="mt-4 text-neutral-300 leading-relaxed">
              My process is fast and transparent: align on goals, explore options, prototype, test, then refine into a
              system your team can ship with confidence.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-2xl font-semibold">6+</div>
                <div className="mt-1 text-sm text-neutral-300">years designing</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-2xl font-semibold">20+</div>
                <div className="mt-1 text-sm text-neutral-300">products shipped</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-2xl font-semibold">100%</div>
                <div className="mt-1 text-sm text-neutral-300">mobile-first</div>
              </div>
            </div>
          </div>

          <aside className="md:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-sm font-mono uppercase tracking-widest text-neutral-300">Experience snapshot</h3>
              <ul className="mt-5 space-y-4">
                <li className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium">Lead Product Designer</div>
                    <div className="text-sm text-neutral-400">Fintech app · mobile + web</div>
                  </div>
                  <div className="text-xs font-mono text-neutral-400">2023–Now</div>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium">Design Systems Designer</div>
                    <div className="text-sm text-neutral-400">B2B SaaS · multi-product suite</div>
                  </div>
                  <div className="text-xs font-mono text-neutral-400">2021–2023</div>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium">Visual Designer</div>
                    <div className="text-sm text-neutral-400">Brand, web, editorial</div>
                  </div>
                  <div className="text-xs font-mono text-neutral-400">2019–2021</div>
                </li>
              </ul>

              <h3 className="mt-10 text-sm font-mono uppercase tracking-widest text-neutral-300">Toolbox</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <li
                    key={tool}
                    className="text-xs font-mono uppercase tracking-wider text-neutral-300 border border-white/10 bg-black/20 px-2 py-1 rounded-full"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
