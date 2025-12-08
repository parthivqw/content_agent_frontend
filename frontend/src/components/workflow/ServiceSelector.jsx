import React from 'react';
import GlassCard from '../ui/GlassCard';
import { PenTool, Share2, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const ServiceOption = ({ title, desc, icon: Icon, onClick, color }) => (
  <button
    onClick={onClick}
    className="group relative flex w-full flex-col items-start text-left transition-all hover:scale-[1.02]"
  >
    <GlassCard className="w-full h-full border-slate-800 bg-slate-900/40 hover:bg-slate-800/60 hover:border-slate-700">
      <div className={cn("mb-4 inline-flex rounded-xl p-3 ring-1 ring-inset transition-colors", color)}>
        <Icon size={24} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-100 group-hover:text-white">
        {title}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed">
        {desc}
      </p>
      
      <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 transition-colors group-hover:text-white">
        Initialize Agent <ArrowRight size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
      </div>

      {/* Hover Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </GlassCard>
  </button>
);

const ServiceSelector = ({ onSelect }) => {
  return (
    <div className="mx-auto max-w-2xl animate-fade-in">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/30">
          <Sparkles size={20} />
        </div>
        <h2 className="text-2xl font-bold text-white">Choose a Pipeline</h2>
        <p className="mt-2 text-slate-400">Select an agentic workflow to begin generation.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ServiceOption
          title="Social Media Post"
          desc="Generate multi-platform visuals, captions, and hashtags optimized for engagement."
          icon={Share2}
          color="bg-pink-500/10 text-pink-400 ring-pink-500/20"
          onClick={() => onSelect('social_media_post')}
        />
        
        <ServiceOption
          title="AI Blog Campaign"
          desc="Research, outline, and write SEO-optimized long-form content with cover art."
          icon={PenTool}
          color="bg-emerald-500/10 text-emerald-400 ring-emerald-500/20"
          onClick={() => onSelect('blog_generator')}
        />
      </div>
    </div>
  );
};

export default ServiceSelector;