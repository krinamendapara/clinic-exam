import React from 'react';

const Dashboard = () => {
  const role = localStorage.getItem('role');
  const userData = JSON.parse(localStorage.getItem('userData'));

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar - Simple Navigation */}
      <nav style={{ width: '250px', background: '#f4f4f4', padding: '20px' }}>
        <h3>{userData?.clinicName}</h3>
        <hr />
        <p>Logged in as: <strong>{role}</strong></p>
        
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {role === 'admin' && <li>Manage Users</li>}
          {role === 'patient' && <li>My Appointments</li>}
          {role === 'doctor' && <li>Patient Queue</li>}
          {role === 'receptionist' && <li>Manage Daily Queue</li>}
        </ul>
        
        <button onClick={() => { localStorage.clear(); window.location.href='/login'; }}>
          Logout
        </button>
      </nav>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '40px' }}>
        <h1>Welcome, {userData?.name}</h1>
        {/* This is where we will inject the role-specific components next */}
        <div style={{ marginTop: '20px', border: '1px dashed #ccc', padding: '20px' }}>
            {renderRoleSpecificContent(role)}
        </div>
      </main>
    </div>
  );
};

// Helper to switch views
const renderRoleSpecificContent = (role) => {
  switch(role) {
    case 'admin': return <p>Admin: You can create doctors and receptionists here.</p>;
    case 'doctor': return <p>Doctor: Here is your queue of patients for today.</p>;
    case 'receptionist': return <p>Receptionist: Manage the clinic check-ins here.</p>;
    case 'patient': return <p>Patient: Book or view your medical appointments.</p>;
    default: return <p>Loading permissions...</p>;
  }
};

export default Dashboard;