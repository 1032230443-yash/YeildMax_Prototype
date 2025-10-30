import React, { useState } from "react";
import { MapPin, Bell, Database, Save, Cpu } from "lucide-react";
import logo from "../logo.svg";

export default function Settings() {
  const [settings, setSettings] = useState({
    facilityName: "Main Control Unit",
    location: "",
    temperatureLimit: 30,
    humidityLimit: 60,
    gasLevelLimit: 40,
    refreshRate: 10,
    notifications: true,
    enablePrediction: true,
    autoSellRecommendation: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("✅ Settings saved successfully!");
    console.log("Saved Settings:", settings);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex flex-col items-center p-8 text-white">
      {/* Header Section */}
      <header className="flex flex-col items-center mb-8">
        <img
          src={logo}
          alt="System Logo"
          className="h-20 animate-spin-slow drop-shadow-lg"
        />
        <h1 className="text-3xl font-bold mt-4 text-cyan-400">
          ⚙️ System Configuration
        </h1>
        <p className="text-gray-400 mt-2">
          Manage your IoT facility parameters and analytics preferences.
        </p>
      </header>

      {/* Settings Panel */}
      <div className="w-full max-w-3xl bg-gray-800/60 backdrop-blur-md rounded-2xl shadow-2xl p-8 space-y-6">
        {/* Facility Info */}
        <section>
          <h2 className="text-xl font-semibold flex items-center gap-2 text-cyan-300 mb-2">
            <MapPin className="w-5 h-5" /> Facility Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="facilityName"
              value={settings.facilityName}
              onChange={handleChange}
              placeholder="Facility Name"
              className="bg-gray-700 p-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <input
              type="text"
              name="location"
              value={settings.location}
              onChange={handleChange}
              placeholder="Enter Location (City / Coordinates)"
              className="bg-gray-700 p-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </section>

        {/* Environmental Limits */}
        <section>
          <h2 className="text-xl font-semibold flex items-center gap-2 text-cyan-300 mb-2">
            <Database className="w-5 h-5" /> Sensor Configuration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: "🌡️ Temperature Limit (°C)", name: "temperatureLimit" },
              { label: "💧 Humidity Limit (%)", name: "humidityLimit" },
              { label: "🧪 Gas Level Limit (ppm)", name: "gasLevelLimit" },
              { label: "⏱️ Data Refresh Rate (seconds)", name: "refreshRate" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-gray-300 mb-1">{field.label}</label>
                <input
                  type="number"
                  name={field.name}
                  value={settings[field.name]}
                  onChange={handleChange}
                  className="bg-gray-700 w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Smart Features */}
        <section>
          <h2 className="text-xl font-semibold flex items-center gap-2 text-cyan-300 mb-2">
            <Cpu className="w-5 h-5" /> Smart Analytics Features
          </h2>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="enablePrediction"
                checked={settings.enablePrediction}
                onChange={handleChange}
                className="w-5 h-5 accent-cyan-400"
              />
              <span>Enable Future Data Prediction (AI-assisted analytics)</span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="autoSellRecommendation"
                checked={settings.autoSellRecommendation}
                onChange={handleChange}
                className="w-5 h-5 accent-cyan-400"
              />
              <span>Enable Smart “Best Time to Sell” Suggestions</span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="notifications"
                checked={settings.notifications}
                onChange={handleChange}
                className="w-5 h-5 accent-cyan-400"
              />
              <span>
                <Bell className="w-5 h-5 inline mr-2" />
                Enable Alerts and Notifications
              </span>
            </label>
          </div>
        </section>

        {/* Save Button */}
        <div className="flex justify-center pt-4">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 px-6 rounded-xl transition-all duration-300"
          >
            <Save className="w-5 h-5" />
            Save Settings
          </button>
        </div>
      </div>

      <p className="text-gray-500 mt-6 text-sm">
        System Version: <span className="text-cyan-400">v2.3.1 (Analytics Beta)</span>
      </p>
    </div>
  );
}
