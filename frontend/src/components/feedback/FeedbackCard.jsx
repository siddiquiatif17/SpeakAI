import { motion } from 'framer-motion';
import { GRADE_COLORS, GRADE_BG_COLORS } from '../../utils/constants';

const FeedbackCard = ({ grade, overall, summary }) => (
  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, type: 'spring' }} className="text-center">
    <div className={`inline-flex items-center justify-center w-28 h-28 rounded-3xl border-2 ${GRADE_BG_COLORS[grade] || 'bg-gray-700/20 border-gray-600'} mb-4`}>
      <span className={`text-5xl font-extrabold ${GRADE_COLORS[grade] || 'text-white'}`}>{grade}</span>
    </div>
    <p className="text-2xl font-bold text-white mb-1">{overall}/10</p>
    <p className="text-sm text-gray-400 max-w-md mx-auto">{summary}</p>
  </motion.div>
);

export default FeedbackCard;
