import React from "react";
import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  ClipboardDocumentListIcon,
  ChartBarSquareIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import {
  HomeIcon as HomeIconSolid,
  ClipboardDocumentListIcon as ClipboardDocumentListIconSolid,
  ChartBarSquareIcon as ChartBarSquareIconSolid,
  Cog6ToothIcon as Cog6ToothIconSolid,
} from "@heroicons/react/24/solid";

export default function Sidebar() {
  const navItems = [
    {
      name: "Introduction",
      path: "/",
      icon: HomeIcon,
      iconActive: HomeIconSolid,
    },
    {
      name: "IoT Control and Analytics Center",
      path: "/notes",
      icon: ClipboardDocumentListIcon,
      iconActive: ClipboardDocumentListIconSolid,
    },
    {
      name: "Market AI Market Intelligence Dashboard",
      path: "/resources",
      icon: ChartBarSquareIcon,
      iconActive: ChartBarSquareIconSolid,
    },
  ];

  return (
    <nav className="w-60 bg-white/90 backdrop-blur-lg border-r border-gray-100 rounded-2xl shadow-lg flex flex-col justify-between h-screen p-6">
      {/* Logo / App Name */}
      <div>
        <div className="flex items-center gap-2 mb-10">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
            Y
          </div>
          <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">
            Yield<span className="text-indigo-600">Max</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="space-y-2">
          {navItems.map(({ name, path, icon: Icon, iconActive: IconActive }) => (
            <li key={name}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700 shadow-sm"
                      : "text-gray-600 hover:bg-gray-50 hover:text-indigo-600"
                  }`
                }
              >
                {({ isActive }) =>
                  isActive ? (
                    <IconActive className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )
                }
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer / Settings */}
      <div>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              isActive
                ? "bg-gray-100 text-gray-800"
                : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
            }`
          }
        >
          {({ isActive }) =>
            isActive ? (
              <Cog6ToothIconSolid className="w-5 h-5" />
            ) : (
              <Cog6ToothIcon className="w-5 h-5" />
            )
          }
          Settings
        </NavLink>

        <p className="text-xs text-gray-400 text-center mt-6">
          © 2025 YieldMax
        </p>
      </div>
    </nav>
  );
}
