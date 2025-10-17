import React from "react";
import Sidebar from "../components/Sidebar";
import { Users, Stethoscope, CalendarCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Doctors",
      value: 128,
      icon: <Stethoscope size={28} className="text-cyan-400" />,
      gradient: "from-cyan-600/40 to-cyan-400/10",
    },
    {
      title: "Appointments",
      value: 342,
      icon: <CalendarCheck size={28} className="text-blue-400" />,
      gradient: "from-blue-600/40 to-blue-400/10",
    },
    {
      title: "Total Patients",
      value: 865,
      icon: <Users size={28} className="text-emerald-400" />,
      gradient: "from-emerald-600/40 to-emerald-400/10",
    },
  ];

  const appointments = [
    { id: 1, patient: "John Doe", doctor: "Dr. Smith", time: "10:00 AM" },
    { id: 2, patient: "Jane Roe", doctor: "Dr. Adams", time: "11:30 AM" },
    { id: 3, patient: "Michael Lee", doctor: "Dr. Carter", time: "1:15 PM" },
    { id: 4, patient: "Sarah Johnson", doctor: "Dr. Brown", time: "3:00 PM" },
  ];

  return (
    <div className="flex bg-slate-950 text-white min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6 md:p-10 overflow-x-hidden 
      md:ml-64 transition-all duration-300">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
          <p className="text-gray-400 text-sm">
            Overview of hospital performance and staff statistics
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${stat.gradient} p-6 flex items-center justify-between shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                {stat.icon}
              </div>

              <div className="text-right">
                <h3 className="text-gray-400 text-sm font-medium">
                  {stat.title}
                </h3>
                <p className="text-3xl font-bold text-white mt-1">
                  {stat.value}
                </p>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-10 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Appointments Today */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Appointments Today</h2>

            {/* See All Link */}
            <Link to={'/appointments'}>
            <button className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition">
              See All <ArrowRight size={16} />
            </button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-gray-300 text-sm border-collapse">
              <thead>
                <tr className="text-gray-400 border-b border-white/10">
                  <th className="py-3 px-4">Patient</th>
                  <th className="py-3 px-4">Doctor</th>
                  <th className="py-3 px-4">Time</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt) => (
                  <tr
                    key={appt.id}
                    className="hover:bg-white/5 transition-colors border-b border-white/5"
                  >
                    <td className="py-3 px-4">{appt.patient}</td>
                    <td className="py-3 px-4">{appt.doctor}</td>
                    <td className="py-3 px-4">{appt.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
