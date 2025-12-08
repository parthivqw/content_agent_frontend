import React from 'react';
import { 
  BrainCircuit, // Supervisor
  Map,          // Planner
  ClipboardList,// Prepare
  Sparkles,     // Processing (The "Magic" step)
  Rocket,       // Execution
  Bot,          // Default
  CheckCircle2, // Completed
  Loader2       // Loading
} from 'lucide-react';

export const AgentIcon = ({ name, className }) => {
  // Map your internal agent keys to specific Lucide icons
  const iconMap = {
    supervisor: <BrainCircuit size={32} />,
    planner: <Map size={32} />,
    prepare_agent: <ClipboardList size={32} />,
    processing_agent: <Sparkles size={32} />, // Gen Z "Magic" vibe
    execution_agent: <Rocket size={32} />,
    completed: <CheckCircle2 size={32} />,
    loading: <Loader2 size={32} className="animate-spin" />
  };

  const icon = iconMap[name] || <Bot size={32} />;

  return (
    <div className={className}>
      {icon}
    </div>
  );
};