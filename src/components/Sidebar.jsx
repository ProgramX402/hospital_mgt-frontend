import React, { useState } from "react";
import {
  LayoutDashboard,
  Calendar,
  Stethoscope,
  User,
  Settings,
  Bell,
  UserCircle,
  Menu,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom"; // ✅ Import React Router tools

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // ✅ Detect current route

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Appointments", path: "/appointments", icon: <Calendar size={20} /> },
    { name: "Doctors", path: "/doctors", icon: <Stethoscope size={20} /> },
    { name: "Patients", path: "/patients", icon: <User size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
    // { name: "Notifications", path: "/notifications", icon: <Bell size={20} /> },
    // { name: "Profile", path: "/profile", icon: <UserCircle size={20} /> },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-cyan-500 text-white p-2 rounded-lg shadow-md hover:bg-cyan-400 transition"
      >
        <Menu size={22} />
      </button>

      {/* Overlay (mobile only) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-sky-900 to-blue-950 p-5 pt-8 shadow-2xl border-r border-white/10 z-50 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:w-64`}
      >
        {/* Close Button (Mobile) */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-5 text-white md:hidden"
        >
          <X size={22} />
        </button>

        {/* Logo Section */}
        <div className="flex items-center gap-3 mb-10">
          <svg
            className="w-8 h-8 text-cyan-400"
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <title>MediCare Logo</title>
            <g fill="none" fillRule="evenodd">
              <path
                d="M32 4c6 4 18 6 22 10v26c0 6-6 10-16 12-2 0-6 0-8 0-10-2-16-6-16-12V14C14 10 26 8 32 4z"
                fill="currentColor"
                opacity="0.15"
              />
              <path
                d="M16 22h32v22c0 4-4 7-12 8-2 0-4 0-8 0-8-1-12-4-12-8V22z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="29" y="26" width="6" height="12" rx="1" fill="currentColor" />
              <rect x="25" y="30" width="14" height="6" rx="1" fill="currentColor" />
              <circle cx="32" cy="10" r="2.5" fill="currentColor" opacity="0.9" />
            </g>
          </svg>
          <h1 className="text-white font-semibold text-xl">MediCare</h1>
        </div>

        {/* Menu Items */}
        <ul className="pb-10">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name} onClick={() => setIsOpen(false)}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-4 text-gray-300 text-sm font-medium cursor-pointer p-2 rounded-lg mb-2 transition-all duration-150 ${
                    isActive
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
