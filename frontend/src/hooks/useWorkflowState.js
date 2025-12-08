import { useState, useCallback } from 'react';

const INITIAL_HISTORY = [{ id: 'init', type: 'service_selection', data: null, isCompleted: false }];

export const useWorkflowState = () => {
  // 1. The History Feed (Visual Steps)
  const [history, setHistory] = useState(INITIAL_HISTORY);
  
  // 2. The Accumulator (All User Answers)
  const [accumulatedAnswers, setAccumulatedAnswers] = useState({});
  
  // 3. The Thread ID (Session Key)
  const [threadId, setThreadId] = useState(null);

  // --- ACTIONS ---

  // Start a completely new session
  const resetWorkflow = useCallback(() => {
    setHistory(INITIAL_HISTORY);
    setAccumulatedAnswers({});
    setThreadId(null);
  }, []);

  // Add a new step to the feed
  const addStep = useCallback((step) => {
    setHistory((prev) => {
      // Mark the last active step as completed
      const completedPrev = prev.map((s) => ({ ...s, isCompleted: true }));
      // Add the new active step
      return [...completedPrev, { ...step, id: Date.now(), isCompleted: false }];
    });
  }, []);

  // Update answers and mark current step as done
  const submitAnswer = useCallback((newAnswers) => {
    setAccumulatedAnswers((prev) => ({ ...prev, ...newAnswers }));
    // We don't add a new step here; the SSE stream will trigger the next step
    // But we visually mark the current one as "loading/done" in the UI
    setHistory((prev) => prev.map((s) => ({ ...s, isCompleted: true })));
  }, []);

  return {
    history,
    accumulatedAnswers,
    threadId,
    setThreadId,
    addStep,
    submitAnswer,
    resetWorkflow,
  };
};