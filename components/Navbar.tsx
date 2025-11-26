import React from 'react';
import { Hexagon } from 'lucide-react';

const NavItem = ({ label, isLast = false, isActive = false }: { label: string; isLast?: boolean; isActive?: boolean }) => (
  <div className={`
    group relative flex items-center h-16 px-6 
    border-l border-white/10
    ${isLast ? 'border-r' : ''}
    hover:bg-white/5 transition-colors cursor-pointer
  `}>
    <span className="font-mono text-sm tracking-wide text-neutral-300 group-hover:text-white transition-colors">
      {label}
    </span>
    {/* Small dot in top right */}
    <div className={`absolute top-2 right-2 w-1 h-1 rounded-full ${isActive ? 'bg-white' : 'bg-neutral-700 group-hover:bg-white'} transition-colors`} />
  </div>
);

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 flex flex-col md:flex-row items-stretch border-b border-white/10 bg-black/80 backdrop-blur-md">
      {/* Logo Section */}
      <div className="flex-grow flex items-center h-16 px-8 border-b md:border-b-0 border-white/10">
        <div className="flex items-center gap-2">
          <Hexagon className="w-6 h-6 text-white fill-white" />
          <span className="text-xl font-bold tracking-wider font-sans">TENSORSTAX</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-stretch overflow-x-auto md:overflow-visible no-scrollbar">
        <NavItem label="Home" isActive />
        <NavItem label="Blog" />
        <NavItem label="Changelog" />
        <NavItem label="Docs" />
        <NavItem label="Careers" />
        
        {/* CTA Button */}
        <div className="h-16 flex items-stretch border-l border-r border-white/10">
          <button className="h-full px-8 bg-brand-orange hover:bg-orange-600 transition-colors flex items-center justify-between gap-4 text-white font-mono text-sm group relative">
            <span>Book a Demo</span>
            <div className="absolute top-2 right-2 w-1 h-1 rounded-full bg-white" />
          </button>
        </div>
      </div>
    </nav>
  );
};