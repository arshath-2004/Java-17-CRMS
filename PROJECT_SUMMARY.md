# Campus Resource Management System - Project Summary

## 🎯 Project Overview

A complete enterprise-grade full-stack application for managing campus resources, bookings, and users with role-based access control, built following official backend challenge requirements.

## ✅ Deliverables Completed

### 1. Complete Backend (Spring Boot)
- ✅ Java 17+ with Spring Boot 3.2.0
- ✅ Layered architecture (Controller/Service/Repository/Entity/DTO/Exception/Config)
- ✅ 3 Core modules: User Management, Resource Management, Booking System
- ✅ JWT Authentication & Spring Security
- ✅ BCrypt password encryption
- ✅ MySQL + H2 database support
- ✅ Pagination & filtering
- ✅ Global exception handling
- ✅ Input validation
- ✅ Soft delete for users
- ✅ Business rule enforcement

### 2. Complete Frontend (React + Vite)
- ✅ React 18 with Vite build tool
- ✅ 7 pages (Login, Register, Dashboard, Users, Resources, My Bookings, Admin Bookings)
- ✅ Context API for state management
- ✅ Protected routes with role-based access
- ✅ Axios with interceptors
- ✅ JWT token management
- ✅ Clean, responsive UI
- ✅ Form validation & error handling
- ✅ Loading states & pagination

### 3. Documentation
- ✅ README.md - Complete project documentation
- ✅ SETUP_GUIDE.md - Detailed setup instructions
- ✅ QUICK_START.md - Quick testing guide
- ✅ START_HERE.md - Immediate start guide
- ✅ DEMO_SCRIPT.md - 5-minute demo walkthrough
- ✅ PROJECT_STRUCTURE.md - Folder structure diagram
- ✅ POSTMAN_COLLECTION.json - Complete API collection

### 4. Startup Scripts
- ✅ START_BACKEND.cmd - Backend launcher
- ✅ START_FRONTEND.cmd - Frontend launcher
- ✅ Maven wrapper (mvnw.cmd) - No Maven installation needed

## 📋 Features Implemented

### Module 1: User Management
- ✅ Register & Login with JWT
- ✅ Create User (Admin only)
- ✅ Get All Users with pagination
- ✅ Get User by ID
- ✅ Update User
- ✅ Soft Delete User
- ✅ Filter by status (ACTIVE/INACTIVE)
- ✅ Email uniqueness validation
- ✅ Role enum (STUDENT/STAFF/ADMIN)
- ✅ BCrypt password encryption

### Module 2: Resource Management
- ✅ Create Resource (Admin only)
- ✅ Get All Resources with pagination
- ✅ Get Resource by ID
- ✅ Update Resource
- ✅ Delete Resource
- ✅ Type enum (LAB/CLASSROOM/EVENT_HALL)
- ✅ Status enum (AVAILABLE/UNAVAILABLE)
- ✅ Capacity validation (positive numbers)

### Module 3: Booking System
- ✅ Create Booking (Student/Staff)
- ✅ Get All Bookings (Admin)
- ✅ Get My Bookings (User)
- ✅ Approve Booking (Admin)
- ✅ Reject Booking (Admin)
- ✅ Status enum (PENDING/APPROVED/REJECTED)
- ✅ No double booking (same resource + date + time)
- ✅ One booking per user per resource per day
- ✅ Database-level unique constraints

### Additional Features
- ✅ Dashboard API with statistics
- ✅ Total users, resources, bookings, pending bookings
- ✅ Global exception handling
- ✅ Clean REST response format
- ✅ Proper DTO usage
- ✅ CORS configuration
- ✅ Role-based access control

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    role ENUM('STUDENT', 'STAFF', 'ADMIN') NOT NULL,
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL,
    created_at TIMESTAMP NOT NULL,
    deleted BOOLEAN DEFAULT FALSE
);
```

### Resources Table
```sql
CREATE TABLE resources (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    type ENUM('LAB', 'CLASSROOM', 'EVENT_HALL') NOT NULL,
    capacity INT NOT NULL CHECK (capacity > 0),
    status ENUM('AVAILABLE', 'UNAVAILABLE') NOT NULL
);
```

### Bookings Table
```sql
CREATE TABLE bookings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    resource_id BIGINT NOT NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(50) NOT NULL,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (resource_id) REFERENCES resources(id),
    UNIQUE (resource_id, booking_date, time_slot),
    UNIQUE (user_id, resource_id, booking_date)
);
```

## 🔐 Security Implementation

1. **JWT Authentication**
   - Token generation on login/register
   - Token validation on each request
   - 24-hour token expiration

2. **Password Security**
   - BCrypt encryption
   - No plain text storage

3. **Role-Based Access Control**
   - ADMIN: Full access
   - STAFF: Create bookings, view resources
   - STUDENT: Create bookings, view resources

4. **Protected Endpoints**
   - JWT filter on all /api/* endpoints
   - Role-based method security
   - CORS configuration

## 📁 Project Structure

```
campus-resource-management/
├── backend/                    # Spring Boot Backend
│   ├── src/main/java/com/campus/
│   │   ├── controller/        # REST API endpoints
│   │   ├── service/           # Business logic
│   │   ├── repository/        # Data access
│   │   ├── entity/            # JPA entities
│   │   ├── dto/               # Data transfer objects
│   │   ├── exception/         # Exception handling
│   │   ├── config/            # Security config
│   │   ├── filter/            # JWT filter
│   │   └── util/              # JWT utility
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   ├── mvnw.cmd              # Maven wrapper
│   └── run.cmd               # Startup script
├── frontend/                  # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── context/          # Auth context
│   │   └── routes/           # Protected routes
│   ├── package.json
│   └── vite.config.js
├── START_BACKEND.cmd         # Backend launcher
├── START_FRONTEND.cmd        # Frontend launcher
├── START_HERE.md             # Quick start guide
├── README.md                 # Main documentation
├── SETUP_GUIDE.md            # Setup instructions
├── QUICK_START.md            # Quick test guide
├── DEMO_SCRIPT.md            # Demo walkthrough
├── PROJECT_STRUCTURE.md      # Code organization
└── POSTMAN_COLLECTION.json   # API testing
```

## 🚀 How to Run

### Quick Start (3 Commands)

1. **Start Frontend** (Already Running):
   ```bash
   cd frontend
   npm run dev
   ```
   Access: http://localhost:5173

2. **Start Backend**:
   ```bash
   cd backend
   .\mvnw.cmd spring-boot:run
   ```
   Access: http://localhost:8080

3. **Open Application**:
   - Browser: http://localhost:5173
   - Register as ADMIN
   - Start using!

## 🧪 Testing

### Manual Testing
1. Register users with different roles
2. Create resources (Labs, Classrooms, Event Halls)
3. Make bookings as Student/Staff
4. Approve/Reject as Admin
5. Test business rules (double booking prevention)

### API Testing
- Import `POSTMAN_COLLECTION.json` into Postman
- Test all endpoints
- Verify authentication
- Check role-based access

## 🎯 Business Rules Enforced

1. ✅ No double booking (same resource + date + time)
2. ✅ One booking per user per resource per day
3. ✅ Database-level unique constraints
4. ✅ Email uniqueness for users
5. ✅ Positive capacity for resources
6. ✅ Role-based access control
7. ✅ Soft delete for users

## 📊 API Endpoints

### Authentication
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user

### Users (Admin only)
- POST `/api/users` - Create user
- GET `/api/users` - Get all users (pagination)
- GET `/api/users/{id}` - Get user by ID
- PUT `/api/users/{id}` - Update user
- DELETE `/api/users/{id}` - Delete user (soft)

### Resources
- POST `/api/resources` - Create resource (Admin)
- GET `/api/resources` - Get all resources
- GET `/api/resources/{id}` - Get resource by ID
- PUT `/api/resources/{id}` - Update resource (Admin)
- DELETE `/api/resources/{id}` - Delete resource (Admin)

### Bookings
- POST `/api/bookings` - Create booking (Student/Staff)
- GET `/api/bookings` - Get all bookings (Admin)
- GET `/api/bookings/my-bookings` - Get user bookings
- PUT `/api/bookings/{id}/approve` - Approve (Admin)
- PUT `/api/bookings/{id}/reject` - Reject (Admin)

### Dashboard
- GET `/api/dashboard` - Get statistics (Admin)

## 🎨 UI Pages

1. **Login Page** - User authentication
2. **Register Page** - New user registration
3. **Dashboard Page** - Statistics overview
4. **Users Page** - User management (Admin)
5. **Resources Page** - Resource management
6. **My Bookings Page** - User bookings
7. **Admin Bookings Page** - Booking approval (Admin)

## 🏆 Technical Highlights

### Backend
- Clean layered architecture
- Dependency injection
- Transaction management
- Exception handling
- Input validation
- Pagination support
- Soft delete pattern
- JWT security

### Frontend
- Component reusability
- Context API state management
- Protected routes
- Axios interceptors
- Error handling
- Loading states
- Form validation
- Responsive design

## 📦 Dependencies

### Backend
- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- JWT (jjwt 0.12.3)
- Lombok
- H2 Database
- MySQL Connector
- Validation API

### Frontend
- React 18.2.0
- React Router 6.20.0
- Axios 1.6.2
- Vite 5.0.8

## 🎓 Learning Outcomes

This project demonstrates:
- Full-stack development
- RESTful API design
- JWT authentication
- Role-based access control
- Database design with constraints
- React state management
- Protected routing
- Error handling
- Input validation
- Clean code architecture

## 🚀 Production Ready

- ✅ Security implemented
- ✅ Error handling
- ✅ Input validation
- ✅ Database constraints
- ✅ Transaction management
- ✅ Logging configured
- ✅ CORS configured
- ✅ Clean architecture
- ✅ Documentation complete
- ✅ API testing ready

## 📝 Next Steps

1. Start the backend: `START_BACKEND.cmd`
2. Open: http://localhost:5173
3. Register as ADMIN
4. Explore all features
5. Test with Postman
6. Review code structure
7. Customize as needed

## 🎉 Conclusion

Complete, production-ready Campus Resource Management System with all required features, comprehensive documentation, and easy setup. Ready for demo, testing, and deployment!
