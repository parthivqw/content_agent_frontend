import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, ChevronRight, Edit3 } from 'lucide-react';

const CollapsibleStep = ({ step, children }) => {
  // If the step is completed, default to collapsed (false). If active, default to open (true).
  const [isOpen, setIsOpen] = useState(!step.isCompleted);

  // If the step is active/ongoing, it should always be open.
  if (!step.isCompleted) {
    return (
      <div className="w-full mb-8">
        {children}
      </div>
    );
  }

  // COMPLETED STATE: Render the Accordion Logic
  return (
    <div className="w-full mb-4">
      {/* Summary Card (Always Visible) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-[#0f172a] border border-[#1e293b] rounded-lg hover:border-indigo-500/50 transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="text-emerald-500">
            <CheckCircle2 size={20} />
          </div>
          <div className="text-left">
            <span className="block text-sm font-semibold text-slate-200 group-hover:text-white">
              {getStepSummary(step)}
            </span>
            <span className="text-xs text-slate-500">Click to view details</span>
          </div>
        </div>
        
        <div className="text-slate-500">
          {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </div>
      </button>

      {/* Expandable Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-4 pl-4 border-l-2 border-[#1e293b] ml-5">
               {/* We render the original children, but maybe in a 'read-only' mode if the component supports it */}
               <div className="opacity-80 pointer-events-none grayscale-[0.3]">
                  {children}
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Helper to generate dynamic titles based on step type
const getStepSummary = (step) => {
  switch (step.type) {
    case 'service_selection': return 'Service Selected';
    case 'plan': return 'Strategic Plan Approved';
    case 'questions': return 'User Requirements Logged';
    case 'prompt_select': return 'Creative Direction Confirmed';
    case 'blog_review': return 'Content Draft Reviewed';
    default: return 'Step Completed';
  }
};

export default CollapsibleStep;