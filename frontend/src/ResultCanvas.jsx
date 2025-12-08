import React from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, Copy, FileText, ImageIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown'; // If not installed, standard text will render

const ResultCanvas = ({ data }) => {
  if (!data) return null;

  // Extract Data
  const images = data.current_images_base64 || [];
  const blogPost = data.blog_draft;
  const caption = data.draft_caption;
  const isBlog = !!blogPost;

  // Function to handle image download
  const handleDownload = (base64Str, index) => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${base64Str}`;
    link.download = `agentic-output-${index}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-5xl p-6 md:p-12 pb-24">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-display)] mb-2">
          Mission Accomplished
        </h1>
        <p className="text-[var(--text-secondary)]">
          Asset generation complete. Review deliverables below.
        </p>
      </motion.div>

      {/* --- BENTO GRID LAYOUT --- */}
      <div className={`grid gap-6 ${isBlog ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1 lg:grid-cols-2'}`}>
        
        {/* 1. VISUAL ASSETS (Left/Top) */}
        <div className={`space-y-6 ${isBlog ? 'lg:col-span-1' : 'lg:col-span-1'}`}>
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0a0a0a] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden group relative"
            >
              <div className="p-4 border-b border-[var(--border)] bg-[#111] flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                  <ImageIcon size={14} />
                  <span>IMG_GEN_0{idx + 1}.PNG</span>
                </div>
                <button 
                  onClick={() => handleDownload(img, idx)}
                  className="p-2 hover:bg-[#222] rounded-full transition-colors"
                >
                  <Download size={16} />
                </button>
              </div>
              
              <div className="relative aspect-square">
                 <img 
                   src={`data:image/png;base64,${img}`} 
                   alt="Generated Asset" 
                   className="w-full h-full object-cover"
                 />
              </div>
            </motion.div>
          ))}

          {/* CAPTION CARD (If Social Media) */}
          {!isBlog && caption && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#0a0a0a] border border-[var(--border)] rounded-[var(--radius-lg)] p-6"
            >
              <div className="flex items-center gap-2 mb-4 text-[var(--accent-blue)]">
                <FileText size={18} />
                <span className="font-mono text-xs font-bold uppercase">Caption Generated</span>
              </div>
              <p className="text-[var(--text-primary)] text-lg leading-relaxed whitespace-pre-wrap">
                {caption}
              </p>
              <div className="mt-4 pt-4 border-t border-[var(--border)] flex justify-end">
                 <button className="text-xs font-mono text-[var(--text-secondary)] hover:text-white flex items-center gap-2">
                   <Copy size={14} /> COPY TEXT
                 </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* 2. TEXT ASSETS (Right/Bottom) */}
        {isBlog && (
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.4 }}
             className="lg:col-span-2 h-full"
          >
             <div className="bg-[#0a0a0a] border border-[var(--border)] rounded-[var(--radius-lg)] h-full flex flex-col overflow-hidden">
                <div className="p-4 border-b border-[var(--border)] bg-[#111] flex justify-between items-center">
                  <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                    <FileText size={14} />
                    <span>BLOG_DRAFT.MD</span>
                  </div>
                  <div className="flex gap-2">
                     <button className="p-2 hover:bg-[#222] rounded-full transition-colors">
                       <Copy size={16} />
                     </button>
                     <button className="p-2 hover:bg-[#222] rounded-full transition-colors">
                       <Share2 size={16} />
                     </button>
                  </div>
                </div>
                
                <div className="p-8 md:p-12 overflow-y-auto max-h-[800px] prose prose-invert prose-lg max-w-none">
                  {/* Fallback if ReactMarkdown is missing */}
                  {typeof ReactMarkdown !== 'undefined' ? (
                     <ReactMarkdown>{blogPost}</ReactMarkdown>
                  ) : (
                     <div className="whitespace-pre-wrap font-[family-name:var(--font-body)]">
                        {blogPost}
                     </div>
                  )}
                </div>
             </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default ResultCanvas;