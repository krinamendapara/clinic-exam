import React, { useEffect, useState } from 'react';
import api from './api';

const DoctorDashboard = () => {
  const [queue, setQueue] = useState([]);
  const [clinicInfo, setClinicInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedApptId, setSelectedApptId] = useState(null);

  // Form states
  const [prescriptionForm, setPrescriptionForm] = useState({ medicines: [{name: '', dosage: '', duration: ''}], notes: '' });
  const [reportForm, setReportForm] = useState({ diagnosis: '', tests: '', remarks: '' });

  const loadQueue = async () => {
    setLoading(true);
    try {
      const qRes = await api.get('/doctor/queue');
      setQueue(qRes.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { 
    const user = JSON.parse(localStorage.getItem('userData') || '{}');
    setClinicInfo({ name: user.clinicName || 'Clinic' });
    loadQueue(); 
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  const handleAddPrescription = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/prescriptions/${selectedApptId}`, prescriptionForm);
      alert("Prescription added!");
      setShowPrescriptionModal(false);
      setPrescriptionForm({ medicines: [{name: '', dosage: '', duration: ''}], notes: '' });
    } catch (err) { alert("Error adding prescription"); console.error(err); }
  };

  const handleAddReport = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/reports/${selectedApptId}`, reportForm);
      alert("Report added!");
      setShowReportModal(false);
      setReportForm({ diagnosis: '', tests: '', remarks: '' });
    } catch (err) { alert("Error adding report"); console.error(err); }
  };

  const openPrescription = (apptId) => {
    setSelectedApptId(apptId);
    setShowPrescriptionModal(true);
  };

  const openReport = (apptId) => {
    setSelectedApptId(apptId);
    setShowReportModal(true);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>{clinicInfo?.name} - Doctor Dashboard</h2>
        <button 
          onClick={handleLogout} 
          style={{ background: '#ff4444', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'flex-end' }}>
        <button onClick={loadQueue} style={{background: '#f2f2f2', color: 'black', cursor: 'pointer', padding: '5px 10px', border: '1px solid #ccc'}}>Refresh Today's Queue</button>
      </div>

      {loading ? <p>Loading queue...</p> : (
        <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{background: '#f4f4f4'}}>
              <th style={{padding: '10px'}}>Token</th>
              <th style={{padding: '10px'}}>Patient</th>
              <th style={{padding: '10px'}}>Status</th>
              <th style={{padding: '10px'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {queue.map((q, idx) => (
              <tr key={q.id || idx}>
                <td style={{padding: '10px', textAlign: 'center'}}>{q.token}</td>
                <td style={{padding: '10px'}}>{q.patient?.name || q.appointment?.patient?.name || 'Patient'}</td>
                <td style={{padding: '10px', textTransform: 'capitalize'}}>{q.status}</td>
                <td style={{padding: '10px'}}>
                  <button onClick={() => openPrescription(q.appointmentId || q.appointment?.id)} style={{background: '#0d9488', color: 'white', marginRight: '5px', padding: '5px', cursor: 'pointer', border: 'none'}}>+ Prescription</button>
                  <button onClick={() => openReport(q.appointmentId || q.appointment?.id)} style={{background: '#2563eb', color: 'white', padding: '5px', cursor: 'pointer', border: 'none'}}>+ Report</button>
                </td>
              </tr>
            ))}
            {queue.length === 0 && (
              <tr><td colSpan="4" style={{padding: '10px', textAlign: 'center'}}>No patients in queue today.</td></tr>
            )}
          </tbody>
        </table>
      )}

      {/* Prescription Modal */}
      {showPrescriptionModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', width: '400px', maxWidth: '90%' }}>
            <h3>Add Prescription</h3>
            <form onSubmit={handleAddPrescription}>
              <div style={{ marginBottom: '10px' }}>
                <label>Notes:</label><br/>
                <textarea style={{width: '95%', padding: '5px'}} value={prescriptionForm.notes} onChange={e => setPrescriptionForm({...prescriptionForm, notes: e.target.value})} required/>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Medicine Name:</label><br/>
                <input style={{width: '95%', padding: '5px'}} value={prescriptionForm.medicines[0].name} onChange={e => setPrescriptionForm({...prescriptionForm, medicines: [{...prescriptionForm.medicines[0], name: e.target.value}]})} required />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Dosage:</label><br/>
                <input style={{width: '95%', padding: '5px'}} value={prescriptionForm.medicines[0].dosage} onChange={e => setPrescriptionForm({...prescriptionForm, medicines: [{...prescriptionForm.medicines[0], dosage: e.target.value}]})} required />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Duration:</label><br/>
                <input style={{width: '95%', padding: '5px'}} value={prescriptionForm.medicines[0].duration} onChange={e => setPrescriptionForm({...prescriptionForm, medicines: [{...prescriptionForm.medicines[0], duration: e.target.value}]})} required />
              </div>
              <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" onClick={() => setShowPrescriptionModal(false)} style={{padding: '5px 10px', cursor: 'pointer'}}>Cancel</button>
                <button type="submit" style={{background: 'blue', color: 'white', padding: '5px 10px', cursor: 'pointer', border: 'none'}}>Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', width: '400px', maxWidth: '90%' }}>
            <h3>Add Report</h3>
            <form onSubmit={handleAddReport}>
              <div style={{ marginBottom: '10px' }}>
                <label>Diagnosis:</label><br/>
                <input style={{width: '95%', padding: '5px'}} value={reportForm.diagnosis} onChange={e => setReportForm({...reportForm, diagnosis: e.target.value})} required/>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Tests:</label><br/>
                <input style={{width: '95%', padding: '5px'}} value={reportForm.tests} onChange={e => setReportForm({...reportForm, tests: e.target.value})} />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Remarks:</label><br/>
                <textarea style={{width: '95%', padding: '5px'}} value={reportForm.remarks} onChange={e => setReportForm({...reportForm, remarks: e.target.value})} />
              </div>
              <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" onClick={() => setShowReportModal(false)} style={{padding: '5px 10px', cursor: 'pointer'}}>Cancel</button>
                <button type="submit" style={{background: 'blue', color: 'white', padding: '5px 10px', cursor: 'pointer', border: 'none'}}>Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
