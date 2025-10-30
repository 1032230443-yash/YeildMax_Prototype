import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaChartLine,
  FaSeedling,
  FaMicrochip,
  FaCloudSun,
  FaMapMarkerAlt,
  FaWeightHanging,
} from "react-icons/fa";

export default function Introduction() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    location: "",
    yield: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("📨 Form Submitted:", form);
    setForm({ name: "", email: "", location: "", yield: "", message: "" });
  };

  const locations = [
    "Nashik",
    "Pune",
    "Nagpur",
    "Aurangabad",
    "Kolhapur",
    "Solapur",
    "Sangli",
    "Ahmednagar",
    "Amravati",
    "Jalgaon",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white flex flex-col items-center justify-center p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          YieldMax IoT System
        </h1>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Unlock the future of intelligent storage. Our AI-powered IoT sensors analyze humidity,
          temperature, and moisture in real-time — ensuring perfect conditions and{" "}
          <b>up to 40% more profit</b> per yield.
        </p>
      </motion.div>

      {/* Icons Section */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 max-w-5xl">
        {[
          {
            icon: <FaChartLine className="text-4xl text-cyan-400" />,
            title: "Data Analytics Engine",
            desc: "Predict market trends & storage decay using AI-driven analytics.",
          },
          {
            icon: <FaSeedling className="text-4xl text-green-400" />,
            title: "Smart Environment",
            desc: "Maintain perfect conditions automatically for crops & produce.",
          },
          {
            icon: <FaMicrochip className="text-4xl text-yellow-400" />,
            title: "IoT-Enabled Sensors",
            desc: "Advanced sensor mesh monitors every metric in real-time.",
          },
          {
            icon: <FaCloudSun className="text-4xl text-pink-400" />,
            title: "Profit Forecast",
            desc: "AI predicts the best time to sell for maximum profit.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-md shadow-lg border border-white/10 text-center"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-sm text-gray-300">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full text-center"
      >
        <h2 className="text-3xl font-bold mb-4 text-cyan-300">
          Want to revolutionize your storage business?
        </h2>
        <p className="text-gray-400 mb-8">
          Join our early adopters' program and receive exclusive access to YieldMax IoT.
          Let’s grow smarter — together.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/10 max-w-lg mx-auto text-left"
          >
            {/* Name */}
            <div className="mb-4">
              <label className="text-sm text-gray-300 block mb-1">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="text-sm text-gray-300 block mb-1">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            {/* Location */}
            <div className="mb-4">
              <label className="text-sm text-gray-300 block mb-1 flex items-center gap-2">
                <FaMapMarkerAlt /> Location (Maharashtra)
              </label>
              <select
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:ring-2 focus:ring-cyan-400"
              >
                <option value="">Select your region</option>
                {locations.map((loc, i) => (
                  <option key={i} value={loc} className="bg-gray-800">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Yield */}
            <div className="mb-4">
              <label className="text-sm text-gray-300 block mb-1 flex items-center gap-2">
                <FaWeightHanging /> Expected Yield (in tons)
              </label>
              <input
                type="number"
                name="yield"
                placeholder="Enter your average yield"
                value={form.yield}
                onChange={handleChange}
                min="1"
                required
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            {/* Message */}
            <div className="mb-4">
              <label className="text-sm text-gray-300 block mb-1">Message or Interest (optional)</label>
              <textarea
                name="message"
                placeholder="Tell us about your business or interest"
                value={form.message}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:ring-2 focus:ring-cyan-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition"
            >
              Request Early Access 🚀
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-green-500/20 border border-green-400/40 p-6 rounded-2xl text-green-300 font-semibold"
          >
            ✅ Thank you for your interest! We’ll contact you soon.
          </motion.div>
        )}
      </motion.div>

      {/* Footer */}
      <footer className="mt-20 text-sm text-gray-500">
        © {new Date().getFullYear()} SmartStorage Technologies. All rights reserved.
      </footer>
    </div>
  );
}
