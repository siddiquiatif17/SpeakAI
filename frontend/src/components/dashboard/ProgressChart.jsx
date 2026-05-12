import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProgressChart = ({ data = [] }) => {
  const chartData = data.length > 0 ? data : [
    { week: 'W1', averageScore: 5.2 },
    { week: 'W2', averageScore: 6.0 },
    { week: 'W3', averageScore: 5.8 },
    { week: 'W4', averageScore: 7.1 },
    { week: 'W5', averageScore: 7.5 },
    { week: 'W6', averageScore: 7.8 },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 shadow-xl">
          <p className="text-xs text-gray-400">{label}</p>
          <p className="text-sm font-semibold text-indigo-400">{payload[0].value.toFixed(1)}/10</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818CF8" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
          <XAxis dataKey="week" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
          <YAxis domain={[0, 10]} tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="averageScore" stroke="#818CF8" fill="url(#scoreGradient)" strokeWidth={2} dot={{ fill: '#818CF8', r: 4 }} activeDot={{ r: 6, fill: '#6366F1' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
