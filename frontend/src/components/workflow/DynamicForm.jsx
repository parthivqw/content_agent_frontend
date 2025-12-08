import React, { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import { Bot, Send } from 'lucide-react';

const DynamicForm = ({ data: questions, onSubmit, isCompleted }) => {
  const [answers, setAnswers] = useState({});

  if (!questions) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(answers);
  };

  const handleChange = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  // If completed, show a summary instead of the form
  if (isCompleted) {
    return (
      <GlassCard className="opacity-70 grayscale transition-all hover:grayscale-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-8 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Bot size={18} />
          </div>
          <h3 className="font-bold text-slate-300">Specifications Locked</h3>
        </div>
        <div className="space-y-2">
          {questions.map(q => (
             <div key={q.id} className="text-sm">
                <span className="text-slate-500">{q.label}: </span>
                <span className="text-slate-300 font-medium">Provided</span>
             </div>
          ))}
        </div>
      </GlassCard>
    );
  }

  return (
    <div className="animate-fade-in">
       <div className="mb-4">
          <h3 className="text-xl font-bold text-white mb-1">Agent Inquiry</h3>
          <p className="text-slate-400 text-sm">Please provide details for the next phase.</p>
       </div>

       <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            {questions.map((q) => (
              <div key={q.id} className="space-y-3">
                <label className="block text-sm font-medium text-indigo-300 ml-1">
                  {q.label}
                </label>
                
                {q.type === 'textarea' ? (
                  <textarea
                    required
                    rows={3}
                    className="w-full bg-slate-950/50 border border-slate-700 rounded-xl p-4 text-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none resize-none"
                    placeholder="Type your answer here..."
                    onChange={(e) => handleChange(q.id, e.target.value)}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options?.map((opt) => (
                      <label 
                        key={opt}
                        className={`
                          cursor-pointer border rounded-xl p-4 transition-all flex items-center gap-3
                          ${answers[q.id] === opt 
                            ? 'bg-indigo-500/20 border-indigo-500 text-white' 
                            : 'bg-slate-900/40 border-slate-700 text-slate-400 hover:border-slate-600 hover:bg-slate-800'}
                        `}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={opt}
                          onChange={(e) => handleChange(q.id, e.target.value)}
                          className="hidden"
                        />
                        <div className={`h-4 w-4 rounded-full border flex items-center justify-center
                           ${answers[q.id] === opt ? 'border-indigo-400' : 'border-slate-600'}
                        `}>
                           {answers[q.id] === opt && <div className="h-2 w-2 bg-indigo-400 rounded-full" />}
                        </div>
                        <span className="text-sm font-medium">{opt}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 mt-4"
            >
              Submit Requirements <Send size={18} />
            </button>
          </form>
       </GlassCard>
    </div>
  );
};

export default DynamicForm;