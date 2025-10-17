import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HospitalLogin from './pages/Login'
import HospitalSignup from './pages/SIgnup'
import HospitalForgotPassword from './pages/ForgotPassword'
import HospitalResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Appointments from './pages/Appointments'
import Doctors from './pages/Doctors'
import Patients from './pages/Patients'
import Settings from './pages/Settings'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'


const App = () => {
  return (
   <BrowserRouter>
    <Routes>
      <Route path='/' element={<HospitalLogin />} />
      <Route path='/signup' element={<HospitalSignup />} />
      <Route path='/forgotpassword' element={<HospitalForgotPassword />} />
      <Route path='/reset-password/:token' element={<HospitalResetPassword />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/appointments' element={<Appointments />} />
      <Route path='/doctors' element={<Doctors />} />
      <Route path='/patients' element={<Patients />} />
      <Route path='/settings' element={<Settings />} />
      {/* <Route path='/notifications' element={<Notifications />} />
      <Route path='/profile' element={<Profile />} /> */}
    </Routes>
   </BrowserRouter>
  )
}

export default App
