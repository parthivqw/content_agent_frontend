// import React from 'react';
// import { Check, Edit, Image as ImageIcon, FileText, Copy } from 'lucide-react';

// const BlogRenderer = ({ data, mode, onApprove, isCompleted }) => {
  
//   // 1. DRAFT / PACKAGE REVIEW MODE
//   if (mode === 'review') {
//     return (
//       <div className="space-y-6 animate-fade-in-up">
//         {/* Header */}
//         <div className="flex items-center gap-2 text-indigo-400">
//           <Edit size={18} /> 
//           <span className="text-sm font-bold uppercase tracking-wider">Content Strategy Package</span>
//         </div>
        
//         {/* Main Package Container */}
//         <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden shadow-sm">
          
//           {/* A. The "Truncated" Blog Draft Card */}
//           <div className="p-6 border-b border-[#1e293b]">
//              <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center gap-2 text-slate-200 font-semibold">
//                    <FileText size={16} className="text-indigo-500"/>
//                    <h3>Blog Draft Preview</h3>
//                 </div>
//                 <span className="text-xs px-2 py-1 bg-indigo-500/10 text-indigo-400 rounded border border-indigo-500/20">
//                    Waiting for Approval
//                 </span>
//              </div>
             
//              {/* Truncated Text Body */}
//              <div className="bg-[#020617] p-4 rounded-lg border border-[#1e293b] text-sm text-slate-300 font-mono leading-relaxed opacity-90">
//                 {/* We explicitly show the raw 'blog_draft' field here, truncated if needed by CSS or JS */}
//                 <p className="line-clamp-6 whitespace-pre-wrap">
//                   {data.blog_draft || "Content generation pending..."}
//                 </p>
//                 <div className="mt-2 text-xs text-slate-500 italic flex justify-end">
//                    [Preview Truncated • Full content generated upon approval]
//                 </div>
//              </div>

//              {/* Caption Display */}
//              {data.draft_caption && (
//                <div className="mt-4 pt-4 border-t border-[#1e293b]/50">
//                   <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block mb-2">Suggested Social Caption</span>
//                   <p className="text-slate-300 text-sm italic">"{data.draft_caption}"</p>
//                </div>
//              )}
//           </div>

//           {/* B. The Cover Image Prompt (Selectable!) */}
//           <div className="p-6 bg-[#020617]/50">
//              <div className="flex items-center gap-2 text-slate-200 font-semibold mb-3">
//                 <ImageIcon size={16} className="text-emerald-500"/>
//                 <h3>Cover Image Strategy</h3>
//              </div>
             
//              <div className="relative group">
//                {/* 🔥 FIX 3: 'select-text' class ensures user can highlight/copy this text */}
//                <div className="bg-[#020617] border border-dashed border-slate-700 rounded-lg p-4 text-sm text-emerald-400 font-mono select-text cursor-text">
//                   {data.cover_image_prompt || "No prompt generated."}
//                </div>
               
//                {/* Copy Button Helper */}
//                <button 
//                   onClick={() => navigator.clipboard.writeText(data.cover_image_prompt)}
//                   className="absolute top-2 right-2 p-1.5 bg-[#1e293b] text-slate-400 rounded hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
//                   title="Copy Prompt"
//                >
//                   <Copy size={14} />
//                </button>
//              </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         {!isCompleted && (
//           <div className="flex gap-3 pt-2">
//             <button onClick={onApprove} className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors">
//               <Check size={18} /> Approve Package & Execute
//             </button>
//             <button className="px-6 py-3 border border-[#1e293b] text-slate-300 rounded-lg hover:bg-[#1e293b] font-medium transition-colors">
//               Refine Strategy
//             </button>
//           </div>
//         )}
//       </div>
//     );
//   }
  
//   // 2. FINAL PRODUCTION MODE (Full Blog + Final Image)
//   return (
//     <div className="space-y-6 animate-fade-in-up">
//        <div className="flex items-center gap-2 text-emerald-400">
//           <Check size={18} /> <span className="text-sm font-bold uppercase tracking-wider">Campaign Assets Ready</span>
//       </div>
      
//       <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden">
//           {/* Final Image Asset */}
//           {data.final_image && (
//              <div className="w-full h-80 bg-[#020617] relative">
//                 <img src={data.final_image} className="w-full h-full object-cover" alt="Final Asset" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent opacity-40"></div>
//              </div>
//           )}

//           <div className="p-8">
//               {/* Actual Title */}
//               <h1 className="text-3xl font-bold text-white mb-6 leading-tight">
//                 {data.title || "Generated Content"}
//               </h1>
              
//               {/* Full Body Content */}
//               <div className="prose prose-invert prose-lg text-slate-300 whitespace-pre-wrap select-text">
//                   {data.body || data.blog_draft}
//               </div>
//           </div>
//       </div>
//     </div>
//   );
// };

// export default BlogRenderer;
// import React, { useState } from 'react';
// import { FileText, CheckCircle, Download, Sparkles } from 'lucide-react';
// import ReactMarkdown from 'react-markdown';

// const BlogRenderer = ({ data, isCompleted, mode = 'review', title, onApprove }) => {
//   const [isValidating, setIsValidating] = useState(false);

//   const handleApprove = async () => {
//     setIsValidating(true);
//     await onApprove();
//     // Note: isValidating will stay true until backend responds with success or error
//   };

//   // If this step is marked completed from parent, show collapsed view
//   if (isCompleted) {
//     return (
//       <div className="border-l-2 border-green-500 pl-4 py-2 text-sm text-slate-400">
//         <CheckCircle size={14} className="inline mr-2 text-green-500" />
//         {title || "Draft"} - Approved
//       </div>
//     );
//   }

//   const blog = data?.blog_draft || data?.body || '';
//   const imagePrompt = data?.cover_image_prompt;
//   const caption = data?.draft_caption;
//   const finalImage = data?.final_image;

//   return (
//     <div className="space-y-6 animate-fade-in-up">
//       {/* Header */}
//       <div className="flex items-center gap-2 text-indigo-400">
//         <FileText size={18} /> 
//         <span className="text-sm font-bold uppercase tracking-wider">
//           {title || (mode === 'final' ? 'Final Campaign' : 'Blog Draft')}
//         </span>
//       </div>

//       {/* Content Card */}
//       <div className={`bg-[#0f172a] border rounded-xl p-6 transition-all ${
//         isValidating ? 'opacity-50 pointer-events-none ring-2 ring-yellow-500/30' : 'border-[#1e293b]'
//       }`}>
        
//         {/* Validating Overlay */}
//         {isValidating && (
//           <div className="mb-4 flex items-center gap-2 text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
//             <Sparkles size={16} className="animate-pulse" />
//             <span className="text-sm font-bold">Validating with Execution Agent...</span>
//           </div>
//         )}

//         {/* Blog Content */}
//         <div className="prose prose-invert prose-sm max-w-none">
//           <ReactMarkdown
//             components={{
//               h1: (props) => <h1 className="text-2xl font-bold text-white mb-4" {...props} />,
//               h2: (props) => <h2 className="text-xl font-bold text-slate-200 mt-6 mb-3" {...props} />,
//               h3: (props) => <h3 className="text-lg font-semibold text-slate-300 mt-4 mb-2" {...props} />,
//               p: (props) => <p className="text-slate-300 leading-relaxed mb-4" {...props} />,
//               ul: (props) => <ul className="list-disc list-inside text-slate-300 space-y-1 mb-4" {...props} />,
//               ol: (props) => <ol className="list-decimal list-inside text-slate-300 space-y-1 mb-4" {...props} />,
//               strong: (props) => <strong className="text-white font-bold" {...props} />,
//             }}
//           >
//             {blog}
//           </ReactMarkdown>
//         </div>

//         {/* Image Prompt Section */}
//         {imagePrompt && (
//           <div className="mt-6 pt-6 border-t border-[#1e293b]">
//             <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block mb-2">
//               Cover Image Prompt
//             </span>
//             <p className="text-slate-400 text-sm bg-[#020617] p-3 rounded border border-[#1e293b] font-mono leading-relaxed">
//               {imagePrompt}
//             </p>
//           </div>
//         )}

//         {/* Caption Section */}
//         {caption && (
//           <div className="mt-4">
//             <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block mb-2">
//               Teaser Caption
//             </span>
//             <p className="text-slate-300 text-sm italic bg-[#020617] p-3 rounded border border-[#1e293b]">
//               "{caption}"
//             </p>
//           </div>
//         )}

//         {/* Final Image (if in final mode) */}
//         {finalImage && (
//           <div className="mt-6">
//             <img 
//               src={`data:image/png;base64,${finalImage}`} 
//               alt="Generated Cover" 
//               className="w-full rounded-lg border border-[#1e293b] shadow-xl"
//             />
//           </div>
//         )}

//         {/* Action Buttons */}
//         {mode === 'review' && !isValidating && (
//           <div className="mt-6 flex gap-3">
//             <button 
//               onClick={handleApprove}
//               className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
//             >
//               <CheckCircle size={18} /> Approve & Generate Image
//             </button>
//           </div>
//         )}

//         {mode === 'final' && (
//           <div className="mt-6">
//             <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
//               <Download size={18} /> Download Campaign Package
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BlogRenderer;

import React, { useState } from 'react';
import { FileText, CheckCircle, Download, Sparkles, Image as ImageIcon, Copy, ArrowLeft, Maximize2, X } from 'lucide-react';

const BlogRenderer = ({ data, isCompleted, mode = 'review', title, onApprove }) => {
  const [isValidating, setIsValidating] = useState(false);
  const [isReadingMode, setIsReadingMode] = useState(false);

  const handleApprove = async () => {
    setIsValidating(true);
    await onApprove();
  };

  const copyToClipboard = (text, e) => {
    e?.stopPropagation();
    navigator.clipboard.writeText(text);
    // Optional: Add toast notification logic here
  };

  // 1. COLLAPSED / APPROVED STATE
  if (isCompleted) {
    return (
      <div className="border-l-2 border-green-500 pl-4 py-2 text-sm text-slate-400 animate-fade-in">
        <CheckCircle size={14} className="inline mr-2 text-green-500" />
        {title || "Draft"} - Approved
      </div>
    );
  }

  const blog = data?.blog_draft || data?.body || '';
  const imagePrompt = data?.cover_image_prompt;
  const caption = data?.draft_caption;
  const finalImage = data?.final_image;

  // 2. REVIEW MODE (Processing Agent Output)
  if (mode === 'review') {
    return (
      <div className="space-y-6 animate-fade-in-up">
        {/* Validating Overlay */}
        {isValidating && (
            <div className="flex items-center gap-2 text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mb-4 animate-pulse">
              <Sparkles size={16} />
              <span className="text-sm font-bold">Validating Quality Standards...</span>
            </div>
        )}

        {/* Main Preview Card */}
        <div className={`bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden transition-all ${
          isValidating ? 'opacity-50 pointer-events-none' : ''
        }`}>
          
          {/* A. Blog Draft Preview (Truncated) */}
          <div className="p-6 border-b border-[#1e293b]">
             <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                   <FileText size={16} className="text-indigo-500"/>
                   <h3>Blog Draft Preview</h3>
                </div>
                <span className="text-xs px-2 py-1 bg-indigo-500/10 text-indigo-400 rounded border border-indigo-500/20">
                   Waiting for Approval
                </span>
             </div>
             
             {/* 🔥 Truncated Text Body */}
             <div className="bg-[#020617] p-4 rounded-lg border border-[#1e293b] text-sm text-slate-300 font-mono leading-relaxed opacity-90 relative">
                <p className="line-clamp-6 whitespace-pre-wrap">
                  {blog || "Content generation pending..."}
                </p>
                <div className="mt-2 text-xs text-slate-500 italic text-right border-t border-slate-800 pt-2">
                   [Preview Truncated • Full content generated upon approval]
                </div>
             </div>
          </div>

          {/* B. Suggested Caption */}
          {caption && (
            <div className="p-6 border-b border-[#1e293b] bg-[#0f172a]">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block mb-2">
                  Suggested Social Caption
                </span>
                <p className="text-slate-300 text-sm italic border-l-2 border-indigo-500 pl-4 py-1">
                  "{caption}"
                </p>
            </div>
          )}

          {/* C. Cover Image Strategy */}
          {imagePrompt && (
            <div className="p-6 bg-[#020617]/50">
               <div className="flex items-center gap-2 text-slate-200 font-semibold mb-3">
                  <ImageIcon size={16} className="text-emerald-500"/>
                  <h3>Cover Image Strategy</h3>
               </div>
               <div className="relative group">
                 <div className="bg-[#020617] border border-dashed border-slate-700 rounded-lg p-4 text-sm text-emerald-400 font-mono select-text cursor-text">
                    {imagePrompt}
                 </div>
                 <button 
                    onClick={() => copyToClipboard(imagePrompt)}
                    className="absolute top-2 right-2 p-1.5 bg-[#1e293b] text-slate-400 rounded hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                 >
                    <Copy size={14} />
                 </button>
               </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {!isValidating && (
          <div className="flex gap-3">
            <button 
              onClick={handleApprove}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <CheckCircle size={18} /> Approve & Execute
            </button>
            <button className="px-6 py-3 border border-[#1e293b] text-slate-300 rounded-lg hover:bg-[#1e293b] font-medium transition-colors">
              Refine Strategy
            </button>
          </div>
        )}
      </div>
    );
  }

  // 3. FINAL MODE (Production Asset)
  
  // 🔥 FULL SCREEN READING MODE
  if (isReadingMode) {
    return (
      <div className="fixed inset-0 z-50 bg-[#020617] flex flex-col animate-in fade-in zoom-in-95 duration-200">
         {/* Reader Header */}
         <div className="flex-none bg-[#0f172a] border-b border-[#1e293b] px-6 py-4 flex items-center justify-between shadow-xl z-20">
            <button 
               onClick={() => setIsReadingMode(false)}
               className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
            >
               <div className="p-2 bg-[#1e293b] rounded-lg group-hover:bg-[#334155] transition-colors">
                  <ArrowLeft size={20} />
               </div>
               <span className="font-medium">Back to Assets</span>
            </button>
            
            <div className="flex items-center gap-3">
                <span className="text-slate-500 text-xs uppercase tracking-wider font-bold hidden sm:block">
                    Reading Mode
                </span>
                <button 
                    onClick={(e) => copyToClipboard(blog, e)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
                >
                    <Copy size={16} /> Copy Content
                </button>
            </div>
         </div>

         {/* Reader Content - Scrollable Area */}
         <div className="flex-1 overflow-y-auto bg-[#020617]">
             <div className="max-w-3xl mx-auto px-6 py-12 sm:px-12 sm:py-16">
                 {/* Document Paper Effect */}
                 <div className="bg-[#0f172a]/50 backdrop-blur-sm border border-[#1e293b] rounded-2xl p-8 sm:p-12 shadow-2xl">
                     <div className="flex items-center gap-3 text-indigo-400 mb-8 pb-6 border-b border-[#1e293b]">
                        <FileText size={24} />
                        <span className="text-sm font-bold tracking-widest uppercase">Final Blog Draft</span>
                     </div>
                     
                     <article className="prose prose-invert prose-lg max-w-none text-slate-300 font-serif leading-relaxed whitespace-pre-wrap selection:bg-indigo-500/30 selection:text-indigo-200">
                        {blog}
                     </article>

                     <div className="mt-12 pt-8 border-t border-[#1e293b] flex justify-center">
                        <button 
                            onClick={() => setIsReadingMode(false)}
                            className="text-slate-500 hover:text-slate-300 text-sm flex items-center gap-2 transition-colors"
                        >
                            <X size={16} /> Close Reader
                        </button>
                     </div>
                 </div>
             </div>
         </div>
      </div>
    );
  }

  // DASHBOARD VIEW
  return (
    <div className="space-y-6 animate-fade-in-up">
       <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-100 mb-2">Production Complete</h2>
          <p className="text-slate-400 text-sm">Here are your final campaign assets.</p>
      </div>
      
      {/* A. FINAL BLOG CARD (Trigger for Reading Mode) */}
      <div 
        onClick={() => setIsReadingMode(true)}
        className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden cursor-pointer group hover:border-indigo-500/50 hover:bg-[#1e293b]/50 transition-all duration-300 relative"
      >
        <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-5">
                <div className="p-4 bg-indigo-500/10 text-indigo-400 rounded-xl group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-inner">
                    <FileText size={28} />
                </div>
                <div>
                    <h3 className="text-slate-200 font-bold text-lg group-hover:text-white transition-colors flex items-center gap-2">
                        FINAL BLOG POST
                        <Maximize2 size={14} className="text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">
                        Click to read full article • {blog.length} characters
                    </p>
                </div>
            </div>
            
            <div className="flex items-center gap-3">
                 <button 
                    onClick={(e) => copyToClipboard(blog, e)}
                    className="px-4 py-2 bg-[#1e293b] hover:bg-slate-700 border border-[#334155] text-slate-300 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-2 transition-all z-10"
                 >
                    <Copy size={14} /> 
                    <span className="hidden sm:inline">Copy</span>
                </button>
            </div>
        </div>
        
        {/* Hover Hint */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
      </div>

      {/* B. FINAL CAPTION CARD */}
      {caption && (
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-slate-400 mb-1">
               <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                  <Sparkles size={18} />
               </div>
               <h3 className="font-bold text-xs uppercase tracking-wider">Final Caption</h3>
            </div>
            <div className="relative group">
                <div className="bg-[#020617] border border-[#1e293b] rounded-lg p-5 text-slate-300 text-lg italic leading-relaxed border-l-4 border-l-indigo-500">
                    "{caption}"
                </div>
                <button 
                    onClick={(e) => copyToClipboard(caption, e)}
                    className="absolute top-3 right-3 p-2 bg-[#1e293b] text-slate-400 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"
                    title="Copy Caption"
                 >
                    <Copy size={14} />
                 </button>
            </div>
        </div>
      )}

      {/* C. FINAL IMAGE ASSET */}
      {finalImage && (
         <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden relative group">
             <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                <ImageIcon size={12} className="text-emerald-400"/> Generated Asset
             </div>
             <div className="h-64 sm:h-80 w-full bg-[#020617] relative">
                <img 
                    src={`data:image/png;base64,${finalImage}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt="Final Asset" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-60"></div>
             </div>
             {/* Download Overlay */}
             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button className="px-6 py-3 bg-white text-slate-900 rounded-full font-bold shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 hover:bg-emerald-50">
                    <Download size={18} /> Download Asset
                 </button>
             </div>
         </div>
      )}
    </div>
  );
};

export default BlogRenderer;