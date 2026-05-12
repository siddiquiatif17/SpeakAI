const FILLER_WORDS = [
  'um', 'uh', 'uhh', 'umm', 'er', 'ah', 'like', 'you know',
  'basically', 'actually', 'literally', 'honestly', 'right',
  'so', 'well', 'I mean', 'kind of', 'sort of', 'stuff',
  'things', 'whatever', 'anyway', 'obviously', 'seriously',
];

export const analyzeMessage = (content) => {
  if (!content || typeof content !== 'string') {
    return {
      wordCount: 0,
      fillerWords: [],
      fillerCount: 0,
      sentenceCount: 0,
      avgWordsPerSentence: 0,
    };
  }

  const words = content.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Detect filler words
  const lowerContent = content.toLowerCase();
  const fillerWords = [];
  let fillerCount = 0;

  FILLER_WORDS.forEach((filler) => {
    const regex = new RegExp(`\\b${filler}\\b`, 'gi');
    const matches = lowerContent.match(regex);
    if (matches) {
      fillerWords.push(filler);
      fillerCount += matches.length;
    }
  });

  // Count sentences
  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const sentenceCount = sentences.length;

  const avgWordsPerSentence = sentenceCount > 0 ? Math.round(wordCount / sentenceCount) : 0;

  return {
    wordCount,
    fillerWords,
    fillerCount,
    sentenceCount,
    avgWordsPerSentence,
  };
};
