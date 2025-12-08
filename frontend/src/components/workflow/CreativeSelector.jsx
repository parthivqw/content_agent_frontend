// import React, { useState } from 'react';
// import GlassCard from '../ui/GlassCard';
// import { Sparkles, ArrowRight } from 'lucide-react';

// const CreativeSelector = ({ data, onSubmit, isCompleted }) => {
//   const [selected, setSelected] = useState(0);
//   const prompts = data?.image_prompts || [];

//   if (isCompleted) return null; // Hide after selection to reduce clutter

//   return (
//     <div className="space-y-6 animate-fade-in">
//       <div className="flex items-center gap-3">
//         <div className="h-10 w-10 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-400">
//            <Sparkles size={20} />
//         </div>
//         <div>
//            <h3 className="text-xl font-bold text-white">Select Creative Direction</h3>
//            <p className="text-slate-400 text-sm">The Processing Agent generated these variations.</p>
//         </div>
//       </div>

//       <div className="grid gap-4">
//         {prompts.map((prompt, idx) => (
//           <GlassCard 
//             key={idx}
//             onClick={() => setSelected(idx)}
//             className={`
//                cursor-pointer transition-all border-2
//                ${selected === idx 
//                  ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/10' 
//                  : 'border-transparent hover:border-slate-600'}
//             `}
//           >
//             <div className="flex gap-4">
//                <div className={`
//                   h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1
//                   ${selected === idx ? 'border-indigo-500' : 'border-slate-600'}
//                `}>
//                   {selected === idx && <div className="h-3 w-3 bg-indigo-500 rounded-full" />}
//                </div>
//                <div>
//                   <h4 className="font-bold text-indigo-200 mb-1">Variation {idx + 1}</h4>
//                   <p className="text-slate-300 text-sm leading-relaxed">{prompt}</p>
//                </div>
//             </div>
//           </GlassCard>
//         ))}
//       </div>

//       <button
//         onClick={() => onSubmit({ selected_prompt: prompts[selected], num_images: 1 })}
//         className="w-full bg-white text-slate-900 hover:bg-slate-200 p-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
//       >
//         Generate Artwork <ArrowRight size={20} />
//       </button>
//     </div>
//   );
// };

// export default CreativeSelector;
import React, { useState } from 'react';
import { Grid, MousePointerClick } from 'lucide-react';

const CreativeSelector = ({ data, onSubmit, isCompleted }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (isCompleted) return null;

  // FIXED: Handle both data.prompts and data structures
  const prompts = data?.prompts || [];
  const caption = data?.draft_caption;

  if (prompts.length === 0) {
    return (
      <div className="text-red-400 p-4 border border-red-500/30 rounded-xl bg-red-500/10">
        <p>Error: No image prompts received from backend.</p>
      </div>
    );
  }

  const handleSubmit = () => {
    // FIXED: Match backend's expected payload structure
    const payload = {
      selected_prompt: prompts[selectedIndex],
      num_images: 1
    };
    onSubmit(payload);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-2 text-indigo-400">
        <Grid size={18} /> 
        <span className="text-sm font-bold uppercase tracking-wider">Select Creative Direction</span>
      </div>

      <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-6">
        <h3 className="text-white font-semibold mb-4">Choose an Image Prompt</h3>
        <div className="space-y-3">
          {prompts.map((prompt, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedIndex(idx)} 
              className={`p-4 rounded-lg border cursor-pointer transition-all relative group ${
                selectedIndex === idx 
                  ? 'bg-indigo-600/10 border-indigo-500 ring-1 ring-indigo-500/50' 
                  : 'bg-[#020617] border-[#1e293b] hover:border-slate-600'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                  selectedIndex === idx ? 'border-indigo-500 bg-indigo-500' : 'border-slate-600'
                }`}>
                  {selectedIndex === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>
                <p className="text-sm text-slate-300 font-mono leading-relaxed">{prompt}</p>
              </div>
            </div>
          ))}
        </div>

        {caption && (
           <div className="mt-6 pt-6 border-t border-[#1e293b]">
              <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block mb-2">Generated Caption</span>
              <p className="text-slate-300 text-sm italic bg-[#020617] p-3 rounded border border-[#1e293b]">"{caption}"</p>
           </div>
        )}

        <button 
          onClick={handleSubmit} 
          className="mt-6 w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <MousePointerClick size={18} /> Confirm Selection & Generate
        </button>
      </div>
    </div>
  );
};

export default CreativeSelector;