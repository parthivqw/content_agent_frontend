import React from 'react';
import { motion } from 'framer-motion';
import { Map, ArrowRight } from 'lucide-react';

const PlanReview = ({ data, onSubmit, readOnly = false }) => {
  // Handle case where data might be the direct plan object or wrapped
  const plan = data.action_plan || data; 
  
  // Flatten steps for display
  const steps = [
    ...(plan.prepare_agent || []).map(s => ({ ...s, agent: 'Prepare' })),
    ...(plan.processing_agent || []).map(s => ({ ...s, agent: 'Processing' })),
    ...(plan.execution_agent || []).map(s => ({ ...s, agent: 'Execution' }))
  ];

  const handleApprove = () => {
    if (onSubmit) onSubmit({ continue_type: "plan_approval" });
  };

  return (
    <div className={`flex flex-col gap-6 h-full ${readOnly ? 'p-4' : ''}`}>
      {!readOnly && (
        <div className="flex items-center gap-3 text-[var(--accent-blue)]">
          <Map size={18} />
          <span className="font-mono text-xs uppercase tracking-widest font-bold">Mission Brief</span>
        </div>
      )}

      {!readOnly && (
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">
            Agent Strategy
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Review the generated workflow steps before execution.
          </p>
        </div>
      )}

      {/* Scrollable Plan Area */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`p-4 border rounded-lg relative overflow-hidden ${
              readOnly 
                ? 'bg-[#0f0f0f] border-[#222]' 
                : 'bg-[var(--bg-subtle)] border-[var(--border)]'
            }`}
          >
            {/* Step Number Background */}
            <span className="absolute -right-4 -top-4 text-[4rem] font-bold text-[var(--text-muted)] opacity-10 select-none">
              {idx + 1}
            </span>

            <div className="flex items-start gap-3 relative z-10">
              <div className={`mt-1 w-2 h-2 rounded-full ${
                step.agent === 'Prepare' ? 'bg-[var(--accent-amber)]' :
                step.agent === 'Processing' ? 'bg-[var(--accent-blue)]' :
                'bg-[var(--accent-green)]'
              }`} />
              
              <div>
                <div className="text-xs font-mono text-[var(--text-secondary)] uppercase mb-1">
                  {step.agent} Agent
                </div>
                <p className={`text-sm leading-relaxed ${readOnly ? 'text-gray-400' : 'text-[var(--text-primary)]'}`}>
                  {step.step_description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {!readOnly && (
        <button
          onClick={handleApprove}
          className="btn-primary flex items-center justify-center gap-2 mt-2"
        >
          Authorize Plan <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
};

export default PlanReview;