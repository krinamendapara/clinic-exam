import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PatientLayout = ({ children, title }) => {
  const navigate = useNavigate();
  const handleLogout = () => { localStorage.clear(); navigate('/'); };
  const user = JSON.parse(localStorage.getItem('userData') || '{}');

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2>{user.clinicName || 'Clinic'} - Patient Panel</h2>
          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            <Link to="/patient" style={{ color: 'blue', textDecoration: 'none' }}>Dashboard</Link>
            <Link to="/patient/book" style={{ color: 'blue', textDecoration: 'none' }}>Book Appointment</Link>
            <Link to="/patient/appointments" style={{ color: 'blue', textDecoration: 'none' }}>My Appointments</Link>
            <Link to="/patient/prescriptions" style={{ color: 'blue', textDecoration: 'none' }}>My Prescriptions</Link>
            <Link to="/patient/reports" style={{ color: 'blue', textDecoration: 'none' }}>My Reports</Link>
          </div>
        </div>
        <button 
          onClick={handleLogout} 
          style={{ background: '#ff4444', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
      <div>
        <h3 style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>{title}</h3>
        {children}
      </div>
    </div>
  );
};

export default PatientLayout;
