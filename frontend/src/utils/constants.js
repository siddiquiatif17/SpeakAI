export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const SCENARIOS = [
  'job_interview',
  'salary_negotiation',
  'public_speaking',
  'casual_conversation',
  'debate',
  'client_presentation',
  'team_meeting',
  'storytelling',
];

export const DIFFICULTY_LEVELS = ['beginner', 'intermediate', 'advanced'];

export const GRADE_COLORS = {
  'A+': 'text-green-400',
  A: 'text-green-400',
  'B+': 'text-blue-400',
  B: 'text-blue-400',
  C: 'text-yellow-400',
  D: 'text-red-400',
};

export const GRADE_BG_COLORS = {
  'A+': 'bg-green-500/20 border-green-500/30',
  A: 'bg-green-500/20 border-green-500/30',
  'B+': 'bg-blue-500/20 border-blue-500/30',
  B: 'bg-blue-500/20 border-blue-500/30',
  C: 'bg-yellow-500/20 border-yellow-500/30',
  D: 'bg-red-500/20 border-red-500/30',
};

export const SCORE_LABELS = {
  clarity: 'Clarity',
  confidence: 'Confidence',
  structure: 'Structure',
  relevance: 'Relevance',
  vocabulary: 'Vocabulary',
  overall: 'Overall',
};
