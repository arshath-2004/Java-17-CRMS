# 🎬 LIVE DEMO GUIDE - Campus Resource Management System

## 📋 Pre-Demo Checklist

✅ Backend running (PowerShell window open with "Started CampusResourceManagementApplication")
✅ Frontend running on http://localhost:5173
✅ Browser ready

---

## 🎯 DEMO FLOW (10 Minutes)

### PART 1: Registration & Login (2 minutes)

#### Step 1: Open the Application
1. Open browser
2. Navigate to: **http://localhost:5173**
3. You'll see the **Login Page**

**Say to User**: 
> "This is our Campus Resource Management System. Let me show you how it works. First, we need to create an admin account."

#### Step 2: Register as Admin
1. Click **"Register"** link
2. Fill in the form:
   ```
   Name:     Admin User
   Email:    admin@campus.com
   Password: admin123
   Phone:    1234567890 (or leave blank)
   Role:     ADMIN (select from dropdown)
   ```
3. Click **"Register"** button

**Say to User**:
> "I'm registering as an ADMIN user. The system supports three roles: ADMIN, STAFF, and STUDENT, each with different permissions."

#### Step 3: Automatic Login
- After registration, you're automatically logged in
- You'll be redirected to the **Dashboard**

---

### PART 2: Dashboard Overview (1 minute)

**You'll see**:
- Navigation bar at top with: Dashboard, Users, Resources, Manage Bookings
- Welcome message
- 4 Statistics Cards showing:
  - Total Users: 1
  - Total Resources: 0
  - Total Bookings: 0
  - Pending Bookings: 0

**Say to User**:
> "This is the admin dashboard. It shows real-time statistics about users, resources, and bookings. Right now we just have one user - the admin account we just created. Let me show you how to add more users and resources."

---

### PART 3: User Management (2 minutes)

#### Step 1: Navigate to Users
1. Click **"Users"** in the navigation bar
2. You'll see a table with your admin user

**Say to User**:
> "As an admin, I can manage all users in the system. Let me create a student account."

#### Step 2: Create a Student User
1. Click **"Add User"** button
2. Fill in the modal form:
   ```
   Name:     John Student
   Email:    john@student.com
   Password: student123
   Phone:    9876543210
   Role:     STUDENT
   ```
3. Click **"Save"**

**Say to User**:
> "I just created a student account. Students can view resources and create bookings, but they can't manage users or approve bookings."

#### Step 3: Create a Staff User
1. Click **"Add User"** again
2. Fill in:
   ```
   Name:     Jane Staff
   Email:    jane@staff.com
   Password: staff123
   Phone:    5551234567
   Role:     STAFF
   ```
3. Click **"Save"**

**Show the table**: Now you have 3 users with different roles

---

### PART 4: Resource Management (2 minutes)

#### Step 1: Navigate to Resources
1. Click **"Resources"** in the navigation bar
2. Empty table (no resources yet)

**Say to User**:
> "Now let's add some campus resources that users can book. We support three types: Labs, Classrooms, and Event Halls."

#### Step 2: Create a Computer Lab
1. Click **"Add Resource"** button
2. Fill in:
   ```
   Name:     Computer Lab 1
   Type:     LAB
   Capacity: 30
   Status:   AVAILABLE
   ```
3. Click **"Save"**

#### Step 3: Create a Classroom
1. Click **"Add Resource"**
2. Fill in:
   ```
   Name:     Classroom A
   Type:     CLASSROOM
   Capacity: 50
   Status:   AVAILABLE
   ```
3. Click **"Save"**

#### Step 4: Create an Event Hall
1. Click **"Add Resource"**
2. Fill in:
   ```
   Name:     Main Auditorium
   Type:     EVENT_HALL
   Capacity: 200
   Status:   AVAILABLE
   ```
3. Click **"Save"**

**Show the table**: Now you have 3 resources available for booking

---

### PART 5: Student View - Creating Bookings (2 minutes)

#### Step 1: Logout and Login as Student
1. Click **"Logout"** button in navigation
2. You're back at Login page
3. Login with:
   ```
   Email:    john@student.com
   Password: student123
   ```

**Say to User**:
> "Now I'm logged in as a student. Notice the navigation menu is different - students can't see Users or Manage Bookings."

#### Step 2: View Resources
1. Click **"Resources"** in navigation
2. You can see all available resources
3. But no "Add Resource" button (students can't create resources)

**Say to User**:
> "Students can view all available resources but can't add or edit them."

#### Step 3: Create a Booking
1. Click **"My Bookings"** in navigation
2. Click **"Create Booking"** button
3. Fill in the modal:
   ```
   Resource:  Computer Lab 1
   Date:      (select tomorrow's date)
   Time Slot: 09:00-10:00
   ```
4. Click **"Create"**

**Say to User**:
> "I just created a booking request. The status is PENDING because it needs admin approval. Let me create another booking."

#### Step 4: Create Another Booking
1. Click **"Create Booking"** again
2. Fill in:
   ```
   Resource:  Classroom A
   Date:      (select tomorrow's date)
   Time Slot: 14:00-15:00
   ```
3. Click **"Create"**

**Show the table**: 2 bookings, both with PENDING status (yellow badge)

---

### PART 6: Admin Approval (2 minutes)

#### Step 1: Logout and Login as Admin
1. Click **"Logout"**
2. Login with:
   ```
   Email:    admin@campus.com
   Password: admin123
   ```

**Say to User**:
> "Now I'm back as admin. Let me check the pending bookings."

#### Step 2: View Dashboard
1. Click **"Dashboard"**
2. Notice the statistics updated:
   - Total Users: 3
   - Total Resources: 3
   - Total Bookings: 2
   - Pending Bookings: 2

**Say to User**:
> "The dashboard shows real-time statistics. We now have 2 pending bookings that need approval."

#### Step 3: Manage Bookings
1. Click **"Manage Bookings"** in navigation
2. You'll see both pending bookings with user names and resource details

**Say to User**:
> "As an admin, I can see all bookings from all users. Let me approve one and reject another to show you both workflows."

#### Step 4: Approve First Booking
1. Find the Computer Lab 1 booking
2. Click **"Approve"** button
3. Status changes to APPROVED (green badge)

**Say to User**:
> "I approved the Computer Lab booking. The student will now see this as approved."

#### Step 5: Reject Second Booking
1. Find the Classroom A booking
2. Click **"Reject"** button
3. Status changes to REJECTED (red badge)

**Say to User**:
> "I rejected the Classroom booking. Maybe there's a conflict or maintenance scheduled."

---

### PART 7: Business Rules Demo (1 minute)

#### Step 1: Test Double Booking Prevention
1. Logout and login as student (john@student.com)
2. Click **"My Bookings"**
3. Try to create a booking:
   ```
   Resource:  Computer Lab 1
   Date:      (same date as approved booking)
   Time Slot: 09:00-10:00 (same time slot)
   ```
4. Click **"Create"**
5. **Error message appears**: "Resource already booked for this time slot"

**Say to User**:
> "The system prevents double booking. Since Computer Lab 1 is already booked for 9-10 AM, no one else can book it for that time."

#### Step 2: Test One Booking Per Day Rule
1. Try to create another booking:
   ```
   Resource:  Computer Lab 1 (same resource)
   Date:      (same date)
   Time Slot: 10:00-11:00 (different time)
   ```
2. Click **"Create"**
3. **Error message**: "You have already booked this resource for this date"

**Say to User**:
> "The system also enforces that each user can only book the same resource once per day, preventing resource hogging."

---

### PART 8: Additional Features Demo (Optional)

#### Edit Resource (Admin)
1. Login as admin
2. Go to Resources
3. Click **"Edit"** on any resource
4. Change capacity or status
5. Click **"Save"**

#### Edit User (Admin)
1. Go to Users
2. Click **"Edit"** on any user
3. Change name or role
4. Click **"Save"**

#### Pagination
1. If you have more than 10 items, show pagination controls
2. Click "Next" and "Previous" buttons

#### Filter Users by Status
1. Go to Users page
2. Use status filter dropdown (if implemented)

---

## 🎯 KEY POINTS TO EMPHASIZE

### Security Features
✅ JWT token-based authentication
✅ Role-based access control (ADMIN/STAFF/STUDENT)
✅ Password encryption (BCrypt)
✅ Protected routes and API endpoints

### Business Logic
✅ No double booking (same resource + date + time)
✅ One booking per user per resource per day
✅ Database-level unique constraints
✅ Soft delete for users

### User Experience
✅ Clean, responsive UI
✅ Real-time statistics
✅ Color-coded status badges
✅ Modal forms for quick actions
✅ Pagination for large datasets
✅ Error handling with user-friendly messages

### Technical Architecture
✅ Spring Boot backend with layered architecture
✅ React frontend with Context API
✅ RESTful API design
✅ H2 in-memory database (easily switchable to MySQL)
✅ Complete CRUD operations

---

## 📝 DEMO SCRIPT SUMMARY

1. **Register** as admin → Show dashboard
2. **Create users** (student, staff) → Show user management
3. **Create resources** (lab, classroom, hall) → Show resource management
4. **Login as student** → Create bookings
5. **Login as admin** → Approve/reject bookings
6. **Test business rules** → Show validation
7. **Show statistics** → Dashboard updates in real-time

---

## 🎉 CLOSING REMARKS

**Say to User**:
> "This is a complete, production-ready Campus Resource Management System with:
> - Full authentication and authorization
> - Role-based access control
> - Business rule enforcement
> - Real-time statistics
> - Clean, intuitive interface
> 
> The system is built with Spring Boot and React, following enterprise best practices. It's ready to deploy and can easily be extended with additional features like email notifications, calendar views, or reporting."

---

## 💡 TIPS FOR SMOOTH DEMO

1. **Prepare beforehand**: Have the backend and frontend running
2. **Use two browser windows**: One for admin, one for student (side by side)
3. **Go slow**: Let users see each action
4. **Explain as you go**: Don't just click, explain what you're doing
5. **Show errors**: Demonstrate validation and business rules
6. **Highlight features**: Point out security, UX, and technical aspects
7. **Take questions**: Pause after each section for questions

---

**Ready to demo! Just follow this guide step by step.** 🚀
