# ✅ Connect to Real Backend NOW!

## 🎯 Current Status

**Mock Backend**: ✅ STOPPED
**Real Backend**: ⏳ Check if running
**Frontend**: ✅ RUNNING on http://localhost:5173

---

## 🚀 Quick Steps (2 Minutes)

### Step 1: Check Real Backend Status

Look for the command window that shows:
```
Started CampusResourceManagementApplication in X.XXX seconds
```

**If you see this**: ✅ Backend is ready! Go to Step 2.

**If you DON'T see this**: Start backend now:
```bash
cd backend
.\mvnw.cmd spring-boot:run
```
Wait 2-3 minutes for first-time startup.

---

### Step 2: Clear Browser Cache

**Important!** You need to clear old mock backend data:

1. Open browser: http://localhost:5173
2. Press **F12** (open developer tools)
3. Go to **"Application"** tab (or "Storage" in Firefox)
4. Click **"Local Storage"** → **"http://localhost:5173"**
5. Right-click → **"Clear"** (or delete "token" and "user")
6. Close developer tools

---

### Step 3: Refresh & Register

1. **Refresh** the page (F5)
2. Click **"Register"**
3. Fill in:
   ```
   Name:     Admin User
   Email:    admin@campus.com
   Password: admin123
   Phone:    (optional)
   Role:     ADMIN
   ```
4. Click **"Register"**

**You should now be connected to the real backend!** ✅

---

## 🎨 Add Sample Resources

The real backend starts empty. Add some resources:

### Go to Resources Page
Click "Resources" in navigation → Click "Add Resource"

### Add These Resources:

**1. Computer Lab 1**
- Name: Computer Lab 1
- Type: LAB
- Capacity: 30
- Status: AVAILABLE

**2. Classroom A-101**
- Name: Classroom A-101
- Type: CLASSROOM
- Capacity: 50
- Status: AVAILABLE

**3. Main Auditorium**
- Name: Main Auditorium
- Type: EVENT_HALL
- Capacity: 200
- Status: AVAILABLE

---

## ✅ Verify Connection

### Test 1: Data Persistence
1. Create a resource
2. **Refresh browser** (F5)
3. Resource should still be there ✅

If resource disappears, you're still on mock backend!

### Test 2: Check Console
Open backend console and you should see SQL queries like:
```
Hibernate: insert into resources ...
```

---

## 🎉 Benefits of Real Backend

✅ **Data Persists**: Survives browser refresh
✅ **H2 Database**: Real database with SQL
✅ **Full Security**: JWT + BCrypt + Spring Security
✅ **Business Rules**: All validations enforced
✅ **Production Ready**: Enterprise-grade code

---

## ⚠️ Troubleshooting

### "Registration Failed"
**Cause**: Backend not running
**Fix**: Start backend with `mvnw.cmd spring-boot:run`

### Still Seeing Mock Data
**Cause**: Browser cache not cleared
**Fix**: 
1. Logout
2. F12 → Application → Local Storage → Clear
3. Login again

### Port 8080 Error
**Cause**: Another app using port 8080
**Fix**: 
```bash
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

---

## 📊 What's Next?

1. ✅ Connect to real backend (follow steps above)
2. ✅ Add sample resources
3. ✅ Create users (Students, Staff)
4. ✅ Make bookings
5. ✅ Test approval workflow
6. ✅ Demo to users!

---

**Follow the steps above to connect to your production-ready Spring Boot backend!** 🚀
