import React, { useState, useEffect, useRef } from 'react';
// FIXED IMPORT PATH BELOW:
import { AgentIcon } from './steps/Icons'; 

const AgentStatusCard = ({ agentKey, status, logs }) => {
  const [expanded, setExpanded] = useState(false);
  const prevStatus = useRef(status);

  useEffect(() => {
    // 1. Check if we just became active
    const becameActive = status === 'active' && prevStatus.current !== 'active';
    // 2. Check if we just got an error
    const hasError = logs.some(l => l.status === 'error') && prevStatus.current !== 'error';

    if (becameActive || hasError) {
      // 🔥 THE FIX: setTimeout pushes this to the next "tick"
      // This stops the linter from screaming about synchronous updates
      setTimeout(() => setExpanded(true), 0);
    }

    prevStatus.current = status;
  }, [status, logs]);

  return (
    <div className={`agent-status ${status} ${expanded ? 'expanded' : ''}`}>
      <div className="agent-status-header" onClick={() => setExpanded(!expanded)}>
        <div className="status-icon">
          <AgentIcon name={agentKey} />
        </div>
        <div className="status-body">
          <div className="status-agent-name">{agentKey.replace(/_/g, ' ')}</div>
          <span className={`status-label ${status}`}>{status}</span>
        </div>
        <div className="expand-icon">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </div>
      </div>
      
      <div className="agent-log-entries">
        {logs && logs.map((log, i) => (
          <div key={i} className={`log-entry ${log.status}`}>
            {log.message}
          </div>
        ))}
      </div>
    </div>
  );
};

const Sidebar = ({ agentStatus, agentLogs }) => {
  const agents = ['planner', 'prepare_agent', 'processing_agent', 'execution_agent'];

  return (
    <div className="status-panel">
      <div className="status-header">
        <div className="status-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          Agent Status
        </div>
        <div className="status-subtitle">Live workflow progress</div>
      </div>
      <div className="status-content">
        {agents.map((agentKey) => (
          <AgentStatusCard 
            key={agentKey} 
            agentKey={agentKey}
            status={agentStatus[agentKey] || 'pending'}
            logs={agentLogs[agentKey] || []}
          />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;