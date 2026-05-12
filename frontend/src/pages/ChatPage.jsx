import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlinePaperAirplane, HiOutlineStop, HiOutlineSpeakerWave, HiOutlineSpeakerXMark, HiOutlineLockClosed } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import ChatWindow from '../components/chat/ChatWindow';
import VoiceInput from '../components/chat/VoiceInput';
import SessionTimer from '../components/chat/SessionTimer';
import Spinner from '../components/common/Spinner';
import { addMessage, setAiTyping, setGeneratingFeedback, setFeedback, startSession as startSessionAction, resetSession } from '../store/sessionSlice';
import { getScenarioById } from '../utils/scenarioConfig';
import useSocket from '../hooks/useSocket';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import useTextToSpeech from '../hooks/useTextToSpeech';

const ChatPage = () => {
  const [input, setInput] = useState('');
  const [sessionStarted, setSessionStarted] = useState(false);
  const [responseMode, setResponseMode] = useState('both'); // both, text, voice
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { messages, isAiTyping, isGeneratingFeedback, isActive } = useSelector((s) => s.session);
  const { user } = useSelector((s) => s.auth);
  const { emit, on, off, isConnected } = useSocket();
  const { transcript, isListening, isSupported: voiceSupported, startListening, stopListening, resetTranscript } = useSpeechRecognition();
  const { speak, stop: stopSpeaking, isSpeaking, isSupported: ttsSupported } = useTextToSpeech();

  const scenario = location.state?.scenario;
  const context = location.state?.context;
  const scenarioInfo = getScenarioById(scenario);
  const isPremium = user?.plan === 'premium';

  // Start session on mount OR when socket connects
  useEffect(() => {
    if (!scenario) { navigate('/scenarios'); return; }
    if (isConnected && !sessionStarted) {
      console.log('Socket connected, emitting start_session');
      emit('start_session', { scenario, context });
    }
  }, [isConnected, sessionStarted, scenario, context, emit, navigate]);

  // Socket event listeners
  useEffect(() => {
    const handleSessionStarted = (data) => {
      setSessionStarted(true);
      dispatch(startSessionAction({ sessionId: data.sessionId, scenario, context }));
      dispatch(addMessage(data.message));
      if (responseMode !== 'text' && isPremium) speak(data.message.content);
    };

    const handleReceiveMessage = (data) => {
      dispatch(addMessage(data.message));
      if (responseMode !== 'text' && isPremium) speak(data.message.content);
    };

    const handleAiTyping = (data) => dispatch(setAiTyping(data.isTyping));
    const handleGeneratingFeedback = (data) => dispatch(setGeneratingFeedback(data.isGenerating));
    const handleSessionEnding = (data) => toast.loading(data.message, { id: 'session-ending' });

    const handleSessionFeedback = (data) => {
      toast.dismiss('session-ending');
      dispatch(setFeedback(data));
      navigate('/feedback', { state: { feedback: data } });
    };

    const handleError = (data) => {
      toast.error(data.message || 'An error occurred');
      toast.dismiss('session-ending');
      console.error('Socket error:', data.message);
      dispatch(setAiTyping(false));
      if (!sessionStarted) {
        navigate('/scenarios');
      }
    };

    on('session_started', handleSessionStarted);
    on('receive_message', handleReceiveMessage);
    on('ai_typing', handleAiTyping);
    on('generating_feedback', handleGeneratingFeedback);
    on('session_ending', handleSessionEnding);
    on('session_feedback', handleSessionFeedback);
    on('error', handleError);

    return () => {
      off('session_started', handleSessionStarted);
      off('receive_message', handleReceiveMessage);
      off('ai_typing', handleAiTyping);
      off('generating_feedback', handleGeneratingFeedback);
      off('session_ending', handleSessionEnding);
      off('session_feedback', handleSessionFeedback);
      off('error', handleError);
    };
  }, [on, off, dispatch, navigate, responseMode, speak, isPremium]);

  // Voice transcript to input
  useEffect(() => {
    if (transcript) setInput(transcript);
  }, [transcript]);

  const sendMessage = useCallback(() => {
    const msg = input.trim();
    if (!msg || isAiTyping) return;
    dispatch(addMessage({ role: 'user', content: msg, timestamp: new Date().toISOString() }));
    emit('send_message', { message: msg });
    setInput('');
    resetTranscript();
  }, [input, isAiTyping, emit, dispatch, resetTranscript]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const handleEndSession = () => {
    stopSpeaking();
    emit('end_session', {});
  };

  const handleAbandon = () => {
    stopSpeaking();
    emit('abandon_session', {});
    dispatch(resetSession());
    navigate('/scenarios');
  };

  if (isGeneratingFeedback) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">Analyzing your session...</h2>
          <p className="text-gray-400">Our AI is generating detailed feedback</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-800 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{scenarioInfo.emoji}</span>
          <div>
            <h2 className="text-sm font-semibold text-white">{scenarioInfo.name}</h2>
            <p className="text-xs text-gray-400">Practice Session</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <SessionTimer isActive={sessionStarted} />
          
          <div className="flex bg-gray-800/50 p-1 rounded-xl border border-gray-700/50">
            <button 
              onClick={() => setResponseMode('text')} 
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${responseMode === 'text' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Text
            </button>
            <button 
              onClick={() => {
                if (isPremium) setResponseMode('voice');
                else toast.error('Voice mode is a premium feature');
              }} 
              className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1.5 transition-all duration-200 ${responseMode === 'voice' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Voice {!isPremium && <HiOutlineLockClosed className="w-3 h-3" />}
            </button>
            <button 
              onClick={() => {
                if (isPremium) setResponseMode('both');
                else toast.error('Voice response is a premium feature');
              }} 
              className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1.5 transition-all duration-200 ${responseMode === 'both' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Both {!isPremium && <HiOutlineLockClosed className="w-3 h-3" />}
            </button>
          </div>

          <button onClick={handleEndSession} className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95">
            End Session
          </button>
          <button onClick={handleAbandon} className="text-gray-500 hover:text-red-400 text-sm transition-colors px-2">✕</button>
        </div>
      </div>

      {/* Chat */}
      {!sessionStarted ? (
        <div className="flex-1 flex items-center justify-center"><Spinner size="lg" text="Starting session..." /></div>
      ) : (
        <ChatWindow messages={messages} isAiTyping={isAiTyping} responseMode={responseMode} />
      )}

      {/* Input */}
      <div className="bg-gray-900/80 backdrop-blur-xl border-t border-gray-800 p-4 shrink-0">
        <div className="max-w-4xl mx-auto flex gap-2">
          <VoiceInput isListening={isListening} onStart={startListening} onStop={stopListening} isSupported={voiceSupported} />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? '🎤 Listening...' : 'Type your message...'}
            className="input-field flex-1"
            disabled={isAiTyping}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={sendMessage}
            disabled={!input.trim() || isAiTyping}
            className="w-11 h-11 bg-indigo-600 hover:bg-indigo-700 rounded-xl flex items-center justify-center transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            <HiOutlinePaperAirplane className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
