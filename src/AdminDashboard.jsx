import React, { useEffect, useState } from 'react';
import api from './api';

const CreateUserForm = ({ onUserCreated }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'patient' });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/users', formData);
      alert("User created!");
      setFormData({ name: '', email: '', password: '', role: 'patient' });
      onUserCreated();
    } catch (err) { 
      const errorMessage = err.response?.data?.error || err.response?.data?.message || JSON.stringify(err.response?.data) || err.message;
      alert("Error creating user: " + errorMessage); 
    }
  };

  return (
    <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '5px' }}>
        <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input placeholder="Email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
        <input placeholder="Pass" type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
        <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
          <option value="patient">Patient</option>
          <option value="receptionist">Receptionist</option>
          <option value="doctor">Doctor</option>
        </select>
        <button type="submit" style={{background: '#f2f2f2', color: 'black', cursor: 'pointer'}}>+ Add</button>
      </form>
    </div>
  );
};

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [clinicInfo, setClinicInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const loadAllData = async () => {
    try {
      const [uRes, cRes] = await Promise.all([api.get('/admin/users'), api.get('/admin/clinic')]);
      setUsers(uRes.data);
      setClinicInfo(cRes.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { loadAllData(); }, []);

  // --- LOGOUT FUNCTION ---
  const handleLogout = () => {
    localStorage.clear(); // Clears token and user data
    window.location.href = '/'; // Redirects to login page
  };

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>{clinicInfo?.name} Dashboard</h2>
        <button 
          onClick={handleLogout} 
          style={{ background: '#ff4444', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
      
      <CreateUserForm onUserCreated={loadAllData} />

      <input 
        placeholder="Search by name..." 
        style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} 
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{background: '#f4f4f4'}}>
            <th style={{padding: '10px'}}>Name</th>
            <th style={{padding: '10px'}}>Email</th>
            <th style={{padding: '10px'}}>Role</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(u => (
            <tr key={u.id}>
              <td style={{padding: '10px'}}>{u.name}</td>
              <td style={{padding: '10px'}}>{u.email}</td>
              <td style={{padding: '10px', textTransform: 'capitalize'}}>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;