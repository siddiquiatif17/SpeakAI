import Session from '../models/Session.js';
import User from '../models/User.js';
import { generateAIResponse, generateFeedback } from '../controllers/aiController.js';
import { analyzeMessage } from '../utils/analyzeMessage.js';
import { calculateStreak } from '../utils/calculateStreak.js';
import { checkAchievements } from '../controllers/progressController.js';
import { getInterviewPrompt } from '../prompts/interviewPrompt.js';
import { getNegotiationPrompt } from '../prompts/negotiationPrompt.js';
import { getPublicSpeakingPrompt } from '../prompts/publicSpeakingPrompt.js';
import { getCasualPrompt } from '../prompts/casualPrompt.js';
import { getDebatePrompt } from '../prompts/debatePrompt.js';
import { getElevatorPitchPrompt } from '../prompts/elevatorPitchPrompt.js';
import { getSalesPresentationPrompt } from '../prompts/salesPresentationPrompt.js';
import { getDifficultConversationPrompt } from '../prompts/difficultConversationPrompt.js';
import { getFeedbackPrompt } from '../prompts/feedbackPrompt.js';

const getPromptForScenario = (scenario, context) => {
  const promptMap = {
    job_interview: getInterviewPrompt,
    salary_negotiation: getNegotiationPrompt,
    public_speaking: getPublicSpeakingPrompt,
    casual_conversation: getCasualPrompt,
    debate: getDebatePrompt,
    elevator_pitch: getElevatorPitchPrompt,
    sales_presentation: getSalesPresentationPrompt,
    workplace_conflict: getDifficultConversationPrompt,
  };

  const promptFn = promptMap[scenario] || getInterviewPrompt;
  return promptFn(context || {});
};

// Store active sessions in memory
const activeSessions = new Map();

export const setupSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.user.name} (${socket.user._id})`);

    // ─── START SESSION ───
    socket.on('start_session', async (data) => {
      try {
        const { scenario, context } = data;
        console.log(`Starting session for ${socket.user.name}: ${scenario}`);

        const session = await Session.create({
          user: socket.user._id,
          scenario,
          context: context || {},
          startTime: new Date(),
        });

        const systemPrompt = getPromptForScenario(scenario, context);

        // Generate AI greeting
        const greeting = await generateAIResponse([], systemPrompt);

        const aiMessage = {
          role: 'assistant',
          content: greeting,
          timestamp: new Date(),
        };

        session.messages.push({
          role: 'system',
          content: systemPrompt,
          timestamp: new Date(),
        });
        session.messages.push(aiMessage);
        await session.save();

        // Store session info in memory
        activeSessions.set(socket.id, {
          sessionId: session._id,
          systemPrompt,
          startTime: new Date(),
        });

        socket.emit('session_started', {
          sessionId: session._id,
          message: aiMessage,
        });
      } catch (error) {
        console.error('Start session error:', error.message);
        socket.emit('error', { message: 'Failed to start session. Please try again.' });
      }
    });

    // ─── SEND MESSAGE ───
    socket.on('send_message', async (data) => {
      try {
        const sessionInfo = activeSessions.get(socket.id);
        if (!sessionInfo) {
          return socket.emit('error', { message: 'No active session found' });
        }

        const { message } = data;
        if (!message || !message.trim()) return;

        const session = await Session.findById(sessionInfo.sessionId);
        if (!session) {
          return socket.emit('error', { message: 'Session not found' });
        }

        // Analyze user message
        const analysis = analyzeMessage(message);

        // Save user message
        const userMessage = {
          role: 'user',
          content: message,
          timestamp: new Date(),
          analysis,
        };
        session.messages.push(userMessage);
        await session.save();

        // Emit typing indicator
        socket.emit('ai_typing', { isTyping: true });

        // Get conversation history (exclude system messages for context)
        const conversationHistory = session.messages
          .filter((m) => m.role !== 'system')
          .map((m) => ({ role: m.role, content: m.content }));

        // Generate AI response
        const aiResponseText = await generateAIResponse(
          conversationHistory,
          sessionInfo.systemPrompt
        );

        const aiMessage = {
          role: 'assistant',
          content: aiResponseText,
          timestamp: new Date(),
        };

        session.messages.push(aiMessage);
        await session.save();

        socket.emit('ai_typing', { isTyping: false });
        socket.emit('receive_message', {
          message: aiMessage,
          analysis,
        });
      } catch (error) {
        console.error('Send message error:', error.message);
        socket.emit('ai_typing', { isTyping: false });
        socket.emit('error', { message: 'Failed to get AI response. Please try again.' });
      }
    });

    // ─── END SESSION ───
    socket.on('end_session', async () => {
      try {
        const sessionInfo = activeSessions.get(socket.id);
        if (!sessionInfo) {
          return socket.emit('error', { message: 'No active session found' });
        }

        const session = await Session.findById(sessionInfo.sessionId);
        if (!session) return;

        socket.emit('session_ending', { message: 'Generating your feedback...' });
        socket.emit('generating_feedback', { isGenerating: true });

        // Calculate duration
        const duration = Math.round((new Date() - new Date(session.startTime)) / 60000);
        session.duration = duration;
        session.endTime = new Date();
        session.status = 'completed';

        // Generate feedback
        const feedbackPrompt = getFeedbackPrompt();
        const conversationMessages = session.messages.filter((m) => m.role !== 'system');
        const feedback = await generateFeedback(conversationMessages, session.scenario, feedbackPrompt);

        // Calculate filler word stats
        const userMessages = session.messages.filter((m) => m.role === 'user');
        const allFillerWords = [];
        let totalFillerCount = 0;
        let totalWords = 0;

        userMessages.forEach((m) => {
          if (m.analysis) {
            allFillerWords.push(...(m.analysis.fillerWords || []));
            totalFillerCount += m.analysis.fillerCount || 0;
            totalWords += m.analysis.wordCount || 0;
          }
        });

        session.feedback = {
          ...feedback,
          fillerWordsUsed: [...new Set(allFillerWords)],
          totalFillerCount,
          totalWords,
        };

        await session.save();

        // Update user stats
        const user = await User.findById(socket.user._id);
        user.totalSessions += 1;
        user.totalMinutes += duration;

        const streakResult = calculateStreak(user.lastSessionDate, user.currentStreak);
        user.currentStreak = streakResult.currentStreak;
        if (user.currentStreak > user.longestStreak) {
          user.longestStreak = user.currentStreak;
        }
        user.lastSessionDate = new Date();
        await user.save();

        // Check achievements
        await checkAchievements(user._id, user);

        socket.emit('generating_feedback', { isGenerating: false });
        socket.emit('session_feedback', {
          sessionId: session._id,
          feedback: session.feedback,
          duration,
          messageCount: conversationMessages.length,
        });

        activeSessions.delete(socket.id);
      } catch (error) {
        console.error('End session error:', error.message);
        socket.emit('generating_feedback', { isGenerating: false });
        socket.emit('error', { message: 'Failed to generate feedback' });
      }
    });

    // ─── ABANDON SESSION ───
    socket.on('abandon_session', async () => {
      try {
        const sessionInfo = activeSessions.get(socket.id);
        if (!sessionInfo) return;

        await Session.findByIdAndUpdate(sessionInfo.sessionId, {
          status: 'abandoned',
          endTime: new Date(),
        });

        activeSessions.delete(socket.id);
        socket.emit('session_ended', { message: 'Session abandoned' });
      } catch (error) {
        console.error('Abandon session error:', error.message);
      }
    });

    // ─── DISCONNECT ───
    socket.on('disconnect', async () => {
      console.log(`User disconnected: ${socket.user?.name}`);
      const sessionInfo = activeSessions.get(socket.id);
      if (sessionInfo) {
        await Session.findByIdAndUpdate(sessionInfo.sessionId, {
          status: 'abandoned',
          endTime: new Date(),
        });
        activeSessions.delete(socket.id);
      }
    });
  });
};
