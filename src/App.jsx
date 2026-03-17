import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import PatientDashboard from './PatientDashboard.jsx';
import PatientBook from './PatientBook.jsx';
import MyAppointments from './MyAppointments.jsx';
import AppointmentDetail from './AppointmentDetail.jsx';
import ReceptionistDashboard from './ReceptionistDashboard.jsx';
import DoctorDashboard from './DoctorDashboard.jsx';

import MyPrescriptions from './MyPrescriptions.jsx';
import MyReports from './MyReports.jsx';

// This helper component decides where to send a user after they login
const DashboardRedirect = () => {
  const role = localStorage.getItem('role');
  if (!role) return <Navigate to="/" />;
  if (role === 'admin') return <Navigate to="/admin" />;
  if (role === 'receptionist') return <Navigate to="/receptionist" />;
  if (role === 'doctor') return <Navigate to="/doctor" />;
  return <Navigate to="/patient" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Route */}
        <Route path="/" element={<Login />} />
        
        {/* Logic to split Admin and Patient */}
        <Route path="/dashboard" element={<DashboardRedirect />} />

        {/* Admin Specific Routes */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Receptionist Route */}
        <Route path="/receptionist" element={<ReceptionistDashboard />} />

        {/* Doctor Route */}
        <Route path="/doctor" element={<DoctorDashboard />} />



        {/* Patient Specific Routes */}
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/patient/book" element={<PatientBook />} />
        <Route path="/patient/appointments" element={<MyAppointments />} />
        <Route path="/patient/prescriptions/:id" element={<AppointmentDetail type="prescriptions" />} />
        <Route path="/patient/reports/:id" element={<AppointmentDetail type="reports" />} />
        <Route path="/patient/prescriptions" element={<MyPrescriptions />} />
        <Route path="/patient/reports" element={<MyReports />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;