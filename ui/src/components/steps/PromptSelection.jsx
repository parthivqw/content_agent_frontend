import React, { useState } from 'react';
import { AgentIcon } from './Icons';

const PromptSelection = ({ data, onSubmit, isCompleted }) => {
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0);
  const [numImages, setNumImages] = useState(1);

  const prompts = data.image_prompts || [];
  const caption = data.draft_caption || "No caption generated.";

  // Hardcoded model names to match your HTML logic
  const modelNames = ['Prompt 1 (GPT-OSS)', 'Prompt 2 (Llama-3.1)', 'Prompt 3 (Kimi K2)'];

  const handleSubmit = () => {
    onSubmit({
      selected_prompt: prompts[selectedPromptIndex],
      num_images: numImages
    });
  };

  return (
    <div className={`step-card ${isCompleted ? 'completed' : 'active'}`}>
      <div className="step-header">
        <AgentIcon name="processing_agent" className="agent-icon" />
        <div className="step-title-group">
          <div className="agent-name">Processing Agent</div>
          <div className="step-title">Choose Your Creative</div>
        </div>
      </div>

      {/* 1. THE PROMPT GRID (3 Cards) */}
      <div className="prompt-selection-container">
        {prompts.map((prompt, index) => (
          <div 
            key={index}
            className={`prompt-card ${selectedPromptIndex === index ? 'selected' : ''}`}
            onClick={() => !isCompleted && setSelectedPromptIndex(index)}
            style={{ 
              border: selectedPromptIndex === index ? '2px solid var(--accent-primary)' : '2px solid var(--border-color)',
              background: selectedPromptIndex === index ? 'var(--bg-accent-light)' : 'var(--bg-secondary)',
              cursor: isCompleted ? 'default' : 'pointer'
            }}
          >
            <div className="prompt-card-header">
               {/* You can add <img> tags here for logos if you have them in assets */}
               <span>🤖 {modelNames[index] || `Prompt ${index + 1}`}</span>
               {selectedPromptIndex === index && <span style={{marginLeft:'auto', color:'var(--accent-primary)'}}>✓</span>}
            </div>
            <p className="prompt-card-text">{prompt}</p>
          </div>
        ))}
      </div>

      {/* 2. NUMBER INPUT */}
      <div className="number-input-container">
        <label className="number-input-label">Number of Images (Max 3)</label>
        <div className="number-input-wrapper">
          <button 
            type="button" 
            disabled={isCompleted || numImages <= 1} 
            onClick={() => setNumImages(n => Math.max(1, n - 1))}
          >-</button>
          <span id="image-count">{numImages}</span>
          <button 
            type="button" 
            disabled={isCompleted || numImages >= 3} 
            onClick={() => setNumImages(n => Math.min(3, n + 1))}
          >+</button>
        </div>
      </div>

      {/* 3. CAPTION PREVIEW */}
      <div className="agent-plan" style={{ marginTop: '2rem', borderColor: 'var(--accent-secondary)' }}>
        <div className="agent-plan-header" style={{ color: 'var(--accent-secondary)' }}>
            Generated Caption
        </div>
        <ul className="plan-steps">
            <li className="plan-step" style={{ borderBottom: 'none', paddingBottom: 0 }}>{caption}</li>
        </ul>
      </div>

      {/* 4. ACTION BUTTON */}
      {!isCompleted && (
        <button className="action-button" onClick={handleSubmit}>
          Generate Images →
        </button>
      )}
    </div>
  );
};

export default PromptSelection;