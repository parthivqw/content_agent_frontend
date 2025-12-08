import React from 'react';
import { ShieldAlert, RefreshCcw } from 'lucide-react';

const ValidationError = ({ data }) => {
  return (
    <div className="space-y-4 animate-fade-in-up my-6">
        <div className="flex items-center gap-2 text-red-400">
           <ShieldAlert size={18} /> 
           <span className="text-sm font-bold uppercase tracking-wider">Validation Failed</span>
        </div>
        
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
            <h3 className="text-red-400 font-bold mb-2">Quality Check Failed</h3>
            <p className="text-slate-300 text-sm mb-4">The agent rejected the draft. See critique below:</p>
            
            <div className="bg-[#020617] p-4 rounded border border-red-900/50 text-red-200 font-mono text-sm leading-relaxed">
               {typeof data.report === 'string' ? data.report : JSON.stringify(data.report)}
               
               {data.critique && (
                 <div className="mt-3 pt-3 border-t border-red-900/50 text-slate-400 italic">
                   " {data.critique} "
                 </div>
               )}
            </div>
            
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 border-t border-red-500/10 pt-3">
               <RefreshCcw size={14} className="animate-spin" />
               <span>Automatically regenerating draft (Revision pending)...</span>
            </div>
        </div>
    </div>
  );
};

export default ValidationError;