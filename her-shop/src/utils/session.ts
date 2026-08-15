export const getSessionId = (): string => {
  let sessionId = localStorage.getItem('hershop_session_id');

  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2)}`;
    localStorage.setItem('hershop_session_id', sessionId);
  }

  return sessionId;
};
