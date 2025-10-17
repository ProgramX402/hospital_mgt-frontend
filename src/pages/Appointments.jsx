import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

const Appointments = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [newAppointment, setNewAppointment] = useState({
    patient: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
    status: "Pending",
  });

  // ✅ Fetch Appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/appointments");
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  // ✅ Status colors
  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
      case "Pending":
        return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      case "Ongoing":
        return "text-blue-400 bg-blue-400/10 border-blue-400/20";
      case "Cancelled":
        return "text-red-400 bg-red-400/10 border-red-400/20";
      default:
        return "text-gray-400 bg-gray-400/10 border-gray-400/20";
    }
  };

  // ✅ Handle Add Appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🧩 Validation: ensure date is today or later
    const today = new Date();
    const selectedDate = new Date(newAppointment.date);

    if (selectedDate < today.setHours(0, 0, 0, 0)) {
      setErrorMessage("Please select a valid date (today or future).");
      return;
    }

    setErrorMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/appointments",
        newAppointment
      );
      setAppointments((prev) => [res.data, ...prev]);
      setNewAppointment({
        patient: "",
        doctor: "",
        department: "",
        date: "",
        time: "",
        status: "Pending",
      });
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error adding appointment:", err);
    }
  };

  // ✅ Compute today's date in YYYY-MM-DD format for input min
  const todayDate = new Date().toISOString().split("T")[0];

  return (
    <div className="flex bg-slate-950 text-white min-h-screen overflow-hidden">
      <Sidebar />

      <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-4 sm:p-6 md:p-10 md:ml-64 transition-all duration-300">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold mb-1 sm:mb-2">
            Appointments
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Manage and track all hospital appointments
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold">
              All Appointments
            </h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition w-full sm:w-auto"
            >
              + New Appointment
            </button>
          </div>

          {loading ? (
            <p className="text-gray-400 text-center py-6">
              Loading appointments...
            </p>
          ) : appointments.length === 0 ? (
            <p className="text-gray-400 text-center py-6">
              No appointments found.
            </p>
          ) : (
            <>
              {/* 🖥️ Table */}
              <div className="overflow-x-auto rounded-lg hidden sm:block">
                <table className="min-w-full text-sm text-left text-gray-300">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400 uppercase text-xs">
                      <th className="py-3 px-4">Patient</th>
                      <th className="py-3 px-4">Doctor</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Time</th>
                      <th className="py-3 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt) => (
                      <tr
                        key={appt._id || appt.id}
                        className="border-b border-white/5 hover:bg-white/5 transition"
                      >
                        <td className="py-3 px-4 font-medium text-white">
                          {appt.patient}
                        </td>
                        <td className="py-3 px-4">{appt.doctor}</td>
                        <td className="py-3 px-4">{appt.department}</td>
                        <td className="py-3 px-4">{appt.date}</td>
                        <td className="py-3 px-4">{appt.time}</td>
                        <td className="py-3 px-4 text-right">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                              appt.status
                            )}`}
                          >
                            {appt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 📱 Mobile */}
              <div className="sm:hidden mt-6 space-y-3">
                {appointments.map((appt) => (
                  <div
                    key={appt._id || appt.id}
                    className="border border-white/10 bg-white/5 rounded-xl p-4 flex flex-col gap-2"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-white">
                        {appt.patient}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                          appt.status
                        )}`}
                      >
                        {appt.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{appt.doctor}</p>
                    <p className="text-xs text-gray-500">
                      {appt.department} • {appt.time}
                    </p>
                    <p className="text-xs text-gray-500">{appt.date}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fadeIn">
            <h3 className="text-xl font-semibold mb-4 text-center">
              Add New Appointment
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Patient Name"
                value={newAppointment.patient}
                onChange={(e) =>
                  setNewAppointment({
                    ...newAppointment,
                    patient: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <input
                type="text"
                placeholder="Doctor Name"
                value={newAppointment.doctor}
                onChange={(e) =>
                  setNewAppointment({
                    ...newAppointment,
                    doctor: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <input
                type="text"
                placeholder="Department"
                value={newAppointment.department}
                onChange={(e) =>
                  setNewAppointment({
                    ...newAppointment,
                    department: e.target.value,
                  })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />

              {/* Date and Time */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="date"
                  min={todayDate}
                  value={newAppointment.date}
                  onChange={(e) =>
                    setNewAppointment({
                      ...newAppointment,
                      date: e.target.value,
                    })
                  }
                  required
                  className="flex-1 bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
                <input
                  type="time"
                  value={newAppointment.time}
                  onChange={(e) =>
                    setNewAppointment({
                      ...newAppointment,
                      time: e.target.value,
                    })
                  }
                  required
                  className="flex-1 bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              {errorMessage && (
                <p className="text-red-400 text-sm text-center">
                  {errorMessage}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
