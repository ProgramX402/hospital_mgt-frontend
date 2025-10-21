import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
// Import pages
import HospitalLogin from './pages/Login'
import HospitalSignup from './pages/SIgnup'
import HospitalForgotPassword from './pages/ForgotPassword'
import HospitalResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Appointments from './pages/Appointments'
import Doctors from './pages/Doctors'
import Patients from './pages/Patients'
import Settings from './pages/Settings'
// import Notifications from './pages/Notifications'
// import Profile from './pages/Profile'
import ProtectedRoute from './ProtectedRoute' 
// ⚠️ No need to import useAuth or useState here!

const App = () => {
// ❌ Removed: const [isLoggedIn, setIsLoggedIn] = useState(false);
 
 return (
<BrowserRouter>
 <Routes>
 {/* PUBLIC AUTH ROUTES */}
 {/* ❌ Removed: setIsLoggedIn prop */}
      <Route path='/' element={<HospitalLogin />} /> 
      <Route path='/signup' element={<HospitalSignup />} />
 <Route path='/forgotpassword' element={<HospitalForgotPassword />} />
<Route path='/reset-password/:token' element={<HospitalResetPassword />} />
      
      {/* 🔒 PROTECTED ROUTES GROUP 🔒 */}
      {/* ❌ Removed: isAuth prop - ProtectedRoute now reads state directly */}
      <Route element={<ProtectedRoute />}> 
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/appointments' element={<Appointments />} />
        <Route path='/doctors' element={<Doctors />} />
  <Route path='/patients' element={<Patients />} />
  <Route path='/settings' element={<Settings />} />
   {/* <Route path='/notifications' element={<Notifications />} />
        <Route path='/profile' element={<Profile />} /> */}
 </Route>
 </Routes>
</BrowserRouter>
 )
}

export default App