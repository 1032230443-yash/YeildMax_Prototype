import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowTrendingUpIcon,
  ClockIcon,
  ChartBarIcon,
  SparklesIcon,
  SignalIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";

// Historical + mock data
const marketData = [
  { market: "Nashik", price: 52, distance: 40, transportCost: 1.5, humidity: 68 },
  { market: "Pune", price: 49, distance: 20, transportCost: 1.0, humidity: 60 },
  { market: "Ahmednagar", price: 47, distance: 80, transportCost: 2.0, humidity: 65 },
  { market: "Solapur", price: 45, distance: 120, transportCost: 2.8, humidity: 70 },
];

const trendData = [
  { date: "Oct 25", Nashik: 51, Pune: 48, Ahmednagar: 46 },
  { date: "Oct 26", Nashik: 52, Pune: 49, Ahmednagar: 47 },
  { date: "Oct 27", Nashik: 50, Pune: 48, Ahmednagar: 45 },
  { date: "Oct 28", Nashik: 53, Pune: 50, Ahmednagar: 47 },
  { date: "Oct 29", Nashik: 52, Pune: 49, Ahmednagar: 46 },
];

// Mock ML trend predictor
const predictFutureTrend = (trendData) => {
  const last = trendData[trendData.length - 1];
  const nextDay = {
    date: "Oct 30 (AI Forecast)",
    Nashik: (last.Nashik + Math.random() * 2 - 1).toFixed(1),
    Pune: (last.Pune + Math.random() * 2 - 1).toFixed(1),
    Ahmednagar: (last.Ahmednagar + Math.random() * 2 - 1).toFixed(1),
  };
  return [...trendData, nextDay];
};

export default function AIMarketAnalytics() {
  const marketsWithAnalytics = useMemo(() => {
    return marketData.map((m) => {
      const netProfit = (m.price - m.transportCost).toFixed(2);
      const riskLevel =
        m.humidity > 70 ? "High" : m.humidity > 65 ? "Moderate" : "Low";
      const confidence = (85 + Math.random() * 10).toFixed(1); // mock confidence %
      const prediction = m.price + (Math.random() * 2 - 1);
      const recommendation =
        prediction > m.price ? "Sell" : prediction > m.price - 1 ? "Hold" : "Wait";
      const bestSellDay = prediction > m.price ? "Tomorrow" : "2–3 Days";

      return {
        ...m,
        netProfit,
        riskLevel,
        confidence,
        predictedPrice: prediction.toFixed(1),
        recommendation,
        bestSellDay,
      };
    });
  }, []);

  const bestMarket = marketsWithAnalytics.reduce((a, b) =>
    parseFloat(a.netProfit) > parseFloat(b.netProfit) ? a : b
  );

  const projectedTrend = predictFutureTrend(trendData);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-10">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          🤖 AI Market Intelligence Dashboard
        </h1>
        <p className="text-gray-400 mt-2">
          Powered by ML-based prediction models for real-time price forecasting and insights.
        </p>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
        <div className="bg-gray-800/70 backdrop-blur-lg p-6 rounded-2xl border border-cyan-500/30 shadow-lg">
          <ChartBarIcon className="w-8 h-8 text-cyan-400 mb-2" />
          <h3 className="text-lg font-semibold text-gray-100">Top Market</h3>
          <p className="text-2xl font-bold text-cyan-300">{bestMarket.market}</p>
          <p className="text-sm text-gray-400">
            ₹{bestMarket.price}/kg | Net ₹{bestMarket.netProfit}
          </p>
        </div>

        <div className="bg-gray-800/70 backdrop-blur-lg p-6 rounded-2xl border border-green-500/30 shadow-lg">
          <ArrowTrendingUpIcon className="w-8 h-8 text-green-400 mb-2" />
          <h3 className="text-lg font-semibold text-gray-100">AI Forecast Price</h3>
          <p className="text-2xl font-bold text-green-300">
            ₹{bestMarket.predictedPrice}/kg
          </p>
          <p className="text-sm text-gray-400">Prediction Confidence: {bestMarket.confidence}%</p>
        </div>

        <div className="bg-gray-800/70 backdrop-blur-lg p-6 rounded-2xl border border-yellow-500/30 shadow-lg">
          <ClockIcon className="w-8 h-8 text-yellow-400 mb-2" />
          <h3 className="text-lg font-semibold text-gray-100">Best Selling Time</h3>
          <p className="text-2xl font-bold text-yellow-300">{bestMarket.bestSellDay}</p>
          <p className="text-sm text-gray-400">AI-Optimized Timing Window</p>
        </div>
      </div>

      {/* AI Insight Summary */}
      <div className="max-w-6xl mx-auto bg-gray-800/60 rounded-2xl p-6 mb-10 border border-purple-500/30 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <SparklesIcon className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-semibold text-purple-300">AI Insights Summary</h2>
        </div>
        <p className="text-gray-300 leading-relaxed">
          The AI model predicts <span className="text-cyan-400">{bestMarket.market}</span> to have
          the highest net yield potential based on transport cost and market proximity. Confidence
          levels remain above <span className="text-green-400">{bestMarket.confidence}%</span>, suggesting
          strong consistency in short-term trends. Market volatility remains{" "}
          <span
            className={`${
              bestMarket.riskLevel === "High"
                ? "text-red-400"
                : bestMarket.riskLevel === "Moderate"
                ? "text-yellow-400"
                : "text-green-400"
            }`}
          >
            {bestMarket.riskLevel}
          </span>
          , indicating a {bestMarket.riskLevel === "High" ? "cautious" : "favorable"} trading window.
        </p>
      </div>

      {/* Analytics Table */}
      <div className="max-w-6xl mx-auto bg-gray-800/70 backdrop-blur-lg rounded-2xl border border-gray-700 p-6 mb-10 shadow-lg">
        <h2 className="text-2xl font-semibold mb-4 text-cyan-300">
          📊 Market Analytics Overview
        </h2>
        <table className="w-full text-sm text-gray-200 border-collapse">
          <thead>
            <tr className="bg-gray-700 text-gray-300">
              <th className="p-3">Market</th>
              <th className="p-3">Price (₹/kg)</th>
              <th className="p-3">Predicted</th>
              <th className="p-3">Net Profit</th>
              <th className="p-3">Risk</th>
              <th className="p-3">Confidence</th>
              <th className="p-3">Best Sell</th>
              <th className="p-3">Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {marketsWithAnalytics.map((m) => (
              <tr key={m.market} className="border-t border-gray-700 hover:bg-gray-700/40">
                <td className="p-3 font-medium text-white">{m.market}</td>
                <td className="p-3">₹{m.price}</td>
                <td className="p-3 text-cyan-400">₹{m.predictedPrice}</td>
                <td className="p-3 font-semibold text-green-400">₹{m.netProfit}</td>
                <td
                  className={`p-3 ${
                    m.riskLevel === "High"
                      ? "text-red-400"
                      : m.riskLevel === "Moderate"
                      ? "text-yellow-400"
                      : "text-green-400"
                  }`}
                >
                  {m.riskLevel}
                </td>
                <td className="p-3 text-purple-300">{m.confidence}%</td>
                <td className="p-3 text-yellow-300">{m.bestSellDay}</td>
                <td
                  className={`p-3 font-bold ${
                    m.recommendation === "Sell"
                      ? "text-green-400"
                      : m.recommendation === "Hold"
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {m.recommendation}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Bar Chart */}
        <div className="bg-gray-800/70 rounded-2xl border border-cyan-500/30 p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-3 text-cyan-300 flex items-center gap-2">
            <SignalIcon className="w-5 h-5" /> Market Price vs Profit
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={marketsWithAnalytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#555" />
              <XAxis dataKey="market" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Legend />
              <Bar dataKey="price" fill="#22d3ee" name="Price ₹/kg" />
              <Bar dataKey="netProfit" fill="#34d399" name="Net Profit ₹/kg" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-gray-800/70 rounded-2xl border border-purple-500/30 p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-3 text-purple-300 flex items-center gap-2">
            <ArrowPathIcon className="w-5 h-5" /> Price Trend & AI Forecast
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={projectedTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#555" />
              <XAxis dataKey="date" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Nashik" stroke="#06b6d4" />
              <Line type="monotone" dataKey="Pune" stroke="#10b981" />
              <Line type="monotone" dataKey="Ahmednagar" stroke="#a855f7" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm mt-10">
        <p>
          ⚙️ Powered by ML-driven analytics engine — integrating IoT sensor data and market feeds.
        </p>
      </footer>
    </div>
  );
}
