import React from 'react';
import PatientLayout from './PatientLayout';
import { useNavigate } from 'react-router-dom';

const PatientDashboard = () => {
  const navigate = useNavigate();
  return (
    <PatientLayout title="Overview">
      <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h4>Welcome to the Patient Panel</h4>
        <p>You can use the top menu to navigate between booking appointments, viewing your past appointments, and checking your prescriptions or reports.</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => navigate('/patient/book')} style={{ background: '#f2f2f2', color: 'black', border: '1px solid #ccc', padding: '5px 10px', cursor: 'pointer' }}>Book Appointment</button>
        </div>
      </div>
    </PatientLayout>
  );
};

export default PatientDashboard;
