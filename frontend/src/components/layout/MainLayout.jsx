import React, { useState } from 'react';
import { Terminal, LayoutDashboard } from 'lucide-react';
import { cn } from '../../lib/utils';

// We pass the Sidebar (Brain) and Content (Feed) as children
const MainLayout = ({ sidebar, children }) => {
  const [mobileTab, setMobileTab] = useState('feed'); // 'feed' | 'brain'

  return (
    <div className="flex h-screen w-full flex-col md:flex-row">
      
      {/* --- MOBILE HEADER TABS --- */}
      <div className="flex md:hidden items-center justify-between border-b border-slate-800 bg-slate-900/90 backdrop-blur-md p-4 sticky top-0 z-50">
        <h1 className="font-bold text-lg bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Agentic AI
        </h1>
        <div className="flex gap-2 bg-slate-800/50 p-1 rounded-lg">
          <button
            onClick={() => setMobileTab('feed')}
            className={cn(
              "p-2 rounded-md transition-all",
              mobileTab === 'feed' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-slate-200"
            )}
          >
            <LayoutDashboard size={20} />
          </button>
          <button
            onClick={() => setMobileTab('brain')}
            className={cn(
              "p-2 rounded-md transition-all",
              mobileTab === 'brain' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-slate-200"
            )}
          >
            <Terminal size={20} />
          </button>
        </div>
      </div>

      {/* --- LEFT PANE (THE BRAIN) --- */}
      {/* On Desktop: Always visible (w-1/3). On Mobile: Only visible if tab is 'brain' */}
      <aside 
        className={cn(
          "bg-terminal-bg border-r border-terminal-border flex flex-col transition-all duration-300",
          "md:w-[350px] lg:w-[400px] md:flex", // Desktop width
          mobileTab === 'brain' ? "flex h-full" : "hidden" // Mobile toggle
        )}
      >
        {sidebar}
      </aside>

      {/* --- RIGHT PANE (THE FEED) --- */}
      {/* On Desktop: Always visible (flex-1). On Mobile: Only visible if tab is 'feed' */}
      <main 
        className={cn(
          "flex-1 relative overflow-y-auto overflow-x-hidden scroll-smooth",
          mobileTab === 'feed' ? "block" : "hidden md:block"
        )}
      >
        <div className="mx-auto max-w-4xl p-4 md:p-8 lg:p-12 space-y-8 pb-32">
           {/* Decorative Header for Desktop */}
           <div className="hidden md:block mb-8">
              <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">
                Content Pipeline
              </h1>
              <p className="text-slate-400 text-lg">
                Orchestrate your multi-agent workflow.
              </p>
           </div>
           
           {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;