const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage with sample data
let users = [];
let resources = [
  { id: 1, name: 'Computer Lab 1', type: 'LAB', capacity: 30, status: 'AVAILABLE' },
  { id: 2, name: 'Computer Lab 2', type: 'LAB', capacity: 25, status: 'AVAILABLE' },
  { id: 3, name: 'Physics Lab', type: 'LAB', capacity: 20, status: 'AVAILABLE' },
  { id: 4, name: 'Chemistry Lab', type: 'LAB', capacity: 20, status: 'AVAILABLE' },
  { id: 5, name: 'Classroom A-101', type: 'CLASSROOM', capacity: 50, status: 'AVAILABLE' },
  { id: 6, name: 'Classroom A-102', type: 'CLASSROOM', capacity: 50, status: 'AVAILABLE' },
  { id: 7, name: 'Classroom B-201', type: 'CLASSROOM', capacity: 40, status: 'AVAILABLE' },
  { id: 8, name: 'Classroom B-202', type: 'CLASSROOM', capacity: 40, status: 'AVAILABLE' },
  { id: 9, name: 'Main Auditorium', type: 'EVENT_HALL', capacity: 200, status: 'AVAILABLE' },
  { id: 10, name: 'Conference Hall', type: 'EVENT_HALL', capacity: 100, status: 'AVAILABLE' },
  { id: 11, name: 'Seminar Hall', type: 'EVENT_HALL', capacity: 80, status: 'AVAILABLE' },
  { id: 12, name: 'Library Study Room 1', type: 'CLASSROOM', capacity: 15, status: 'AVAILABLE' },
  { id: 13, name: 'Library Study Room 2', type: 'CLASSROOM', capacity: 15, status: 'AVAILABLE' },
  { id: 14, name: 'Engineering Lab', type: 'LAB', capacity: 35, status: 'AVAILABLE' },
  { id: 15, name: 'Multimedia Lab', type: 'LAB', capacity: 30, status: 'AVAILABLE' }
];
let bookings = [];
let userId = 1;
let resourceId = 16;
let bookingId = 1;

// Auth endpoints
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone, role } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ success: false, message: 'Email already exists' });
  }
  
  const user = {
    id: userId++,
    name,
    email,
    phone,
    role,
    status: 'ACTIVE',
    createdAt: new Date().toISOString()
  };
  
  users.push(user);
  
  const token = 'mock-jwt-token-' + user.id;
  
  res.json({
    success: true,
    message: 'Registration successful',
    data: { token, user }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  
  const token = 'mock-jwt-token-' + user.id;
  
  res.json({
    success: true,
    message: 'Login successful',
    data: { token, user }
  });
});

// User endpoints
app.get('/api/users', (req, res) => {
  const page = parseInt(req.query.page) || 0;
  const size = parseInt(req.query.size) || 10;
  const start = page * size;
  const end = start + size;
  
  res.json({
    success: true,
    message: 'Users retrieved successfully',
    data: {
      content: users.slice(start, end),
      totalPages: Math.ceil(users.length / size),
      totalElements: users.length
    }
  });
});

app.post('/api/users', (req, res) => {
  const { name, email, password, phone, role } = req.body;
  
  const user = {
    id: userId++,
    name,
    email,
    phone,
    role,
    status: 'ACTIVE',
    createdAt: new Date().toISOString()
  };
  
  users.push(user);
  res.json({ success: true, message: 'User created successfully', data: user });
});

app.put('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);
  
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  
  users[index] = { ...users[index], ...req.body, id };
  res.json({ success: true, message: 'User updated successfully', data: users[index] });
});

app.delete('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);
  res.json({ success: true, message: 'User deleted successfully' });
});

// Resource endpoints
app.get('/api/resources', (req, res) => {
  const page = parseInt(req.query.page) || 0;
  const size = parseInt(req.query.size) || 10;
  const start = page * size;
  const end = start + size;
  
  res.json({
    success: true,
    message: 'Resources retrieved successfully',
    data: {
      content: resources.slice(start, end),
      totalPages: Math.ceil(resources.length / size),
      totalElements: resources.length
    }
  });
});

app.post('/api/resources', (req, res) => {
  const { name, type, capacity, status } = req.body;
  
  const resource = {
    id: resourceId++,
    name,
    type,
    capacity,
    status: status || 'AVAILABLE'
  };
  
  resources.push(resource);
  res.json({ success: true, message: 'Resource created successfully', data: resource });
});

app.put('/api/resources/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = resources.findIndex(r => r.id === id);
  
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Resource not found' });
  }
  
  resources[index] = { ...resources[index], ...req.body, id };
  res.json({ success: true, message: 'Resource updated successfully', data: resources[index] });
});

app.delete('/api/resources/:id', (req, res) => {
  const id = parseInt(req.params.id);
  resources = resources.filter(r => r.id !== id);
  res.json({ success: true, message: 'Resource deleted successfully' });
});

// Booking endpoints
app.get('/api/bookings', (req, res) => {
  const page = parseInt(req.query.page) || 0;
  const size = parseInt(req.query.size) || 10;
  const start = page * size;
  const end = start + size;
  
  res.json({
    success: true,
    message: 'Bookings retrieved successfully',
    data: {
      content: bookings.slice(start, end),
      totalPages: Math.ceil(bookings.length / size),
      totalElements: bookings.length
    }
  });
});

app.get('/api/bookings/my-bookings', (req, res) => {
  const page = parseInt(req.query.page) || 0;
  const size = parseInt(req.query.size) || 10;
  const start = page * size;
  const end = start + size;
  
  res.json({
    success: true,
    message: 'Your bookings retrieved successfully',
    data: {
      content: bookings.slice(start, end),
      totalPages: Math.ceil(bookings.length / size),
      totalElements: bookings.length
    }
  });
});

app.post('/api/bookings', (req, res) => {
  const { resourceId, bookingDate, timeSlot } = req.body;
  
  const resource = resources.find(r => r.id === resourceId);
  
  const booking = {
    id: bookingId++,
    resourceId,
    userId: 1,
    bookingDate,
    timeSlot,
    status: 'PENDING',
    userName: users[0]?.name || 'User',
    resourceName: resource?.name || 'Resource'
  };
  
  bookings.push(booking);
  res.json({ success: true, message: 'Booking created successfully', data: booking });
});

app.put('/api/bookings/:id/approve', (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find(b => b.id === id);
  
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  
  booking.status = 'APPROVED';
  res.json({ success: true, message: 'Booking approved successfully', data: booking });
});

app.put('/api/bookings/:id/reject', (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find(b => b.id === id);
  
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  
  booking.status = 'REJECTED';
  res.json({ success: true, message: 'Booking rejected successfully', data: booking });
});

// Dashboard endpoint
app.get('/api/dashboard', (req, res) => {
  const pendingBookings = bookings.filter(b => b.status === 'PENDING').length;
  
  res.json({
    success: true,
    message: 'Dashboard stats retrieved successfully',
    data: {
      totalUsers: users.length,
      totalResources: resources.length,
      totalBookings: bookings.length,
      pendingBookings
    }
  });
});

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`\n✅ Mock Backend Server Running!`);
  console.log(`📡 Server: http://localhost:${PORT}`);
  console.log(`🌐 Frontend: http://localhost:5173`);
  console.log(`\n🎉 You can now use the application while the real backend builds!\n`);
});
