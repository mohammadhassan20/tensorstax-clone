import React from 'react';
import { LogoGrid } from './LogoGrid';

const IntegrationItem = ({ label }: { label: string }) => (
  <li className="flex items-center gap-3 font-mono text-sm text-neutral-300">
    <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
    {label}
  </li>
);

export const Features = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
      
      {/* Left Column: Description + Active Integrations */}
      <div className="border-r border-neutral-900 p-8 md:p-12 flex flex-col justify-between gap-12">
        <div>
          <h3 className="text-brand-orange font-mono text-sm tracking-wider uppercase mb-4">
            Introducing TensorStax
          </h3>
          <p className="text-neutral-300 text-lg leading-relaxed max-w-xl">
            Designed for data engineers, our platform leverages autonomous AI agents to plan, generate, and maintain production-grade pipelines, seamlessly integrating with tools like dbt, Airflow, Spark, and the rest of your stack.
          </p>
        </div>

        <div>
          <h4 className="text-brand-orange font-mono text-xs tracking-wider uppercase mb-6">
            Active Integrations:
          </h4>
          <ul className="space-y-3">
            <IntegrationItem label="Apache Airflow" />
            <IntegrationItem label="dbt (data build tool)" />
            <IntegrationItem label="AWS Glue" />
            <IntegrationItem label="Apache Spark" />
            <IntegrationItem label="Databricks Notebooks" />
          </ul>
        </div>
      </div>

      {/* Right Column: Trusted By + Logo Grid */}
      <div className="flex flex-col">
        {/* Text Section */}
        <div className="p-8 md:p-12 border-b border-neutral-900 flex-grow">
          <h3 className="text-brand-orange font-mono text-sm tracking-wider uppercase mb-4">
            Trusted by Data Leaders
          </h3>
          <p className="text-neutral-300 text-lg leading-relaxed max-w-xl">
            Engineered for the modern data stack, TensorStax works with the most trusted tools in the industry from dbt to Spark to supercharge your workflows.
          </p>
        </div>

        {/* Logo Grid Section */}
        <div className="flex-grow-0">
          <LogoGrid />
        </div>
      </div>
      
    </div>
  );
};