// import React from 'react';
// import { Download, Share2, Quote } from 'lucide-react';

// // Internal Card Component to ensure stability (replaces external dependency)
// const Card = ({ children, className, onClick }) => (
//   <div onClick={onClick} className={`bg-[#0f172a]/60 backdrop-blur-md border border-[#1e293b] rounded-xl overflow-hidden ${className}`}>
//     {children}
//   </div>
// );

// const ImageGallery = ({ data }) => {
//   const images = data?.current_images_base64 || [];
//   const caption = data?.draft_caption;

//   // Don't render empty state if we have neither
//   if (!images.length && !caption) return null;

//   return (
//     <div className="space-y-8 animate-fade-in-up">
      
//       {/* Header */}
//       <div className="text-center space-y-2">
//         <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
//           Production Complete
//         </h2>
//         <p className="text-slate-400">Here are your final assets.</p>
//       </div>

//       {/* 🔥 ADDED: Caption Display Section */}
//       {caption && (
//         <Card className="p-6 border-indigo-500/30 bg-indigo-500/5">
//            <div className="flex gap-4">
//               <div className="p-2 bg-indigo-500/20 rounded-lg h-fit text-indigo-400 shrink-0">
//                  <Quote size={20} className="fill-current" />
//               </div>
//               <div className="space-y-2">
//                  <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Final Caption</h3>
//                  <p className="text-slate-200 text-lg leading-relaxed italic">"{caption}"</p>
//               </div>
//            </div>
//         </Card>
//       )}

//       {/* Image Grid */}
//       {images.length > 0 && (
//         <div className="grid grid-cols-1 gap-6">
//           {images.map((b64, idx) => (
//             <Card key={idx} className="p-2 border-slate-700">
//               <div className="relative group overflow-hidden rounded-lg">
//                 <img 
//                   src={`data:image/png;base64,${b64}`} 
//                   alt={`Generated ${idx}`}
//                   className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
//                 />
                
//                 {/* Overlay Actions */}
//                 <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
//                    <button className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform">
//                      <Download size={24} />
//                    </button>
//                    <button className="p-3 bg-slate-800 text-white rounded-full hover:scale-110 transition-transform">
//                      <Share2 size={24} />
//                    </button>
//                 </div>
//               </div>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ImageGallery;
import React, { useState } from 'react';
import { Download, Share2, Quote, FileText, Copy, Check } from 'lucide-react';

// Internal Card Component for consistency
const Card = ({ children, className, onClick }) => (
  <div onClick={onClick} className={`bg-[#0f172a]/60 backdrop-blur-md border border-[#1e293b] rounded-xl overflow-hidden ${className}`}>
    {children}
  </div>
);

const ImageGallery = ({ data }) => {
  // Normalize images: handle both array and single image string
  let images = data?.current_images_base64 ? [...data.current_images_base64] : [];
  
  // Fallback: If backend sent 'final_image' instead of the array
  if (images.length === 0 && data?.final_image) {
      images.push(data.final_image);
  }

  const caption = data?.draft_caption;
  const blogContent = data?.blog_draft || data?.body;
  
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
      e.stopPropagation();
      if (blogContent) {
        navigator.clipboard.writeText(blogContent);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
  };

  // Safety check: Don't render empty state if we have absolutely nothing
  if (!images.length && !caption && !blogContent) return null;

  return (
    <div className="space-y-8 animate-fade-in-up">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Production Complete
        </h2>
        <p className="text-slate-400">Here are your final assets.</p>
      </div>

      {/* 🔥 THE FIX: Compact Blog Card */}
      {/* Instead of showing the full text, we show a 'Ready' card with a copy button */}
      {blogContent && (
        <Card className="p-6 border-indigo-500/30 bg-indigo-500/5 hover:bg-indigo-500/10 transition-colors cursor-pointer group" onClick={handleCopy}>
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-500/20 rounded-lg h-fit text-indigo-400 shrink-0">
                     <FileText size={24} className="fill-current" />
                  </div>
                  <div className="text-left">
                     <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider">Final Blog Post</h3>
                     <p className="text-slate-400 text-xs mt-1">
                        Ready for publication • {blogContent.length} characters
                     </p>
                  </div>
              </div>
              <div className="flex items-center gap-2 text-indigo-400 bg-[#0f172a] px-3 py-1.5 rounded-lg border border-[#1e293b] group-hover:border-indigo-500/50 transition-colors">
                  <span className="text-xs font-bold uppercase tracking-wide">
                      {copied ? 'COPIED!' : 'COPY TEXT'}
                  </span>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
              </div>
           </div>
        </Card>
      )}

      {/* Caption Section (For Social Media) */}
      {caption && (
        <Card className="p-6 border-indigo-500/30 bg-indigo-500/5">
           <div className="flex gap-4">
              <div className="p-2 bg-indigo-500/20 rounded-lg h-fit text-indigo-400 shrink-0">
                 <Quote size={20} className="fill-current" />
              </div>
              <div className="space-y-2 text-left">
                 <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Final Caption</h3>
                 <p className="text-slate-200 text-lg leading-relaxed italic">"{caption}"</p>
              </div>
           </div>
        </Card>
      )}

      {/* Image Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-1 gap-6">
          {images.map((b64, idx) => (
            <Card key={idx} className="p-2 border-slate-700">
              <div className="relative group overflow-hidden rounded-lg">
                <img 
                  src={`data:image/png;base64,${b64}`} 
                  alt={`Generated ${idx}`}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                   <button className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform">
                     <Download size={24} />
                   </button>
                   <button className="p-3 bg-slate-800 text-white rounded-full hover:scale-110 transition-transform">
                     <Share2 size={24} />
                   </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;