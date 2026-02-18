import React, { useEffect, useState } from 'react';
import { bookingAPI } from '../services/api';
import Navbar from '../components/Navbar';

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchBookings();
  }, [page]);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getAll(page, 10);
      setBookings(response.data.data.content);
      setTotalPages(response.data.data.totalPages);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await bookingAPI.approve(id);
      fetchBookings();
    } catch (error) {
      alert('Approval failed');
    }
  };

  const handleReject = async (id) => {
    try {
      await bookingAPI.reject(id);
      fetchBookings();
    } catch (error) {
      alert('Rejection failed');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1 style={{ marginBottom: '20px' }}>Manage Bookings</h1>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Resource</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.userName}</td>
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
                    <td>
                      {booking.status === 'PENDING' && (
                        <>
                          <button className="btn btn-success" onClick={() => handleApprove(booking.id)} style={{ marginRight: '8px' }}>
                            Approve
                          </button>
                          <button className="btn btn-danger" onClick={() => handleReject(booking.id)}>
                            Reject
                          </button>
                        </>
                      )}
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
      </div>
    </>
  );
};

export default AdminBookingsPage;
