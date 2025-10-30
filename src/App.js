import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import Resources from "./pages/Resources";
import Settings from "./pages/Setting";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 text-gray-800">
        {/* Sidebar */}
        <aside className="md:w-64 w-full md:h-screen border-r border-gray-200 bg-white shadow-sm">
          <Sidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 transition-all duration-300 ease-in-out">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>

      {/* Footer */}
      <footer className="hidden md:block text-center text-gray-400 text-sm py-3 border-t border-gray-200 bg-white">
        © {new Date().getFullYear()} <span className="font-semibold text-gray-600">YieldMax</span>. All rights reserved.
      </footer>
    </Router>
  );
}
