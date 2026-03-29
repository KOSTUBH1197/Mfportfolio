// src/components/HoldingsTable.jsx
export default function HoldingsTable({ holdings }) {
  return (
    <div className="mt-10">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-4">
        Current Holdings
      </p>
      <div className="border border-gray-100 rounded-lg overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 font-semibold text-gray-600">Fund Name</th>
              <th className="px-4 py-3 font-semibold text-gray-600">Allocation</th>
              <th className="px-4 py-3 font-semibold text-gray-600 text-right">Exp. Ratio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {holdings.map((h, i) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-gray-900 font-medium">{h.name}</td>
                <td className="px-4 py-3 text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gray-900" 
                        style={{ width: `${h.allocation}%` }}
                      ></div>
                    </div>
                    {h.allocation}%
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500 text-right">{h.expenseRatio}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
