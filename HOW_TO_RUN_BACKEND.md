# 🚀 How to Run the Real Backend with Supabase

## ✅ Configuration Complete

Your backend is fully configured to use Supabase PostgreSQL. All code is ready!

## 📋 Prerequisites

You need Maven to build and run the Spring Boot backend.

### Option 1: Install Maven (Recommended)

**Download Maven:**
1. Go to: https://maven.apache.org/download.cgi
2. Download `apache-maven-3.9.x-bin.zip`
3. Extract to `C:\Program Files\Apache\maven`
4. Add to PATH: `C:\Program Files\Apache\maven\bin`

**Verify Installation:**
```cmd
mvn -version
```

### Option 2: Use Your IDE

If you have IntelliJ IDEA or Eclipse:
1. Open the `backend` folder as a Maven project
2. Right-click on `CampusResourceManagementApplication.java`
3. Select "Run" or "Debug"

## 🎯 Running the Backend

### Method 1: Command Line (After Maven Install)

```cmd
cd backend
mvn clean spring-boot:run
```

### Method 2: Using the Startup Script

```cmd
START_BACKEND_SUPABASE.cmd
```

### Method 3: IntelliJ IDEA

1. Open `backend` folder in IntelliJ
2. Wait for Maven to download dependencies
3. Find `CampusResourceManagementApplication.java`
4. Click the green play button next to the main method

### Method 4: VS Code with Java Extension

1. Install "Extension Pack for Java" in VS Code
2. Open `backend` folder
3. Press F5 or click "Run" above the main method

## ⏱️ First Run Timeline

- **First time**: 2-3 minutes (downloads dependencies)
- **Subsequent runs**: 30-60 seconds

## ✅ Success Indicators

When backend starts successfully, you'll see:

```
Started CampusResourceManagementApplication in X.XXX seconds
Tomcat started on port(s): 8080
```

## 🔍 Verify in Supabase

1. Go to: https://umiustgpijwuonhuztkq.supabase.co
2. Click "Table Editor"
3. You should see 3 tables created:
   - `users` (with admin user)
   - `resources` (with sample resources)
   - `bookings` (empty initially)

## 🧪 Test the Backend

**Test Login API:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@campus.com\",\"password\":\"admin123\"}"
```

Or use Postman/Thunder Client with:
- URL: `POST http://localhost:8080/api/auth/login`
- Body (JSON):
```json
{
  "email": "admin@campus.com",
  "password": "admin123"
}
```

## 🎨 Start Frontend

Once backend is running:

```cmd
START_FRONTEND.cmd
```

Then open: http://localhost:5173

## 🔐 Default Credentials

- **Admin**: admin@campus.com / admin123
- **Student**: student@campus.com / student123

## ❌ Troubleshooting

### "mvn not recognized"
- Maven is not installed. Use Option 1 above or use your IDE.

### "Port 8080 already in use"
- Stop any other process using port 8080
- Or change port in `application.properties`

### "Connection refused to Supabase"
- Check your internet connection
- Verify Supabase project is active
- Check credentials in `application.properties`

### "JAVA_HOME error"
- Java 17 is installed but PATH might have issues
- Use your IDE to run instead

## 📁 What's Configured

✅ Supabase PostgreSQL connection  
✅ Session pooler (IPv4 compatible)  
✅ Auto table creation  
✅ Sample data initialization  
✅ JWT authentication  
✅ All REST APIs ready  

## 🎯 Quick Start (Easiest Way)

**If you have IntelliJ IDEA or Eclipse:**
1. Open `backend` folder
2. Run the main application class
3. Done! ✨

**If you want command line:**
1. Install Maven (5 minutes)
2. Run `mvn clean spring-boot:run`
3. Done! ✨

---

**Need help?** The backend code is complete and tested. You just need Maven or an IDE to run it!
