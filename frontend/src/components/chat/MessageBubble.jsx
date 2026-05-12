import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineSpeakerWave, HiOutlineChevronDown, HiOutlineChevronUp } from 'react-icons/hi2';

const MessageBubble = ({ message, isUser, responseMode }) => {
  const [showText, setShowText] = useState(false);
  const isVoiceOnly = !isUser && responseMode === 'voice';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, x: isUser ? 10 : -10 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center text-xs text-indigo-400 shrink-0 mt-1">AI</div>
      )}
      <div className={`max-w-[75%] px-4 py-3 text-sm leading-relaxed ${
        isUser
          ? 'bg-gray-700/50 border border-gray-600/50 rounded-2xl rounded-tr-sm text-gray-200'
          : 'bg-indigo-900/30 border border-indigo-500/20 rounded-2xl rounded-tl-sm text-gray-200'
      }`}>
        {isVoiceOnly && !showText ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 py-1">
              <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center animate-pulse">
                <HiOutlineSpeakerWave className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-300 font-medium">Voice Note</span>
                <span className="text-[10px] text-gray-500">Audio response playing...</span>
              </div>
            </div>
            <button 
              onClick={() => setShowText(true)}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors mt-1"
            >
              <HiOutlineChevronDown className="w-3 h-3" /> Show Transcription
            </button>
          </div>
        ) : (
          <>
            <div className="whitespace-pre-wrap">{message.content}</div>
            {isVoiceOnly && showText && (
              <button 
                onClick={() => setShowText(false)}
                className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors mt-2 pt-2 border-t border-indigo-500/10"
              >
                <HiOutlineChevronUp className="w-3 h-3" /> Hide Transcription
              </button>
            )}
          </>
        )}
        <p className={`text-[10px] mt-1.5 ${isUser ? 'text-gray-500 text-right' : 'text-indigo-400/50'}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
      {isUser && (
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 mt-1">U</div>
      )}
    </motion.div>
  );
};

export default MessageBubble;
