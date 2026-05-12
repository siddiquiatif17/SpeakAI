import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const ScoreRadar = ({ scores }) => {
  const data = [
    { subject: 'Clarity', value: scores.clarity || 0 },
    { subject: 'Confidence', value: scores.confidence || 0 },
    { subject: 'Structure', value: scores.structure || 0 },
    { subject: 'Relevance', value: scores.relevance || 0 },
    { subject: 'Vocabulary', value: scores.vocabulary || 0 },
  ];

  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
          <PolarGrid stroke="#374151" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
          <PolarRadiusAxis angle={90} domain={[0, 10]} tick={{ fill: '#6B7280', fontSize: 10 }} />
          <Radar name="Score" dataKey="value" stroke="#818CF8" fill="#818CF8" fillOpacity={0.2} strokeWidth={2} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreRadar;
