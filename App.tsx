import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Workflow } from './components/Workflow';
import { Security } from './components/Security';
import { Validation } from './components/Validation';
import { Footer } from './components/Footer';
import { DataOS } from './components/DataOS';
import { VerifiedOutputs } from './components/VerifiedOutputs';
import { ModernDataTeams } from './components/ModernDataTeams';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-brand-orange selection:text-white overflow-x-hidden font-sans">
      <div className="max-w-[1600px] mx-auto border-x border-neutral-900 min-h-screen flex flex-col relative">
        <Navbar />
        <main className="flex-grow flex flex-col">
          <Hero />
          <Workflow />
          <DataOS />
          <VerifiedOutputs />
          <ModernDataTeams />
          <Security />
          <Validation />
          <Features />
        </main>
        <Footer />
      </div>
    </div>
  );
}