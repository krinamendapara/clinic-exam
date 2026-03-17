import React, { useEffect, useState } from 'react';
import PatientLayout from './PatientLayout';
import api from './api';
import { useNavigate } from 'react-router-dom';

const MyAppointments = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/appointments/my')
      .then(res => setList(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PatientLayout title="My Appointments">
      {loading ? <p>Loading...</p> : (
        <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f4f4f4' }}>
              <th style={{ padding: '10px' }}>Date</th>
              <th style={{ padding: '10px' }}>Time</th>
              <th style={{ padding: '10px' }}>Token</th>
              <th style={{ padding: '10px' }}>Status</th>
              <th style={{ padding: '10px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map(a => (
              <tr key={a.id}>
                <td style={{ padding: '10px', textAlign: 'center' }}>{a.date}</td>
                <td style={{ padding: '10px', textAlign: 'center' }}>{a.timeSlot}</td>
                <td style={{ padding: '10px', textAlign: 'center' }}>{a.token || '-'}</td>
                <td style={{ padding: '10px', textAlign: 'center', textTransform: 'capitalize' }}>{a.status}</td>
                <td style={{ padding: '10px', textAlign: 'center' }}>
                  {(a.status === 'done' || a.status === 'in_progress') && (
                    <>
                      <button onClick={() => navigate(`/patient/prescriptions/${a.id}`)} style={{ background: '#0d9488', color: 'white', marginRight: '5px', padding: '5px', cursor: 'pointer', border: 'none' }}>Prescription</button>
                      <button onClick={() => navigate(`/patient/reports/${a.id}`)} style={{ background: '#2563eb', color: 'white', padding: '5px', cursor: 'pointer', border: 'none' }}>Report</button>
                    </>
                  )}
                  {a.status === 'waiting' && <span style={{ color: '#666' }}>Waiting...</span>}
                  {a.status === 'skipped' && <span style={{ color: '#ff4444' }}>Skipped</span>}
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan="5" style={{ padding: '10px', textAlign: 'center' }}>No appointments booked yet.</td></tr>
            )}
          </tbody>
        </table>
      )}
    </PatientLayout>
  );
};

export default MyAppointments;
