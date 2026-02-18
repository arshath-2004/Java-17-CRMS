# Setup Guide - Campus Resource Management System

## Prerequisites Check

✅ Java 17 - Installed (OpenJDK 17.0.18)
✅ Node.js 20 - Installed
✅ npm 10.8.2 - Installed
❌ Maven - Not installed (using Maven Wrapper instead)

## Installation Options

### Option 1: Using Maven Wrapper (Recommended - No Maven Installation Required)

The project includes Maven Wrapper which will automatically download Maven.

#### Backend Setup:
```bash
cd backend
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

Backend will run on: http://localhost:8080

#### Frontend Setup:
```bash
cd frontend
npm install
npm run dev
```

Frontend will run on: http://localhost:5173

### Option 2: Install Maven First

If you prefer to install Maven globally:

1. Download Maven from: https://maven.apache.org/download.cgi
2. Extract to C:\Program Files\Apache\maven
3. Add to PATH: C:\Program Files\Apache\maven\bin
4. Verify: `mvn -version`

Then run:
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Option 3: Use IDE (IntelliJ IDEA / Eclipse)

1. Open backend folder in your IDE
2. IDE will auto-detect pom.xml and download dependencies
3. Run CampusResourceManagementApplication.java
4. Backend starts on port 8080

## Database Setup

### Option 1: MySQL (Recommended)

1. Install MySQL 8.0+
2. Start MySQL service
3. The application will auto-create database: `campus_resource_db`
4. Default credentials in application.properties:
   - Username: root
   - Password: root

Update if needed in: `backend/src/main/resources/application.properties`

### Option 2: H2 In-Memory Database (For Testing)

If you don't have MySQL, you can use H2:

1. Update `backend/pom.xml` - Add H2 dependency:
```xml
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

2. Update `application.properties`:
```properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.h2.console.enabled=true
```

## Quick Start Commands

### Start Backend:
```bash
cd backend
.\mvnw.cmd spring-boot:run
```

### Start Frontend:
```bash
cd frontend
npm install
npm run dev
```

### Access Application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080/api
- H2 Console (if using H2): http://localhost:8080/h2-console

## First Time Setup

1. Open http://localhost:5173
2. Click "Register"
3. Create an ADMIN user:
   - Name: Admin User
   - Email: admin@campus.com
   - Password: admin123
   - Role: ADMIN
4. Login with admin credentials
5. Start managing resources and users!

## Troubleshooting

### Port Already in Use

Backend (8080):
```bash
# Find process using port 8080
netstat -ano | findstr :8080
# Kill process
taskkill /PID <PID> /F
```

Frontend (5173):
```bash
# Find process using port 5173
netstat -ano | findstr :5173
# Kill process
taskkill /PID <PID> /F
```

### Maven Wrapper Issues

If mvnw.cmd fails to download:
```bash
# Download manually
curl -o backend\.mvn\wrapper\maven-wrapper.jar https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar
```

### Database Connection Issues

1. Verify MySQL is running:
```bash
mysql -u root -p
```

2. Create database manually:
```sql
CREATE DATABASE campus_resource_db;
```

3. Check credentials in application.properties

### CORS Issues

If frontend can't connect to backend:
1. Verify backend is running on port 8080
2. Check SecurityConfig.java CORS configuration
3. Ensure frontend URL is in allowed origins

## Development Tips

### Hot Reload

Backend:
- Use Spring Boot DevTools (already included)
- Changes auto-reload on save

Frontend:
- Vite provides instant HMR
- Changes reflect immediately

### API Testing

Import `POSTMAN_COLLECTION.json` into Postman:
1. Open Postman
2. Import → Upload Files
3. Select POSTMAN_COLLECTION.json
4. Set {{token}} variable after login

### Database Inspection

MySQL:
```bash
mysql -u root -p
USE campus_resource_db;
SHOW TABLES;
SELECT * FROM users;
```

H2 Console:
- URL: http://localhost:8080/h2-console
- JDBC URL: jdbc:h2:mem:testdb
- Username: sa
- Password: (leave blank)

## Production Deployment

### Backend:
```bash
cd backend
.\mvnw.cmd clean package
java -jar target/resource-management-1.0.0.jar
```

### Frontend:
```bash
cd frontend
npm run build
# Deploy dist/ folder to web server
```

## Need Help?

Check these files:
- README.md - Project overview
- DEMO_SCRIPT.md - Feature walkthrough
- PROJECT_STRUCTURE.md - Code organization
- POSTMAN_COLLECTION.json - API examples
