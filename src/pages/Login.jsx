import React, { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
// 🔑 Import the useAuth hook
import { useAuth } from '../AuthContext'; 

// Use custom modal functions instead of browser alerts
const showMessage = (message, isError = false) => {
    // ⚠️ Placeholder for a custom notification/modal function
    console.log(`[${isError ? 'ERROR' : 'SUCCESS'}] ${message}`);
    // In a full app, you'd show a slick modal/toast here
    window.alert(message); // Fallback for immediate testing
};


const HospitalLogin = () => {
  // 1. Get auth state and actions from Context
  const { isAuthenticated, login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 2. 🛡️ Guard: Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
        // Redirect to dashboard if we are already logged in
        navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);


  // Handle input field changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent submission if already loading
    if (loading) return; 

    try {
      setLoading(true);
      const res = await axios.post("https://hospital-mgt-backend-2-zn09.onrender.com/api/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      const token = res.data.token;
      
      if (token) {
          // 3. ✅ Use the context's login function
          // This stores the token in localStorage and updates the global state (isAuthenticated = true)
          login(token); 
          
          showMessage("Login successful!");
          
          // 4. ✅ Navigate to the dashboard (The useEffect will trigger this if not already there)
          // Since isAuthenticated is now true, the useEffect above will handle the redirect 
          // to /dashboard on the next render cycle, preventing the flash of the login screen 
          // after refresh/login. We can safely navigate to the dashboard here too.
          navigate("/dashboard"); 

      } else {
          showMessage("Login successful but no token received.", true);
      }
      
    } catch (err) {
      showMessage(err.response?.data?.message || "Invalid email or password", true);
    } finally {
      setLoading(false);
    }
  };

  // If isAuthenticated is true, we render nothing while the redirect is pending
  if (isAuthenticated) {
    return null; 
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-900 via-blue-950 to-cyan-900 px-4">
      <div className="w-full max-w-sm bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 sm:p-8">
        {/* Logo / Title */}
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

          <h1 className="text-2xl font-semibold text-white">MediCare Dashboard</h1>
          <p className="text-gray-400 text-xs mt-1">Secure access for medical staff</p>
        </div>

        {/* Login Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="peer w-full bg-transparent border-b-2 border-gray-500 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-colors py-2"
              placeholder="Email"
              autoComplete="off"
            />
            <label
              htmlFor="email"
              className="absolute left-0 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-400"
            >
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="peer w-full bg-transparent border-b-2 border-gray-500 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-colors py-2 pr-10"
              placeholder="Password"
              autoComplete="off"
            />
            <label
              htmlFor="password"
              className="absolute left-0 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-cyan-400"
            >
              Password
            </label>

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-2 text-gray-400 hover:text-cyan-400 transition-colors"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              to={"/forgotpassword"}
              className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Forgot password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-all shadow-lg hover:shadow-cyan-500/30 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        {/* Sign Up */}
        <p className="text-center text-xs text-gray-400 mt-6">
          New staff member?{" "}
          <Link
            to={"/signup"}
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default HospitalLogin;
