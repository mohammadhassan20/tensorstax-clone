import React from 'react';
import { Dribbble, Github, Linkedin, Mail } from 'lucide-react';

const EMAIL = 'hello@avachen.design';

const FooterLink = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    className="text-sm text-neutral-300 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
  >
    {label}
  </a>
);

export const Footer = () => {
  return (
    <footer className="border-t border-white/10">
      <div className="px-5 sm:px-8 py-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="font-semibold tracking-tight">Ava Chen</div>
            <div className="mt-1 text-sm text-neutral-400">Product designer · UI/UX · Design systems</div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <FooterLink href="#work" label="Work" />
            <FooterLink href="#about" label="About" />
            <FooterLink href="#contact" label="Contact" />
            <FooterLink href={`mailto:${EMAIL}`} label={EMAIL} />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://dribbble.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="Dribbble"
            >
              <Dribbble className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          <div className="text-sm text-neutral-400">© {new Date().getFullYear()} Ava Chen. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
};
