import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

const Appointments = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [newAppointment, setNewAppointment] = useState({
    patient: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
    purpose: "",
  });

  const API_BASE = "https://hospital-mgt-backend-2-zn09.onrender.com/api/appointments";
  const todayDate = new Date().toISOString().split("T")[0];

  // Fetch all appointments
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_BASE);
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Status colors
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

  // Add appointment
  const handleSubmit = async (e) => {
    e.preventDefault();
    const today = new Date();
    const selectedDate = new Date(newAppointment.date);
    if (selectedDate < today.setHours(0, 0, 0, 0)) {
      setErrorMessage("Please select a valid date (today or future).");
      return;
    }
    setErrorMessage("");

    try {
      await axios.post(API_BASE, newAppointment);
      setNewAppointment({
        patient: "",
        doctor: "",
        department: "",
        date: "",
        time: "",
        purpose: "",
      });
      setIsModalOpen(false);
      fetchAppointments();
    } catch (err) {
      console.error("Error adding appointment:", err);
      setErrorMessage("Failed to add appointment. Try again.");
    }
  };

  return (
    <div className="flex bg-slate-950 text-white min-h-screen overflow-hidden">
      <Sidebar />

      <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6 md:p-10 md:ml-64 transition-all duration-300">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-semibold mb-1">Appointments</h1>
          <p className="text-gray-400 text-sm">
            Manage and track all hospital appointments
          </p>
        </div>

        {/* Add button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition"
          >
            + New Appointment
          </button>
        </div>

        {/* Table */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl">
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
              <div className="overflow-x-auto rounded-lg hidden sm:block">
                <table className="min-w-full text-sm text-left text-gray-300">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400 uppercase text-xs">
                      <th className="py-3 px-4">Patient</th>
                      <th className="py-3 px-4">Doctor</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Time</th>
                      <th className="py-3 px-4 text-right">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt) => (
                      <tr
                        key={appt._id}
                        onClick={() => setSelectedAppointment(appt)}
                        className="cursor-pointer border-b border-white/5 hover:bg-white/5 transition"
                      >
                        <td className="py-3 px-4 font-medium text-white">
                          {appt.patient}
                        </td>
                        <td className="py-3 px-4">{appt.doctor}</td>
                        <td className="py-3 px-4">{appt.department}</td>
                        <td className="py-3 px-4">{appt.date}</td>
                        <td className="py-3 px-4">{appt.time}</td>
                        <td className="py-3 px-4 text-right">
                          {appt.purpose || "N/A"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="sm:hidden mt-6 space-y-3">
                {appointments.map((appt) => (
                  <div
                    key={appt._id}
                    onClick={() => setSelectedAppointment(appt)}
                    className="cursor-pointer border border-white/10 bg-white/5 rounded-xl p-4 flex flex-col gap-2"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-white">
                        {appt.patient}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-400">{appt.doctor}</p>
                    <p className="text-xs text-gray-500">
                      {appt.department} • {appt.time}
                    </p>
                    <p className="text-xs text-gray-500">{appt.date}</p>
                    <p className="text-xs text-gray-400 italic">
                      {appt.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal for Adding Appointment */}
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
                  setNewAppointment({ ...newAppointment, patient: e.target.value })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <input
                type="text"
                placeholder="Doctor Name"
                value={newAppointment.doctor}
                onChange={(e) =>
                  setNewAppointment({ ...newAppointment, doctor: e.target.value })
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
              <input
                type="text"
                placeholder="Purpose of Appointment / Surgery"
                value={newAppointment.purpose}
                onChange={(e) =>
                  setNewAppointment({ ...newAppointment, purpose: e.target.value })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="date"
                  min={todayDate}
                  value={newAppointment.date}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, date: e.target.value })
                  }
                  required
                  className="flex-1 bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
                <input
                  type="time"
                  value={newAppointment.time}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, time: e.target.value })
                  }
                  required
                  className="flex-1 bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>

              {errorMessage && (
                <p className="text-red-400 text-sm text-center">{errorMessage}</p>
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

      {/* Modal for Viewing Appointment */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fadeIn">
            <h3 className="text-xl font-semibold mb-4 text-center">
              {selectedAppointment.patient} - Details
            </h3>
            <p className="text-gray-300 mb-2">
              <strong>Doctor:</strong> {selectedAppointment.doctor}
            </p>
            <p className="text-gray-300 mb-2">
              <strong>Department:</strong> {selectedAppointment.department}
            </p>
            <p className="text-gray-300 mb-2">
              <strong>Date:</strong> {selectedAppointment.date}
            </p>
            <p className="text-gray-300 mb-2">
              <strong>Time:</strong> {selectedAppointment.time}
            </p>
            <p className="text-gray-300 mb-2">
              <strong>Purpose:</strong> {selectedAppointment.purpose}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
