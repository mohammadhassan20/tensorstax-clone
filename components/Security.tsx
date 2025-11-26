import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Security = () => {
  return (
    <section className="flex flex-col lg:flex-row border-b border-neutral-900">
      {/* Left Column: Orange Background */}
      <div className="w-full lg:w-1/2 bg-[#FF4D29] p-8 md:p-12 lg:p-16 xl:p-24 flex flex-col relative text-[#050505]">
        {/* Top Icon */}
        <div className="absolute top-8 right-8 md:top-12 md:right-12">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110">
                <ShieldCheck className="w-6 h-6 text-[#FF4D29]" strokeWidth={2.5} />
            </div>
        </div>

        <div className="max-w-xl">
             <h2 className="font-mono text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-8 leading-[1.1]">
                Built-in security <br />
                and compliance
            </h2>
            
            <p className="font-sans text-lg md:text-xl leading-relaxed opacity-90 mb-16 md:mb-24 font-medium">
                TensorStax secures every connection, pipeline, and runtime environment with credentials managed in HashiCorp Vault. Credentials are never stored in code or configuration files and are only accessed at runtime, providing security and compliance from integration through deployment.
            </p>

            <div className="grid gap-8 md:gap-10">
                <SecurityItem 
                    title="SECURE CONNECTIONS" 
                    desc="ENCRYPTED CREDENTIALS, SECURE OAUTH AND TOKEN-BASED ACCESS" 
                />
                <SecurityItem 
                    title="COMPLIANCE-READY" 
                    desc="SOC2 TYPE 2" 
                />
                <SecurityItem 
                    title="NO LIVE INFRA HIT" 
                    desc="DRY-RUNS AND MODEL VALIDATIONS RUN SAFELY IN MEMORY" 
                />
                <SecurityItem 
                    title="ISOLATED ENVIRONMENTS" 
                    desc="CONTAINERIZED RUNTIME PER TASK OR PIPELINE" 
                />
            </div>
        </div>
      </div>

      {/* Right Column: Image */}
      <div className="w-full lg:w-1/2 min-h-[500px] lg:min-h-auto relative bg-neutral-900 overflow-hidden">
         <img 
            src="https://images.unsplash.com/photo-1558494949-ef526b0042a0?q=80&w=2668&auto=format&fit=crop" 
            alt="Server Room" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
         />
         {/* Overlay to match the orange tint/lighting */}
         <div className="absolute inset-0 bg-orange-900/30 mix-blend-overlay"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>
    </section>
  );
};

const SecurityItem = ({ title, desc }: { title: string; desc: string }) => (
    <div className="border-t border-black/20 pt-4 group">
        <h3 className="font-mono text-sm md:text-base font-bold uppercase tracking-wider mb-2 group-hover:translate-x-1 transition-transform duration-300">{title}</h3>
        <p className="font-mono text-xs md:text-sm uppercase tracking-wide opacity-70 leading-relaxed">{desc}</p>
    </div>
);