const API_BASE = 'https://content-agent-backend-gqx5.onrender.com'; // Ensure this matches your FastAPI port

export const api = {
  // Start a new workflow session
  startSession: async (serviceId) => {
    try {
      const response = await fetch(`${API_BASE}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: serviceId }),
      });
      if (!response.ok) throw new Error('Failed to start session');
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Send user inputs back to the agent
  continueSession: async (threadId, continueType, answers) => {
    try {
      const response = await fetch(`${API_BASE}/continue`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          thread_id: threadId,
          continue_type: continueType,
          user_answers: answers,
        }),
      });
      if (!response.ok) throw new Error('Failed to continue session');
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Get the stream URL helper
  getStreamUrl: (threadId) => `${API_BASE}/stream/${threadId}`,
};