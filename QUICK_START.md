# Quick Start Guide - No MySQL Required!

## ✅ What's Running

Frontend is already running on: **http://localhost:5173**

## 🚀 Start Backend (2 Options)

### Option 1: With H2 Database (No MySQL needed - Recommended for Quick Test)

1. Update backend to use H2 (in-memory database):

```bash
# Already configured! Just run:
cd backend
.\mvnw.cmd spring-boot:run
```

The backend will:
- Auto-download Maven (first time only)
- Use H2 in-memory database
- Start on http://localhost:8080

### Option 2: With MySQL (For Production)

1. Install MySQL 8.0+
2. Start MySQL service
3. Run backend:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

## 📱 Access the Application

1. Open browser: **http://localhost:5173**
2. Click "Register"
3. Create admin account:
   - Name: Admin User
   - Email: admin@campus.com
   - Password: admin123
   - Role: **ADMIN**
4. Login and start using!

## 🎯 What You Can Do

### As ADMIN:
- View Dashboard with statistics
- Manage Users (Create/Edit/Delete)
- Manage Resources (Labs, Classrooms, Event Halls)
- Approve/Reject Bookings

### As STUDENT/STAFF:
- View available resources
- Create bookings
- View your bookings
- Check booking status

## 🔧 Troubleshooting

### Backend won't start?

Check if port 8080 is free:
```bash
netstat -ano | findstr :8080
```

### Frontend shows connection error?

Make sure backend is running on port 8080

### Maven wrapper download slow?

First time will download Maven (~10MB). Be patient!

## 📊 Test the System

1. **Create Resources** (Admin):
   - Computer Lab 1 (LAB, capacity: 30)
   - Classroom A (CLASSROOM, capacity: 50)
   - Main Hall (EVENT_HALL, capacity: 200)

2. **Create Users** (Admin):
   - Add some students and staff

3. **Make Bookings** (Student):
   - Login as student
   - Book a resource for tomorrow
   - Select time slot

4. **Approve Bookings** (Admin):
   - Login as admin
   - Go to Manage Bookings
   - Approve pending bookings

## 🎉 You're All Set!

The system is now running with:
- ✅ Frontend: React + Vite
- ✅ Backend: Spring Boot + H2
- ✅ Security: JWT Authentication
- ✅ Features: Full CRUD operations

Enjoy exploring the Campus Resource Management System!
