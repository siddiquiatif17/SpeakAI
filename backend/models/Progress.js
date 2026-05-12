import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      unique: true,
      required: true,
    },
    weeklyData: [
      {
        week: String,
        averageScore: Number,
        sessionsCount: Number,
        totalMinutes: Number,
      },
    ],
    scenarioStats: [
      {
        scenario: String,
        attempts: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
        bestScore: { type: Number, default: 0 },
        lastAttempt: Date,
      },
    ],
    achievements: [
      {
        title: String,
        description: String,
        icon: String,
        unlockedAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Progress = mongoose.model('Progress', progressSchema);
export default Progress;
