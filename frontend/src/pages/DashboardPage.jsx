import React, { useEffect, useState } from 'react';
import { dashboardAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();

  useEffect(() => {
    if (isAdmin()) {
      fetchStats();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1 style={{ marginBottom: '30px' }}>Dashboard</h1>
        {isAdmin() && (
          <>
            {loading ? (
              <div className="loading">Loading...</div>
            ) : stats ? (
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>{stats.totalUsers}</h3>
                  <p>Total Users</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.totalResources}</h3>
                  <p>Total Resources</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.totalBookings}</h3>
                  <p>Total Bookings</p>
                </div>
                <div className="stat-card">
                  <h3>{stats.pendingBookings}</h3>
                  <p>Pending Bookings</p>
                </div>
              </div>
            ) : null}
          </>
        )}
        <div className="card">
          <h2>Welcome to Campus Resource Management System</h2>
          <p style={{ marginTop: '16px' }}>
            Use the navigation menu to manage resources, bookings, and users.
          </p>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
