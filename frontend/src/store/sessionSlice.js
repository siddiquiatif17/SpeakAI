import { createSlice } from '@reduxjs/toolkit';

const sessionSlice = createSlice({
  name: 'session',
  initialState: {
    currentSessionId: null,
    scenario: null,
    context: {},
    messages: [],
    feedback: null,
    isActive: false,
    isAiTyping: false,
    isGeneratingFeedback: false,
    duration: 0,
    sessions: [],
    sessionsLoading: false,
    stats: null,
  },
  reducers: {
    startSession: (state, action) => {
      state.currentSessionId = action.payload.sessionId;
      state.scenario = action.payload.scenario;
      state.context = action.payload.context || {};
      state.messages = [];
      state.feedback = null;
      state.isActive = true;
      state.isAiTyping = false;
      state.isGeneratingFeedback = false;
      state.duration = 0;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setAiTyping: (state, action) => {
      state.isAiTyping = action.payload;
    },
    setGeneratingFeedback: (state, action) => {
      state.isGeneratingFeedback = action.payload;
    },
    setFeedback: (state, action) => {
      state.feedback = action.payload;
      state.isActive = false;
    },
    endSession: (state) => {
      state.isActive = false;
    },
    resetSession: (state) => {
      state.currentSessionId = null;
      state.scenario = null;
      state.context = {};
      state.messages = [];
      state.feedback = null;
      state.isActive = false;
      state.isAiTyping = false;
      state.isGeneratingFeedback = false;
      state.duration = 0;
    },
    setSessions: (state, action) => {
      state.sessions = action.payload;
    },
    setSessionsLoading: (state, action) => {
      state.sessionsLoading = action.payload;
    },
    setStats: (state, action) => {
      state.stats = action.payload;
    },
    updateDuration: (state, action) => {
      state.duration = action.payload;
    },
  },
});

export const {
  startSession,
  addMessage,
  setAiTyping,
  setGeneratingFeedback,
  setFeedback,
  endSession,
  resetSession,
  setSessions,
  setSessionsLoading,
  setStats,
  updateDuration,
} = sessionSlice.actions;

export default sessionSlice.reducer;
