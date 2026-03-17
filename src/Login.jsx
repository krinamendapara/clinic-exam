import React, { useState } from 'react';
import api from './api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('enrollment@darshan.ac.in');
  const [password, setPassword] = useState('password123');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      
      // The API returns { token, user: { id, role, clinicId, clinicName ... } }
      const { token, user } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      localStorage.setItem('userData', JSON.stringify(user));

      alert(`Logged in as ${user.role} for ${user.clinicName}`);
      navigate('/dashboard');
    } catch (error) {
      alert("Login failed! Check console for details.");
      console.error(error);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
      <form onSubmit={handleLogin} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h2>Clinic Login</h2>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', marginBottom: '10px' }} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', marginBottom: '10px' }} />
        <button type="submit" style={{ width: '100%', background: 'blue', color: 'white' }}>Login</button>
      </form>
    </div>
  );
};

export default Login;