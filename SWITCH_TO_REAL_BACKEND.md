# 🔄 Switching to Real Backend

## ✅ Steps to Connect Real Backend

### Step 1: Stop Mock Backend
The mock backend has been stopped automatically.

### Step 2: Verify Real Backend is Running
Check the command window where you started the backend.
You should see:
```
Started CampusResourceManagementApplication in X.XXX seconds
```

If you don't see this, start the backend:
```bash
cd backend
.\mvnw.cmd spring-boot:run
```

### Step 3: Clear Browser Data (Important!)
Since you were using mock backend, clear the stored token:

**Option A: Clear in Browser Console**
1. Open browser console (F12)
2. Go to "Application" or "Storage" tab
3. Click "Local Storage" → "http://localhost:5173"
4. Delete "token" and "user" entries
5. Refresh page

**Option B: Logout and Login Again**
1. Click "Logout" button
2. You'll be redirected to login page
3. Login again with your credentials

### Step 4: Refresh Browser
Simply refresh: http://localhost:5173

### Step 5: Register/Login
- If new: Register with ADMIN role
- If existing: Login with your credentials

---

## 🎯 What's Different?

### Mock Backend (Was Using)
- ⚠️ Data in memory (lost on restart)
- ⚠️ No database persistence
- ✅ Instant startup
- ✅ 15 pre-loaded resources

### Real Backend (Now Using)
- ✅ Data persists in H2 database
- ✅ Production-ready Spring Boot
- ✅ Full security with JWT
- ✅ All business rules enforced
- ⚠️ Starts empty (no pre-loaded data)

---

## 📊 Add Sample Resources to Real Backend

After logging in as ADMIN, add some resources:

### Quick Resources to Add:

**Computer Labs:**
1. Computer Lab 1 - LAB - 30
2. Computer Lab 2 - LAB - 25
3. Physics Lab - LAB - 20

**Classrooms:**
1. Classroom A-101 - CLASSROOM - 50
2. Classroom B-201 - CLASSROOM - 40
3. Library Study Room - CLASSROOM - 15

**Event Halls:**
1. Main Auditorium - EVENT_HALL - 200
2. Conference Hall - EVENT_HALL - 100

---

## 🔍 How to Verify Real Backend is Connected

### Check 1: Database Persistence
1. Create a resource
2. Refresh browser
3. Resource should still be there ✅

### Check 2: Business Rules
1. Try to create duplicate booking
2. Should get proper error message ✅

### Check 3: Console Logs
Check backend console for SQL queries being executed

---

## ⚠️ Troubleshooting

### "Registration Failed" or "Login Failed"
**Problem**: Real backend not running
**Solution**: 
```bash
cd backend
.\mvnw.cmd spring-boot:run
```
Wait for "Started CampusResourceManagementApplication"

### "Network Error"
**Problem**: Backend on wrong port
**Solution**: Verify backend is on port 8080

### Old Data Showing
**Problem**: Browser cache
**Solution**: 
1. Logout
2. Clear localStorage (F12 → Application → Local Storage)
3. Login again

---

## 🎉 You're Now Using Real Backend!

**Benefits:**
- ✅ Data persists across restarts
- ✅ Full Spring Boot features
- ✅ Production-ready
- ✅ H2 database with SQL queries
- ✅ Complete security implementation

**Next Steps:**
1. Add some resources
2. Create users
3. Make bookings
4. Test all features!

---

**The real backend is production-ready and fully functional!** 🚀
