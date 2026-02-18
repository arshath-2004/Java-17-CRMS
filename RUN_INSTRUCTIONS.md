# ✅ SYSTEM STATUS & RUN INSTRUCTIONS

## 🎉 CURRENT STATUS

### Frontend: ✅ RUNNING
- **URL**: http://localhost:5173
- **Status**: Active and ready to use!
- **Process**: Running in background

### Backend: ⏳ READY TO START
- **Port**: 8080
- **Database**: H2 (in-memory, no MySQL needed)
- **Status**: Ready to launch

---

## 🚀 START BACKEND (Choose One Method)

### Method 1: Using Command Line (Recommended)

Open a new terminal/command prompt and run:

```bash
cd backend
mvnw.cmd spring-boot:run
```

**Note**: First time will download Maven (~10MB). Be patient!

### Method 2: Using IDE (IntelliJ IDEA / Eclipse / VS Code)

1. Open `backend` folder in your IDE
2. Wait for Maven dependencies to download
3. Run `CampusResourceManagementApplication.java`
4. Backend starts on port 8080

### Method 3: Install Maven First

If mvnw.cmd has issues:

1. Download Maven: https://maven.apache.org/download.cgi
2. Extract to: `C:\Program Files\Apache\maven`
3. Add to PATH: `C:\Program Files\Apache\maven\bin`
4. Restart terminal
5. Run:
```bash
cd backend
mvn spring-boot:run
```

---

## 📱 ACCESS THE APPLICATION

Once backend starts (you'll see "Started CampusResourceManagementApplication"):

1. **Open Browser**: http://localhost:5173
2. **Click "Register"**
3. **Create Admin Account**:
   - Name: `Admin User`
   - Email: `admin@campus.com`
   - Password: `admin123`
   - Role: **ADMIN**
4. **Login** and start exploring!

---

## 🎯 WHAT YOU CAN DO

### As ADMIN:
✅ View Dashboard (statistics)
✅ Manage Users (Create/Edit/Delete)
✅ Manage Resources (Labs, Classrooms, Event Halls)
✅ Approve/Reject Bookings

### As STUDENT/STAFF:
✅ View Resources
✅ Create Bookings
✅ View My Bookings
✅ Check Booking Status

---

## 🔧 TROUBLESHOOTING

### Backend Won't Start?

**Problem**: JAVA_HOME error
**Solution**: Set JAVA_HOME manually:
```bash
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot
cd backend
mvnw.cmd spring-boot:run
```

**Problem**: Port 8080 already in use
**Solution**: Kill the process:
```bash
netstat -ano | findstr :8080
taskkill /PID <PID_NUMBER> /F
```

**Problem**: Maven wrapper download fails
**Solution**: Use IDE or install Maven manually (see Method 3 above)

### Frontend Shows Connection Error?

Make sure backend is running on port 8080. Check terminal for:
```
Started CampusResourceManagementApplication in X.XXX seconds
```

### Can't Access http://localhost:5173?

Frontend is running! Just open the URL in your browser.

---

## 📊 TEST THE SYSTEM

### Step 1: Create Resources (Admin)
1. Login as admin
2. Go to "Resources"
3. Add:
   - Computer Lab 1 (LAB, capacity: 30)
   - Classroom A (CLASSROOM, capacity: 50)
   - Main Hall (EVENT_HALL, capacity: 200)

### Step 2: Create Users (Admin)
1. Go to "Users"
2. Add students and staff members

### Step 3: Make Bookings (Student)
1. Logout and login as student
2. Go to "My Bookings"
3. Click "Create Booking"
4. Select resource, date, and time slot
5. Submit

### Step 4: Approve Bookings (Admin)
1. Login as admin
2. Go to "Manage Bookings"
3. Approve or reject pending bookings

---

## 🗄️ DATABASE INFO

**Currently Using**: H2 In-Memory Database
- No MySQL installation needed
- Data resets on restart
- Perfect for testing

**H2 Console**: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:campusdb`
- Username: `sa`
- Password: (leave blank)

**To Use MySQL**:
1. Install MySQL 8.0+
2. Edit `backend/src/main/resources/application.properties`
3. Comment H2 section, uncomment MySQL section
4. Update credentials if needed

---

## 📚 DOCUMENTATION

- **README_FIRST.txt** - Visual quick start guide
- **PROJECT_SUMMARY.md** - Complete project overview
- **README.md** - Full documentation
- **SETUP_GUIDE.md** - Detailed setup
- **DEMO_SCRIPT.md** - 5-minute demo
- **POSTMAN_COLLECTION.json** - API testing

---

## 🎉 YOU'RE ALMOST THERE!

**Current Status**:
- ✅ Frontend: Running on http://localhost:5173
- ⏳ Backend: Ready to start (follow instructions above)

**Next Step**: Start the backend using one of the methods above, then open http://localhost:5173 in your browser!

---

## 💡 QUICK TIP

If you have IntelliJ IDEA or Eclipse:
1. Open the `backend` folder
2. Right-click `CampusResourceManagementApplication.java`
3. Click "Run"
4. Done! ✅

This is the easiest way to start the backend!
