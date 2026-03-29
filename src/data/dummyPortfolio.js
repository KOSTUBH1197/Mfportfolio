// src/data/dummyPortfolio.js

export const portfolioData = {
  score: 52,

  summary:
    "Your portfolio has significant overlap across funds and high expense ratios eating into your returns. You are effectively holding 2 portfolios disguised as 6 funds.",

  returns: [
    { month: "Jan 23", portfolio: 2.1, benchmark: 1.8 },
    { month: "Feb 23", portfolio: 1.4, benchmark: 2.1 },
    { month: "Mar 23", portfolio: -0.8, benchmark: -0.5 },
    { month: "Apr 23", portfolio: 3.2, benchmark: 2.9 },
    { month: "May 23", portfolio: 2.8, benchmark: 3.1 },
    { month: "Jun 23", portfolio: -1.2, benchmark: 0.4 },
    { month: "Jul 23", portfolio: 4.1, benchmark: 3.8 },
    { month: "Aug 23", portfolio: 1.9, benchmark: 2.2 },
    { month: "Sep 23", portfolio: -0.4, benchmark: 0.1 },
    { month: "Oct 23", portfolio: 3.6, benchmark: 3.3 },
    { month: "Nov 23", portfolio: 2.2, benchmark: 2.8 },
    { month: "Dec 23", portfolio: 1.7, benchmark: 2.4 },
  ],

  insights: [
    {
      id: "overlap",
      type: "danger",
      title: "High Fund Overlap",
      detail:
        "Your 6 funds are effectively just 2 funds. HDFC Top 100, Mirae Large Cap, and SBI Bluechip share 78% of the same stocks.",
    },
    {
      id: "expense",
      type: "warning",
      title: "Excess Fees Draining Returns",
      detail:
        "You are paying 1.8% avg expense ratio when equivalent index funds cost 0.1%. Over 10 years, this costs you ₹2–3 lakh in lost compounding.",
    },
    {
      id: "concentration",
      type: "warning",
      title: "Over-Concentrated in Large Cap",
      detail:
        "84% of your portfolio is large cap. You have near-zero exposure to mid cap and international markets, limiting long-term upside.",
    },
    {
      id: "underperformance",
      type: "danger",
      title: "Underperforming Benchmark",
      detail:
        "Your portfolio returned 11.2% over the last year. Nifty 50 returned 13.8%. You are paying more and getting less.",
    },
  ],

  actionPlan: [
    {
      id: "a1",
      action: "EXIT",
      fund: "SBI Bluechip Fund",
      reason: "78% overlap with HDFC Top 100. Fully redundant.",
    },
    {
      id: "a2",
      action: "EXIT",
      fund: "Mirae Asset Large Cap",
      reason: "Duplicate exposure. No unique holdings vs existing funds.",
    },
    {
      id: "a3",
      action: "REDUCE",
      fund: "HDFC Top 100",
      reason: "Keep 1 large cap fund. Reduce allocation from 40% to 20%.",
    },
    {
      id: "a4",
      action: "SWITCH",
      fund: "Parag Parikh Flexi Cap",
      reason:
        "Replace 2 exited funds with 1 diversified flexi cap with international exposure.",
    },
    {
      id: "a5",
      action: "SWITCH",
      fund: "Nifty 50 Index Fund (Direct)",
      reason:
        "Low cost (0.1% ER). Beats 80% of active large cap funds over 10 years.",
    },
  ],

  holdings: [
    { name: "HDFC Top 100", allocation: 40, expenseRatio: 1.72, overlap: "High" },
    { name: "SBI Bluechip Fund", allocation: 20, expenseRatio: 1.65, overlap: "High" },
    { name: "Mirae Asset Large Cap", allocation: 18, expenseRatio: 1.58, overlap: "High" },
    { name: "Axis Midcap Fund", allocation: 12, expenseRatio: 1.81, overlap: "Low" },
    { name: "Parag Parikh Flexi Cap", allocation: 7, expenseRatio: 0.89, overlap: "Low" },
    { name: "DSP Small Cap", allocation: 3, expenseRatio: 1.92, overlap: "Low" },
  ],
};