import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowPath, HiOutlineSquares2X2, HiOutlineCheckCircle, HiOutlineExclamationTriangle, HiOutlineLightBulb } from 'react-icons/hi2';
import Navbar from '../components/common/Navbar';
import FeedbackCard from '../components/feedback/FeedbackCard';
import ScoreRadar from '../components/feedback/ScoreRadar';
import ScoreBar from '../components/feedback/ScoreBar';
import FillerWordCloud from '../components/feedback/FillerWordCloud';
import { SCORE_LABELS } from '../utils/constants';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }) };

const FeedbackPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.feedback;

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">No feedback data found</p>
          <Link to="/scenarios" className="btn-primary">Go to Scenarios</Link>
        </div>
      </div>
    );
  }

  const { feedback, duration, messageCount } = data;
  const scores = feedback?.scores || {};

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial="hidden" animate="visible" className="space-y-8">
          {/* Header */}
          <motion.div variants={fadeUp} custom={0} className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Session <span className="gradient-text">Feedback</span></h1>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
              <span>⏱️ {duration || 0} min</span>
              <span>💬 {messageCount || 0} messages</span>
              <span>📝 {feedback?.totalWords || 0} words</span>
            </div>
          </motion.div>

          {/* Grade Card */}
          <motion.div variants={fadeUp} custom={1}>
            <FeedbackCard grade={feedback?.grade} overall={scores.overall} summary={feedback?.summary} />
          </motion.div>

          {/* Charts */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div variants={fadeUp} custom={2} className="glass-card">
              <h3 className="text-lg font-semibold text-white mb-4">Score Breakdown</h3>
              <ScoreRadar scores={scores} />
            </motion.div>
            <motion.div variants={fadeUp} custom={3} className="glass-card space-y-4">
              <h3 className="text-lg font-semibold text-white mb-2">Individual Scores</h3>
              {Object.entries(scores).filter(([k]) => k !== 'overall').map(([key, val], i) => (
                <ScoreBar key={key} label={SCORE_LABELS[key] || key} score={val} delay={i * 0.1} />
              ))}
            </motion.div>
          </div>

          {/* Strengths, Improvements, Tips */}
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div variants={fadeUp} custom={4} className="glass-card">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineCheckCircle className="w-5 h-5 text-green-400" />
                <h3 className="text-base font-semibold text-white">Strengths</h3>
              </div>
              <ul className="space-y-2">
                {(feedback?.strengths || []).map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">✓</span> {s}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} custom={5} className="glass-card">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineExclamationTriangle className="w-5 h-5 text-yellow-400" />
                <h3 className="text-base font-semibold text-white">Improvements</h3>
              </div>
              <ul className="space-y-2">
                {(feedback?.improvements || []).map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-yellow-400 mt-0.5">!</span> {s}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} custom={6} className="glass-card">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineLightBulb className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-semibold text-white">Tips</h3>
              </div>
              <ul className="space-y-2">
                {(feedback?.specificTips || []).map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-indigo-400 mt-0.5">💡</span> {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Filler Words */}
          <motion.div variants={fadeUp} custom={7} className="glass-card">
            <h3 className="text-lg font-semibold text-white mb-4">Filler Words Analysis</h3>
            <FillerWordCloud words={feedback?.fillerWordsUsed} totalCount={feedback?.totalFillerCount} />
          </motion.div>

          {/* Actions */}
          <motion.div variants={fadeUp} custom={8} className="flex flex-wrap gap-4 justify-center pt-4">
            <button onClick={() => navigate('/scenarios')} className="btn-primary flex items-center gap-2">
              <HiOutlineArrowPath className="w-5 h-5" /> Practice Again
            </button>
            <Link to="/dashboard" className="btn-secondary flex items-center gap-2">
              <HiOutlineSquares2X2 className="w-5 h-5" /> View Dashboard
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeedbackPage;
