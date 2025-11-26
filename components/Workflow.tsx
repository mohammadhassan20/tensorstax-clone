import React, { useRef, useState, useEffect } from 'react';
import { Lock, Search, X, Check, FileCode, ArrowRight, MoreHorizontal } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

// --- Internal Logo/Icon Components ---

const WorkflowLogos = {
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
  Postgres: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
       <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="#336791"/>
       <path d="M12 22C13.5 22 15 21.5 16 20.5C14 20 12 18 11 16C10 14 9.5 12 9.5 12C9.5 12 7 14 7 16C7 18.5 9 22 12 22Z" fill="#ffffff" fillOpacity="0.3"/>
       <path d="M7 16C7 16 8 15 9.5 14C11 13 13 13 14 14" stroke="white" strokeWidth="1.5"/>
    </svg>
  ),
  MySQL: () => (
    <svg viewBox="0 0 24 24" className="w-9 h-8" fill="none">
       <path d="M2 12C2 12 5 18 12 18C19 18 22 12 22 12" stroke="#E68A00" strokeWidth="2" strokeLinecap="round"/>
       <path d="M16 12C16 12 14 8 12 8C10 8 8 12 8 12" stroke="#00618A" strokeWidth="2" strokeLinecap="round"/>
       <circle cx="12" cy="12" r="2" fill="#00618A"/>
       <path d="M18 6L16 12L18 18" stroke="#E68A00" strokeWidth="2"/>
    </svg>
  ),
  Mongo: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
       <path d="M12 22C12 22 6 18 6 10C6 5 9 2 12 2C15 2 18 5 18 10C18 18 12 22 12 22Z" fill="#00ED64" fillOpacity="0.2"/>
       <path d="M12 2V22" stroke="#00ED64" strokeWidth="2"/>
       <path d="M12 22C12 22 16 18 16 12C16 8 14 6 12 6" stroke="#00ED64" strokeWidth="1.5"/>
    </svg>
  ),
  AWS_S3: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
      <path d="M6 18L12 21L18 18V6L12 3L6 6V18Z" stroke="#FF9900" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M6 6L12 9L18 6" stroke="#FF9900" strokeWidth="2"/>
      <path d="M12 9V21" stroke="#FF9900" strokeWidth="2"/>
      <path d="M6 12L12 15L18 12" stroke="#FF9900" strokeWidth="2"/>
    </svg>
  )
};

// --- Visualizations ---

const ConnectDataVisual = () => (
  <div className="w-full h-full flex items-center justify-center p-4">
    <div className="relative w-full max-w-lg bg-[#111] border border-neutral-800 rounded-xl shadow-2xl overflow-hidden">
      <div className="flex justify-between items-center px-4 py-3 border-b border-neutral-800">
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-neutral-600"></div>
          <div className="w-2 h-2 rounded-full bg-neutral-600"></div>
          <div className="w-2 h-2 rounded-full bg-neutral-600"></div>
        </div>
        <X className="w-3 h-3 text-neutral-500" />
      </div>
      <div className="p-8 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-8 opacity-90">
          <div className="w-12 h-12 bg-neutral-800 rounded-xl flex items-center justify-center border border-neutral-700">
            <div className="text-brand-orange">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/>
               </svg>
            </div>
          </div>
          <div className="flex gap-1.5">
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-pulse"></div>
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-pulse delay-75"></div>
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-pulse delay-150"></div>
          </div>
          <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center border border-neutral-700 shadow-lg">
             <Lock className="w-5 h-5 text-neutral-300" />
          </div>
          <div className="flex gap-1.5">
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-pulse"></div>
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-pulse delay-75"></div>
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-pulse delay-150"></div>
          </div>
          <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center border border-yellow-400/30">
             <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-yellow-400"></div>
          </div>
        </div>
        <h3 className="text-white font-medium text-lg mb-2">Choose Your Data Source</h3>
        <p className="text-neutral-500 text-xs mb-8">Select the database you want to securely connect to TensorStax</p>
        <div className="grid grid-cols-2 gap-3 w-full">
           <DataSourceBtn name="Snowflake" icon={<WorkflowLogos.Snowflake/>} active />
           <DataSourceBtn name="PostgreSQL" icon={<WorkflowLogos.Postgres/>} />
           <DataSourceBtn name="MySQL" icon={<WorkflowLogos.MySQL/>} />
           <DataSourceBtn name="MongoDB" icon={<WorkflowLogos.Mongo/>} />
           <DataSourceBtn name="AWS S3" icon={<WorkflowLogos.AWS_S3/>} />
           <div className="flex items-center justify-center p-2 rounded-lg border border-dashed border-neutral-800 text-neutral-600 text-[10px] uppercase tracking-wider">
             More Soon
           </div>
        </div>
        <div className="flex gap-3 w-full mt-8 pt-4 border-t border-neutral-800/50">
             <button className="flex-1 py-2 text-xs text-neutral-500 hover:text-white transition-colors">Back</button>
             <button className="flex-1 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs rounded transition-colors">Continue</button>
        </div>
      </div>
    </div>
  </div>
);

const DataSourceBtn = ({ name, icon, active }: { name: string; icon: React.ReactNode; active?: boolean }) => (
  <button className={`
    flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 group relative overflow-hidden
    ${active ? 'bg-[#1A1A1A] border-brand-orange/50' : 'bg-[#0A0A0A] border-neutral-800 hover:border-neutral-600'}
  `}>
    {active && <div className="absolute inset-0 bg-brand-orange/5 pointer-events-none" />}
    <div className="w-6 h-6 flex items-center justify-center shrink-0">
      {icon}
    </div>
    <span className={`text-xs font-medium ${active ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'}`}>
      {name}
    </span>
  </button>
);

const DefineSchemaVisual = () => (
   <div className="w-full h-full flex items-center justify-center relative overflow-hidden rounded-xl border border-neutral-800 bg-black p-4">
      <div className="absolute inset-0 opacity-20 blur-sm pointer-events-none bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
      <div className="relative w-full max-w-xl bg-[#0F0F0F] border border-neutral-800 rounded-lg shadow-2xl flex flex-col h-[350px]">
         <div className="flex items-center justify-between px-3 py-2 border-b border-neutral-800 bg-[#111]">
            <div className="flex items-center gap-2">
               <span className="text-white font-medium text-xs">Context Configuration</span>
               <span className="bg-neutral-800 text-neutral-400 text-[9px] px-1 rounded border border-neutral-700">⌘K to switch tabs</span>
            </div>
            <div className="text-neutral-500 text-[10px]">5 tables from 2 databases, 4 components selected</div>
         </div>
         <div className="flex px-3 pt-3 gap-4 border-b border-neutral-800 bg-[#0F0F0F]">
            <div className="pb-2 border-b-2 border-white text-white text-[10px] font-medium cursor-pointer">Database Tables</div>
            <div className="pb-2 border-b-2 border-transparent text-neutral-500 text-[10px] font-medium hover:text-neutral-300 cursor-pointer">Deep Search</div>
         </div>
         <div className="p-3 bg-[#0A0A0A]">
            <div className="relative flex gap-2">
               <div className="relative flex-grow">
                   <Search className="absolute left-2.5 top-2 w-3 h-3 text-neutral-500" />
                   <input type="text" placeholder="Search tables across all databases..." className="w-full bg-[#111] border border-neutral-800 rounded py-1.5 pl-8 pr-2 text-[10px] text-white focus:outline-none focus:border-neutral-600 transition-colors" />
               </div>
               <button className="px-3 bg-[#111] border border-neutral-800 rounded text-[10px] text-neutral-400 hover:text-white hover:border-neutral-600 transition-all flex items-center gap-1">
                 <div className="w-3 h-3 border border-neutral-600 rounded-[2px] flex items-center justify-center">
                    <div className="w-1.5 h-[1px] bg-neutral-600"></div>
                 </div>
                 Clear All
               </button>
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto custom-scrollbar p-3 bg-[#0A0A0A]">
            
            <div className="mb-4">
                 <div className="text-[9px] text-neutral-500 font-mono mb-2 uppercase tracking-wider flex justify-between">
                    <span>DBT_DEMO: (3 tables)</span>
                 </div>
                 <div className="flex flex-wrap gap-2">
                     {['ORDERS_BY_NATION', 'ORDERS', 'STG_TPCH_ORDERS'].map(tag => (
                        <span key={tag} className="bg-[#1A100F] text-brand-orange border border-brand-orange/20 text-[9px] px-2 py-1 rounded flex items-center gap-1.5 hover:bg-brand-orange/10 cursor-pointer transition-colors">
                            {tag} <X className="w-2 h-2 opacity-60 hover:opacity-100"/>
                        </span>
                     ))}
                 </div>
            </div>

             <div className="bg-[#141414] rounded border border-neutral-800 overflow-hidden mb-2">
               <div className="flex items-center justify-between p-2 bg-[#1A1A1A] border-b border-neutral-800">
                  <div className="flex items-center gap-2">
                     <WorkflowLogos.Snowflake />
                     <span className="text-white text-[10px] font-bold tracking-wide">ADVENTUREWORKS</span>
                     <span className="text-neutral-600 text-[9px]">(SNOWFLAKE)</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="bg-brand-orange/20 text-brand-orange text-[9px] px-1.5 py-0.5 rounded">2 selected</span>
                  </div>
               </div>
               <div className="p-2 grid grid-cols-2 gap-2 bg-[#0F0F0F]">
                  <div className="bg-[#1A100F] border border-brand-orange/30 p-2 rounded flex flex-col gap-1 relative overflow-hidden group">
                     <div className="absolute right-0 top-0 p-1">
                        <Check className="w-3 h-3 text-brand-orange" />
                     </div>
                     <span className="text-brand-orange text-[9px] font-bold">PRODUCTSUBCATEGORY</span>
                     <span className="text-neutral-600 text-[8px] uppercase">Public</span>
                  </div>
                  <div className="bg-[#1A100F] border border-brand-orange/30 p-2 rounded flex flex-col gap-1 relative">
                     <div className="absolute right-0 top-0 p-1">
                        <Check className="w-3 h-3 text-brand-orange" />
                     </div>
                     <span className="text-brand-orange text-[9px] font-bold">PRODUCTCATEGORY</span>
                     <span className="text-neutral-600 text-[8px] uppercase">Public</span>
                  </div>
                  <div className="bg-[#111] border border-neutral-800 p-2 rounded flex flex-col gap-1 opacity-60 hover:opacity-100 transition-opacity">
                      <span className="text-neutral-300 text-[9px] font-bold">SALESTERRITORY</span>
                      <span className="text-neutral-600 text-[8px] uppercase">Public</span>
                  </div>
                  <div className="bg-[#111] border border-neutral-800 p-2 rounded flex flex-col gap-1 opacity-60 hover:opacity-100 transition-opacity">
                      <span className="text-neutral-300 text-[9px] font-bold">SALESPERSON</span>
                      <span className="text-neutral-600 text-[8px] uppercase">Public</span>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
);

const InvokeAgentVisual = () => (
   <div className="w-full h-full flex flex-col rounded-xl border border-neutral-800 bg-[#050505] overflow-hidden relative font-mono text-[10px]">
      <div className="h-9 border-b border-neutral-800 flex items-center justify-between px-3 bg-[#0A0A0A]">
         <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
             <span className="text-neutral-300">TensorStax is awaiting_user_input...</span>
         </div>
         <div className="flex gap-2">
             <div className="px-2 py-0.5 rounded bg-neutral-800 border border-neutral-700 text-neutral-400 flex items-center gap-1">
                 <FileCode className="w-3 h-3"/> Files
             </div>
             <div className="px-2 py-0.5 rounded bg-[#1A100F] border border-brand-orange/20 text-brand-orange flex items-center gap-1">
                 Agent
             </div>
         </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
         <div className="flex-1 flex flex-col relative bg-[#080808]">
             {/* Code Editor Header */}
             <div className="flex items-center justify-between px-3 py-1.5 border-b border-neutral-800 bg-[#0A0A0A]/50">
                 <div className="flex items-center gap-2">
                     <span className="text-brand-orange"><WorkflowLogos.Databricks /></span>
                     <span className="text-neutral-400">dbt File</span>
                 </div>
                 <div className="flex gap-1">
                     <button className="p-1 hover:bg-neutral-800 rounded text-neutral-500"><MoreHorizontal className="w-3 h-3"/></button>
                 </div>
             </div>
             
             {/* Code Content */}
             <div className="flex-1 p-4 text-neutral-300 whitespace-pre overflow-auto custom-scrollbar font-mono text-[11px] leading-relaxed">
                <div className="flex items-center gap-2 mb-4 bg-neutral-900/50 p-2 rounded border border-neutral-800/50">
                    <span className="text-neutral-500 text-[9px]">models/marts/core/high_priority_orders_with_nation_avg.sql</span>
                </div>
                <div>
                    <span className="text-neutral-500">{'{{ config(materialized=\'view\') }}\n\n'}</span>
                    <span className="text-purple-400">with</span> orders <span className="text-purple-400">as</span> {'(\n'}
                    {'  '}<span className="text-purple-400">select</span> * <span className="text-purple-400">from</span> DBT_DEMO.TPCH_SF1.ORDERS{'\n'}
                    {'),\n'}
                    orders_by_nation <span className="text-purple-400">as</span> {'(\n'}
                    {'  '}<span className="text-purple-400">select</span> * <span className="text-purple-400">from</span> {'{{ ref(\'orders_by_nation\') }}\n'}
                    {'),\n'}
                    customers <span className="text-purple-400">as</span> {'(\n'}
                    {'  '}<span className="text-purple-400">select</span> * <span className="text-purple-400">from</span> {'{{ ref(\'stg_tpch_customers\') }}\n'}
                    {'),\n'}
                    <span className="text-neutral-500">-- Join orders with customer to get nation_key\n</span>
                    orders_with_nation <span className="text-purple-400">as</span> {'(\n'}
                    {'  '}<span className="text-purple-400">select</span>{'\n'}
                    {'    '}o.ORDER_KEY,{'\n'}
                    {'    '}o.CUSTOMER_KEY,{'\n'}
                    {'    '}o.STATUS_CODE,{'\n'}
                    {'    '}o.TOTAL_PRICE,{'\n'}
                    {'    '}o.ORDER_DATE,{'\n'}
                    {'    '}o.PRIORITY_CODE,{'\n'}
                </div>
             </div>
         </div>

         {/* Right Chat Panel */}
         <div className="w-64 border-l border-neutral-800 bg-[#0A0A0A] flex flex-col">
             <div className="p-2 border-b border-neutral-800 bg-[#0F0F0F]">
                 <div className="text-[9px] text-neutral-500 uppercase tracking-wider mb-1">Branch: Not Connected</div>
                 <div className="flex items-center justify-between text-[9px] bg-[#1A100F] text-brand-orange px-2 py-1 rounded border border-brand-orange/20">
                     <span>Context: 2 tables + components</span>
                 </div>
             </div>
             <div className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto">
                <div className="self-end bg-[#1A100F] border border-brand-orange/20 p-2 rounded-lg rounded-tr-none max-w-[95%]">
                   <p className="text-neutral-300 leading-snug text-[10px]">What is the purpose or business question for the join? (e.g. do you want each order with nation-level aggregates?)</p>
                </div>
                
                <div className="self-start text-neutral-500 text-[9px] px-1">Let me know your requirements and I can prepare the appropriate SQL...</div>

                <div className="self-end bg-[#1A100F] border border-brand-orange/20 p-2 rounded-lg rounded-tr-none max-w-[95%]">
                   <p className="text-neutral-300 leading-snug text-[10px]">Lets join orders in a dbt view and add a col which calculates average order size, only keep high priority orders</p>
                </div>

                <div className="self-start bg-[#111] border border-neutral-800 p-2.5 rounded-lg rounded-tl-none max-w-[95%] shadow-lg">
                   <div className="flex items-center gap-1.5 mb-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-blue-400 font-bold text-[9px]">AI Suggestion</span>
                   </div>
                   <p className="text-neutral-300 leading-snug mb-3 text-[10px]">Do you need to make any edits to the model? If so, expand the file to make any changes.</p>
                   <button className="w-full bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 py-1.5 rounded text-[9px] transition-colors">Proceed with Current Model</button>
                   <div className="mt-2 text-[8px] text-neutral-600 flex gap-1 justify-end">
                       <span className="bg-neutral-900 px-1 rounded border border-neutral-800">⌘ + Enter</span> to submit
                   </div>
                </div>
             </div>
             
             {/* Input Area */}
             <div className="p-2 border-t border-neutral-800 bg-[#050505]">
                 <div className="bg-[#111] border border-neutral-800 rounded p-2">
                     <div className="text-neutral-600 text-[10px] mb-4">Type your message...</div>
                     <div className="flex justify-between items-center">
                         <div className="flex gap-1">
                             <span className="text-[8px] text-neutral-600 bg-neutral-900 px-1 rounded">Enter</span>
                             <span className="text-[8px] text-neutral-600">Send</span>
                         </div>
                         <button className="w-5 h-5 bg-brand-orange/10 rounded flex items-center justify-center text-brand-orange">
                             <ArrowRight className="w-3 h-3"/>
                         </button>
                     </div>
                 </div>
             </div>
         </div>
      </div>
   </div>
);


const steps = [
  {
    id: 1,
    badge: "Step 1.",
    title: "CONNECT YOUR DATA",
    bullets: [
        "Choose your source: Snowflake, PostgreSQL, S3, etc.",
        "Configure access permissions."
    ],
    visual: ConnectDataVisual
  },
  {
    id: 2,
    badge: "Step 2.",
    title: "DEFINE YOUR SCHEMA",
    bullets: [
        "Map tables and join keys.",
        "Set primary logic for transformations."
    ],
    visual: DefineSchemaVisual
  },
  {
    id: 3,
    badge: "Step 3.",
    title: "CALL IN THE AGENT",
    bullets: [
        "Agent reads your draft.",
        "Rewrites, optimizes, and suggests changes.",
        "Explains decisions contextually."
    ],
    visual: InvokeAgentVisual
  }
];

// --- Components ---

const StepIndicator = ({ num, label, active }: { num: number; label: string; active: boolean }) => (
    <div className={`flex items-center gap-3 transition-colors duration-500 group cursor-pointer ${active ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}>
        <div className={`
            w-10 h-10 rounded-full border flex items-center justify-center text-lg font-mono transition-all duration-500
            ${active ? 'border-brand-orange text-brand-orange' : 'border-neutral-700 text-neutral-500'}
        `}>
            {num}
        </div>
        <div className="flex flex-col">
            <span className={`text-[10px] font-mono tracking-widest uppercase mb-0.5 ${active ? 'text-brand-orange' : 'text-neutral-500'}`}>
                {label.split(' ')[0]}
            </span>
            <span className={`text-[10px] font-mono tracking-widest uppercase ${active ? 'text-brand-orange' : 'text-neutral-500'}`}>
                {label.split(' ')[1]}
            </span>
        </div>
    </div>
);

export const Workflow = () => {
  const container = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateMatch = (event: MediaQueryListEvent | MediaQueryList) => setIsMobile(event.matches);
    updateMatch(mediaQuery);
    const listener = (event: MediaQueryListEvent) => updateMatch(event);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useGSAP(
    () => {
      if (!container.current) return;

      const desktopXPercent = isMobile ? 0 : -50;

      // Initial position for all cards
      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, { xPercent: desktopXPercent });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=8700",
          scrub: 1,
          pin: true,
          pinSpacing: true, // Essential for pushing following content down
          anticipatePin: 1,
          onUpdate: (self) => {
             // Logic to determine active step based on scroll progress
             const progress = self.progress;
             if (progress < 0.33) {
                 setActiveStep(1);
             } else if (progress < 0.66) {
                 setActiveStep(2);
             } else {
                 setActiveStep(3);
             }
          }
        },
      });

      // Animate cards 2 and 3 sliding up
      cardRefs.current.slice(1).forEach((card, index) => {
        if (!card) return;
        tl.fromTo(
          card,
          {
            y: "110%", // Start fully off-screen
            scale: 0.95,
            opacity: 1, 
            xPercent: desktopXPercent,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            xPercent: desktopXPercent,
            duration: 1,
            ease: "none", // Linear ease for sync with scrub
          },
          index * 1 // Spacing
        );
      });
    },
    { scope: container, dependencies: [isMobile], revertOnUpdate: true }
  );

  return (
    <section ref={container} className="h-screen bg-black relative z-10 text-white flex flex-col overflow-hidden">
      
      {/* Top Header & Navigation Area - Flex Shrink 0 to keep it fixed size */}
      <div className="w-full flex-shrink-0 z-20 relative bg-black pt-8 md:pt-12 px-8 pb-2">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-neutral-900 pb-4">
              <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-[0.9]">
                  Getting started <br/>
                  is easy
              </h2>

              <div className="flex gap-12 md:mr-20">
                  <StepIndicator num={1} label="CONNECT DATA" active={activeStep >= 1} />
                  <StepIndicator num={2} label="DEFINE SCHEMA" active={activeStep >= 2} />
                  <StepIndicator num={3} label="INVOKE AGENT" active={activeStep >= 3} />
              </div>
          </div>
      </div>

      {/* Main Card Stacking Area - Flex Grow to fill remaining screen space */}
      <div className="relative flex-grow w-full max-w-[1400px] mx-auto">
        <div className="absolute inset-0 px-4 md:px-8 pb-4 w-full h-full"> {/* Inner container with padding for 'ground clearance' */}
            {steps.map((step, index) => {
            const VisualComponent = step.visual;
            return (
                <div
                key={step.id}
                ref={(el) => { cardRefs.current[index] = el; }}
                className={`
                    absolute w-full h-full rounded-2xl border border-neutral-800 bg-black 
                    flex flex-col md:flex-row overflow-hidden
                    ${isMobile ? "left-0 translate-x-0" : "left-1/2 -translate-x-1/2"}
                `}
                style={{
                    zIndex: index + 1,
                    boxShadow: '0 -20px 40px -10px rgba(0,0,0,1)' // Stronger shadow for stacking effect
                }}
                >
                {/* Left Column: Text Content */}
                <div className="flex-shrink-0 w-full md:w-[400px] p-8 md:p-12 flex flex-col gap-8 bg-[#030303] border-b md:border-b-0 md:border-r border-neutral-800">
                    <div className="flex-grow">
                    <div className="inline-block bg-brand-orange text-white px-3 py-1.5 font-mono text-sm font-medium mb-8">
                        {step.badge}
                    </div>
                    
                    <h3 className="font-mono text-2xl text-white uppercase tracking-wider mb-8">
                        {step.title}
                    </h3>
                    
                    <ul className="space-y-4">
                        {step.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shadow-[0_0_8px_rgba(34,197,94,0.5)] flex-shrink-0" />
                            <span className="font-mono text-sm text-neutral-400 leading-relaxed">
                            {bullet}
                            </span>
                        </li>
                        ))}
                    </ul>
                    </div>
                </div>

                {/* Right Column: Visual Dashboard */}
                <div className="flex-grow relative bg-[#050505] p-4 md:p-8 flex items-center justify-center overflow-hidden">
                    {/* Background Grid Pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                    
                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                        <VisualComponent />
                    </div>
                </div>
                </div>
            );
            })}
        </div>
      </div>
    </section>
  );
};