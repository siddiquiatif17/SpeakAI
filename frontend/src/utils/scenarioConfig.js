import { HiOutlineBriefcase, HiOutlineCurrencyDollar, HiOutlineMicrophone, HiOutlineChatBubbleLeftRight, HiOutlineBolt, HiOutlinePresentationChartBar, HiOutlineUserGroup, HiOutlineBookOpen } from 'react-icons/hi2';

export const scenarioConfig = [
  {
    id: 'job_interview',
    name: 'Job Interview',
    emoji: '💼',
    icon: HiOutlineBriefcase,
    description: 'Face tough interview questions and ace your next job interview',
    difficulty: 'intermediate',
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/30',
    bgColor: 'bg-blue-500/10',
    contextFields: ['jobRole', 'company'],
  },
  {
    id: 'salary_negotiation',
    name: 'Salary Negotiation',
    emoji: '💰',
    icon: HiOutlineCurrencyDollar,
    description: 'Learn to negotiate and get the compensation you deserve',
    difficulty: 'advanced',
    color: 'from-amber-500 to-yellow-500',
    borderColor: 'border-amber-500/30',
    bgColor: 'bg-amber-500/10',
    contextFields: ['jobRole', 'company'],
  },
  {
    id: 'public_speaking',
    name: 'Public Speaking',
    emoji: '🎤',
    icon: HiOutlineMicrophone,
    description: 'Conquer stage fear and deliver powerful speeches',
    difficulty: 'intermediate',
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/30',
    bgColor: 'bg-purple-500/10',
    contextFields: ['topic'],
  },
  {
    id: 'casual_conversation',
    name: 'Casual Conversation',
    emoji: '☕',
    icon: HiOutlineChatBubbleLeftRight,
    description: 'Master the art of small talk and networking',
    difficulty: 'beginner',
    color: 'from-green-500 to-emerald-500',
    borderColor: 'border-green-500/30',
    bgColor: 'bg-green-500/10',
    contextFields: ['topic'],
  },
  {
    id: 'debate',
    name: 'Debate',
    emoji: '⚔️',
    icon: HiOutlineBolt,
    description: 'Sharpen your arguments and debate with confidence',
    difficulty: 'advanced',
    color: 'from-red-500 to-orange-500',
    borderColor: 'border-red-500/30',
    bgColor: 'bg-red-500/10',
    contextFields: ['topic'],
  },
  {
    id: 'elevator_pitch',
    name: 'Elevator Pitch',
    emoji: '🚀',
    icon: HiOutlineBolt,
    description: 'Perfect your high-stakes pitch for investors or executives',
    difficulty: 'advanced',
    color: 'from-orange-500 to-red-500',
    borderColor: 'border-orange-500/30',
    bgColor: 'bg-orange-500/10',
    contextFields: ['topic', 'targetAudience'],
  },
  {
    id: 'sales_presentation',
    name: 'Sales Presentation',
    emoji: '📈',
    icon: HiOutlinePresentationChartBar,
    description: 'Convince skeptical clients and close the deal',
    difficulty: 'intermediate',
    color: 'from-indigo-500 to-blue-500',
    borderColor: 'border-indigo-500/30',
    bgColor: 'bg-indigo-500/10',
    contextFields: ['product', 'company'],
  },
  {
    id: 'workplace_conflict',
    name: 'Workplace Conflict',
    emoji: '🤝',
    icon: HiOutlineUserGroup,
    description: 'Navigate difficult conversations and resolve office tension',
    difficulty: 'advanced',
    color: 'from-rose-500 to-pink-500',
    borderColor: 'border-rose-500/30',
    bgColor: 'bg-rose-500/10',
    contextFields: ['role', 'context'],
  },
];

export const getScenarioById = (id) => {
  return scenarioConfig.find((s) => s.id === id) || scenarioConfig[0];
};

export const getDifficultyLabel = (level) => {
  const labels = {
    beginner: { text: 'Beginner', color: 'bg-green-500/20 text-green-400' },
    intermediate: { text: 'Intermediate', color: 'bg-yellow-500/20 text-yellow-400' },
    advanced: { text: 'Advanced', color: 'bg-red-500/20 text-red-400' },
  };
  return labels[level] || labels.intermediate;
};
