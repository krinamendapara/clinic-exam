import React, { useEffect, useState } from 'react';
import PatientLayout from './PatientLayout';
import api from './api';
import { useParams, useNavigate } from 'react-router-dom';

const AppointmentDetail = ({ type }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/appointments/${id}`)
      .then(res => setData(res.data))
      .catch(err => {
        console.error("Error fetching detail:", err);
        alert("Could not load details");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const record = type === 'prescriptions' ? data?.prescription : data?.report;

  return (
    <PatientLayout title={type === 'prescriptions' ? 'Prescription Details' : 'Medical Report'}>
      <button 
        onClick={() => navigate('/patient/appointments')}
        style={{ marginBottom: '10px', background: '#f2f2f2', color: 'black', padding: '5px 10px', border: '1px solid #ccc', cursor: 'pointer' }}
      >
        Back
      </button>

      {loading ? (
        <p>Loading...</p>
      ) : !data ? (
        <p>Appointment not found.</p>
      ) : (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>Consultation Info</h4>
          <p><strong>Date & Time:</strong> {data.date} at {data.timeSlot}</p>
          <p><strong>Token:</strong> {data.queue?.token || '-'}</p>

          <hr style={{ margin: '15px 0' }} />

          <h4>{type === 'prescriptions' ? 'Prescription File' : 'Report File'}</h4>
          
          {!record ? (
            <p>The doctor has not uploaded a {type === 'prescriptions' ? 'prescription' : 'report'} yet.</p>
          ) : (
            <div>
              {type === 'prescriptions' ? (
                <>
                  <p><strong>Notes:</strong> {record.notes}</p>
                  {record.medicines && record.medicines.length > 0 && (
                    <table border="1" width="100%" style={{ borderCollapse: 'collapse', marginTop: '10px' }}>
                      <thead>
                        <tr style={{ background: '#f4f4f4' }}>
                          <th style={{ padding: '5px' }}>Medicine</th>
                          <th style={{ padding: '5px' }}>Dosage</th>
                          <th style={{ padding: '5px' }}>Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        {record.medicines.map((m, idx) => (
                          <tr key={idx}>
                            <td style={{ padding: '5px' }}>{m.name}</td>
                            <td style={{ padding: '5px' }}>{m.dosage}</td>
                            <td style={{ padding: '5px' }}>{m.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </>
              ) : (
                <>
                  <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
                  <p><strong>Tests:</strong> {record.tests}</p>
                  <p><strong>Remarks:</strong> {record.remarks}</p>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </PatientLayout>
  );
};

export default AppointmentDetail;
