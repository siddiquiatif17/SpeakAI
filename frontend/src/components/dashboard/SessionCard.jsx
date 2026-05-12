import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getScenarioById } from '../../utils/scenarioConfig';
import { formatDate, formatDuration } from '../../utils/formatDate';
import { GRADE_COLORS } from '../../utils/constants';

const SessionCard = ({ session }) => {
  const scenario = getScenarioById(session.scenario);
  const grade = session.feedback?.grade;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card-hover"
    >
      <Link to={`/feedback`} state={{ feedback: { feedback: session.feedback, duration: session.duration, messageCount: session.messages?.length || 0 } }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{scenario.emoji}</span>
            <div>
              <h4 className="text-sm font-semibold text-white">{scenario.name}</h4>
              <p className="text-xs text-gray-400">{formatDate(session.createdAt)} · {formatDuration(session.duration)}</p>
            </div>
          </div>
          <div className="text-right">
            {grade && <span className={`text-lg font-bold ${GRADE_COLORS[grade] || 'text-white'}`}>{grade}</span>}
            <p className="text-xs text-gray-400">{session.feedback?.scores?.overall || '-'}/10</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default SessionCard;
