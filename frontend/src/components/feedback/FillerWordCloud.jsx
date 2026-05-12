import { motion } from 'framer-motion';

const FillerWordCloud = ({ words = [], totalCount = 0 }) => {
  if (!words.length) {
    return (
      <div className="text-center py-6">
        <p className="text-green-400 font-medium">🎉 No filler words detected!</p>
        <p className="text-sm text-gray-400 mt-1">Great job keeping your speech clean</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-400 mb-3">Total filler words: <span className="text-yellow-400 font-semibold">{totalCount}</span></p>
      <div className="flex flex-wrap gap-2">
        {words.map((word, i) => (
          <motion.span
            key={word}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm px-3 py-1.5 rounded-full"
          >
            "{word}"
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default FillerWordCloud;
