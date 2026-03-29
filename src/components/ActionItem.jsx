// src/components/ActionItem.jsx

const ACTION_STYLES = {
  EXIT: {
    label: "bg-red-50 text-red-600 border border-red-100",
    border: "border-red-100",
  },
  REDUCE: {
    label: "bg-amber-50 text-amber-600 border border-amber-100",
    border: "border-amber-100",
  },
  SWITCH: {
    label: "bg-green-50 text-green-600 border border-green-100",
    border: "border-green-100",
  },
};

export default function ActionItem({ item, index }) {
  const s = ACTION_STYLES[item.action] || ACTION_STYLES.SWITCH;

  return (
    <div className={`flex items-start gap-4 p-4 border ${s.border} rounded-lg`}>
      {/* Index */}
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 text-gray-500 text-xs font-medium flex items-center justify-center mt-0.5">
        {index + 1}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Action tag */}
          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${s.label}`}>
            {item.action}
          </span>
          {/* Fund name */}
          <span className="text-sm font-medium text-gray-900 truncate">
            {item.fund}
          </span>
        </div>
        {/* Reason */}
        <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">
          {item.reason}
        </p>
      </div>
    </div>
  );
}
