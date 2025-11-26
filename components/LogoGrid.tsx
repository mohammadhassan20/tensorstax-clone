import React from 'react';

// Simple SVG placeholders for the logos shown in the image to maintain visual fidelity without external assets.
const Logos = {
  GitLab: () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.13-1.25L4.57 3.3a.9.9 0 0 1 1.63-.09l2.42 7.46h6.76l2.42-7.46a.9.9 0 0 1 1.63.09l3.35 9.84a.84.84 0 0 1-.13 1.25z" stroke="none" fill="#FC6D26" />
    </svg>
  ),
  Spark: () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10" stroke="currentColor">
       <path d="M12 2L14 8L20 10L15 14L16 20L12 16L8 20L9 14L4 10L10 8L12 2Z" fill="#E25A1C" stroke="none"/>
       <path d="M6 6L7 9L10 10L7 11L6 14L5 11L2 10L5 9L6 6Z" fill="#E25A1C" fillOpacity="0.6" stroke="none"/>
    </svg>
  ),
  Snowflake: () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" stroke="#29B5E8" strokeLinecap="round" />
      <path d="M12 8l2.5-1.5M12 8l-2.5-1.5M12 16l2.5 1.5M12 16l-2.5 1.5M8 12l-1.5-2.5M8 12l-1.5 2.5M16 12l1.5-2.5M16 12l1.5 2.5" stroke="#29B5E8" strokeLinecap="round" />
    </svg>
  ),
  Databricks: () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor">
      <path d="M2 12L12 2L22 12L12 22L2 12Z" stroke="#FF3621" strokeWidth="2"/>
      <path d="M6 12L12 6L18 12L12 18L6 12Z" fill="#FF3621" stroke="none"/>
    </svg>
  ),
  AWS: () => (
    <svg viewBox="0 0 24 24" className="w-10 h-8" fill="white">
       <path d="M16.5 14.5c.5 0 1.2-.2 1.5-.5v-3c0-2.5-2-3.5-4.5-3.5-2 0-3.5 1-4 2.5l1.5.8c.2-.8 1-1.5 2.5-1.5 1.2 0 2.2.5 2.2 1.8v.5c-.5-.2-1.2-.4-2-.4-2.5 0-3.5 1.2-3.5 3 0 1.5 1 2.5 2.8 2.5 1.2 0 2.2-.5 2.5-1.2h.1v1h1.4zm-1.8-1.5c-.2.5-.8.8-1.5.8-1 0-1.5-.5-1.5-1.5 0-1 .8-1.5 2-1.5.5 0 .8 0 1 .2v2z" />
       <path d="M5.5 19c2 1.5 5 2 8 1 2.5-.8 4.5-2.5 5.5-4l-1.5-1c-.8 1.2-2.2 2.5-4 3-2.5.8-4.8.2-6.5-1l-1.5 2z" fill="#FF9900" />
    </svg>
  ),
  GCP: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" fill="#4285F4"/>
      <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 8.29 24 12 24z" fill="#34A853"/>
      <path d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12c0 1.94.47 3.76 1.29 5.38l3.98-3.09z" fill="#FBBC05"/>
      <path d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 8.29 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" fill="#EA4335"/>
    </svg>
  ),
  Azure: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
       <path d="M11 5L5 19L12 14L11 5Z" fill="#0078D4"/>
       <path d="M12 14L18 5L20 18L13 22L12 14Z" fill="#0078D4" fillOpacity="0.8"/>
    </svg>
  ),
  dbt: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="none">
      <path d="M3 10l8.5-5 8.5 5v5l-8.5 5-8.5-5v-5z" fill="#FF694B" />
      <path d="M11.5 5L20 10l-4.25 2.5L7.25 7.5 11.5 5z" fillOpacity="0.8" fill="white"/>
    </svg>
  )
};

const LogoBox = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => (
  <div className={`flex items-center justify-center p-6 border-r border-neutral-900 border-t ${className} bg-black hover:bg-neutral-900/30 transition-colors`}>
    <div className="opacity-80 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
      {children}
    </div>
  </div>
);

export const LogoGrid = () => {
  return (
    <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-4">
      <LogoBox><Logos.GitLab /></LogoBox>
      <LogoBox><Logos.Spark /></LogoBox>
      <LogoBox><Logos.Snowflake /></LogoBox>
      <LogoBox><Logos.Databricks /></LogoBox>
      <LogoBox className="border-b"><Logos.AWS /></LogoBox>
      <LogoBox className="border-b"><Logos.GCP /></LogoBox>
      <LogoBox className="border-b"><Logos.Azure /></LogoBox>
      <LogoBox className="border-b border-r-0 lg:border-r-0"><Logos.dbt /></LogoBox>
    </div>
  );
};
