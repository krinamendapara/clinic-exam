import React, { useEffect, useState } from 'react';
import api from './api';

const ReceptionistDashboard = () => {
  const [queue, setQueue] = useState([]);
  const [clinicInfo, setClinicInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const loadQueue = async () => {
    setLoading(true);
    try {
      const qRes = await api.get(`/queue?date=${date}`);
      setQueue(qRes.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { 
    const user = JSON.parse(localStorage.getItem('userData') || '{}');
    setClinicInfo({ name: user.clinicName || 'Clinic' });
    loadQueue(); 
  }, [date]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/queue/${id}`, { status });
      loadQueue();
    } catch (err) {
      alert("Error updating status");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>{clinicInfo?.name} - Receptionist Dashboard</h2>
        <button 
          onClick={handleLogout} 
          style={{ background: '#ff4444', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>

      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label><b>Select Date:</b></label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: '5px' }} />
        <button onClick={loadQueue} style={{background: '#f2f2f2', color: 'black', cursor: 'pointer', padding: '5px 10px', border: '1px solid #ccc'}}>Refresh</button>
      </div>

      {loading ? <p>Loading queue...</p> : (
        <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{background: '#f4f4f4'}}>
              <th style={{padding: '10px'}}>Token</th>
              <th style={{padding: '10px'}}>Patient</th>
              <th style={{padding: '10px'}}>Time</th>
              <th style={{padding: '10px'}}>Status</th>
              <th style={{padding: '10px'}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {queue.map(q => (
              <tr key={q.id}>
                <td style={{padding: '10px', textAlign: 'center'}}>{q.token}</td>
                <td style={{padding: '10px'}}>{q.appointment?.patient?.name || 'Patient'}</td>
                <td style={{padding: '10px'}}>{q.appointment?.timeSlot || '-'}</td>
                <td style={{padding: '10px', textTransform: 'capitalize'}}>{q.status}</td>
                <td style={{padding: '10px'}}>
                  {q.status === 'waiting' && (
                    <>
                      <button onClick={() => updateStatus(q.id, 'in-progress')} style={{background: '#0d9488', color: 'white', marginRight: '5px', padding: '5px', cursor: 'pointer', border: 'none'}}>Start</button>
                      <button onClick={() => updateStatus(q.id, 'skipped')} style={{background: '#666', color: 'white', padding: '5px', cursor: 'pointer', border: 'none'}}>Skip</button>
                    </>
                  )}
                  {q.status === 'in_progress' && (
                    <button onClick={() => updateStatus(q.id, 'done')} style={{background: '#2563eb', color: 'white', padding: '5px', cursor: 'pointer', border: 'none'}}>Done</button>
                  )}
                </td>
              </tr>
            ))}
            {queue.length === 0 && (
              <tr><td colSpan="5" style={{padding: '10px', textAlign: 'center'}}>No queue available for this date.</td></tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ReceptionistDashboard;
