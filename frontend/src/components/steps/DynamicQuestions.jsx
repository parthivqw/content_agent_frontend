import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CornerDownLeft, Circle } from 'lucide-react';

const DynamicQuestions = ({ data, onSubmit }) => {
  // data comes from backend: { questions_for_user: [...] }
  const [answers, setAnswers] = useState({});

  // Auto-fill existing answers if we are looping back (optional)
  useEffect(() => {
    if (data && data.questions_for_user) {
      // Initialize if needed
    }
  }, [data]);

  const handleChange = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = () => {
    // Basic validation
    onSubmit(answers);
  };

  // If no data, show nothing (or loader)
  if (!data || !data.questions_for_user) return null;

  return (
    <div className="flex flex-col gap-8 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 text-[var(--accent-amber)] mb-2"
      >
        <div className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse" />
        <span className="font-mono text-xs uppercase tracking-widest font-bold">Awaiting Human Input</span>
      </motion.div>

      {data.questions_for_user.map((q, idx) => (
        <motion.div 
          key={q.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="form-group"
        >
          <label className="text-lg font-bold font-[family-name:var(--font-display)] text-white block mb-3">
            <span className="text-[var(--text-muted)] mr-2 font-mono text-sm">0{idx + 1}</span>
            {q.label}
          </label>

          {/* RENDER LOGIC BASED ON TYPE */}
          {q.type === 'radio' && (
            <div className="flex flex-wrap gap-3">
              {q.options?.map((opt) => (
                <div 
                  key={opt}
                  onClick={() => handleChange(q.id, opt)}
                  className={`radio-pill ${answers[q.id] === opt ? 'selected' : ''}`}
                >
                  {answers[q.id] === opt && <Circle size={8} fill="currentColor" className="mr-2" />}
                  {opt}
                </div>
              ))}
            </div>
          )}

          {(q.type === 'textarea' || q.type === 'text') && (
            <div className="relative">
              <textarea
                rows={3}
                placeholder="Type your answer..."
                value={answers[q.id] || ''}
                onChange={(e) => handleChange(q.id, e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[var(--border)] focus:border-[var(--accent-blue)] rounded-lg p-4 text-[var(--text-primary)] font-[family-name:var(--font-body)] focus:ring-1 focus:ring-[var(--accent-blue)] transition-all"
              />
              <CornerDownLeft size={16} className="absolute bottom-4 right-4 text-[var(--text-muted)] opacity-50" />
            </div>
          )}
          
          {/* Checkbox logic (if you added it to backend) would go here similarly */}
        </motion.div>
      ))}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSubmit}
        className="btn-primary mt-4 flex items-center justify-center gap-2"
      >
        Transmit Data <ArrowRight size={16} />
      </motion.button>
    </div>
  );
};

export default DynamicQuestions;