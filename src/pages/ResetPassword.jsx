import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const HospitalResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await axios.post(
        `https://hospital-mgt-backend-2-zn09.onrender.com/api/auth/reset-password/${token}`,
        { password: newPassword }
      );
      setMessage(res.data.message || "Password reset successful!");
      setTimeout(() => navigate("/"), 2000); // Redirect to login
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired token.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-900 via-blue-950 to-cyan-900 px-4">
      <div className="w-full max-w-sm bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 sm:p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-3">
            <svg
              className="w-10 h-10 text-cyan-400"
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
          </div>
          <h1 className="text-2xl font-semibold text-white">Reset Password</h1>
          <p className="text-gray-400 text-xs mt-1">
            Enter and confirm your new password to secure your account
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleResetPassword}>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="newPassword"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="peer w-full bg-transparent border-b-2 border-gray-500 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-colors py-2 pr-10"
              placeholder="New Password"
            />
            <label
              htmlFor="newPassword"
              className="absolute left-0 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-400"
            >
              New Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-2 text-gray-400 hover:text-cyan-400 transition-colors"
              aria-label="Toggle new password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="peer w-full bg-transparent border-b-2 border-gray-500 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-colors py-2 pr-10"
              placeholder="Confirm Password"
            />
            <label
              htmlFor="confirmPassword"
              className="absolute left-0 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-400"
            >
              Confirm Password
            </label>
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-0 top-2 text-gray-400 hover:text-cyan-400 transition-colors"
              aria-label="Toggle confirm password visibility"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-all shadow-lg hover:shadow-cyan-500/30 disabled:opacity-50"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        {message && <p className="text-green-400 text-sm text-center mt-3">{message}</p>}
        {error && <p className="text-red-400 text-sm text-center mt-3">{error}</p>}

        <p className="text-center text-xs text-gray-400 mt-6">
          Remembered your password?{" "}
          <Link to="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default HospitalResetPassword;
