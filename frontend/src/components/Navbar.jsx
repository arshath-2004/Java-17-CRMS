import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">Campus Resource Management</div>
      <div className="navbar-menu">
        <Link to="/dashboard">Dashboard</Link>
        {isAdmin() && <Link to="/users">Users</Link>}
        <Link to="/resources">Resources</Link>
        {!isAdmin() && <Link to="/bookings">My Bookings</Link>}
        {isAdmin() && <Link to="/admin/bookings">Manage Bookings</Link>}
        <span style={{ color: '#fff' }}>Welcome, {user?.name}</span>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
