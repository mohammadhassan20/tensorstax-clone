import React from 'react';
import { ExternalLink } from 'lucide-react';

type Project = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  href: string;
  imageSrc: string;
};

const svgCard = (title: string, accent: string) => {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0B0B0C"/>
        <stop offset="1" stop-color="#141416"/>
      </linearGradient>
      <radialGradient id="r" cx="30%" cy="30%" r="70%">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.55"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="900" fill="url(#g)"/>
    <rect width="1200" height="900" fill="url(#r)"/>
    <path d="M70 720C230 590 310 580 430 640c145 72 230 32 350-80 118-110 220-142 350-100v250H70z" fill="${accent}" opacity="0.22"/>
    <path d="M70 660c170-130 280-150 410-90 155 70 260 40 360-60 110-110 230-150 360-110" fill="none" stroke="${accent}" stroke-width="10" opacity="0.35"/>
    <text x="70" y="170" fill="#ffffff" font-size="62" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto" font-weight="650">${title}</text>
    <text x="70" y="225" fill="#A3A3A3" font-size="24" font-family="JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco" letter-spacing="3">CASE STUDY</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const projects: Project[] = [
  {
    title: 'Pulse Mobile Banking',
    year: '2025',
    description:
      'A mobile-first redesign focused on clarity, trust, and faster money movement with an accessible component library.',
    tags: ['UX audit', 'UI kit', 'Prototyping'],
    href: 'https://dribbble.com/',
    imageSrc: svgCard('Pulse Mobile Banking', '#FF4D29'),
  },
  {
    title: 'Luma Design System',
    year: '2024',
    description:
      'A scalable system for a multi-product SaaS suite — tokens, components, guidelines, and motion patterns.',
    tags: ['Design tokens', 'Docs', 'Motion'],
    href: 'https://www.figma.com/',
    imageSrc: svgCard('Luma Design System', '#7C3AED'),
  },
  {
    title: 'Studio Landing + Branding',
    year: '2024',
    description:
      'Brand refresh and responsive marketing site with conversion-focused layout, micro-interactions, and SEO structure.',
    tags: ['Brand', 'Web', 'Copy'],
    href: 'https://www.behance.net/',
    imageSrc: svgCard('Studio Landing + Branding', '#22C55E'),
  },
];

export const Projects = () => {
  return (
    <section id="work" aria-labelledby="work-title" className="border-b border-white/10">
      <div className="px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 id="work-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Selected work
            </h2>
            <p className="mt-3 text-neutral-300 max-w-2xl leading-relaxed">
              A few projects that highlight my approach — starting with the problem, iterating quickly, and polishing for
              production.
            </p>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">3 case studies</p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:bg-white/[0.06] transition-colors"
            >
              <a href={project.href} target="_blank" rel="noreferrer" className="block h-full">
                <figure className="h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.imageSrc}
                      alt={`${project.title} preview`}
                      width={1200}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover scale-[1.02] group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>

                  <figcaption className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
                      <span className="text-xs font-mono text-neutral-400">{project.year}</span>
                    </div>

                    <p className="mt-3 text-sm text-neutral-300 leading-relaxed flex-1">{project.description}</p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="text-xs font-mono uppercase tracking-wider text-neutral-300 border border-white/10 bg-black/20 px-2 py-1 rounded-full"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 inline-flex items-center text-sm text-neutral-200 group-hover:text-white transition-colors">
                      View project
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </div>
                  </figcaption>
                </figure>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
