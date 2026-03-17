import React, { useEffect, useState } from 'react';
import PatientLayout from './PatientLayout';
import api from './api';

const MyReports = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/my')
      .then(res => setList(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PatientLayout title="My Reports">
      {loading ? <p>Loading...</p> : (
        <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f4f4f4' }}>
              <th style={{ padding: '10px' }}>Date</th>
              <th style={{ padding: '10px' }}>Diagnosis</th>
              <th style={{ padding: '10px' }}>Tests</th>
              <th style={{ padding: '10px' }}>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {list.map(r => (
              <tr key={r.id}>
                <td style={{ padding: '10px', textAlign: 'center' }}>
                  {r.appointment?.date || '-'} <br/>
                  <small>{r.appointment?.timeSlot || ''}</small>
                </td>
                <td style={{ padding: '10px' }}>{r.diagnosis}</td>
                <td style={{ padding: '10px' }}>{r.tests}</td>
                <td style={{ padding: '10px' }}>{r.remarks}</td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan="4" style={{ padding: '10px', textAlign: 'center' }}>No reports found.</td></tr>
            )}
          </tbody>
        </table>
      )}
    </PatientLayout>
  );
};

export default MyReports;
