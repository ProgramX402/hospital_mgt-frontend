import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

const Doctors = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingDoctorId, setEditingDoctorId] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [newDoctor, setNewDoctor] = useState({
    name: "",
    specialty: "",
    department: "",
    phone: "",
    email: "",
  });

  // 🌍 Your backend base URL
  const API_BASE_URL = "https://hospital-mgt-backend-2-zn09.onrender.com/api/doctors";

  // 📦 Fetch doctors from backend
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get(API_BASE_URL);
      setDoctors(res.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  // 🔍 Filter doctors by search query
  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 🆕 Add or Update doctor
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", newDoctor.name);
      formData.append("specialty", newDoctor.specialty);
      formData.append("department", newDoctor.department);
      formData.append("phone", newDoctor.phone);
      formData.append("email", newDoctor.email);

      if (selectedImage) {
        formData.append("image", selectedImage);
      }

      if (isEditMode) {
        await axios.put(`${API_BASE_URL}/${editingDoctorId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(API_BASE_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      fetchDoctors();
      resetForm();
    } catch (error) {
      console.error("Error saving doctor:", error);
    }
  };

  const resetForm = () => {
    setNewDoctor({
      name: "",
      specialty: "",
      department: "",
      phone: "",
      email: "",
    });
    setSelectedImage(null);
    setIsModalOpen(false);
    setIsEditMode(false);
    setEditingDoctorId(null);
  };

  // 📝 Edit doctor
  const handleEdit = (doctor) => {
    setNewDoctor({
      name: doctor.name,
      specialty: doctor.specialty,
      department: doctor.department,
      phone: doctor.phone,
      email: doctor.email,
    });
    setIsModalOpen(true);
    setIsEditMode(true);
    setEditingDoctorId(doctor._id);
  };

  // ❌ Delete doctor
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`);
        fetchDoctors();
      } catch (error) {
        console.error("Error deleting doctor:", error);
      }
    }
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
            Doctors
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Manage doctor profiles and departments
          </p>
        </div>

        {/* Search + Add Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <input
            type="text"
            placeholder="Search doctor or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-1/2 bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
          />
          <button
            onClick={() => {
              setIsModalOpen(true);
              setIsEditMode(false);
              setNewDoctor({
                name: "",
                specialty: "",
                department: "",
                phone: "",
                email: "",
              });
              setSelectedImage(null);
            }}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition w-full sm:w-auto"
          >
            + New Doctor
          </button>
        </div>

        {/* Doctor Cards */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredDoctors.map((doc) => (
              <div
                key={doc._id}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-3 shadow-lg hover:bg-white/10 transition"
              >
                <img
                  src={doc.image || "https://via.placeholder.com/150"}
                  alt={doc.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border border-white/10"
                />
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-white">
                    {doc.name}
                  </h3>
                  <p className="text-sm text-gray-300">{doc.specialty}</p>
                  <span className="text-cyan-400 text-xs border border-cyan-400/30 rounded-full px-3 py-1 bg-cyan-400/10">
                    {doc.department}
                  </span>
                </div>
                <div className="text-center text-sm text-gray-400 mt-2">
                  <p>{doc.phone}</p>
                  <p>{doc.email}</p>
                </div>

                {/* Edit/Delete buttons */}
                <div className="flex justify-center gap-3 mt-3">
                  <button
                    onClick={() => handleEdit(doc)}
                    className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-500 rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(doc._id)}
                    className="px-3 py-1 text-sm bg-red-600 hover:bg-red-500 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center mt-10">
            No doctors found matching your search.
          </p>
        )}
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fadeIn">
            <h3 className="text-xl font-semibold mb-4 text-center">
              {isEditMode ? "Edit Doctor" : "Add New Doctor"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={newDoctor.name}
                onChange={(e) =>
                  setNewDoctor({ ...newDoctor, name: e.target.value })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <input
                type="text"
                placeholder="Specialty"
                value={newDoctor.specialty}
                onChange={(e) =>
                  setNewDoctor({ ...newDoctor, specialty: e.target.value })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <input
                type="text"
                placeholder="Department"
                value={newDoctor.department}
                onChange={(e) =>
                  setNewDoctor({ ...newDoctor, department: e.target.value })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={newDoctor.phone}
                onChange={(e) =>
                  setNewDoctor({ ...newDoctor, phone: e.target.value })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                value={newDoctor.email}
                onChange={(e) =>
                  setNewDoctor({ ...newDoctor, email: e.target.value })
                }
                required
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
              />

              {/* File Upload */}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setSelectedImage(e.target.files[0])}
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm text-gray-300"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm"
                >
                  {isEditMode ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Doctors;
