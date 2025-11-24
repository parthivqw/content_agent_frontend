import React from 'react';
import { AgentIcon } from './Icons';

const ImageResult = ({ data }) => {
  const images = data.current_images_base64 || [];
  const caption = data.draft_caption || "";

  return (
    <div className="step-card active">
      <div className="step-header">
        <AgentIcon name="execution_agent" className="agent-icon completed" />
        <div className="step-title-group">
          <div className="agent-name">Execution Agent</div>
          <div className="step-title">Your Generated Content</div>
        </div>
      </div>

      {/* IMAGE GRID */}
      <div className="image-result-grid">
        {images.length > 0 ? (
          images.map((base64, idx) => (
            <div key={idx} className="image-result-card">
              <img src={`data:image/png;base64,${base64}`} alt={`Result ${idx + 1}`} />
            </div>
          ))
        ) : (
          <p>No images generated.</p>
        )}
      </div>

      {/* FINAL CAPTION */}
      <div className="agent-plan" style={{ marginTop: '2rem' }}>
        <div className="agent-plan-header">Final Caption</div>
        <div style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
          {caption}
        </div>
      </div>

      <div className="feedback-buttons">
         <button className="feedback-button like" onClick={() => alert("Saved!")}>👍 Save & Download</button>
      </div>
    </div>
  );
};

export default ImageResult;