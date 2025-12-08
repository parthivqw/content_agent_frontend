import React from 'react';
import { AgentIcon } from './Icons';

const BlogResult = ({ data }) => {
  const imageBase64 = (data.current_images_base64 && data.current_images_base64[0]) ? data.current_images_base64[0] : null;
  const blogContent = data.blog_draft || "";
  
  // Basic Markdown to HTML converter (Simple replacement to match HTML logic)
  const formatMarkdown = (text) => {
    return text
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\n/gim, '<br>');
  };

  return (
    <div className="step-card active">
      <div className="step-header">
        <AgentIcon name="execution_agent" className="agent-icon completed" />
        <div className="step-title-group">
          <div className="agent-name">Execution Agent</div>
          <div className="step-title">Your Generated Blog Package</div>
        </div>
      </div>

      {/* Cover Image */}
      {imageBase64 && (
        <div className="image-result-grid" style={{ gridTemplateColumns: '1fr', marginBottom: '2rem' }}>
          <div className="image-result-card">
            <img src={`data:image/png;base64,${imageBase64}`} alt="Cover" />
          </div>
        </div>
      )}

      {/* Full Blog Content */}
      <div className="agent-plan" style={{ borderColor: 'var(--accent-primary)' }}>
        <div className="agent-plan-header" style={{ color: 'var(--accent-primary)' }}>
           Generated Blog Draft
        </div>
        <div 
          style={{ padding: '1.5rem', background: 'var(--bg-secondary)', borderRadius: '8px', maxHeight: '500px', overflowY: 'auto' }}
          dangerouslySetInnerHTML={{ __html: formatMarkdown(blogContent) }}
        />
      </div>

      <button className="feedback-button like" style={{ float: 'right', marginTop: '1.5rem' }}>👍 Love It!</button>
    </div>
  );
};

export default BlogResult;