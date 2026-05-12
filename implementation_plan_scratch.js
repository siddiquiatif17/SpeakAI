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
import Session from '../models/Session.js';
import User from '../models/User.js';

/**
 * IMPLEMENTATION PLAN:
 * 1. Create a TTS Controller using OpenAI.
 * 2. Update the frontend hook to use the new backend endpoint.
 * 3. Add response mode selection in ChatPage.
 */

// I'll start by creating the implementation plan artifact.
