import React, { useEffect, useRef } from 'react';
import { AgentBadge } from '../ui/AgentBadge';
import { Terminal as TerminalIcon, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TerminalBlock = ({ logs = [], status = 'idle' }) => {
  const endRef = useRef(null);

  // Auto-scroll to bottom when logs change
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="flex h-full flex-col font-mono text-sm">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 p-3">
        <div className="flex items-center gap-2 text-slate-400">
          <TerminalIcon size={14} />
          <span className="text-xs font-semibold uppercase tracking-widest">Live Logs</span>
        </div>
        
        {/* Status Pulse */}
        <div className="flex items-center gap-2">
           <span className="text-[10px] text-slate-500 uppercase">{status}</span>
           <div className={`relative flex h-2 w-2`}>
              {status === 'active' && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-2 w-2 ${status === 'active' ? 'bg-emerald-500' : 'bg-slate-600'}`}></span>
            </div>
        </div>
      </div>

      {/* Log Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-slate-950/50">
        {logs.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-slate-600 opacity-50">
            <Activity size={24} className="mb-2" />
            <p className="text-xs">System Idle</p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {logs.map((log, index) => (
            <motion.div
              key={index} // Using index as fallback key if id missing
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="group flex flex-col gap-1 border-l-2 border-slate-800 pl-3 hover:border-slate-600 transition-colors"
            >
              <div className="flex items-center justify-between">
                <AgentBadge type={log.agent} size="xs" />
                <span className="text-[10px] text-slate-600">{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-xs">
                {log.message}
              </p>
              {/* Optional Data Dump view */}
              {log.data && (
                 <div className="mt-1 overflow-hidden rounded bg-slate-900/50 p-2 text-[10px] text-slate-500">
                    {typeof log.data === 'string' ? log.data : JSON.stringify(log.data)}
                 </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default TerminalBlock;