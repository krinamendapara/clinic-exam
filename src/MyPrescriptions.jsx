import React, { useEffect, useState } from 'react';
import PatientLayout from './PatientLayout';
import api from './api';

const MyPrescriptions = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/prescriptions/my')
      .then(res => setList(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PatientLayout title="My Prescriptions">
      {loading ? <p>Loading...</p> : (
        <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f4f4f4' }}>
              <th style={{ padding: '10px' }}>Date</th>
              <th style={{ padding: '10px' }}>Doctor Notes</th>
              <th style={{ padding: '10px' }}>Medicines</th>
            </tr>
          </thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id}>
                <td style={{ padding: '10px', textAlign: 'center' }}>
                  {p.appointment?.date || '-'} <br/>
                  <small>{p.appointment?.timeSlot || ''}</small>
                </td>
                <td style={{ padding: '10px' }}>{p.notes}</td>
                <td style={{ padding: '10px' }}>
                  {p.medicines && p.medicines.map((m, idx) => (
                    <div key={idx} style={{ marginBottom: '5px' }}>
                      <b>{m.name}</b> {m.dosage && `(${m.dosage})`} {m.duration && `[${m.duration}]`}
                    </div>
                  ))}
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan="3" style={{ padding: '10px', textAlign: 'center' }}>No prescriptions found.</td></tr>
            )}
          </tbody>
        </table>
      )}
    </PatientLayout>
  );
};

export default MyPrescriptions;
