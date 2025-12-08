import React from 'react';
import { cn } from '../../lib/utils';
import { Bot, Brain, PenTool, Layers, CheckCircle } from 'lucide-react';

const AGENT_CONFIG = {
  supervisor: { color: 'text-pink-400 border-pink-500/30 bg-pink-500/10', icon: Brain },
  planner: { color: 'text-purple-400 border-purple-500/30 bg-purple-500/10', icon: Layers },
  prepare_agent: { color: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10', icon: Bot },
  processing_agent: { color: 'text-blue-400 border-blue-500/30 bg-blue-500/10', icon: PenTool },
  execution_agent: { color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10', icon: CheckCircle },
  default: { color: 'text-slate-400 border-slate-700 bg-slate-800', icon: Bot },
};

export const AgentBadge = ({ type, size = 'sm' }) => {
  const config = AGENT_CONFIG[type] || AGENT_CONFIG.default;
  const Icon = config.icon;

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono font-medium",
      config.color,
      size === 'xs' ? "text-[10px]" : "text-xs"
    )}>
      <Icon size={12} />
      <span className="uppercase tracking-wider">{type?.replace('_', ' ') || 'SYSTEM'}</span>
    </span>
  );
};