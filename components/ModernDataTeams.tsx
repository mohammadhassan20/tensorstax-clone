import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Play, Settings, Database, GitBranch, Search, Maximize2, MoreHorizontal, Box, Layers, Layout, Filter, FileCode } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- UI Components for the Mockups ---

const IDEWindow = () => (
  <div className="w-full h-full bg-[#0A0A0A] rounded-xl border border-neutral-800 flex flex-col overflow-hidden shadow-2xl font-mono text-[10px]">
    {/* Top Bar */}
    <div className="h-9 bg-[#111] border-b border-neutral-800 flex items-center justify-between px-3">
       <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
          </div>
          <div className="flex items-center gap-2 text-neutral-400 bg-[#0A0A0A] px-2 py-0.5 rounded border border-neutral-800">
             <span className="text-brand-orange">Cloud Provider</span>
          </div>
       </div>
       <div className="flex gap-2">
          <div className="px-2 py-0.5 bg-[#1A1A1A] text-neutral-400 rounded border border-neutral-800 flex items-center gap-1">
             <Play className="w-2 h-2 fill-current" /> Run
          </div>
       </div>
    </div>

    {/* Main Content */}
    <div className="flex flex-1 overflow-hidden">
       {/* Sidebar */}
       <div className="w-48 bg-[#0F0F0F] border-r border-neutral-800 flex flex-col hidden md:flex">
          <div className="p-2 text-neutral-500 uppercase tracking-wider text-[9px] font-bold pl-3">Explorer</div>
          <div className="flex flex-col gap-0.5 px-2 text-neutral-400">
             <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#1A1A1A] text-white bg-[#1A1A1A] border border-neutral-800">
                <Box className="w-3 h-3 text-brand-orange" />
                <span>3aria-test-glue-job</span>
             </div>
             <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#1A1A1A]">
                <Layers className="w-3 h-3" />
                <span>data_utils.py</span>
             </div>
             <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#1A1A1A]">
                <Settings className="w-3 h-3" />
                <span>config.json</span>
             </div>
          </div>
       </div>

       {/* Code Area */}
       <div className="flex-1 bg-[#0A0A0A] flex flex-col relative">
          {/* Tabs */}
          <div className="flex border-b border-neutral-800 bg-[#0F0F0F]">
             <div className="px-4 py-1.5 bg-[#0A0A0A] border-r border-neutral-800 text-neutral-300 border-t-2 border-t-brand-orange">
                3aria-test-glue-s3-to-postgres-job
             </div>
          </div>
          
          {/* Editor */}
          <div className="flex-1 p-4 overflow-auto text-neutral-400 leading-loose">
             <div className="flex gap-4">
                <div className="text-neutral-700 text-right select-none flex flex-col">
                   {Array.from({length: 20}).map((_, i) => <span key={i}>{i+1}</span>)}
                </div>
                <div className="flex-1">
                   <div><span className="text-purple-400">from</span> awsglue.transforms <span className="text-purple-400">import</span> *</div>
                   <div><span className="text-purple-400">from</span> awsglue.utils <span className="text-purple-400">import</span> getResolvedOptions</div>
                   <div><span className="text-purple-400">from</span> pyspark.context <span className="text-purple-400">import</span> SparkContext</div>
                   <br/>
                   <div>args = getResolvedOptions(sys.argv, [<span className="text-green-400">'JOB_NAME'</span>])</div>
                   <div>sc = SparkContext()</div>
                   <div>glueContext = GlueContext(sc)</div>
                   <div>spark = glueContext.spark_session</div>
                   <div>job = Job(glueContext)</div>
                   <div>job.init(args[<span className="text-green-400">'JOB_NAME'</span>], args)</div>
                   <br/>
                   <div className="text-neutral-500"># Create dynamic frame from S3</div>
                   <div>s3_data = glueContext.create_dynamic_frame.from_options(</div>
                   <div className="pl-4">connection_type=<span className="text-green-400">"s3"</span>,</div>
                   <div className="pl-4">connection_options={<span className="text-green-400">"paths"</span>: [<span className="text-green-400">"s3://bucket/data/"</span>]},</div>
                   <div className="pl-4">format=<span className="text-green-400">"csv"</span></div>
                   <div>)</div>
                </div>
             </div>
          </div>

          {/* AI Chat Overlay */}
          <div className="absolute right-4 bottom-4 w-72 bg-[#111] border border-neutral-800 rounded-lg shadow-2xl p-3 flex flex-col gap-3 hidden md:flex">
             <div className="flex items-center gap-2 text-brand-orange border-b border-neutral-800 pb-2">
                <Maximize2 className="w-3 h-3" /> <span>AI Assistant</span>
             </div>
             <div className="bg-[#1A1A1A] p-2 rounded text-neutral-300 border border-neutral-800">
                Ask questions about the model in <span className="text-brand-orange">Chat Mode</span>, or describe desired modifications...
             </div>
             <div className="flex gap-2">
                <input className="bg-[#0A0A0A] border border-neutral-800 rounded px-2 py-1 w-full text-neutral-400" placeholder="Describe changes..." />
                <button className="bg-brand-orange text-white px-2 rounded">→</button>
             </div>
          </div>
       </div>
    </div>
  </div>
);

// --- Lineage Graph Components ---

const LineageNode = ({ label, type, status = "success", x, y, selected = false }: { label: string, type: string, status?: "success" | "warning" | "neutral", x: number, y: number, selected?: boolean }) => {
   const borderColor = selected ? "border-brand-orange" : (status === "success" ? "border-[#00C08B]" : "border-neutral-700");
   const textColor = selected ? "text-brand-orange" : "text-neutral-300";
   
   return (
      <div 
         className={`absolute p-2 bg-[#0F0F0F] border rounded shadow-xl w-32 z-10 ${borderColor}`}
         style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
      >
         <div className="flex justify-between items-center mb-1.5 border-b border-neutral-800 pb-1">
            <span className={`text-[8px] font-bold uppercase ${textColor}`}>{type}</span>
            {status === "success" && <div className="w-1.5 h-1.5 rounded-full bg-[#00C08B] shadow-[0_0_5px_#00C08B]"></div>}
         </div>
         <div className="text-[9px] font-medium text-white truncate">{label}</div>
         <div className="flex justify-between mt-1.5">
             <span className="text-[7px] text-neutral-500">Col: 12</span>
             <span className="text-[7px] text-neutral-500">Row: 14k</span>
         </div>
      </div>
   );
};

const LineageWindow = () => (
  <div className="w-full h-full bg-[#050505] rounded-xl border border-neutral-800 flex flex-col overflow-hidden shadow-2xl font-mono text-[10px]">
     {/* Top Bar */}
     <div className="h-10 bg-[#0A0A0A] border-b border-neutral-800 flex items-center justify-between px-4">
       <div className="flex gap-4">
          <div className="px-3 py-1 bg-[#1A1A1A] text-brand-orange border border-brand-orange/30 rounded text-xs font-medium">Full Lineage</div>
          <div className="px-3 py-1 text-neutral-500 hover:text-neutral-300 cursor-pointer text-xs">Scoped Lineage</div>
       </div>
       <div className="flex items-center gap-3">
          <div className="bg-[#0F0F0F] border border-neutral-800 px-3 py-1 rounded text-neutral-400 flex items-center gap-2 w-64">
             <Search className="w-3 h-3" /> Search nodes...
          </div>
          <button className="bg-brand-orange hover:bg-orange-600 text-white px-3 py-1 rounded text-xs font-medium transition-colors">Build Lineage</button>
       </div>
    </div>

    <div className="flex flex-1 overflow-hidden bg-[#030303] relative">
        {/* Sidebar - File Tree */}
        <div className="w-56 border-r border-neutral-800 bg-[#0A0A0A] flex flex-col hidden md:flex">
           <div className="p-3 border-b border-neutral-900 flex items-center justify-between text-neutral-400">
              <span className="text-xs font-bold">snowflake_d...</span>
              <div className="flex gap-1">
                 <Filter className="w-3 h-3" />
                 <MoreHorizontal className="w-3 h-3" />
              </div>
           </div>
           
           <div className="flex-1 overflow-y-auto p-2 space-y-1">
              <div className="flex items-center gap-2 text-neutral-400 p-1.5 hover:bg-[#151515] rounded cursor-pointer">
                 <span className="opacity-50">›</span> <Database className="w-3 h-3 text-purple-500" /> analysis
              </div>
              <div className="flex items-center gap-2 text-neutral-400 p-1.5 hover:bg-[#151515] rounded cursor-pointer">
                 <span className="opacity-50">›</span> <Database className="w-3 h-3 text-blue-500" /> data
              </div>
              
              <div className="mt-2">
                 <div className="flex items-center gap-2 text-white p-1.5 bg-[#151515] rounded cursor-pointer">
                    <span className="text-brand-orange">v</span> <Database className="w-3 h-3 text-brand-orange" /> models
                 </div>
                 <div className="pl-4 border-l border-neutral-800 ml-2.5 mt-1 space-y-1">
                    <div className="flex items-center gap-2 text-neutral-300 p-1.5">
                       <span className="text-neutral-500">v</span> <Box className="w-3 h-3 text-yellow-500" /> marts
                    </div>
                    <div className="pl-4 border-l border-neutral-800 ml-2 space-y-1">
                        <div className="flex items-center gap-2 text-neutral-400 p-1 hover:text-white cursor-pointer"><Layout className="w-3 h-3" /> aggregates</div>
                        <div className="flex items-center gap-2 text-neutral-400 p-1 hover:text-white cursor-pointer"><Layout className="w-3 h-3" /> core</div>
                        <div className="flex items-center gap-2 text-brand-orange p-1 bg-[#1A1A1A] rounded border border-brand-orange/20 cursor-pointer"><FileCode className="w-3 h-3" /> customer_ltv.sql</div>
                        <div className="flex items-center gap-2 text-neutral-400 p-1 hover:text-white cursor-pointer"><FileCode className="w-3 h-3" /> dim_parts.sql</div>
                        <div className="flex items-center gap-2 text-neutral-400 p-1 hover:text-white cursor-pointer"><FileCode className="w-3 h-3" /> fct_orders.sql</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Graph Area */}
        <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:16px_16px]">
           
           {/* Graph SVG Lines */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {/* Source to Staging */}
              <path d="M100 400 C 150 400, 150 300, 220 300" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              
              {/* Staging Layer */}
              <path d="M340 300 C 380 300, 380 300, 420 300" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M340 300 C 380 300, 380 450, 420 450" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              
              {/* To Intermediate */}
              <path d="M540 300 C 580 300, 580 200, 620 200" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M540 300 C 580 300, 580 300, 620 300" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M540 300 C 580 300, 580 400, 620 400" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              
              {/* Complex Crossings */}
              <path d="M540 450 C 580 450, 580 300, 620 300" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M540 450 C 580 450, 580 500, 620 500" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />

              {/* To Final Marts */}
              <path d="M740 200 C 780 200, 780 200, 820 200" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M740 300 C 780 300, 780 300, 820 300" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M740 300 C 780 300, 780 400, 820 400" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M740 400 C 780 400, 780 500, 820 500" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              <path d="M740 500 C 780 500, 780 500, 820 500" fill="none" stroke="#00C08B" strokeWidth="1" strokeOpacity="0.4" />
              
              {/* Highlighted Path */}
              <path d="M220 300 L 340 300" fill="none" stroke="#FF4D29" strokeWidth="2" />
           </svg>

           {/* Nodes */}
           {/* Source */}
           <LineageNode x={100} y={400} label="raw_orders" type="SOURCE" />

           {/* Staging */}
           <LineageNode x={280} y={300} label="stg_tpch_orders" type="MODEL" status="success" selected />
           
           {/* Intermediate */}
           <LineageNode x={480} y={300} label="order_items" type="MODEL" />
           <LineageNode x={480} y={450} label="stg_tpch_line_items" type="MODEL" />

           {/* Marts Layer 1 */}
           <LineageNode x={680} y={200} label="fct_order_items" type="MODEL" />
           <LineageNode x={680} y={300} label="fct_orders" type="MODEL" />
           <LineageNode x={680} y={400} label="incremental_dim" type="MODEL" />
           <LineageNode x={680} y={500} label="customer_dim" type="MODEL" />

           {/* Marts Layer 2 */}
           <LineageNode x={880} y={200} label="agg_ship_modes" type="MODEL" />
           <LineageNode x={880} y={300} label="agg_ship_hardcoded" type="MODEL" />
           <LineageNode x={880} y={400} label="customer_ltv" type="MODEL" />
           <LineageNode x={880} y={500} label="customer_segments" type="MODEL" />

        </div>
        
        {/* Mini Map / Legend Overlay */}
        <div className="absolute bottom-4 right-4 w-32 h-20 bg-[#111] border border-neutral-800 rounded shadow-2xl flex items-center justify-center">
            <div className="flex flex-col gap-1 w-full px-2">
                <div className="h-1 w-3/4 bg-neutral-700 rounded"></div>
                <div className="flex gap-1">
                    <div className="h-1 w-1/2 bg-neutral-700 rounded"></div>
                    <div className="h-1 w-1/3 bg-neutral-700 rounded"></div>
                </div>
                <div className="h-1 w-2/3 bg-neutral-700 rounded"></div>
            </div>
        </div>
    </div>
  </div>
);


export const ModernDataTeams = () => {
  const container = useRef<HTMLElement | null>(null);
  const slide1Ref = useRef<HTMLDivElement | null>(null);
  const slide2Ref = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    if (!container.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "+=3000",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    });

    // Animation Sequence:
    // 1. Start with Slide 1 visible.
    // 2. Fade out Slide 1 completely.
    // 3. Fade in Slide 2.
    
    tl.to(slide1Ref.current, { 
        opacity: 0, 
        scale: 0.95, 
        y: -50, 
        duration: 1,
        ease: "power2.inOut" 
    })
    .fromTo(slide2Ref.current,
        { opacity: 0, scale: 1.05, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" }, 
        "-=0.2" 
    );

  }, { scope: container });

  return (
    <section ref={container} className="h-screen bg-black relative overflow-hidden border-b border-neutral-900 flex flex-col">
      
      {/* Fixed Title Area */}
      <div className="w-full pt-16 pb-8 z-20 bg-black text-center px-4 absolute top-0 left-0">
         <h2 className="text-4xl md:text-5xl lg:text-7xl font-medium tracking-tight text-white leading-tight">
            Built for modern <br/>
            <span className="text-brand-orange">data teams</span>
         </h2>
      </div>

      {/* Slides Container - Increased Top Margin */}
      <div className="relative w-full h-full max-w-[1600px] mx-auto px-4 md:px-8 flex items-center justify-center mt-64">
         
         {/* Slide 1: Cloud Execution */}
         <div ref={slide1Ref} className="absolute w-full max-w-6xl flex flex-col items-center justify-center gap-12 px-4">
            <div className="text-center max-w-2xl">
               <h3 className="text-brand-orange font-mono text-lg md:text-xl tracking-widest uppercase mb-4">Cloud Execution</h3>
               <p className="text-neutral-400 font-mono text-xs md:text-sm leading-relaxed uppercase">
                  Launch and track distributed jobs with visual progress, dry-run output, and real-time agent suggestions. All in your cloud.
               </p>
            </div>
            <div className="w-full h-[50vh] md:h-[60vh] shadow-2xl rounded-xl overflow-hidden border border-neutral-800/50">
               <IDEWindow />
            </div>
         </div>

         {/* Slide 2: Modeling and Testing */}
         <div ref={slide2Ref} className="absolute w-full max-w-6xl flex flex-col items-center justify-center gap-12 px-4 opacity-0">
            <div className="text-center max-w-2xl">
               <h3 className="text-brand-orange font-mono text-lg md:text-xl tracking-widest uppercase mb-4">Modeling and Testing</h3>
               <p className="text-neutral-400 font-mono text-xs md:text-sm leading-relaxed uppercase">
                  Edit models, auto-generate tests, and validate results with built-in context-aware assistance.
               </p>
            </div>
            <div className="w-full h-[50vh] md:h-[60vh] shadow-2xl rounded-xl overflow-hidden border border-neutral-800/50">
               <LineageWindow />
            </div>
         </div>

      </div>
    </section>
  );
};