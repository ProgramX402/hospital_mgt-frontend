import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Bell, CheckCircle, AlertTriangle, Calendar, XCircle } from "lucide-react";

const Notifications = () => {
  const [notifications] = useState([
    {
      id: 1,
      type: "Appointment",
      title: "Upcoming Appointment",
      message: "You have an appointment with Dr. Sarah Johnson at 10:30 AM.",
      date: "2025-10-14",
      icon: <Calendar size={18} />,
      read: false,
    },
    {
      id: 2,
      type: "System",
      title: "System Update",
      message: "New version of the hospital dashboard is available.",
      date: "2025-10-13",
      icon: <AlertTriangle size={18} />,
      read: true,
    },
    {
      id: 3,
      type: "Doctor",
      title: "New Doctor Added",
      message: "Dr. Emily Carter has joined the Dermatology department.",
      date: "2025-10-13",
      icon: <CheckCircle size={18} />,
      read: false,
    },
    {
      id: 4,
      type: "Patient",
      title: "Patient Discharge",
      message: "Patient John Doe has been successfully discharged.",
      date: "2025-10-12",
      icon: <XCircle size={18} />,
      read: true,
    },
  ]);

  return (
    <div className="flex bg-slate-950 text-white min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6 md:p-10 md:ml-64 transition-all duration-300">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold mb-2 flex items-center gap-2">
            <Bell className="text-cyan-400" /> Notifications
          </h1>
          <p className="text-gray-400 text-sm">
            View recent alerts and updates across the hospital system
          </p>
        </div>

        {/* Notifications List */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl divide-y divide-white/10">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 hover:bg-white/5 transition ${
                notif.read ? "opacity-70" : "opacity-100"
              }`}
            >
              <div className="flex items-start md:items-center gap-4">
                <div
                  className={`p-3 rounded-full ${
                    notif.type === "Appointment"
                      ? "bg-blue-500/10 text-blue-400"
                      : notif.type === "System"
                      ? "bg-yellow-500/10 text-yellow-400"
                      : notif.type === "Doctor"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {notif.icon}
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{notif.title}</h2>
                  <p className="text-gray-400 text-sm mt-1">{notif.message}</p>
                </div>
              </div>
              <div className="text-gray-400 text-sm flex-shrink-0">
                {notif.date}
              </div>
            </div>
          ))}
        </div>

        {/* Mark all as read */}
        <div className="mt-6 flex justify-center">
          <button className="px-5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition">
            Mark All as Read
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
