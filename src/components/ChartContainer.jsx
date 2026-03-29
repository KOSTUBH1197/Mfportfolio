// src/components/ChartContainer.jsx
// Plain SVG chart — no recharts dependency

export default function ChartContainer({ data }) {
  if (!data || data.length === 0) return null;

  const width = 600;
  const height = 200;
  const paddingX = 40;
  const paddingY = 20;

  const allValues = data.flatMap((d) => [d.portfolio, d.benchmark]);
  const minVal = Math.min(...allValues) - 1;
  const maxVal = Math.max(...allValues) + 1;

  const xStep = (width - paddingX * 2) / (data.length - 1);

  const toX = (i) => paddingX + i * xStep;
  const toY = (val) =>
    paddingY +
    ((maxVal - val) / (maxVal - minVal)) * (height - paddingY * 2);

  const buildPath = (key) =>
    data
      .map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(d[key])}`)
      .join(" ");

  const zeroY = toY(0);

  return (
    <div className="mb-8">
      <div className="mb-4">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Returns vs Benchmark
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Your portfolio vs Nifty 50 — monthly returns (%)
        </p>
      </div>

      <div className="border border-gray-100 rounded-lg p-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full"
          style={{ minWidth: "300px" }}
        >
          {/* Zero line */}
          <line
            x1={paddingX}
            y1={zeroY}
            x2={width - paddingX}
            y2={zeroY}
            stroke="#f3f4f6"
            strokeWidth="1"
          />

          {/* Grid lines */}
          {[minVal, 0, maxVal].map((val) => (
            <g key={val}>
              <line
                x1={paddingX}
                y1={toY(val)}
                x2={width - paddingX}
                y2={toY(val)}
                stroke="#f9fafb"
                strokeWidth="1"
              />
              <text
                x={paddingX - 6}
                y={toY(val) + 4}
                fontSize="10"
                fill="#d1d5db"
                textAnchor="end"
              >
                {val.toFixed(0)}%
              </text>
            </g>
          ))}

          {/* X axis labels */}
          {data.map((d, i) => {
            if (i % 2 !== 0) return null;
            return (
              <text
                key={i}
                x={toX(i)}
                y={height - 2}
                fontSize="10"
                fill="#d1d5db"
                textAnchor="middle"
              >
                {d.month}
              </text>
            );
          })}

          {/* Benchmark line (Nifty) */}
          <path
            d={buildPath("benchmark")}
            fill="none"
            stroke="#d1d5db"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Portfolio line */}
          <path
            d={buildPath("portfolio")}
            fill="none"
            stroke="#111827"
            strokeWidth="2"
          />
        </svg>

        {/* Legend */}
        <div className="flex items-center gap-5 mt-3 px-1">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-0.5 bg-gray-900" />
            <span className="text-xs text-gray-400">Your Portfolio</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="w-4 h-0.5 bg-gray-300"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #d1d5db 0, #d1d5db 4px, transparent 4px, transparent 7px)",
                backgroundColor: "transparent",
                height: "1.5px",
              }}
            />
            <span className="text-xs text-gray-400">Nifty 50</span>
          </div>
        </div>
      </div>
    </div>
  );
}