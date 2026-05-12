import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  analysis: {
    wordCount: Number,
    fillerWords: [String],
    fillerCount: Number,
    sentenceCount: Number,
    avgWordsPerSentence: Number,
  },
});

const sessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scenario: {
      type: String,
      enum: [
        'job_interview',
        'salary_negotiation',
        'public_speaking',
        'casual_conversation',
        'debate',
        'elevator_pitch',
        'sales_presentation',
        'workplace_conflict',
      ],
      required: true,
    },
    context: {
      jobRole: String,
      company: String,
      difficulty: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'intermediate',
      },
      topic: String,
      aiPersona: String,
    },
    messages: [messageSchema],
    feedback: {
      scores: {
        clarity: { type: Number, min: 0, max: 10 },
        confidence: { type: Number, min: 0, max: 10 },
        structure: { type: Number, min: 0, max: 10 },
        relevance: { type: Number, min: 0, max: 10 },
        vocabulary: { type: Number, min: 0, max: 10 },
        overall: { type: Number, min: 0, max: 10 },
      },
      strengths: [String],
      improvements: [String],
      specificTips: [String],
      fillerWordsUsed: [String],
      totalFillerCount: Number,
      totalWords: Number,
      summary: String,
      grade: {
        type: String,
        enum: ['A+', 'A', 'B+', 'B', 'C', 'D'],
      },
    },
    duration: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'abandoned'],
      default: 'active',
    },
    startTime: {
      type: Date,
      default: Date.now,
    },
    endTime: Date,
  },
  {
    timestamps: true,
  }
);

const Session = mongoose.model('Session', sessionSchema);
export default Session;
