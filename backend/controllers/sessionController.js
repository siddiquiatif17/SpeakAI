import Session from '../models/Session.js';
import User from '../models/User.js';

// @desc    Create new session
// @route   POST /api/sessions
export const createSession = async (req, res) => {
  try {
    const { scenario, context } = req.body;

    const session = await Session.create({
      user: req.user._id,
      scenario,
      context: context || {},
      startTime: new Date(),
    });

    res.status(201).json({ success: true, session });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all sessions (paginated)
// @route   GET /api/sessions
export const getSessions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Session.countDocuments({ user: req.user._id });
    const sessions = await Session.find({ user: req.user._id })
      .select('-messages')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      sessions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single session
// @route   GET /api/sessions/:id
export const getSession = async (req, res) => {
  try {
    const session = await Session.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    res.json({ success: true, session });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete session
// @route   DELETE /api/sessions/:id
export const deleteSession = async (req, res) => {
  try {
    const session = await Session.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    res.json({ success: true, message: 'Session deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get session stats summary
// @route   GET /api/sessions/stats/summary
export const getSessionStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalSessions = await Session.countDocuments({ user: userId, status: 'completed' });

    const avgScoreResult = await Session.aggregate([
      { $match: { user: userId, status: 'completed', 'feedback.scores.overall': { $exists: true } } },
      { $group: { _id: null, avgScore: { $avg: '$feedback.scores.overall' } } },
    ]);

    const totalMinutesResult = await Session.aggregate([
      { $match: { user: userId, status: 'completed' } },
      { $group: { _id: null, totalMinutes: { $sum: '$duration' } } },
    ]);

    const scenarioBreakdown = await Session.aggregate([
      { $match: { user: userId, status: 'completed' } },
      {
        $group: {
          _id: '$scenario',
          count: { $sum: 1 },
          avgScore: { $avg: '$feedback.scores.overall' },
        },
      },
    ]);

    const recentSessions = await Session.find({ user: userId })
      .select('-messages')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalSessions,
        averageScore: avgScoreResult[0]?.avgScore?.toFixed(1) || 0,
        totalMinutes: totalMinutesResult[0]?.totalMinutes || 0,
        scenarioBreakdown,
        recentSessions,
        currentStreak: req.user.currentStreak,
        longestStreak: req.user.longestStreak,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
