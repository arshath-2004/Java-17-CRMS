# 🚀 START HERE - Campus Resource Management System

## ✅ Current Status

**Frontend**: ✅ RUNNING on http://localhost:5173
**Backend**: ⏳ Ready to start

## 🎯 Quick Start (2 Steps)

### Step 1: Start Backend

Double-click: **`START_BACKEND.cmd`**

Or manually:
```bash
cd backend
.\mvnw.cmd spring-boot:run
```

Wait for: "Started CampusResourceManagementApplication"

### Step 2: Open Application

Open browser: **http://localhost:5173**

## 📝 First Time Setup

1. Click **"Register"**
2. Create admin account:
   - Name: `Admin User`
   - Email: `admin@campus.com`
   - Password: `admin123`
   - Role: **ADMIN**
3. Click **"Login"**
4. Start managing!

## 🎨 What You Can Do

### Admin Dashboard
- View statistics (users, resources, bookings)
- Manage users (CRUD operations)
- Manage resources (Labs, Classrooms, Event Halls)
- Approve/Reject bookings

### Student/Staff
- View available resources
- Create bookings
- View booking status

## 🔧 Troubleshooting

### Backend won't start?

**Issue**: JAVA_HOME error
**Fix**: Edit `backend/run.cmd` and update JAVA_HOME path

**Issue**: Port 8080 in use
**Fix**: 
```bash
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Frontend connection error?

Make sure backend is running on port 8080

## 📚 Documentation

- **README.md** - Full project documentation
- **SETUP_GUIDE.md** - Detailed setup instructions
- **QUICK_START.md** - Quick testing guide
- **DEMO_SCRIPT.md** - 5-minute demo walkthrough
- **PROJECT_STRUCTURE.md** - Code organization
- **POSTMAN_COLLECTION.json** - API testing

## 🗄️ Database

Currently using **H2 in-memory database** (no MySQL needed!)

- Data resets on restart
- Perfect for testing
- H2 Console: http://localhost:8080/h2-console

To use MySQL:
1. Install MySQL
2. Edit `backend/src/main/resources/application.properties`
3. Comment H2, uncomment MySQL section

## 🎉 You're Ready!

1. Start backend: `START_BACKEND.cmd`
2. Open: http://localhost:5173
3. Register as ADMIN
4. Explore the system!

## 💡 Tips

- Frontend auto-reloads on code changes
- Backend shows SQL queries in console
- Check browser console for errors
- Use Postman collection for API testing

---

**Need Help?** Check the documentation files or review the code structure in PROJECT_STRUCTURE.md
