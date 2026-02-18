# 🚀 APPLICATION IS RUNNING!

## ✅ Both Backend and Frontend are Live

### Backend (Spring Boot)
- **Status**: ✅ Running
- **URL**: http://localhost:8080
- **Database**: Supabase PostgreSQL (Connected)
- **Process**: Running in background

### Frontend (React + Vite)
- **Status**: ✅ Running
- **URL**: http://localhost:5173
- **Process**: Running in background

## 🎯 Quick Start

### 1. Open the Application
Open your browser and go to:
```
http://localhost:5173
```

### 2. Login with Admin Account
- **Email**: admin@campus.com
- **Password**: admin123

### 3. Test the Features

**As Admin, you can:**
- View dashboard statistics
- Manage users (create, update, delete)
- Manage resources (create, update, delete)
- View and approve/reject all bookings

**As Student/Staff, you can:**
- View available resources
- Create bookings
- View your bookings
- See booking status (Pending/Approved/Rejected)

## 📋 Test Workflow

1. **Login** as admin (admin@campus.com / admin123)
2. **View Dashboard** - See statistics
3. **Go to Resources** - View the 6 pre-loaded resources
4. **Create a Booking** - Book a resource for a specific date/time
5. **Go to Manage Bookings** - Approve or reject bookings
6. **Go to Users** - View all users
7. **Register a new user** - Logout and register as a student
8. **Login as student** - Test student features

## 🔐 Test Accounts

**Admin:**
- Email: admin@campus.com
- Password: admin123
- Can access: Everything

**Create your own Student/Staff:**
1. Logout
2. Click "Register"
3. Fill the form with role STUDENT or STAFF
4. Login with new credentials

## 📊 Verify in Supabase

1. Go to: https://umiustgpijwuonhuztkq.supabase.co
2. Click "Table Editor"
3. View your data in real-time:
   - **users** table - All registered users
   - **resources** table - All resources
   - **bookings** table - All bookings

Every action you take in the app updates the Supabase database!

## 🛑 How to Stop

**Stop Frontend:**
- Press `Ctrl+C` in the terminal running frontend
- Or close the terminal

**Stop Backend:**
- Press `Ctrl+C` in the terminal running backend
- Or close the terminal

## 🔄 How to Restart

**Restart Backend:**
```cmd
powershell -ExecutionPolicy Bypass -File start-backend-supabase.ps1
```

**Restart Frontend:**
```cmd
cd frontend
npm run dev
```

## 🧪 API Testing (Optional)

You can also test the API directly using Postman or curl:

**Login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@campus.com\",\"password\":\"admin123\"}"
```

**Get Resources (with token):**
```bash
curl -X GET http://localhost:8080/api/resources \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📱 Application URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api
- **Supabase Dashboard**: https://umiustgpijwuonhuztkq.supabase.co

## 🎉 Everything is Working!

Your full-stack Campus Resource Management System is now live with:
- ✅ Real backend (Spring Boot)
- ✅ Real database (Supabase PostgreSQL)
- ✅ Modern frontend (React + Vite)
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Complete CRUD operations
- ✅ Booking management system

**Enjoy testing your application!** 🚀
