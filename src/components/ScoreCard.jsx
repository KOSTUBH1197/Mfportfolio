// src/components/ScoreCard.jsx

export default function ScoreCard({ score, summary }) {
  const getScoreColor = (score) => {
    if (score >= 70) return { text: "#16a34a", bg: "#f0fdf4", label: "Good" };
    if (score >= 45) return { text: "#d97706", bg: "#fffbeb", label: "Average" };
    return { text: "#dc2626", bg: "#fef2f2", label: "Poor" };
  };

  const color = getScoreColor(score);

  return (
    <div className="border-b border-gray-100 pb-8 mb-8">
      <div className="flex items-start justify-between">
        {/* Score */}
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
            Portfolio Score
          </p>
          <div className="flex items-end gap-3">
            <span
              className="text-7xl font-bold leading-none tracking-tight"
              style={{ color: color.text }}
            >
              {score}
            </span>
            <span className="text-2xl font-light text-gray-300 mb-2">/100</span>
          </div>
          <span
            className="inline-block mt-3 px-2.5 py-1 rounded text-xs font-medium"
            style={{ color: color.text, backgroundColor: color.bg }}
          >
            {color.label}
          </span>
        </div>

        {/* Score ring */}
        <div className="relative w-20 h-20 mt-1">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="#f3f4f6"
              strokeWidth="8"
            />
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke={color.text}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 201} 201`}
            />
          </svg>
          <span
            className="absolute inset-0 flex items-center justify-center text-sm font-semibold"
            style={{ color: color.text }}
          >
            {score}%
          </span>
        </div>
      </div>

      {/* Summary */}
      <p className="mt-6 text-sm text-gray-600 leading-relaxed max-w-xl">
        {summary}
      </p>
    </div>
  );
}