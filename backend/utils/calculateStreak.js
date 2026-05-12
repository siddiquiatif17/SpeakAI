export const calculateStreak = (lastSessionDate, currentStreak) => {
  if (!lastSessionDate) {
    return { currentStreak: 1, isNewDay: true };
  }

  const now = new Date();
  const last = new Date(lastSessionDate);

  // Reset time to compare dates only
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastDay = new Date(last.getFullYear(), last.getMonth(), last.getDate());

  const diffTime = today.getTime() - lastDay.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Same day — streak stays, not a new day
    return { currentStreak, isNewDay: false };
  } else if (diffDays === 1) {
    // Consecutive day — increment streak
    return { currentStreak: currentStreak + 1, isNewDay: true };
  } else {
    // Streak broken — reset to 1
    return { currentStreak: 1, isNewDay: true };
  }
};
