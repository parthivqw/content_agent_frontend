import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import { AgentIcon } from './components/steps/Icons';

// Step Components
import DynamicQuestions from './components/steps/DynamicQuestions';
import PromptSelection from './components/steps/PromptSelection';
import ImageResult from './components/steps/ImageResult';
import BlogReview from './components/steps/BlogReview';
import BlogResult from './components/steps/BlogResult';

import './index.css';

const API_BASE = 'https://content-agent-backend-gqx5.onrender.com';

function App() {
  // --- STATE ---
  const [threadId, setThreadId] = useState(null);
  const [workflowHistory, setWorkflowHistory] = useState([
    { id: 'init', type: 'initial', data: null, isCompleted: false }
  ]);
  
  const [accumulatedAnswers, setAccumulatedAnswers] = useState({});
  const [agentStatus, setAgentStatus] = useState({});
  const [agentLogs, setAgentLogs] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);

  // --- AUTO-SCROLL ---
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [workflowHistory, isLoading]);

  // --- LOGGING HELPER ---
  const addLog = (agent, message, status = 'active') => {
    // Map supervisor to planner for cleaner UI
    const targetAgent = agent === 'supervisor' ? 'planner' : agent;
    
    setAgentLogs(prev => ({
      ...prev,
      [targetAgent]: [...(prev[targetAgent] || []), { message, status, timestamp: Date.now() }]
    }));
    setAgentStatus(prev => ({ ...prev, [targetAgent]: status }));
  };

  // --- API: START ---
  const startWorkflow = async (serviceId) => {
    setIsLoading(true);
    setAgentStatus({});
    setAgentLogs({});
    setWorkflowHistory(prev => prev.map(s => ({ ...s, isCompleted: true })));
    
    addLog('planner', 'Starting workflow...', 'active');

    try {
        const res = await fetch(`${API_BASE}/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ service_id: serviceId })
        });
        const data = await res.json();
        setThreadId(data.thread_id);
        
        if (data.status !== 'streaming') {
            handleApiResponse(data);
        } else {
            connectToStream(data.thread_id);
        }
    } catch (e) {
        console.error(e);
        setIsLoading(false);
    }
  };

  // --- API: CONTINUE ---
  const triggerContinue = async (continueType, additionalData = {}) => {
    setIsLoading(true);
    const newAnswers = { ...accumulatedAnswers, ...additionalData };
    setAccumulatedAnswers(newAnswers);

    // Mark current last step as completed
    setWorkflowHistory(prev => prev.map(s => ({ ...s, isCompleted: true })));

    try {
        await fetch(`${API_BASE}/continue`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                thread_id: threadId,
                continue_type: continueType,
                user_answers: newAnswers
            })
        });
        // We wait for the stream to update us
    } catch (e) {
        setIsLoading(false);
        console.error(e);
    }
  };

  // --- STREAMING ---
  const connectToStream = (tid) => {
    const eventSource = new EventSource(`${API_BASE}/stream/${tid}`);
    
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.event === "pause" || data.event === "end") {
        setIsLoading(false);
        handleApiResponse(data.data); // Note: data.data
        if (data.event === "end") eventSource.close();
      } else if (data.event === "log") {
          // Live Logging
          const nodeName = data.node || "";
          let niceMessage = `Running node: ${nodeName}`;
          
          if (nodeName.includes('service_lookup')) niceMessage = "Analyzing service request...";
          if (nodeName.includes('generate_questions')) niceMessage = "Generating questions...";
          if (nodeName.includes('generate_image')) niceMessage = "Generating images...";
          
          addLog(data.agent, niceMessage);
      } else if (data.event === "error") {
          addLog('supervisor', `Error: ${data.data}`, 'error');
          setIsLoading(false);
          eventSource.close();
      }
    };
  };

  // --- 🔥 THE MASTER ROUTER (Based on your index.html logic) ---
  const handleApiResponse = (wrapper) => {
    // Handle unwrapped data (rare case) or wrapped {status, data}
    const status = wrapper.status || (wrapper.action_plan ? 'requires_input' : 'success');
    const data = wrapper.data || wrapper;

    let newStep = null;

    // --- LOGIC BRANCHES ---

    if (status === 'success') {
        // 🏁 FALLBACK SUCCESS
        newStep = { type: 'final_result', data: data };
        addLog('execution_agent', 'Workflow complete', 'completed');
        setAgentStatus(prev => ({ ...prev, processing_agent: 'completed', execution_agent: 'completed' }));
    } 
    else if (status === 'requires_input') {
        
        // -------------------------------------------------------
        // PRIORITY 1: FINAL RESULTS (Images/Content Exist)
        // -------------------------------------------------------
        
        // ✅ 1A. FINAL BLOG RESULT (Has draft AND images)
        if (data.blog_draft && data.current_images_base64) {
            newStep = { type: 'blog_final', data: data };
            
            addLog('execution_agent', '✓ Blog package complete', 'completed');
            setAgentStatus(prev => ({ ...prev, processing_agent: 'completed', execution_agent: 'completed' }));
        } 
        // ✅ 1B. FINAL SOCIAL MEDIA RESULT (Has images)
        else if (data.current_images_base64) {
            newStep = { type: 'final_result', data: data };
            
            addLog('execution_agent', '✓ Image(s) generated', 'completed');
            setAgentStatus(prev => ({ ...prev, processing_agent: 'completed', execution_agent: 'completed' }));
        }

        // -------------------------------------------------------
        // PRIORITY 2: REVIEWS (Processing Agent Done)
        // -------------------------------------------------------

        // ✅ 2A. BLOG REVIEW (Has draft, NO images yet)
        else if (data.blog_draft) {
            newStep = { type: 'blog_review', data: data };
            
            addLog('prepare_agent', '✓ Research complete', 'completed');
            addLog('processing_agent', 'Drafting blog content...', 'active');
            setAgentStatus(prev => ({ ...prev, prepare_agent: 'completed', processing_agent: 'active' }));
        } 
        // ✅ 2B. SOCIAL MEDIA PROMPTS (Has prompts, NO images yet)
        else if (data.image_prompts) {
            newStep = { type: 'prompt_select', data: data };
            
            addLog('prepare_agent', '✓ Information gathered', 'completed');
            addLog('processing_agent', 'Creating image prompts...', 'active');
            setAgentStatus(prev => ({ ...prev, prepare_agent: 'completed', processing_agent: 'active' }));
        }

        // -------------------------------------------------------
        // PRIORITY 3: QUESTIONS & PLANS (Earlier Stages)
        // -------------------------------------------------------

        // ✅ 3A. QUESTIONS
        else if (data.questions_for_user) {
            newStep = { type: 'questions', data: data.questions_for_user };
            
            addLog('planner', '✓ Plan approved', 'completed');
            addLog('prepare_agent', 'Pausing for user input...', 'active');
            setAgentStatus(prev => ({ ...prev, planner: 'completed', prepare_agent: 'active' }));
        } 
        // ✅ 3B. ACTION PLAN
        else if (data.action_plan) {
            newStep = { type: 'plan', data: data.action_plan };
            
            addLog('planner', '✓ Action plan created', 'completed');
            setAgentStatus(prev => ({ ...prev, planner: 'completed' }));
        }
    }

    // If we identified a step, add it to history
    if (newStep) {
        setWorkflowHistory(prev => [...prev, { ...newStep, id: Date.now(), isCompleted: false }]);
    }
  };

  // --- RENDER HELPERS ---

  const renderPlan = (step) => (
    <div key={step.id} className={`step-card ${step.isCompleted ? 'completed' : 'active'}`}>
        <div className="step-header">
            <AgentIcon name="planner" className="agent-icon" />
            <div className="step-title-group">
                <div className="agent-name">Planning Agent</div>
                <div className="step-title">Action Plan</div>
            </div>
        </div>
        <div className="plan-container">
            {Object.entries(step.data || {}).map(([agent, tasks]) => (
                <div key={agent} className="agent-plan">
                    <div className="agent-plan-header">{agent}</div>
                    <ul className="plan-steps">
                        {tasks.map((task, i) => <li key={i} className="plan-step">{task.step_description}</li>)}
                    </ul>
                </div>
            ))}
        </div>
        {!step.isCompleted && (
            <button className="action-button" onClick={() => triggerContinue('plan_approval')}>
                Approve & Continue →
            </button>
        )}
    </div>
  );

  // --- MAIN RENDER ---
  return (
    <div className="app-container">
      <div className="main-panel">
        <div className="header">
           <h1>⚡ Agentic Content Creator</h1>
           <p>React Frontend</p>
        </div>
        
        <div className="workflow-container">
            {/* 1. INITIAL CARD */}
            <div className={`step-card ${workflowHistory[0].isCompleted ? 'completed' : 'active'}`}>
                <div className="step-header">
                    <AgentIcon name="supervisor" className="agent-icon" />
                    <div className="step-title-group">
                        <div className="agent-name">Supervisor</div>
                        <div className="step-title">Select Service</div>
                    </div>
                </div>
                <div className="service-grid">
                    <button className="service-card" disabled={workflowHistory[0].isCompleted} onClick={() => startWorkflow('social_media_post')}>
                        <div className="service-card-content">
                            <div className="service-icon">📱</div>
                            <div className="service-name">Social Media Post</div>
                        </div>
                    </button>
                    <button className="service-card" disabled={workflowHistory[0].isCompleted} onClick={() => startWorkflow('blog_generator')}>
                        <div className="service-card-content">
                            <div className="service-icon">📝</div>
                            <div className="service-name">Blog Generator</div>
                        </div>
                    </button>
                </div>
            </div>

            {/* 2. DYNAMIC HISTORY LOOP */}
            {workflowHistory.slice(1).map(step => {
                // A. Plan
                if (step.type === 'plan') return renderPlan(step);
                
                // B. Questions (Shared)
                if (step.type === 'questions') return (
                    <DynamicQuestions 
                        key={step.id} 
                        data={step.data} 
                        isCompleted={step.isCompleted}
                        onSubmit={(answers) => triggerContinue('answer', answers)} 
                    />
                );

                // C. SOCIAL: Prompt Selection
                if (step.type === 'prompt_select') return (
                    <PromptSelection 
                        key={step.id}
                        data={step.data}
                        isCompleted={step.isCompleted}
                        onSubmit={(payload) => triggerContinue('execution', payload)}
                    />
                );

                // D. SOCIAL: Final Result (Images)
                if (step.type === 'final_result') return (
                    <ImageResult 
                        key={step.id}
                        data={step.data}
                    />
                );

                // E. BLOG: Review (Outline)
                if (step.type === 'blog_review') return (
                    <BlogReview 
                        key={step.id}
                        data={step.data}
                        onApprove={() => triggerContinue('blog_approval')}
                        onRefine={(critique) => triggerContinue('blog_approval', { critique })}
                    />
                );

                // F. BLOG: Final Result
                if (step.type === 'blog_final') return (
                    <BlogResult 
                        key={step.id}
                        data={step.data}
                    />
                );

                return null;
            })}
            
            {/* 3. LOADER */}
            {isLoading && (
                <div className="loader">
                    <div className="loader-spinner"></div>
                    <p>AI is working...</p>
                </div>
            )}
            <div ref={bottomRef} /> 
        </div>
      </div>
      
      <Sidebar agentStatus={agentStatus} agentLogs={agentLogs} />
    </div>
  );
}

export default App;