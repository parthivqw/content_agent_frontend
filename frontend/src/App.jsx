
// import React from 'react';
// import { AnimatePresence, motion } from 'framer-motion';
// import { Loader2 } from 'lucide-react';

// // --- LAYOUT & UI ---
// import MainLayout from './components/layout/MainLayout';
// import TerminalBlock from './components/workflow/TerminalBlock';
// import ServiceSelector from './components/workflow/ServiceSelector';
// import CollapsibleStep from './components/workflow/CollapsibleStep';

// // --- WORKFLOW STEPS ---
// import PlanViewer from './components/workflow/PlanViewer';
// import DynamicForm from './components/workflow/DynamicForm';
// import CreativeSelector from './components/workflow/CreativeSelector';
// import BlogRenderer from './components/workflow/BlogRenderer';
// import ValidationError from './components/workflow/ValidationError';
// import ImageGallery from './components/workflow/ImageGallery';

// // --- LOGIC KERNEL ---
// import { useWorkflowState } from './hooks/useWorkflowState';
// import { useAgentStream } from './hooks/useAgentStream';
// import { useScrollToBottom } from './hooks/useScrollToBottom';

// function App() {
//   const workflow = useWorkflowState();
//   const agentEngine = useAgentStream(workflow);
//   const bottomRef = useScrollToBottom(workflow.history);

//   // --- RENDER HELPERS ---
//   const renderStepContent = (step) => {
//     const commonProps = {
//       data: step.data,
//       isCompleted: step.isCompleted,
//     };

//     switch (step.type) {
//       case 'service_selection':
//         return <ServiceSelector onSelect={(id) => agentEngine.startSession(id)} />;

//       case 'plan':
//         return (
//           <PlanViewer 
//             {...commonProps} 
//             onApprove={() => agentEngine.submitUserAction('plan_approval', {})} 
//           />
//         );

//       case 'questions':
//         return (
//           <DynamicForm 
//             {...commonProps} 
//             onSubmit={(answers) => agentEngine.submitUserAction('answer', answers)} 
//           />
//         );

//       case 'prompt_select':
//         return (
//           <CreativeSelector 
//             {...commonProps} 
//             onSubmit={(payload) => agentEngine.submitUserAction('execution', payload)} 
//           />
//         );

//       case 'blog_review': {
//         // Calculate revision number
//         const prevReviews = workflow.history.filter(s => s.type === 'blog_review');
//         const revisionNumber = prevReviews.indexOf(step) + 1;
//         const isRevision = revisionNumber > 1;

//         return (
//           <BlogRenderer 
//             {...commonProps} 
//             mode="review"
//             title={isRevision ? `Draft Revision #${revisionNumber}` : "Generated Draft"}
//             onApprove={() => agentEngine.submitUserAction('blog_approval', {})}
//           />
//         );
//       }

//       case 'validation_error':
//         return <ValidationError {...commonProps} />;

//       case 'blog_final':
//         return <BlogRenderer {...commonProps} mode="final" title="Final Campaign" />;

//       case 'final_result':
//         return <ImageGallery {...commonProps} />;

//       default:
//         return null;
//     }
//   };

//   return (
//     <MainLayout
//       sidebar={
//         <TerminalBlock 
//           logs={agentEngine.logs} 
//           status={agentEngine.isStreaming ? 'active' : 'idle'} 
//         />
//       }
//     >
//       <div className="flex flex-col pb-12 w-full max-w-4xl mx-auto">
        
//         {workflow.history.length === 0 && (
//              <ServiceSelector onSelect={(id) => agentEngine.startSession(id)} />
//         )}

//         <AnimatePresence initial={false}>
//           {workflow.history.map((step) => {
//              const content = renderStepContent(step);
//              if (!content) return null;

//              return (
//                 <motion.div
//                   key={step.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.4, ease: "easeOut" }}
//                   className="w-full"
//                 >
//                   <CollapsibleStep step={step}>
//                     {content}
//                   </CollapsibleStep>
//                 </motion.div>
//              );
//           })}
//         </AnimatePresence>

//         {agentEngine.isStreaming && (
//           <motion.div 
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="flex items-center gap-3 p-4 text-indigo-400 bg-indigo-500/5 rounded-xl border border-indigo-500/20 w-fit mb-8"
//           >
//             <Loader2 className="animate-spin" size={20} />
//             <span className="text-sm font-mono tracking-wide">AGENTS ARE THINKING...</span>
//           </motion.div>
//         )}

//         <div ref={bottomRef} className="h-4" />
//       </div>
//     </MainLayout>
//   );
// }

// export default App;

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

// --- LAYOUT & UI ---
import MainLayout from './components/layout/MainLayout';
import TerminalBlock from './components/workflow/TerminalBlock';
import ServiceSelector from './components/workflow/ServiceSelector';
import CollapsibleStep from './components/workflow/CollapsibleStep';

// --- WORKFLOW STEPS ---
import PlanViewer from './components/workflow/PlanViewer';
import DynamicForm from './components/workflow/DynamicForm';
import CreativeSelector from './components/workflow/CreativeSelector';
import BlogRenderer from './components/workflow/BlogRenderer';
import ImageGallery from './components/workflow/ImageGallery';
import ValidationError from './components/workflow/ValidationError';

// --- LOGIC KERNEL ---
import { useWorkflowState } from './hooks/useWorkflowState';
import { useAgentStream } from './hooks/useAgentStream';
import { useScrollToBottom } from './hooks/useScrollToBottom'; 

function App() {
  const workflow = useWorkflowState();
  const agentEngine = useAgentStream(workflow);
  const bottomRef = useScrollToBottom(workflow.history);

  // --- RENDER HELPERS ---
  const renderStepContent = (step) => {
    const commonProps = {
      data: step.data,
      isCompleted: step.isCompleted,
    };

    switch (step.type) {
      case 'service_selection':
        return <ServiceSelector onSelect={(id) => agentEngine.startSession(id)} />;

      case 'plan':
        return <PlanViewer {...commonProps} onApprove={() => agentEngine.submitUserAction('plan_approval', {})} />;

      case 'questions':
        return <DynamicForm {...commonProps} onSubmit={(answers) => agentEngine.submitUserAction('answer', answers)} />;

      case 'prompt_select':
        return <CreativeSelector {...commonProps} onSubmit={(payload) => agentEngine.submitUserAction('execution', payload)} />;

      case 'blog_review':
        // The Draft View (Full Text + Edit Controls)
        return (
          <BlogRenderer 
            {...commonProps} 
            mode="review"
            onApprove={() => agentEngine.submitUserAction('blog_approval', {})}
            onRefine={(critique) => agentEngine.submitUserAction('blog_approval', { critique })}
          />
        );

      case 'blog_final':
      case 'final_result':
        // 🔥 FIX: Detect which service is running and render the appropriate component
        { const serviceId = workflow.currentService || step.data?.service_id;
        
        // Social media post uses ImageGallery
        if (serviceId === 'social_media_post') {
          return <ImageGallery {...commonProps} />;
        }
        
        // Blog generator uses BlogRenderer
        if (serviceId === 'blog_generator') {
          return <BlogRenderer {...commonProps} mode="final" />;
        }
        
        // Fallback: Check if data contains specific fields to infer service
        // If we have blog_draft, it's a blog
        if (step.data?.blog_draft || step.data?.body) {
          return <BlogRenderer {...commonProps} mode="final" />;
        }
        
        // Otherwise, assume it's social media (has images)
        return <ImageGallery {...commonProps} />; }
        
      case 'validation_error':
        return <ValidationError {...commonProps} />;

      default:
        return null;
    }
  };

  return (
    <MainLayout
      sidebar={
        <TerminalBlock 
          logs={agentEngine.logs} 
          status={agentEngine.isStreaming ? 'active' : 'idle'} 
        />
      }
    >
      <div className="flex flex-col pb-12 w-full max-w-4xl mx-auto">
        
        {workflow.history.length === 0 && (
             <ServiceSelector onSelect={(id) => agentEngine.startSession(id)} />
        )}

        <AnimatePresence initial={false}>
          {workflow.history.map((step) => {
             const content = renderStepContent(step);
             if (!content) return null;

             return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-full"
                >
                  <CollapsibleStep step={step}>
                    {content}
                  </CollapsibleStep>
                </motion.div>
             );
          })}
        </AnimatePresence>

        {agentEngine.isStreaming && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 p-4 text-indigo-400 bg-indigo-500/5 rounded-xl border border-indigo-500/20 w-fit mb-8"
          >
            <Loader2 className="animate-spin" size={20} />
            <span className="text-sm font-mono tracking-wide">AGENTS ARE WORKING...</span>
          </motion.div>
        )}

        <div ref={bottomRef} className="h-4" />
      </div>
    </MainLayout>
  );
}

export default App;