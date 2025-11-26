import React from 'react';
import { Hexagon, Linkedin, Youtube } from 'lucide-react';

const SocialIcon = ({ children }: { children: React.ReactNode }) => (
  <a href="#" className="w-8 h-8 bg-black flex items-center justify-center text-white hover:bg-neutral-800 transition-colors">
    {children}
  </a>
);

// Custom X (Twitter) Icon since Lucide's Twitter is the bird
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const FooterLink = ({ label }: { label: string }) => (
  <a href="#" className="block font-mono text-xs md:text-sm uppercase mb-2 hover:opacity-70 transition-opacity">
    {label}
  </a>
);

export const Footer = () => {
  return (
    <footer className="bg-brand-orange text-[#050505] p-8 md:p-12 lg:p-16 border-t border-neutral-900 font-mono">
      <div className="flex flex-col min-h-[400px] justify-between">
        
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-8 mb-24">
          
          {/* Left: Newsletter */}
          <div className="max-w-md">
            <p className="text-sm uppercase tracking-wide mb-8 font-medium max-w-xs leading-relaxed">
              Sign up to stay up to date with all the latest development with TensorStax
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="E-MAIL ADDRESS" 
                className="bg-black text-white px-4 py-3 text-xs w-full uppercase placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-white"
              />
              <button className="bg-black text-white px-6 py-3 text-xs uppercase hover:bg-neutral-800 transition-colors border-l border-neutral-800">
                Submit
              </button>
            </div>
          </div>

          {/* Right: Navigation & Contact */}
          <div className="flex flex-col md:flex-row gap-16 lg:gap-32 relative">
            
            {/* Social Icons - Positioned top right of this section */}
            <div className="absolute top-0 right-0 md:static md:mb-0 -mt-20 md:mt-0 flex gap-2">
               <SocialIcon><XIcon /></SocialIcon>
               <SocialIcon><Linkedin className="w-4 h-4" /></SocialIcon>
               <SocialIcon><Youtube className="w-4 h-4" /></SocialIcon>
            </div>

            <div>
              <h4 className="text-xs uppercase opacity-60 mb-6 tracking-wider">Discover</h4>
              <nav>
                <FooterLink label="Home" />
                <FooterLink label="Blog" />
                <FooterLink label="Changelog" />
                <FooterLink label="Careers" />
                <FooterLink label="Book a Demo" />
              </nav>
            </div>

            <div>
              <h4 className="text-xs uppercase opacity-60 mb-6 tracking-wider">Contact</h4>
              <a href="mailto:info@tensorstax.com" className="font-mono text-xs md:text-sm uppercase hover:opacity-70 transition-opacity">
                info@tensorstax.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          
          {/* Logo */}
          <div className="w-12 h-12 md:w-16 md:h-16 bg-black flex items-center justify-center">
             <Hexagon className="w-6 h-6 md:w-8 md:h-8 text-white fill-white" />
          </div>

          {/* Legals */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-32 w-full md:w-auto md:ml-auto items-start md:items-end">
             <div>
                <h4 className="text-xs uppercase opacity-60 mb-4 tracking-wider">Legals</h4>
                <div className="flex flex-col gap-2">
                   <a href="#" className="text-xs uppercase hover:opacity-70 transition-opacity">Privacy Policy</a>
                   <a href="#" className="text-xs uppercase hover:opacity-70 transition-opacity">Terms of Use</a>
                </div>
             </div>
             
             <div className="text-xs uppercase font-medium">
                TensorStax &copy;2025
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};