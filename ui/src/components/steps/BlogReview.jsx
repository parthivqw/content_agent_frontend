import React from 'react';
import { AgentIcon } from './Icons';

const BlogReview = ({ data, onApprove, onRefine }) => {
  const blogDraft = data.blog_draft || "";
  const coverPrompt = data.cover_image_prompt || "No prompt generated.";
  const teaser = data.draft_caption || "No teaser generated.";

  // Simple parser to extract headers for the outline (Matches your HTML logic)
  const renderOutline = (markdown) => {
    const lines = markdown.split('\n');
    const titleLine = lines.find(l => l.startsWith('# '));
    const title = titleLine ? titleLine.replace('# ', '') : "Blog Post";
    const headers = lines.filter(l => l.startsWith('## ')).map(l => l.replace('## ', ''));

    return (
      <div className="agent-plan" style={{ borderColor: 'var(--accent-primary)' }}>
        <div className="agent-plan-header" style={{ color: 'var(--accent-primary)' }}>
           Blog Outline
        </div>
        <ul className="plan-steps">
          <li className="plan-step"><strong>Title:</strong> {title}</li>
          <li className="plan-step"><strong>Sections:</strong>
            <ul>
              {headers.map((h, i) => <li key={i} style={{marginLeft: '20px'}}>{h}</li>)}
            </ul>
          </li>
        </ul>
      </div>
    );
  };

  const handleRefine = () => {
    const critique = window.prompt("What would you like to change? (e.g., 'Make it funnier')");
    if (critique) onRefine(critique);
  };

  return (
    <div className="step-card active">
      <div className="step-header">
        <AgentIcon name="processing_agent" className="agent-icon" />
        <div className="step-title-group">
          <div className="agent-name">Processing Agent</div>
          <div className="step-title">Review Your Creative Package</div>
        </div>
      </div>

      {renderOutline(blogDraft)}

      <div className="agent-plan" style={{ marginTop: '1.5rem' }}>
         <div className="agent-plan-header">Cover Image Prompt</div>
         <div style={{ padding: '0 1rem 1rem' }}>{coverPrompt}</div>
      </div>

      <div className="agent-plan" style={{ marginTop: '1.5rem', borderColor: 'var(--accent-secondary)' }}>
         <div className="agent-plan-header" style={{ color: 'var(--accent-secondary)' }}>Teaser Caption</div>
         <div style={{ padding: '0 1rem 1rem' }}>{teaser}</div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
        <button className="secondary-button" onClick={handleRefine}>Request Revisions</button>
        <button className="action-button" onClick={onApprove} style={{marginTop: 0}}>Approve & Generate →</button>
      </div>
    </div>
  );
};

export default BlogReview;