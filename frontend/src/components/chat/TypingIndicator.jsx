import { motion } from 'framer-motion';

const TypingIndicator = () => (
  <div className="flex gap-3 justify-start">
    <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center text-xs text-indigo-400 shrink-0">AI</div>
    <div className="bg-indigo-900/30 border border-indigo-500/20 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-indigo-400 rounded-full"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  </div>
);

export default TypingIndicator;
