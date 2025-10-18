import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

const API_URL = "https://hospital-mgt-backend-2-zn09.onrender.com/api/patients"; // your backend route

const Patients = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // Replaced local disease/history state with dedicated modals and API interaction
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null); // Full patient object, including history
  const [editingHistory, setEditingHistory] = useState(null); // The history object being edited
  const [searchQuery, setSearchQuery] = useState("");

  const [newHistory, setNewHistory] = useState({
    date: new Date().toISOString().split('T')[0], // Set default date to today
    diagnosis: "",
    treatment: "",
    prescription: "",
    doctor: "",
  });

  const [patients, setPatients] = useState([]);
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    condition: "",
    address: "", // Added address as it's in the controller
    doctor: "", // Added doctor as it's in the controller
  });
  const [newPatientImage, setNewPatientImage] = useState(null);
  const [editPatientData, setEditPatientData] = useState(null);
  const [editPatientImage, setEditPatientImage] = useState(null);

  // ✅ Fetch Patients from Backend (Initial List)
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        // Fetch only basic patient data for the main table
        const { data } = await axios.get(API_URL);
        setPatients(data);
      } catch (err) {
        console.error("Error fetching patients:", err);
      }
    };
    fetchPatients();
  }, []);

  // ✅ Filtered list based on search
  const filteredPatients = patients.filter((p) =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- Patient CRUD (Unchanged) ---

  // ✅ Add New Patient (with Image Upload)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(newPatient).forEach((key) => formData.append(key, newPatient[key]));
      if (newPatientImage) formData.append("image", newPatientImage);

      const { data } = await axios.post(API_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setPatients([...patients, data]);
      setNewPatient({
        name: "",
        age: "",
        gender: "",
        phone: "",
        email: "",
        condition: "",
        address: "",
        doctor: "",
      });
      setNewPatientImage(null);
      setIsModalOpen(false);
    } catch (err) {
      console.error("Error adding patient:", err);
      alert("Failed to add patient.");
    }
  };

  // ✅ Edit Patient (with Image Upload)
  const handleEditPatient = (patient) => {
    setEditPatientData(patient);
    setEditPatientImage(null);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      // Ensure all fields from editPatientData are included, even if image is not changed
      Object.keys(editPatientData).forEach((key) => formData.append(key, editPatientData[key]));
      if (editPatientImage) formData.append("image", editPatientImage);

      const { data } = await axios.put(`${API_URL}/${editPatientData._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Update the main list and the selected patient profile if it's currently open
      setPatients((prev) => prev.map((p) => (p._id === data._id ? data : p)));
      if (selectedPatient && selectedPatient._id === data._id) {
        // NOTE: The updatePatient controller returns the updated patient, but without the full history array.
        // We will merge it with the existing history to avoid another fetch.
        setSelectedPatient({ ...data, history: selectedPatient.history });
      }

      setIsEditModalOpen(false);
    } catch (err) {
      console.error("Error updating patient:", err);
      alert("Failed to update patient.");
    }
  };

  // ✅ Delete Patient
  const handleDeletePatient = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setPatients((prev) => prev.filter((p) => p._id !== id));
      if (selectedPatient && selectedPatient._id === id) setSelectedPatient(null);
    } catch (err) {
      console.error("Error deleting patient:", err);
      alert("Failed to delete patient.");
    }
  };

  // ✅ View Patient: Fetch patient with full history
  const handleView = async (patient) => {
    try {
      // Fetch the full patient object including the history array
      const { data: fullPatient } = await axios.get(`${API_URL}/${patient._id}`);
      setSelectedPatient(fullPatient);
    } catch (err) {
      console.error("Error fetching patient details:", err);
      alert("Failed to fetch patient details.");
    }
  };
  const handleBack = () => setSelectedPatient(null);


  // --- Medical History CRUD (New API Interaction) ---

  const handleOpenAddHistory = () => {
    setEditingHistory(null); // Clear editing state for Add
    setNewHistory({
        date: new Date().toISOString().split('T')[0],
        diagnosis: "",
        treatment: "",
        prescription: "",
        doctor: "",
    });
    setIsHistoryModalOpen(true);
  }

  const handleSaveHistory = async (e) => {
    e.preventDefault();
    if (!selectedPatient) return;

    if (
      !newHistory.date ||
      !newHistory.diagnosis ||
      !newHistory.treatment ||
      !newHistory.prescription ||
      !newHistory.doctor
    ) {
      return alert("Please fill all history fields");
    }

    try {
      let response;
      if (editingHistory) {
        // Update History
        response = await axios.put(
          `${API_URL}/${selectedPatient._id}/history/${editingHistory._id}`,
          newHistory
        );
      } else {
        // Add History
        response = await axios.post(
          `${API_URL}/${selectedPatient._id}/history`,
          newHistory
        );
      }

      // The backend returns the updated patient, which includes the new/updated history array
      const updatedPatient = response.data.patient;
      setSelectedPatient(updatedPatient);

      // Reset state and close modal
      setEditingHistory(null);
      setNewHistory({
        date: new Date().toISOString().split('T')[0],
        diagnosis: "",
        treatment: "",
        prescription: "",
        doctor: "",
      });
      setIsHistoryModalOpen(false);
    } catch (err) {
      console.error("Error saving history:", err);
      alert("Failed to save history record.");
    }
  };

  const handleEditHistory = (historyItem) => {
    // HistoryItem contains the _id of the history record
    setEditingHistory(historyItem);
    // Format the date for the input field
    setNewHistory({
        ...historyItem,
        date: new Date(historyItem.date).toISOString().split('T')[0],
    });
    setIsHistoryModalOpen(true);
  };

  const handleDeleteHistory = async (historyId) => {
    if (!selectedPatient) return;
    if (!window.confirm("Delete this history record?")) return;

    try {
      const { data } = await axios.delete(
        `${API_URL}/${selectedPatient._id}/history/${historyId}`
      );
      // Backend returns the patient object after deletion
      setSelectedPatient(data.patient);
    } catch (err) {
      console.error("Error deleting history:", err);
      alert("Failed to delete history record.");
    }
  };


  return (
    <div className="flex bg-slate-950 text-white min-h-screen overflow-hidden">
      <Sidebar />

      {/* --- TABLE VIEW --- */}
      {!selectedPatient ? (
        // (Patient Table View... kept for reference)
        <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-4 sm:p-6 md:p-10 md:ml-64 transition-all duration-300">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-semibold mb-1 sm:mb-2">Patients</h1>
            <p className="text-gray-400 text-sm sm:text-base">Manage patient records and history</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <input
              type="text"
              placeholder="Search patients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-1/2 bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
            />
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-sm font-medium"
            >
              + Add Patient
            </button>
          </div>

          {/* --- TABLE --- */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl overflow-x-auto">
            <table className="min-w-full text-sm text-left text-gray-300">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 uppercase text-xs">
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4 hidden sm:table-cell">Age</th>
                  <th className="py-3 px-4 hidden sm:table-cell">Gender</th>
                  <th className="py-3 px-4 hidden md:table-cell">Condition</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((p) => (
                    <tr key={p._id} className="border-b border-white/5 hover:bg-white/5 transition">
                      <td className="py-3 px-4 font-medium text-white flex items-center gap-3">
                        {p.image && (
                          <img
                            src={p.image}
                            alt="patient"
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        )}
                        {p.name}
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell">{p.age}</td>
                      <td className="py-3 px-4 hidden sm:table-cell">{p.gender}</td>
                      <td className="py-3 px-4 hidden md:table-cell">{p.condition}</td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleView(p)}
                          className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 rounded text-xs"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleEditPatient(p)}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeletePatient(p._id)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-500 rounded text-xs"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center text-gray-500 py-6 italic">
                      No patients found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        // --- PROFILE VIEW ---
        <PatientProfile
          selectedPatient={selectedPatient}
          handleBack={handleBack}
          handleOpenAddHistory={handleOpenAddHistory}
          handleEditHistory={handleEditHistory}
          handleDeleteHistory={handleDeleteHistory}
        />
      )}

      {/* --- MODALS (Unchanged) --- */}
      <PatientModal
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
        newPatient={newPatient}
        setNewPatient={setNewPatient}
        handleSubmit={handleSubmit}
        title="Add New Patient"
        image={newPatientImage}
        setImage={setNewPatientImage}
      />

      <PatientModal
        isOpen={isEditModalOpen}
        setIsOpen={setIsEditModalOpen}
        newPatient={editPatientData || {}}
        setNewPatient={setEditPatientData}
        handleSubmit={handleSaveEdit}
        title="Edit Patient"
        image={editPatientImage}
        setImage={setEditPatientImage}
      />

      {/* --- MEDICAL HISTORY MODAL (New) --- */}
      <HistoryModal
        isOpen={isHistoryModalOpen}
        setIsOpen={setIsHistoryModalOpen}
        newHistory={newHistory}
        setNewHistory={setNewHistory}
        handleSaveHistory={handleSaveHistory}
        editingHistory={editingHistory}
      />

    </div>
  );
};

// --- Reuse Patient Modal (Unchanged) ---
const PatientModal = ({ isOpen, setIsOpen, newPatient, setNewPatient, handleSubmit, title, image, setImage }) =>
  isOpen ? (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-md">
        <h3 className="text-xl font-semibold mb-4 text-center">{title}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {["name", "age", "gender", "condition", "email", "phone", "address", "doctor"].map((field) => (
            <input
              key={field}
              type={field === "age" ? "number" : "text"}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={newPatient[field] || ""}
              onChange={(e) => setNewPatient({ ...newPatient, [field]: e.target.value })}
              className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm"
              required
            />
          ))}

          {/* Image Upload */}
          <div>
            <label className="block text-gray-400 text-sm mb-1">Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full text-gray-300 bg-slate-800 border border-white/10 rounded-lg p-2 text-sm"
            />
            {image && (
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="w-20 h-20 rounded-lg mt-3 object-cover"
              />
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
            >
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-sm">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : null;


// --- History Modal (New Component) ---
const HistoryModal = ({ isOpen, setIsOpen, newHistory, setNewHistory, handleSaveHistory, editingHistory }) =>
  isOpen ? (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-lg">
        <h3 className="text-xl font-semibold mb-4 text-center">
          {editingHistory ? "Edit History Record" : "Add New History Record"}
        </h3>
        <form onSubmit={handleSaveHistory} className="space-y-4">
          <input
            type="date"
            placeholder="Date"
            value={newHistory.date || ""}
            onChange={(e) => setNewHistory({ ...newHistory, date: e.target.value })}
            className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm"
            required
          />
          <input
            type="text"
            placeholder="Diagnosis"
            value={newHistory.diagnosis || ""}
            onChange={(e) => setNewHistory({ ...newHistory, diagnosis: e.target.value })}
            className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm"
            required
          />
          <input
            type="text"
            placeholder="Treatment"
            value={newHistory.treatment || ""}
            onChange={(e) => setNewHistory({ ...newHistory, treatment: e.target.value })}
            className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm"
            required
          />
          <input
            type="text"
            placeholder="Prescription"
            value={newHistory.prescription || ""}
            onChange={(e) => setNewHistory({ ...newHistory, prescription: e.target.value })}
            className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm"
            required
          />
          <input
            type="text"
            placeholder="Doctor"
            value={newHistory.doctor || ""}
            onChange={(e) => setNewHistory({ ...newHistory, doctor: e.target.value })}
            className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm"
            required
          />
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
            >
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-sm">
              {editingHistory ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : null;


// --- Patient Profile (Completed) ---
const PatientProfile = ({ selectedPatient, handleBack, handleOpenAddHistory, handleEditHistory, handleDeleteHistory }) => (
  <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6 md:p-10 md:ml-64 min-h-screen">
    {/* Header */}
    <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
      <div className="flex items-center gap-4">
        {selectedPatient.image && (
          <img
            src={selectedPatient.image}
            alt="patient"
            className="w-20 h-20 rounded-xl object-cover border border-white/10"
          />
        )}
        <div>
          <h1 className="text-2xl font-semibold mb-1">{selectedPatient.name}</h1>
          <p className="text-gray-400 text-sm">{selectedPatient.email}</p>
        </div>
      </div>
      <button
        onClick={handleBack}
        className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-medium"
      >
        ← Back to List
      </button>
    </div>

    {/* Patient Details */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">Personal Information</h2>
            <p className="text-sm py-1 border-b border-white/5"><span className="font-medium text-gray-400 w-20 inline-block">Age:</span> {selectedPatient.age}</p>
            <p className="text-sm py-1 border-b border-white/5"><span className="font-medium text-gray-400 w-20 inline-block">Gender:</span> {selectedPatient.gender}</p>
            <p className="text-sm py-1 border-b border-white/5"><span className="font-medium text-gray-400 w-20 inline-block">Phone:</span> {selectedPatient.phone}</p>
            <p className="text-sm py-1"><span className="font-medium text-gray-400 w-20 inline-block">Address:</span> {selectedPatient.address || 'N/A'}</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">Medical Snapshot</h2>
            <p className="text-sm py-1 border-b border-white/5"><span className="font-medium text-gray-400 w-24 inline-block">Condition:</span> <span className="text-red-300">{selectedPatient.condition}</span></p>
            <p className="text-sm py-1"><span className="font-medium text-gray-400 w-24 inline-block">Doctor:</span> {selectedPatient.doctor || 'N/A'}</p>
        </div>
    </div>
    
    <hr className="border-white/10 my-8" />

    {/* Medical History Section */}
    <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-cyan-500">Medical History 🩺</h2>
        <button
            onClick={handleOpenAddHistory}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium"
        >
            + Add History
        </button>
    </div>

    {/* History Table */}
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-300">
            <thead>
                <tr className="border-b border-white/10 text-gray-400 uppercase text-xs">
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Diagnosis</th>
                    <th className="py-3 px-4 hidden sm:table-cell">Treatment</th>
                    <th className="py-3 px-4 hidden md:table-cell">Prescription</th>
                    <th className="py-3 px-4 hidden lg:table-cell">Doctor</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                </tr>
            </thead>
            <tbody>
                {selectedPatient.history && selectedPatient.history.length > 0 ? (
                    selectedPatient.history
                        .slice() // Create a copy
                        .sort((a, b) => new Date(b.date) - new Date(a.date)) // Sort by date descending
                        .map((historyItem) => (
                        <tr key={historyItem._id} className="border-b border-white/5 hover:bg-white/5 transition">
                            <td className="py-3 px-4">{new Date(historyItem.date).toLocaleDateString()}</td>
                            <td className="py-3 px-4 font-medium text-white">{historyItem.diagnosis}</td>
                            <td className="py-3 px-4 hidden sm:table-cell">{historyItem.treatment}</td>
                            <td className="py-3 px-4 hidden md:table-cell">{historyItem.prescription}</td>
                            <td className="py-3 px-4 hidden lg:table-cell">{historyItem.doctor}</td>
                            <td className="py-3 px-4 text-right space-x-2">
                                <button
                                    onClick={() => handleEditHistory(historyItem)}
                                    className="px-3 py-1 bg-yellow-600 hover:bg-yellow-500 rounded text-xs"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDeleteHistory(historyItem._id)}
                                    className="px-3 py-1 bg-red-600 hover:bg-red-500 rounded text-xs"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="6" className="text-center text-gray-500 py-6 italic">
                            No medical history records found.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    </div>
  </div>
);

export default Patients;