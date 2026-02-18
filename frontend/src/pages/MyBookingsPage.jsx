import React, { useEffect, useState } from 'react';
import { bookingAPI, resourceAPI } from '../services/api';
import Navbar from '../components/Navbar';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    resourceId: '', bookingDate: '', timeSlot: ''
  });

  useEffect(() => {
    fetchBookings();
    fetchResources();
  }, [page]);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getMyBookings(page, 10);
      setBookings(response.data.data.content);
      setTotalPages(response.data.data.totalPages);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchResources = async () => {
    try {
      const response = await resourceAPI.getAll(0, 100);
      setResources(response.data.data.content);
    } catch (error) {
      console.error('Error fetching resources:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await bookingAPI.create(formData);
      setShowModal(false);
      setFormData({ resourceId: '', bookingDate: '', timeSlot: '' });
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h1>My Bookings</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            Create Booking
          </button>
        </div>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Resource</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.resourceName}</td>
                    <td>{booking.bookingDate}</td>
                    <td>{booking.timeSlot}</td>
                    <td>
                      <span style={{ 
                        padding: '4px 8px', 
                        borderRadius: '4px',
                        background: booking.status === 'APPROVED' ? '#52c41a' : booking.status === 'REJECTED' ? '#ff4d4f' : '#faad14',
                        color: 'white'
                      }}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pagination">
              <button className="btn btn-secondary" onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>
                Previous
              </button>
              <span>Page {page + 1} of {totalPages}</span>
              <button className="btn btn-secondary" onClick={() => setPage(p => p + 1)} disabled={page >= totalPages - 1}>
                Next
              </button>
            </div>
          </div>
        )}
        {showModal && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div className="card" style={{ width: '400px' }}>
              <h2>Create Booking</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Resource</label>
                  <select value={formData.resourceId} onChange={(e) => setFormData({...formData, resourceId: e.target.value})} required>
                    <option value="">Select Resource</option>
                    {resources.filter(r => r.status === 'AVAILABLE').map(resource => (
                      <option key={resource.id} value={resource.id}>
                        {resource.name} ({resource.type})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" value={formData.bookingDate} onChange={(e) => setFormData({...formData, bookingDate: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Time Slot</label>
                  <select value={formData.timeSlot} onChange={(e) => setFormData({...formData, timeSlot: e.target.value})} required>
                    <option value="">Select Time Slot</option>
                    <option value="09:00-10:00">09:00-10:00</option>
                    <option value="10:00-11:00">10:00-11:00</option>
                    <option value="11:00-12:00">11:00-12:00</option>
                    <option value="12:00-13:00">12:00-13:00</option>
                    <option value="13:00-14:00">13:00-14:00</option>
                    <option value="14:00-15:00">14:00-15:00</option>
                    <option value="15:00-16:00">15:00-16:00</option>
                    <option value="16:00-17:00">16:00-17:00</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="submit" className="btn btn-primary">Create</button>
                  <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); setFormData({ resourceId: '', bookingDate: '', timeSlot: '' }); }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MyBookingsPage;
