import React from 'react';
import { AgentIcon } from './Icons';

const DynamicQuestions = ({ data, onSubmit, isCompleted }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const answers = {};
    
    // Handle multi-selects and single values
    for (const [key, value] of formData.entries()) {
      if (answers[key]) {
        if (!Array.isArray(answers[key])) {
          answers[key] = [answers[key]];
        }
        answers[key].push(value);
      } else {
        answers[key] = value;
      }
    }
    onSubmit(answers);
  };

  const renderField = (field) => {
    // 1. Handle Radio Buttons / Pills
    if (field.type === 'radio' || (field.ui_element === 'radio' && field.options)) {
      return (
        <div className="radio-group">
          {field.options.map((option) => {
             const optionId = `${field.id}-${option.replace(/\s+/g, '-').toLowerCase()}`;
             return (
              <label key={option} htmlFor={optionId}>
                <input 
                  type="radio" 
                  id={optionId} 
                  name={field.id} 
                  value={option} 
                  disabled={isCompleted}
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
      );
    }

    // 2. Handle Checkboxes / Multiselect
    if (field.type === 'checkbox' || field.type === 'multiselect') {
      return (
        <div className="multiselect-group">
          {field.options.map((option) => {
            const optionId = `${field.id}-${option.replace(/\s+/g, '-').toLowerCase()}`;
            return (
              <label key={option} htmlFor={optionId}>
                <input 
                  type="checkbox" 
                  id={optionId} 
                  name={field.id} 
                  value={option} 
                  disabled={isCompleted}
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
      );
    }

    // 3. Handle Textarea
    if (field.type === 'textarea') {
      return <textarea name={field.id} rows="3" disabled={isCompleted}></textarea>;
    }

    // 4. Default Text Input
    return <input type="text" name={field.id} disabled={isCompleted} />;
  };

  return (
    <div className={`step-card ${isCompleted ? 'completed' : 'active'}`}>
      <div className="step-header">
        <AgentIcon name="prepare_agent" className="agent-icon" />
        <div className="step-title-group">
          <div className="agent-name">Prepare Agent</div>
          <div className="step-title">Information Needed</div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="form-group">
        {data.map((field) => (
          <div key={field.id} className="form-field">
            <label>{field.label}</label>
            {renderField(field)}
          </div>
        ))}
        
        {!isCompleted && (
          <button type="submit" className="action-button">
            Submit Information →
          </button>
        )}
      </form>
    </div>
  );
};

export default DynamicQuestions;