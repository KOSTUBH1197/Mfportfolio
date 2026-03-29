// src/components/InsightCard.jsx

export default function InsightCard({ insight }) {
  const styles = {
    danger: {
      border: "border-red-100",
      badge: "bg-red-50 text-red-600",
      dot: "bg-red-400",
    },
    warning: {
      border: "border-amber-100",
      badge: "bg-amber-50 text-amber-600",
      dot: "bg-amber-400",
    },
    info: {
      border: "border-blue-100",
      badge: "bg-blue-50 text-blue-600",
      dot: "bg-blue-400",
    },
  };

  const s = styles[insight.type] || styles.info;

  return (
    <div className={`border ${s.border} rounded-lg p-4`}>
      <div className="flex items-start gap-3">
        <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${s.dot}`} />
        <div>
          <p className="text-sm font-medium text-gray-900">{insight.title}</p>
          <p className="mt-1 text-sm text-gray-500 leading-relaxed">
            {insight.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
