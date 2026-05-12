import { HiOutlineMicrophone, HiOutlineStop } from 'react-icons/hi2';
import { motion } from 'framer-motion';

const VoiceInput = ({ isListening, onStart, onStop, isSupported }) => {
  if (!isSupported) return null;

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={isListening ? onStop : onStart}
      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
        isListening
          ? 'bg-red-500 hover:bg-red-600 animate-pulse shadow-lg shadow-red-500/30'
          : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
      }`}
      title={isListening ? 'Stop recording' : 'Start voice input'}
    >
      {isListening ? <HiOutlineStop className="w-5 h-5" /> : <HiOutlineMicrophone className="w-5 h-5" />}
    </motion.button>
  );
};

export default VoiceInput;
