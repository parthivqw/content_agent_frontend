import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const GlassCard = ({ children, className, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={cn(
        // Base styles
        "relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/60 p-6",
        // The Glass Effect
        "backdrop-blur-xl",
        // Hover effect (subtle glow)
        "transition-colors duration-300 hover:border-slate-700/80",
        className
      )}
    >
      {/* Subtle Gradient Noise Texture Overlay (Optional high-end touch) */}
      <div className="pointer-events-none absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.03]" />
      
      {children}
    </motion.div>
  );
};

export default GlassCard;