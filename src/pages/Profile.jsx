import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Camera, User, Mail, Phone, Lock } from "lucide-react";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "Sarah Johnson",
    role: "Doctor - Cardiology",
    email: "sarah.johnson@hospital.com",
    phone: "+234 812 345 6789",
    password: "********",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80",
  });

  const [editMode, setEditMode] = useState(false);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfile({ ...profile, image: imageUrl });
    }
  };

  return (
    <div className="flex bg-slate-950 text-white min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6 md:p-10 md:ml-64 transition-all duration-300">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold mb-2 flex items-center gap-2">
            <User className="text-cyan-400" /> Profile
          </h1>
          <p className="text-gray-400 text-sm">Manage your personal account details</p>
        </div>

        {/* Profile Section */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-6 md:p-10">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
            {/* Profile Image */}
            <div className="relative w-32 h-32 md:w-40 md:h-40">
              <img
                src={profile.image}
                alt="Profile"
                className="w-full h-full object-cover rounded-full border-4 border-cyan-600"
              />
              {editMode && (
                <label
                  htmlFor="image-upload"
                  className="absolute bottom-0 right-0 bg-cyan-600 hover:bg-cyan-500 p-2 rounded-full cursor-pointer transition"
                >
                  <Camera size={18} />
                  <input
                    type="file"
                    id="image-upload"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Info */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-semibold">{profile.name}</h2>
              <p className="text-cyan-400 text-sm mt-1">{profile.role}</p>
            </div>
          </div>

          {/* Editable Info Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="text-gray-400 text-sm flex items-center gap-2 mb-2">
                <User size={16} /> Name
              </label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                readOnly={!editMode}
                className={`w-full px-4 py-2 rounded-lg bg-slate-900 border ${
                  editMode ? "border-cyan-500" : "border-white/10"
                } text-white focus:outline-none`}
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-gray-400 text-sm flex items-center gap-2 mb-2">
                <Mail size={16} /> Email
              </label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                readOnly={!editMode}
                className={`w-full px-4 py-2 rounded-lg bg-slate-900 border ${
                  editMode ? "border-cyan-500" : "border-white/10"
                } text-white focus:outline-none`}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-gray-400 text-sm flex items-center gap-2 mb-2">
                <Phone size={16} /> Phone
              </label>
              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                readOnly={!editMode}
                className={`w-full px-4 py-2 rounded-lg bg-slate-900 border ${
                  editMode ? "border-cyan-500" : "border-white/10"
                } text-white focus:outline-none`}
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-gray-400 text-sm flex items-center gap-2 mb-2">
                <Lock size={16} /> Password
              </label>
              <input
                type="password"
                name="password"
                value={profile.password}
                onChange={handleChange}
                readOnly={!editMode}
                className={`w-full px-4 py-2 rounded-lg bg-slate-900 border ${
                  editMode ? "border-cyan-500" : "border-white/10"
                } text-white focus:outline-none`}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex justify-center gap-4">
            {editMode ? (
              <>
                <button
                  onClick={() => setEditMode(false)}
                  className="px-6 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 transition text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="px-6 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition text-sm font-medium"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditMode(true)}
                className="px-6 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition text-sm font-medium"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
