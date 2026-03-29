// src/pages/DashboardPage.jsx

import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { portfolioData } from "../data/dummyPortfolio";
import ScoreCard from "../components/ScoreCard";
import ChartContainer from "../components/ChartContainer";
import InsightCard from "../components/InsightCard";
import ActionItem from "../components/ActionItem";

export default function DashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const result = location.state?.data || portfolioData;
    setData(result);
  }, [location.state]);

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-sm text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Nav */}
      <div className="border-b border-gray-100 sticky top-0 bg-white z-10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-900">
            MF Portfolio X-Ray
          </span>
          <button
            onClick={() => navigate("/")}
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
          >
            ← Analyse another
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10 space-y-10">

        {/* 1. Score + Summary */}
        <ScoreCard score={data.score} summary={data.summary} />

        {/* 2. Returns Chart */}
        <ChartContainer data={data.returns} />

        {/* 3. Key Insights */}
        <section>
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Key Insights
            </p>
            <p className="mt-1 text-xs text-gray-400">
              What is wrong with your portfolio and why
            </p>
          </div>
          <div className="space-y-3">
            {data.insights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </section>

        {/* 4. Action Plan */}
        <section>
          <div className="mb-4 pb-4 border-b border-gray-100">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Action Plan
            </p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              Do these {data.actionPlan.length} things to fix your portfolio
            </p>
          </div>
          <div className="space-y-3">
            {data.actionPlan.map((item, index) => (
              <ActionItem key={item.id} item={item} index={index} />
            ))}
          </div>

          {/* Disclaimer */}
          <p className="mt-6 text-xs text-gray-300 leading-relaxed">
            This is an automated analysis for informational purposes only.
            Consult a SEBI-registered advisor before making investment decisions.
          </p>
        </section>

      </div>
    </div>
  );
}