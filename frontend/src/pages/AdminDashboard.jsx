import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchConsultations = async () => {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        navigate('/admin');
        return;
      }

      try {
        const response = await axios.get('http://localhost:5000/api/admin/consultations', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setConsultations(response.data);
      } catch (err) {
        setError('Failed to fetch data. Please login again.');
        localStorage.removeItem('adminToken');
        navigate('/admin');
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
      </div>

      {error && <p style={{ color: '#ff4d4f' }}>{error}</p>}
      
      {loading ? (
        <p>Loading consultations...</p>
      ) : (
        <div className="glass-card table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              {consultations.length > 0 ? (
                consultations.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{new Date(item.created_at).toLocaleString()}</td>
                    <td>{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.purpose}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">No consultations yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
