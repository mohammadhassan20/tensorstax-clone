import React from 'react';

// Custom Airflow Icon
const AirflowIcon = () => (
  <svg viewBox="0 0 32 32" className="w-10 h-10">
     <path d="M16 4L20 8L16 12L12 8L16 4Z" fill="#007aff" />
     <path d="M28 16L24 20L20 16L24 12L28 16Z" fill="#00cdae" />
     <path d="M16 28L12 24L16 20L20 24L16 28Z" fill="#ff5d8f" />
     <path d="M4 16L8 12L12 16L8 20L4 16Z" fill="#7c4dff" />
     <path d="M16 16m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" fill="#fff" fillOpacity="0.1" />
     <path d="M16 4C16 4 20 8 20 16C20 24 16 28 16 28C16 28 12 24 12 16C12 8 16 4 16 4Z" fill="#007aff" fillOpacity="0.5" />
     <path d="M28 16C28 16 24 20 16 20C8 20 4 16 4 16C4 16 8 12 16 12C24 12 28 16 28 16Z" fill="#7c4dff" fillOpacity="0.5" transform="rotate(90 16 16)"/>
  </svg>
);

// Custom dbt Icon
const DbtIcon = () => (
  <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none">
    <path d="M6 12L10.5 8.5L15 12" stroke="#FF694B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 15L10.5 18.5L15 15" stroke="#FF694B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.5 10.5L18 7L22.5 10.5" stroke="#FF694B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.5 13.5L18 17L22.5 13.5" stroke="#FF694B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const VerifiedCard = ({ icon, title, desc, checks }: { icon: React.ReactNode, title: string, desc: string, checks: string[] }) => (
  <div className="bg-[#050505] border border-neutral-900 rounded-lg p-8 flex flex-col justify-between h-full min-h-[360px] hover:border-neutral-800 transition-colors group">
    <div>
      <div className="mb-6 transform transition-transform group-hover:scale-110 duration-300 origin-left">{icon}</div>
      <h3 className="font-mono text-white text-lg md:text-xl mb-4 font-medium">{title}</h3>
      <p className="font-mono text-neutral-500 text-xs md:text-sm leading-relaxed max-w-sm">{desc}</p>
    </div>
    <ul className="mt-12 space-y-3">
      {checks.map((check, i) => (
        <li key={i} className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
          <span className="font-mono text-[10px] md:text-xs uppercase text-neutral-300 tracking-wide font-medium">{check}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const VerifiedOutputs = () => {
  return (
    <section className="bg-black py-24 px-8 border-b border-neutral-900">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-white mb-8 leading-[0.9]">
            All outputs are <br />
            always verified
          </h2>
          <p className="text-neutral-400 text-lg leading-relaxed max-w-2xl">
            TensorStax verifies all pipelines by dry running them against your data, this ensures you know whether or not the generated pipeline will work in production or not.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          <VerifiedCard 
            icon={<AirflowIcon />}
            title="Airflow DAG Dry Run"
            desc="In-memory replica of target Snowflake table created."
            checks={[
              "Simulates insert into",
              "All steps succeeded in dry-run",
              "Upstream tasks resolved",
              "No live infra hit"
            ]}
          />

          <VerifiedCard 
            icon={<DbtIcon />}
            title="DBT Model Validation"
            desc="Model preview against warehouse snapshot"
            checks={[
              "Returns rows from",
              "All dbt tests passed",
              "6/6 schema tests validated",
              "No production data queried"
            ]}
          />

        </div>
      </div>
    </section>
  );
};