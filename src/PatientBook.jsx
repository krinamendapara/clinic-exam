import React, { useState } from 'react';
import PatientLayout from './PatientLayout';
import api from './api';

const PatientBook = () => {
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('10:30-10:45');
  const [loading, setLoading] = useState(false);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!date) return alert("Please select a date.");

    setLoading(true);
    try {
      await api.post('/appointments', { appointmentDate: date, timeSlot: slot });
      alert("Appointment Booked Successfully!");
      setDate('');
    } catch (err) {
      console.error("Booking Error:", err.response?.data);
      alert("Error booking: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PatientLayout title="Book Appointment">
      <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '400px' }}>
        <form onSubmit={handleBook}>
          <div style={{ marginBottom: '10px' }}>
            <label>Date:</label><br/>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required style={{ width: '95%', padding: '5px' }} />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Time Slot:</label><br/>
            <select value={slot} onChange={(e) => setSlot(e.target.value)} style={{ width: '100%', padding: '5px' }}>
              <option value="10:30-10:45">10:30-10:45</option>
              <option value="11:00-11:15">11:00-11:15</option>
              <option value="15:45-16:00">15:45-16:00</option>
            </select>
          </div>
          <button type="submit" disabled={loading} style={{ background: '#f2f2f2', color: 'black', border: '1px solid #ccc', padding: '5px 10px', cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? 'Booking...' : 'Book'}
          </button>
        </form>
      </div>
    </PatientLayout>
  );
};

export default PatientBook;
