import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Modal from '../components/common/Modal';
import { scenarioConfig, getDifficultyLabel } from '../utils/scenarioConfig';
import { startSession } from '../store/sessionSlice';
import { DIFFICULTY_LEVELS } from '../utils/constants';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.05 } }) };

const ScenarioSelectPage = () => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [difficulty, setDifficulty] = useState('intermediate');
  const [context, setContext] = useState({ jobRole: '', company: '', topic: '' });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleStart = () => {
    dispatch(startSession({ scenario: selectedScenario.id, context: { ...context, difficulty } }));
    navigate('/chat', { state: { scenario: selectedScenario.id, context: { ...context, difficulty } } });
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">What would you like to <span className="gradient-text">practice?</span></h1>
          <p className="text-gray-400">Choose a scenario and start improving your communication skills</p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {scenarioConfig.map((scenario, i) => {
            const diff = getDifficultyLabel(scenario.difficulty);
            return (
              <motion.div
                key={scenario.id}
                variants={fadeUp}
                custom={i}
                onClick={() => setSelectedScenario(scenario)}
                className="glass-card-hover cursor-pointer group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${scenario.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                <div className="relative">
                  <div className="text-5xl mb-4">{scenario.emoji}</div>
                  <h3 className="text-lg font-semibold text-white mb-1">{scenario.name}</h3>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">{scenario.description}</p>
                  <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${diff.color}`}>{diff.text}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Config Modal */}
      <Modal isOpen={!!selectedScenario} onClose={() => setSelectedScenario(null)} title={selectedScenario ? `Configure: ${selectedScenario.name}` : ''}>
        {selectedScenario && (
          <div className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{selectedScenario.emoji}</span>
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedScenario.name}</h3>
                <p className="text-sm text-gray-400">{selectedScenario.description}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Difficulty</label>
              <div className="grid grid-cols-3 gap-2">
                {DIFFICULTY_LEVELS.map((d) => {
                  const dl = getDifficultyLabel(d);
                  return (
                    <button key={d} onClick={() => setDifficulty(d)} className={`py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border ${difficulty === d ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'}`}>
                      {dl.text}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedScenario.contextFields.includes('jobRole') && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Job Role</label>
                <input type="text" value={context.jobRole} onChange={(e) => setContext({ ...context, jobRole: e.target.value })} className="input-field" placeholder="e.g. Software Engineer" />
              </div>
            )}

            {selectedScenario.contextFields.includes('company') && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                <input type="text" value={context.company} onChange={(e) => setContext({ ...context, company: e.target.value })} className="input-field" placeholder="e.g. Google" />
              </div>
            )}

            {selectedScenario.contextFields.includes('topic') && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Topic</label>
                <input type="text" value={context.topic} onChange={(e) => setContext({ ...context, topic: e.target.value })} className="input-field" placeholder="e.g. AI in Healthcare" />
              </div>
            )}

            <button onClick={handleStart} className="w-full btn-primary py-3.5 text-base bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
              Start Practice Session 🚀
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ScenarioSelectPage;
