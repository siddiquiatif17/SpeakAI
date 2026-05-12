import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import StatsCard from '../components/dashboard/StatsCard';
import ProgressChart from '../components/dashboard/ProgressChart';
import StreakCalendar from '../components/dashboard/StreakCalendar';
import SessionCard from '../components/dashboard/SessionCard';
import { sessionAPI } from '../api/sessionApi';
import { progressAPI } from '../api/progressApi';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }) };

const DashboardPage = () => {
  const { user } = useSelector((s) => s.auth);
  const [stats, setStats] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, sessionsRes, progressRes] = await Promise.all([
          sessionAPI.getSessionStats(),
          sessionAPI.getSessions(1, 5),
          progressAPI.getProgress(),
        ]);
        setStats(statsRes.data.stats);
        setSessions(sessionsRes.data.sessions);
        setProgress(progressRes.data.progress);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-12 space-y-6">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial="hidden" animate="visible">
          {/* Header */}
          <motion.div variants={fadeUp} custom={0} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-1">Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}</span></h1>
            <p className="text-gray-400">Here's your communication progress overview</p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={fadeUp} custom={1} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard icon="📊" label="Total Sessions" value={stats?.totalSessions || user?.totalSessions || 0} color="indigo" />
            <StatsCard icon="⏱️" label="Total Minutes" value={stats?.totalMinutes || user?.totalMinutes || 0} color="green" />
            <StatsCard icon="🔥" label="Current Streak" value={`${stats?.currentStreak || user?.currentStreak || 0}d`} color="amber" />
            <StatsCard icon="⭐" label="Avg Score" value={stats?.averageScore || 0} color="purple" />
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Progress Chart */}
            <motion.div variants={fadeUp} custom={2} className="lg:col-span-2 glass-card">
              <h3 className="text-lg font-semibold text-white mb-4">Progress Over Time</h3>
              <ProgressChart data={progress?.weeklyData} />
            </motion.div>

            {/* Streak Calendar */}
            <motion.div variants={fadeUp} custom={3} className="glass-card">
              <h3 className="text-lg font-semibold text-white mb-4">Practice Streak</h3>
              <StreakCalendar currentStreak={user?.currentStreak || 0} longestStreak={user?.longestStreak || 0} />
            </motion.div>
          </div>

          {/* Scenario Breakdown */}
          {stats?.scenarioBreakdown?.length > 0 && (
            <motion.div variants={fadeUp} custom={4} className="glass-card mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">Scenario Breakdown</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {stats.scenarioBreakdown.map((s) => (
                  <div key={s._id} className="bg-gray-900/50 rounded-xl p-4 border border-gray-700/30">
                    <p className="text-sm font-medium text-white capitalize">{s._id?.replace(/_/g, ' ')}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-400">{s.count} sessions</span>
                      <span className="text-sm font-semibold text-indigo-400">{s.avgScore?.toFixed(1) || '-'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Recent Sessions */}
          <motion.div variants={fadeUp} custom={5}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Recent Sessions</h3>
              <Link to="/scenarios" className="text-sm text-indigo-400 hover:text-indigo-300">Start New →</Link>
            </div>
            {sessions.length > 0 ? (
              <div className="space-y-3">
                {sessions.map((s) => <SessionCard key={s._id} session={s} />)}
              </div>
            ) : (
              <div className="glass-card text-center py-12">
                <p className="text-4xl mb-4">🎯</p>
                <p className="text-gray-400 mb-4">No sessions yet. Start your first practice!</p>
                <Link to="/scenarios" className="btn-primary inline-flex">Choose Scenario</Link>
              </div>
            )}
          </motion.div>

          {/* Achievements */}
          {progress?.achievements?.length > 0 && (
            <motion.div variants={fadeUp} custom={6} className="mt-8">
              <h3 className="text-lg font-semibold text-white mb-4">Achievements</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {progress.achievements.map((a, i) => (
                  <div key={i} className="glass-card text-center">
                    <span className="text-3xl">{a.icon}</span>
                    <p className="text-sm font-semibold text-white mt-2">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{a.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
