import { motion } from 'framer-motion';

const ScoreBar = ({ label, score, maxScore = 10, delay = 0 }) => {
  const pct = (score / maxScore) * 100;
  const color = score >= 8 ? 'bg-green-500' : score >= 6 ? 'bg-indigo-500' : score >= 4 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-300">{label}</span>
        <span className="text-sm font-semibold text-white">{score}/{maxScore}</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay, ease: 'easeOut' }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
    </div>
  );
};

export default ScoreBar;
