import { useMemo } from 'react';

const StreakCalendar = ({ currentStreak = 0, longestStreak = 0 }) => {
  const days = useMemo(() => {
    const result = [];
    const today = new Date();
    for (let i = 83; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const isActive = i < currentStreak;
      result.push({
        date,
        isActive,
        level: isActive ? Math.min(3, Math.floor(Math.random() * 3) + 1) : 0,
      });
    }
    return result;
  }, [currentStreak]);

  const levelColors = ['bg-gray-800', 'bg-indigo-900', 'bg-indigo-700', 'bg-indigo-500'];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-gray-400">Current Streak</p>
          <p className="text-2xl font-bold text-white">{currentStreak} 🔥</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Longest Streak</p>
          <p className="text-2xl font-bold text-white">{longestStreak} days</p>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-1">
        {days.map((day, i) => (
          <div
            key={i}
            className={`w-full aspect-square rounded-sm ${levelColors[day.level]} transition-colors`}
            title={day.date.toLocaleDateString()}
          />
        ))}
      </div>
      <div className="flex items-center justify-end gap-2 mt-3">
        <span className="text-xs text-gray-500">Less</span>
        {levelColors.map((c, i) => (
          <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
        ))}
        <span className="text-xs text-gray-500">More</span>
      </div>
    </div>
  );
};

export default StreakCalendar;
