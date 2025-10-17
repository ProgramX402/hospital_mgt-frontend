import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const Settings = () => {
  const [settings, setSettings] = useState({
    fullName: "Dr. Sarah Johnson",
    email: "sarah.johnson@hospital.com",
    phone: "+234 801 234 5678",
    password: "",
    theme: "dark",
    notifications: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div className="flex bg-slate-950 text-white min-h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-4 sm:p-6 md:p-10 md:ml-64 transition-all duration-300">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold mb-1 sm:mb-2">
            Settings
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Manage your profile, account, and system preferences
          </p>
        </div>

        {/* Settings Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Profile Settings */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold mb-4 border-b border-white/10 pb-2">
              Profile Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={settings.fullName}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={settings.email}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={settings.phone}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold mb-4 border-b border-white/10 pb-2">
              Account Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={settings.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-400">Notifications</label>
                <input
                  type="checkbox"
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                  className="w-5 h-5 accent-cyan-600"
                />
              </div>
            </div>
          </div>

          {/* System Preferences */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4 border-b border-white/10 pb-2">
              System Preferences
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  Theme
                </label>
                <select
                  name="theme"
                  value={settings.theme}
                  onChange={handleChange}
                  className="bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none w-full sm:w-60"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System Default</option>
                </select>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition w-full sm:w-auto"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
