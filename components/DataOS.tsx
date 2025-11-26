import React from 'react';
import { Hexagon, Check, CheckCircle2 } from 'lucide-react';

const AgentBadge = () => (
  <div className="bg-[#FF4D29] text-white text-[9px] font-bold font-mono px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider">
    <Hexagon className="w-2.5 h-2.5 fill-white" /> Agent
  </div>
);

const CodeLine = ({ num, content, className = "text-neutral-500" }: { num: number, content: React.ReactNode, className?: string }) => (
  <div className="flex gap-4 text-[10px] font-mono leading-relaxed">
    <span className="text-neutral-700 w-4 text-right select-none">{num}.</span>
    <span className={className}>{content}</span>
  </div>
);

const FeatureCard = ({ 
  title, 
  tag, 
  description, 
  children 
}: { 
  title: string; 
  tag?: string; 
  description: string; 
  children: React.ReactNode 
}) => (
  <div className="border-r border-b border-neutral-900 p-8 md:p-12 flex flex-col h-full bg-black min-h-[500px]">
    <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
      <h3 className="text-white font-mono text-sm font-bold uppercase tracking-wider max-w-md">{title}</h3>
      {tag && <span className="text-neutral-500 font-mono text-[10px] uppercase tracking-wider text-right">{tag}</span>}
    </div>
    <p className="text-neutral-400 text-sm leading-relaxed mb-8 max-w-lg">{description}</p>
    <div className="flex-grow bg-[#050505] border border-neutral-900 rounded-lg overflow-hidden relative">
      {children}
    </div>
  </div>
);

const WindowHeader = ({ title }: { title: string }) => (
  <div className="h-8 border-b border-neutral-900 bg-[#0A0A0A] flex items-center px-4">
    <span className="text-neutral-500 font-mono text-xs">{title}</span>
  </div>
);

// --- Visual Components ---

const SelfHealingVisual = () => (
  <div className="flex flex-col h-full font-mono text-[10px]">
    <WindowHeader title="/pipeline" />
    <div className="p-4 bg-[#080808] flex-1 overflow-hidden">
      <CodeLine num={1} content={<><span>{`{{ config(materialized='view') }}`}</span><span className="text-neutral-700">{'}'}</span></>} className="text-neutral-400" />
      <CodeLine num={2} content="" />
      <CodeLine num={3} content={<><span className="text-purple-400">with</span> orders <span className="text-purple-400">as</span> (</>} />
      <CodeLine num={4} content={<><span className="ml-4 text-purple-400">select</span> * <span className="text-purple-400">from</span> {`{{ ref('stg_tpch_orders') }}`}</>} className="text-neutral-300" />
      <CodeLine num={5} content=")," />
      <CodeLine num={6} content="" />
      <CodeLine num={7} content="priority_status_summary as (" className="text-yellow-100/80" />
      <CodeLine num={8} content={<span className="ml-4 text-purple-400">select</span>} />
      <CodeLine num={9} content={<span className="ml-8 text-neutral-300">priority_code,</span>} />
      <CodeLine num={10} content={<span className="ml-8 text-neutral-300">status_code,</span>} />
      <CodeLine num={11} content={<span className="ml-8 text-neutral-300">count(distinct order_key) as order_count,</span>} />
      <CodeLine num={12} content={<span className="ml-8 text-neutral-300">count(distinct customer_key) as unique_customers,</span>} />
      <CodeLine num={13} content={<span className="ml-8 text-neutral-300">sum(total_price) as total_revenue,</span>} />
      <CodeLine num={14} content={<span className="ml-8 text-neutral-300">avg(total_price) as avg_order_value,</span>} />
      <CodeLine num={15} content={<span className="ml-8 text-neutral-300">min(total_price) as min_order_value,</span>} />
      <CodeLine num={16} content={<span className="ml-8 text-neutral-300">max(total_price) as max_order_value,</span>} />
      <CodeLine num={17} content={<span className="ml-8 text-neutral-300">stddev(total_price) as stddev_order_value,</span>} />
    </div>
  </div>
);

const GenerateModelsVisual = () => (
  <div className="flex h-full border-t-0">
    {/* Left Pane: SQL */}
    <div className="w-1/2 border-r border-neutral-900 flex flex-col">
      <div className="h-10 border-b border-neutral-900 bg-[#0A0A0A] flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500 flex items-center justify-center"><Check className="w-2 h-2 text-black"/></div>
            <span className="text-white font-mono text-xs">SQL</span>
        </div>
        <AgentBadge />
      </div>
      <div className="p-4 bg-[#080808] flex-1 font-mono text-[10px] overflow-hidden">
        <div className="text-neutral-500 mb-2">{`{{ config(`}</div>
        <div className="pl-4 text-neutral-400">materialized='incremental',</div>
        <div className="pl-4 text-neutral-400">unique_key='customer_id',</div>
        <div className="text-neutral-500 mb-4">{`) }}`}</div>
        <div className="text-purple-400">select <span className="text-white">*</span> from ...</div>
      </div>
    </div>
    
    {/* Right Pane: Tests */}
    <div className="w-1/2 flex flex-col">
       <div className="h-10 border-b border-neutral-900 bg-[#0A0A0A] flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
            <span className="text-white font-mono text-xs pl-1">Tests</span>
        </div>
        <AgentBadge />
      </div>
      <div className="p-4 bg-[#080808] flex-1 font-mono text-[10px] text-neutral-300 leading-loose overflow-hidden">
         <div>+ unique {'->'} customer_id</div>
         <div>+ not_null {'->'} region, status</div>
         <div>+ accepted_values {'->'} status</div>
         <div className="text-neutral-500">{'(['}"active", "inactive"{'])'}</div>
      </div>
    </div>
  </div>
);

const CompilerVisual = () => (
    <div className="flex flex-col h-full font-mono text-[10px] relative">
       <WindowHeader title="/compiler layer" />
       <div className="flex-1 bg-[#080808] p-6 flex flex-col justify-center items-center gap-6 overflow-hidden">
          
          {/* Missing State */}
          <div className="w-full border border-neutral-800 bg-[#0A0A0A] p-4 rounded flex items-center gap-4 opacity-50">
             <div className="w-8 h-8 bg-neutral-900 border border-neutral-800 rounded flex items-center justify-center">
                <Hexagon className="w-4 h-4 text-brand-orange fill-brand-orange" />
             </div>
             <div className="flex-1">
                <div className="flex gap-2 mb-1"><span className="text-neutral-500">schedule:</span> <span className="text-neutral-600">{'<missing>'}</span></div>
                <div className="flex gap-2 mb-1"><span className="text-neutral-500">destination:</span> <span className="text-neutral-600">{'<missing>'}</span></div>
                <div className="flex gap-2"><span className="text-neutral-500">source_table:</span> <span className="text-white">raw_airbnb_listings</span></div>
             </div>
          </div>

          {/* Validation Badges */}
          <div className="flex flex-col gap-2 w-full pl-12 relative">
             {/* Lines */}
             <div className="absolute left-6 top-0 bottom-0 w-px bg-neutral-800"></div>
             <div className="absolute left-6 top-1/2 w-4 h-px bg-neutral-800"></div>

             <div className="self-start bg-[#0F1C15] border border-green-900/50 text-green-500 px-2 py-1 rounded text-[9px] flex items-center gap-2 w-fit">
                <CheckCircle2 className="w-3 h-3" /> SCHEDULE FILLED
             </div>
             <div className="self-start bg-[#0F1C15] border border-green-900/50 text-green-500 px-2 py-1 rounded text-[9px] flex items-center gap-2 w-fit">
                 <CheckCircle2 className="w-3 h-3" /> DESTINATION FILLED
             </div>
          </div>

          {/* Filled State */}
          <div className="w-full border border-neutral-800 bg-[#0A0A0A] p-4 rounded flex items-center gap-4 shadow-2xl">
              <div className="w-8 h-8 bg-neutral-900 border border-neutral-800 rounded flex items-center justify-center">
                <Hexagon className="w-4 h-4 text-brand-orange fill-brand-orange" />
             </div>
             <div className="flex-1">
                <div className="flex gap-2 mb-1"><span className="text-neutral-500">schedule:</span> <span className="text-brand-orange">daily at 9am</span></div>
                <div className="flex gap-2 mb-1"><span className="text-neutral-500">destination:</span> <span className="text-brand-orange">Snowflake</span></div>
                <div className="flex gap-2"><span className="text-neutral-500">source_table:</span> <span className="text-white">raw_airbnb_listings</span></div>
             </div>
          </div>

       </div>
    </div>
);

const DataOSVisual = () => (
    <div className="flex flex-col h-full font-mono text-[10px]">
        <WindowHeader title="/data-os" />
        <div className="flex flex-1 overflow-hidden bg-[#080808]">
            {/* Sidebar */}
            <div className="w-1/3 border-r border-neutral-900 flex flex-col">
                <div className="flex border-b border-neutral-900">
                    <div className="flex-1 py-2 text-center text-white border-b border-brand-orange bg-[#111]">DATA</div>
                    <div className="flex-1 py-2 text-center text-neutral-500">MODELS</div>
                </div>
                <div className="p-3">
                    <div className="text-neutral-600 text-[9px] uppercase mb-2">Data</div>
                    <div className="bg-[#111] border border-neutral-800 rounded p-2 text-white mb-4">
                        customer_base
                    </div>
                    
                    <div className="text-neutral-600 text-[9px] uppercase mb-2">Columns</div>
                    <div className="flex flex-col gap-1 text-neutral-400 pl-2 border-l border-neutral-800 ml-1">
                        <div>id (int)</div>
                        <div>name (varchar)</div>
                        <div>price (int)</div>
                        <div>guest_rating (float)</div>
                    </div>

                    <div className="text-neutral-600 text-[9px] uppercase mt-4 mb-2">Live Data Preview</div>
                    <div className="text-[8px] text-neutral-500 flex flex-col gap-1 pl-2">
                        <span>DAG models</span>
                        <span>staging.customers</span>
                        <span>name (varchar)</span>
                        <span>price (int)</span>
                        <span>guest_rating (float)</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                <div className="p-3 border-b border-neutral-900 flex items-center gap-2">
                    <Hexagon className="w-3 h-3 text-brand-orange" />
                    <span className="text-white">DBT</span>
                </div>
                <div className="p-4 flex-1 overflow-y-auto custom-scrollbar">
                    <div className="text-neutral-500 mb-4">dbt model custombase.sql</div>
                    
                    <div className="text-neutral-400 mb-2">SELECT *</div>
                    <div className="pl-4 flex flex-col gap-0.5 text-neutral-500">
                        <div>id, name,</div>
                        <div>price,</div>
                        <div>host_name.</div>
                        <div>review_rating AS</div>
                        <div>guest_rating</div>
                        <div>FROM price IS NULL</div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-neutral-800">
                         <div className="text-neutral-500 mb-1">{`{{`}</div>
                         <div className="pl-4 text-neutral-400">config(</div>
                         <div className="pl-8 text-neutral-500">materialized = 'table',</div>
                         <div className="pl-8 text-neutral-500">tags = ['finance']</div>
                         <div className="pl-4 text-neutral-400">)</div>
                         <div className="text-neutral-500 mb-4">{`}}`}</div>

                         <div className="text-neutral-400 mb-2">with order_item as (</div>
                         <div className="pl-4 mb-4 text-neutral-500">select * from {`{{ ref('order_items') }}`}</div>
                         <div className="text-neutral-400 mb-2">),</div>
                         <div className="text-neutral-400 mb-2">part_supplier as (</div>
                         <div className="pl-4 mb-4 text-neutral-500">select * from {`{{ ref('part_suppliers') }}`}</div>
                         <div className="text-neutral-400 mb-2">),</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const DataOS = () => {
  return (
    <section className="bg-black border-b border-neutral-900">
        {/* Header */}
        <div className="py-24 px-4 text-center">
            <h2 className="text-5xl md:text-7xl font-medium tracking-tight mb-4">
                <span className="text-brand-orange">The agentic</span> <span className="text-white">data OS</span>
            </h2>
            <p className="text-neutral-400 font-mono text-sm tracking-widest uppercase">
                Your Data Stack, Supercharged
            </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-neutral-900">
            <FeatureCard 
                title="Self Healing Pipelines"
                tag="(Autofix + Git Integration)"
                description="Detects issues, suggests fixes, and automatically creates GitHub pull requests to patch failing code and pipelines."
            >
                <SelfHealingVisual />
            </FeatureCard>

            <FeatureCard 
                title="Generate Data Models, Tests, Pipelines on Your Infrastructure"
                tag="(Auto Code Completion & Validation)"
                description="Automatically generate tests, assertions, and new dbt models with strong schema typing and performance patterns."
            >
                <GenerateModelsVisual />
            </FeatureCard>

            <FeatureCard 
                title="Compiler Layer"
                description="Agent generates missing code blocks, validates syntax and DAG structure, and runs dry-runs to ensure correctness before deployment."
            >
                <CompilerVisual />
            </FeatureCard>

            <FeatureCard 
                title="Data OS & Observability"
                description="Manage your pipelines across all of your tools in one centralized location."
            >
                <DataOSVisual />
            </FeatureCard>
        </div>
    </section>
  );
};
