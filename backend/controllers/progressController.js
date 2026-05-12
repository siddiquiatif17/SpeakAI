import Progress from '../models/Progress.js';
import Session from '../models/Session.js';

// @desc    Get full progress data
// @route   GET /api/progress
export const getProgress = async (req, res) => {
  try {
    let progress = await Progress.findOne({ user: req.user._id });

    if (!progress) {
      progress = await Progress.create({ user: req.user._id });
    }

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get overview stats
// @route   GET /api/progress/stats
export const getStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const completedSessions = await Session.find({
      user: userId,
      status: 'completed',
    }).sort({ createdAt: -1 });

    const totalSessions = completedSessions.length;
    const totalMinutes = completedSessions.reduce((sum, s) => sum + (s.duration || 0), 0);

    const scoresArr = completedSessions
      .filter((s) => s.feedback?.scores?.overall)
      .map((s) => s.feedback.scores.overall);

    const averageScore = scoresArr.length > 0
      ? (scoresArr.reduce((a, b) => a + b, 0) / scoresArr.length).toFixed(1)
      : 0;

    const bestScore = scoresArr.length > 0 ? Math.max(...scoresArr) : 0;

    // Scenario breakdown
    const scenarioMap = {};
    completedSessions.forEach((s) => {
      if (!scenarioMap[s.scenario]) {
        scenarioMap[s.scenario] = { attempts: 0, totalScore: 0, bestScore: 0 };
      }
      scenarioMap[s.scenario].attempts++;
      const score = s.feedback?.scores?.overall || 0;
      scenarioMap[s.scenario].totalScore += score;
      if (score > scenarioMap[s.scenario].bestScore) {
        scenarioMap[s.scenario].bestScore = score;
      }
    });

    const scenarioStats = Object.entries(scenarioMap).map(([scenario, data]) => ({
      scenario,
      attempts: data.attempts,
      averageScore: (data.totalScore / data.attempts).toFixed(1),
      bestScore: data.bestScore,
    }));

    res.json({
      success: true,
      stats: {
        totalSessions,
        totalMinutes,
        averageScore: parseFloat(averageScore),
        bestScore,
        currentStreak: req.user.currentStreak,
        longestStreak: req.user.longestStreak,
        scenarioStats,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get achievements
// @route   GET /api/progress/achievements
export const getAchievements = async (req, res) => {
  try {
    let progress = await Progress.findOne({ user: req.user._id });

    if (!progress) {
      progress = await Progress.create({ user: req.user._id });
    }

    res.json({ success: true, achievements: progress.achievements });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Helper: Check and unlock achievements
export const checkAchievements = async (userId, user) => {
  try {
    let progress = await Progress.findOne({ user: userId });
    if (!progress) {
      progress = await Progress.create({ user: userId });
    }

    const achievements = progress.achievements || [];
    const titles = achievements.map((a) => a.title);
    const newAchievements = [];

    // First session
    if (user.totalSessions >= 1 && !titles.includes('First Step')) {
      newAchievements.push({
        title: 'First Step',
        description: 'Completed your first practice session',
        icon: '🎯',
      });
    }

    // 10 sessions
    if (user.totalSessions >= 10 && !titles.includes('Getting Started')) {
      newAchievements.push({
        title: 'Getting Started',
        description: 'Completed 10 practice sessions',
        icon: '🚀',
      });
    }

    // 25 sessions
    if (user.totalSessions >= 25 && !titles.includes('Dedicated Learner')) {
      newAchievements.push({
        title: 'Dedicated Learner',
        description: 'Completed 25 practice sessions',
        icon: '📚',
      });
    }

    // 50 sessions
    if (user.totalSessions >= 50 && !titles.includes('Communication Pro')) {
      newAchievements.push({
        title: 'Communication Pro',
        description: 'Completed 50 practice sessions',
        icon: '🏆',
      });
    }

    // 7-day streak
    if (user.currentStreak >= 7 && !titles.includes('Week Warrior')) {
      newAchievements.push({
        title: 'Week Warrior',
        description: 'Maintained a 7-day practice streak',
        icon: '🔥',
      });
    }

    // 30-day streak
    if (user.currentStreak >= 30 && !titles.includes('Monthly Master')) {
      newAchievements.push({
        title: 'Monthly Master',
        description: 'Maintained a 30-day practice streak',
        icon: '⭐',
      });
    }

    // Score above 9
    if (!titles.includes('Excellent Speaker')) {
      const session = await Session.findOne({
        user: userId,
        'feedback.scores.overall': { $gte: 9 },
      });
      if (session) {
        newAchievements.push({
          title: 'Excellent Speaker',
          description: 'Scored 9 or above in a session',
          icon: '💎',
        });
      }
    }

    if (newAchievements.length > 0) {
      progress.achievements.push(...newAchievements);
      await progress.save();
    }

    return newAchievements;
  } catch (error) {
    console.error('Achievement check error:', error.message);
    return [];
  }
};
