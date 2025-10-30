import React, { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { FaFan, FaWater, FaTemperatureHigh } from "react-icons/fa";
import { GiWaterDrop } from "react-icons/gi";
import { BsCloudHaze2, BsCpuFill } from "react-icons/bs";
import { MdInsights } from "react-icons/md";

export default function IoTControlCenter() {
  const [sensorData, setSensorData] = useState([
    { time: "10:00", temperature: 27, humidity: 62, moisture: 15 },
    { time: "11:00", temperature: 28, humidity: 64, moisture: 16 },
    { time: "12:00", temperature: 29, humidity: 67, moisture: 18 },
    { time: "13:00", temperature: 30, humidity: 70, moisture: 20 },
    { time: "14:00", temperature: 32, humidity: 74, moisture: 22 },
  ]);

  const [isSimulating, setIsSimulating] = useState(true);
  const [thresholds, setThresholds] = useState({
    temperature: 32,
    humidity: 75,
    moisture: 22,
  });
  const [manualControl, setManualControl] = useState({
    fan: false,
    ventilation: false,
    drainage: false,
    sprinkler: false,
  });

  // 📡 Simulate sensor updates
  useEffect(() => {
    if (!isSimulating) return;
    const interval = setInterval(() => {
      setSensorData((prev) => {
        const last = prev[prev.length - 1];
        const newTime = `${(parseInt(last.time.split(":")[0]) + 1)
          .toString()
          .padStart(2, "0")}:00`;

        const newEntry = {
          time: newTime,
          temperature: Math.min(Math.max(last.temperature + (Math.random() * 2 - 1), 25), 36),
          humidity: Math.min(Math.max(last.humidity + (Math.random() * 2 - 1), 50), 85),
          moisture: Math.min(Math.max(last.moisture + (Math.random() * 2 - 1), 10), 30),
        };
        return [...prev.slice(-4), newEntry];
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [isSimulating]);

  const latest = sensorData[sensorData.length - 1];

  // 📊 Analytics
  const avgTemp = useMemo(
    () => (sensorData.reduce((sum, d) => sum + d.temperature, 0) / sensorData.length).toFixed(1),
    [sensorData]
  );
  const forecastTemp = (latest.temperature + (latest.temperature - sensorData[sensorData.length - 2].temperature) * 2).toFixed(1);
  const efficiency = useMemo(() => {
    const t = 100 - Math.abs(30 - latest.temperature) * 3;
    const h = 100 - Math.abs(65 - latest.humidity) * 2;
    const m = 100 - Math.abs(20 - latest.moisture) * 4;
    return Math.max(0, ((t + h + m) / 3).toFixed(0));
  }, [latest]);

  // ⚙️ Actuator logic
  const actuators = [
    {
      key: "fan",
      name: "Cooling Fan System",
      icon: <FaFan className="text-cyan-400" />,
      active:
        manualControl.fan ||
        (!manualControl.fan && latest.temperature > thresholds.temperature),
      condition: `Temperature: ${latest.temperature}°C`,
    },
    {
      key: "ventilation",
      name: "Ventilation Unit",
      icon: <BsCloudHaze2 className="text-indigo-400" />,
      active:
        manualControl.ventilation ||
        (!manualControl.ventilation && latest.humidity > thresholds.humidity),
      condition: `Humidity: ${latest.humidity}%`,
    },
    {
      key: "drainage",
      name: "Drainage System",
      icon: <GiWaterDrop className="text-green-400" />,
      active:
        manualControl.drainage ||
        (!manualControl.drainage && latest.moisture > thresholds.moisture),
      condition: `Moisture: ${latest.moisture}%`,
    },
    {
      key: "sprinkler",
      name: "Sprinkler System",
      icon: <FaWater className="text-blue-400" />,
      active:
        manualControl.sprinkler ||
        (!manualControl.sprinkler &&
          latest.temperature > 34 &&
          latest.humidity < 55),
      condition: `Temp: ${latest.temperature}°C, Humidity: ${latest.humidity}%`,
    },
  ];

  const getInsight = () => {
    if (manualControl.fan || manualControl.ventilation || manualControl.drainage || manualControl.sprinkler)
      return "🛠 Manual override enabled — system following operator commands.";
    if (latest.temperature > thresholds.temperature)
      return "⚠️ Temperature high — Cooling fan activated.";
    if (latest.humidity > thresholds.humidity)
      return "⚠️ Humidity rising — Ventilation engaged.";
    if (latest.moisture > thresholds.moisture)
      return "⚠️ Moisture levels critical — Drainage running.";
    if (efficiency < 70)
      return "⚠️ Storage efficiency low — Check systems for calibration.";
    return "✅ All systems stable — Energy optimization active.";
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto space-y-10"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <div>
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              🌐 IoT Control & Analytics Center
            </h1>
            <p className="text-gray-400 mt-2 text-lg">
              Smart control • AI predictions • Real-time sensors
            </p>
          </div>
          <div className="mt-4 sm:mt-0 bg-gray-800/60 px-5 py-2 rounded-xl text-sm shadow">
            Simulation:{" "}
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`ml-2 px-3 py-1 rounded-md font-semibold ${
                isSimulating
                  ? "bg-green-600/80 hover:bg-green-700"
                  : "bg-red-600/80 hover:bg-red-700"
              }`}
            >
              {isSimulating ? "Running" : "Paused"}
            </button>
          </div>
        </div>

        {/* Analytics Summary */}
        <div className="grid sm:grid-cols-4 gap-6">
          {[
            { title: "Avg Temperature", value: `${avgTemp}°C`, color: "text-orange-400" },
            { title: "Forecast (Next Hour)", value: `${forecastTemp}°C`, color: "text-cyan-400" },
            { title: "Humidity", value: `${Math.round(latest.humidity)}%`, color: "text-blue-400" },
            { title: "Efficiency", value: `${efficiency}%`, color: "text-green-400" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-5 rounded-2xl bg-gray-800/70 shadow-md border border-gray-700"
            >
              <h2 className="text-gray-400 text-sm mb-1">{stat.title}</h2>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Threshold Controls */}
        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-cyan-300 mb-4">🧩 Threshold Controls</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {Object.entries(thresholds).map(([key, val]) => (
              <div key={key}>
                <label className="block text-gray-400 mb-1 capitalize">{key} Threshold</label>
                <input
                  type="range"
                  min="20"
                  max="90"
                  value={val}
                  onChange={(e) => setThresholds({ ...thresholds, [key]: Number(e.target.value) })}
                  className="w-full"
                />
                <p className="text-sm text-cyan-400">{val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-cyan-300 mb-4 flex items-center gap-2">
            <MdInsights /> Environmental Trends
          </h2>
          <ResponsiveContainer width="100%" height={340}>
            <LineChart data={sensorData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(31,41,55,0.9)",
                  borderRadius: "10px",
                  border: "1px solid #374151",
                }}
                labelStyle={{ color: "#93c5fd" }}
              />
              <Line type="monotone" dataKey="temperature" stroke="#f97316" strokeWidth={2.5} />
              <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2.5} />
              <Line type="monotone" dataKey="moisture" stroke="#10b981" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Actuator Control */}
        <div>
          <h2 className="text-2xl font-semibold text-cyan-300 mb-6">⚡ System Actuators</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {actuators.map((a) => (
              <motion.div
                key={a.key}
                whileHover={{ scale: 1.03 }}
                className={`p-6 rounded-2xl border shadow-md transition-all duration-300 ${
                  a.active
                    ? "bg-gradient-to-r from-emerald-900/60 to-green-700/40 border-green-400"
                    : "bg-gray-800/60 border-gray-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{a.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold">{a.name}</h3>
                      <p className="text-sm text-gray-400">{a.condition}</p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setManualControl({
                        ...manualControl,
                        [a.key]: !manualControl[a.key],
                      })
                    }
                    className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                      manualControl[a.key]
                        ? "bg-red-600/70 hover:bg-red-700"
                        : "bg-green-600/70 hover:bg-green-700"
                    }`}
                  >
                    {manualControl[a.key] ? "Manual Off" : "Manual On"}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-gray-900/70 border border-gray-700 rounded-2xl p-6 mt-10 shadow-inner">
          <h2 className="text-xl font-semibold text-cyan-300 mb-3 flex items-center gap-2">
            <BsCpuFill /> System Intelligence Feed
          </h2>
          <p className="text-gray-300 text-sm">{getInsight()}</p>
        </div>
      </motion.div>
    </div>
  );
}
