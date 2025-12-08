// import { useState, useRef, useCallback } from 'react';
// import { api } from '../services/api';

// /**
//  * The Master Hook for handling the Agentic Stream.
//  * Connects to SSE, parses events, and updates the UI state.
//  */
// export const useAgentStream = (workflowState) => {
//   const [agentStatus, setAgentStatus] = useState({});
//   const [logs, setLogs] = useState([]);
//   const [isStreaming, setIsStreaming] = useState(false);
  
//   const eventSourceRef = useRef(null);

//   // --- LOGGING HELPER (FIXED: Added unique ID and proper timestamp) ---
//   const addLog = useCallback((agent, message, status = 'active', data = null) => {
//     const logEntry = {
//       id: Date.now() + Math.random(), // Unique ID for React keys
//       agent,
//       message,
//       status,
//       timestamp: Date.now(), // Store as timestamp number, not ISO string
//       data
//     };
    
//     setLogs((prev) => [...prev, logEntry]);
    
//     if (agent !== 'unknown') {
//       setAgentStatus((prev) => ({ ...prev, [agent]: status }));
//     }
//   }, []);

//   // --- STREAM HANDLER ---
//   const connectStream = useCallback((threadId) => {
//     if (eventSourceRef.current) {
//       eventSourceRef.current.close();
//     }

//     setIsStreaming(true);
//     addLog('supervisor', `Initializing neural link: ${threadId.slice(0, 8)}...`);

//     const url = api.getStreamUrl(threadId);
//     const es = new EventSource(url);
//     eventSourceRef.current = es;

//     es.onmessage = (event) => {
//       try {
//         const payload = JSON.parse(event.data);
//         console.log('📡 SSE Event received:', payload); // DEBUG

//         // Backend wraps events in { event, data } structure
//         const eventType = payload.event;
//         const eventData = payload.data?.data || payload.data; // Some events have nested data

//         // --- HANDLE DIFFERENT EVENT TYPES ---
        
//         // 1. LOG EVENTS (service lookup, node execution)
//         if (eventType === 'log') {
//           const agent = payload.agent || 'system';
//           const node = payload.node;
          
//           if (node === 'service_lookup') {
//             const serviceInfo = payload.data?.service_info;
//             if (serviceInfo) {
//               addLog('supervisor', `Service loaded: ${serviceInfo.name}`);
//             }
//           } else {
//             addLog(agent, `Executing: ${node}`, 'active');
//           }
//         }

//         // 2. PAUSE EVENTS (User input required)
//         if (eventType === 'pause' && eventData) {
          
//           // Planning Agent (Action Plan)
//           if (eventData.action_plan) {
//             addLog('planner', 'Action plan generated. Awaiting approval.', 'waiting');
//             workflowState.addStep({ 
//               type: 'plan', 
//               data: eventData.action_plan 
//             });
//             setIsStreaming(false);
//           }
          
//           // Prepare Agent (Questions)
//           else if (eventData.questions_for_user) {
//             addLog('prepare_agent', `Generated ${eventData.questions_for_user.length} questions.`, 'waiting');
//             workflowState.addStep({ 
//               type: 'questions', 
//               data: eventData.questions_for_user 
//             });
//             setIsStreaming(false);
//           }
          
//           // Processing Agent (Multi-Prompt Selection)
//           else if (eventData.image_prompts?.length > 1) {
//             addLog('processing_agent', 'Creative variations ready.', 'waiting');
//             workflowState.addStep({ 
//               type: 'prompt_select', 
//               data: {
//                 prompts: eventData.image_prompts,
//                 draft_caption: eventData.draft_caption
//               }
//             });
//             setIsStreaming(false);
//           }
          
//           // Processing Agent (Blog Review)
//           else if (eventData.blog_draft) {
//             addLog('processing_agent', 'Draft generated. Awaiting review.', 'waiting');
//             workflowState.addStep({ 
//               type: 'blog_review', 
//               data: {
//                 blog_draft: eventData.blog_draft,
//                 cover_image_prompt: eventData.cover_image_prompt,
//                 draft_caption: eventData.draft_caption
//               }
//             });
//             setIsStreaming(false);
//           }
//         }

//         // 3. END EVENTS (Final results or validation failures)
//         if (eventType === 'end' && eventData) {
          
//           // Validation Failed
//           if (eventData.validation_result === 'no' && eventData.critique) {
//             addLog('execution_agent', 'Validation failed. Generating revision...', 'error');
//             workflowState.addStep({ 
//               type: 'validation_error', 
//               data: {
//                 report: eventData.critique,
//                 validation_result: eventData.validation_result
//               }
//             });
//             // Don't stop streaming - backend will retry
//           }
          
//           // Success (Final Images/Package)
//           else if (eventData.current_images_base64 || eventData.final_package) {
//             addLog('execution_agent', 'Generation complete!', 'completed');
//             workflowState.addStep({ 
//               type: eventData.blog_draft ? 'blog_final' : 'final_result', 
//               data: eventData
//             });
//             setIsStreaming(false);
//           }
//         }

//         // 4. ERROR EVENTS
//         if (eventType === 'error') {
//           addLog('supervisor', `Error: ${eventData}`, 'error');
//           setIsStreaming(false);
//         }

//       } catch (err) {
//         console.error('❌ Stream Parse Error:', err, 'Raw data:', event.data);
//         addLog('system', `Parse error: ${err.message}`, 'error');
//       }
//     };

//     es.onerror = (err) => {
//       console.error('SSE Connection Error:', err);
//       addLog('supervisor', 'Connection lost.', 'error');
//       setIsStreaming(false);
//       es.close();
//     };

//   }, [addLog, workflowState]);

//   // --- API WRAPPERS ---
  
//   const startSession = async (serviceId) => {
//     try {
//       workflowState.resetWorkflow();
//       setLogs([]);
//       setAgentStatus({});
      
//       addLog('supervisor', 'Authenticating service request...');
//       const data = await api.startSession(serviceId);
      
//       if (data.thread_id) {
//         workflowState.setThreadId(data.thread_id);
//         // Small delay to ensure backend is ready
//         setTimeout(() => {
//           connectStream(data.thread_id);
//         }, 100);
//       } else {
//         addLog('supervisor', 'No thread ID received', 'error');
//       }
//     } catch (e) {
//       addLog('supervisor', `Failed to start session: ${e.message}`, 'error');
//       setIsStreaming(false);
//     }
//   };

//   const submitUserAction = async (type, payload) => {
//     try {
//       workflowState.submitAnswer(payload);
//       addLog('user', `Submitting ${type}...`);
//       setIsStreaming(true);

//       await api.continueSession(workflowState.threadId, type, payload);
      
//       // Re-connect to stream
//       connectStream(workflowState.threadId);
//     } catch (e) {
//       addLog('supervisor', `Failed to submit: ${e.message}`, 'error');
//       setIsStreaming(false);
//     }
//   };

//   return {
//     agentStatus,
//     logs,
//     isStreaming,
//     startSession,
//     submitUserAction,
//   };
// };
import { useState, useRef, useCallback } from 'react';
import { api } from '../services/api';

/**
 * The Master Hook for handling the Agentic Stream.
 * Connects to SSE, parses events, and updates the UI state.
 */
export const useAgentStream = (workflowState) => {
  const [agentStatus, setAgentStatus] = useState({});
  const [logs, setLogs] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  
  const eventSourceRef = useRef(null);

  // --- LOGGING HELPER ---
  const addLog = useCallback((agent, message, status = 'active', data = null) => {
    const logEntry = {
      id: Date.now() + Math.random(),
      agent,
      message,
      status,
      timestamp: Date.now(),
      data
    };
    
    setLogs((prev) => [...prev, logEntry]);
    
    if (agent !== 'unknown') {
      setAgentStatus((prev) => ({ ...prev, [agent]: status }));
    }
  }, []);

  // --- STREAM HANDLER ---
  const connectStream = useCallback((threadId) => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    setIsStreaming(true);
    addLog('supervisor', `Initializing neural link: ${threadId.slice(0, 8)}...`);

    const url = api.getStreamUrl(threadId);
    const es = new EventSource(url);
    eventSourceRef.current = es;

    es.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        console.log('📡 SSE Event received:', payload); // DEBUG

        const eventType = payload.event;
        const eventData = payload.data?.data || payload.data; 

        // 1. LOG EVENTS
        if (eventType === 'log') {
          const agent = payload.agent || 'system';
          const node = payload.node;
          
          if (node === 'service_lookup') {
            const serviceInfo = payload.data?.service_info;
            if (serviceInfo) {
              addLog('supervisor', `Service loaded: ${serviceInfo.name}`);
            }
          } else {
            addLog(agent, `Executing: ${node}`, 'active');
          }
        }

        // 2. PAUSE EVENTS (User input required OR Final Output pausing for display)
        if (eventType === 'pause' && eventData) {
          
          // 🔥 PRIORITY FIX: Check for Final Images FIRST
          // If we have images, it's likely a final output (Social Media OR Blog Final)
          if (eventData.current_images_base64 && eventData.current_images_base64.length > 0) {
             addLog('execution_agent', 'Final assets generated.', 'completed');
             
             // Branching: Is this a Blog Post or just Images?
             if (eventData.blog_draft) {
                 // Blog Final
                 workflowState.addStep({ 
                   type: 'blog_final', 
                   data: {
                       ...eventData,
                       final_image: eventData.current_images_base64[0],
                       body: eventData.blog_draft,
                       title: "Final Campaign"
                   }
                 });
             } else {
                 // Social Media / Image Final
                 workflowState.addStep({ 
                   type: 'final_result', 
                   data: eventData 
                 });
             }
             setIsStreaming(false);
          }
          
          // Planning Agent
          else if (eventData.action_plan) {
            addLog('planner', 'Action plan generated. Awaiting approval.', 'waiting');
            workflowState.addStep({ 
              type: 'plan', 
              data: eventData.action_plan 
            });
            setIsStreaming(false);
          }
          
          // Prepare Agent
          else if (eventData.questions_for_user) {
            addLog('prepare_agent', `Generated ${eventData.questions_for_user.length} questions.`, 'waiting');
            workflowState.addStep({ 
              type: 'questions', 
              data: eventData.questions_for_user 
            });
            setIsStreaming(false);
          }
          
          // Processing Agent (Multi-Prompt Selection)
          else if (eventData.image_prompts?.length > 1) {
            addLog('processing_agent', 'Creative variations ready.', 'waiting');
            workflowState.addStep({ 
              type: 'prompt_select', 
              data: {
                prompts: eventData.image_prompts,
                draft_caption: eventData.draft_caption
              }
            });
            setIsStreaming(false);
          }
          
          // Processing Agent (Blog Review)
          else if (eventData.blog_draft) {
            addLog('processing_agent', 'Draft generated. Awaiting review.', 'waiting');
            workflowState.addStep({ 
              type: 'blog_review', 
              data: {
                blog_draft: eventData.blog_draft,
                cover_image_prompt: eventData.cover_image_prompt,
                draft_caption: eventData.draft_caption
              }
            });
            setIsStreaming(false);
          }
        }

        // 3. END EVENTS (Final results or validation failures)
        if (eventType === 'end' && eventData) {
          
          // Validation Failed
          if (eventData.validation_result === 'no' && eventData.critique) {
            addLog('execution_agent', 'Validation failed. Generating revision...', 'error');
            workflowState.addStep({ 
              type: 'validation_error', 
              data: {
                report: eventData.critique,
                validation_result: eventData.validation_result
              }
            });
          }
          
          // Success (Catch images in END event too, just in case)
          else if (eventData.current_images_base64 || eventData.final_package) {
            addLog('execution_agent', 'Generation complete!', 'completed');
            
            // Normalize data (handle nesting)
            const finalData = {
                ...eventData,
                current_images_base64: eventData.current_images_base64 || eventData.final_package?.current_images_base64
            };

            // Use same branching logic as above
            if (eventData.blog_draft) {
                 workflowState.addStep({ 
                   type: 'blog_final', 
                   data: {
                       ...finalData,
                       final_image: finalData.current_images_base64[0],
                       body: eventData.blog_draft,
                       title: "Final Campaign"
                   }
                 });
            } else {
                workflowState.addStep({ 
                  type: 'final_result', 
                  data: finalData
                });
            }
            setIsStreaming(false);
          }
        }

        // 4. ERROR EVENTS
        if (eventType === 'error') {
          addLog('supervisor', `Error: ${eventData}`, 'error');
          setIsStreaming(false);
        }

      } catch (err) {
        console.error('❌ Stream Parse Error:', err, 'Raw data:', event.data);
        addLog('system', `Parse error: ${err.message}`, 'error');
      }
    };

    es.onerror = (err) => {
      console.error('SSE Connection Error:', err);
      addLog('supervisor', 'Connection lost.', 'error');
      setIsStreaming(false);
      es.close();
    };

  }, [addLog, workflowState]);

  // --- API WRAPPERS ---
  const startSession = async (serviceId) => {
    try {
      workflowState.resetWorkflow();
      setLogs([]);
      setAgentStatus({});
      
      addLog('supervisor', 'Authenticating service request...');
      const data = await api.startSession(serviceId);
      
      if (data.thread_id) {
        workflowState.setThreadId(data.thread_id);
        setTimeout(() => {
          connectStream(data.thread_id);
        }, 100);
      } else {
        addLog('supervisor', 'No thread ID received', 'error');
      }
    } catch (e) {
      addLog('supervisor', `Failed to start session: ${e.message}`, 'error');
      setIsStreaming(false);
    }
  };

  const submitUserAction = async (type, payload) => {
    try {
      workflowState.submitAnswer(payload);
      addLog('user', `Submitting ${type}...`);
      setIsStreaming(true);

      await api.continueSession(workflowState.threadId, type, payload);
      
      // Re-connect to stream
      connectStream(workflowState.threadId);
    } catch (e) {
      addLog('supervisor', `Failed to submit: ${e.message}`, 'error');
      setIsStreaming(false);
    }
  };

  return {
    agentStatus,
    logs,
    isStreaming,
    startSession,
    submitUserAction,
  };
};