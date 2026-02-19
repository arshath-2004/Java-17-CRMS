# Campus Resource Management System (CRMS)

A full-stack web application for managing campus resources, bookings, and users with role-based access control.

## 🚀 Features

- **User Management**: Create, update, and manage users with different roles (Admin, Staff, Student)
- **Resource Management**: Manage campus resources (Labs, Classrooms, Event Halls)
- **Booking System**: Book resources with date and time slot selection
- **Admin Dashboard**: View statistics and manage all bookings
- **Role-Based Access Control**: Different permissions for Admin, Staff, and Student
- **JWT Authentication**: Secure authentication with JSON Web Tokens
- **Real-time Database**: Connected to Supabase PostgreSQL

## 🛠️ Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- PostgreSQL (Supabase)
- JWT Authentication
- Maven

### Frontend
- React 18
- Vite
- React Router
- Axios
- Context API
- Modern CSS

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.9+
- Node.js 16+ and npm
- Git

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/arshath-2004/CRMS-fullStack.git
cd CRMS-fullStack
```

### 2. Backend Setup

```bash
cd backend

# Update application.properties with your database credentials
# File: src/main/resources/application.properties

# Run the backend
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will start on `http://localhost:5173`

## 🎯 Quick Start (Windows)

### Option 1: Use Batch Files

```cmd
# Start backend
START_BACKEND.cmd

# Start frontend (in another terminal)
START_FRONTEND.cmd
```

### Option 2: Start Both at Once

```cmd
START_ALL.cmd
```

## 🔐 Default Credentials

**Admin Account:**
- Email: `admin@campus.com`
- Password: `admin123`

## 📁 Project Structure

```
CRMS-fullStack/
├── backend/                    # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/campus/
│   │   │   │   ├── config/    # Security & configuration
│   │   │   │   ├── controller/ # REST controllers
│   │   │   │   ├── dto/       # Data transfer objects
│   │   │   │   ├── entity/    # JPA entities
│   │   │   │   ├── exception/ # Exception handling
│   │   │   │   ├── filter/    # JWT filter
│   │   │   │   ├── repository/ # Data repositories
│   │   │   │   ├── service/   # Business logic
│   │   │   │   └── util/      # Utilities
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── pom.xml
│   └── target/
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── context/           # Context API
│   │   ├── pages/             # Page components
│   │   ├── routes/            # Route configuration
│   │   ├── services/          # API services
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Resources
- `GET /api/resources` - Get all resources
- `GET /api/resources/{id}` - Get resource by ID
- `POST /api/resources` - Create resource (Admin)
- `PUT /api/resources/{id}` - Update resource (Admin)
- `DELETE /api/resources/{id}` - Delete resource (Admin)

### Bookings
- `GET /api/bookings` - Get all bookings (Admin)
- `GET /api/bookings/my-bookings` - Get my bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/{id}/approve` - Approve booking (Admin)
- `PUT /api/bookings/{id}/reject` - Reject booking (Admin)

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics (Admin)

## 🎨 Features in Detail

### User Roles
- **ADMIN**: Full access to all features
- **STAFF**: Can view resources and create bookings
- **STUDENT**: Can view resources and create bookings

### Business Rules
- No double booking (same resource, date, and time slot)
- One booking per user per resource per day
- Resources can be marked as AVAILABLE or UNAVAILABLE
- Bookings have three states: PENDING, APPROVED, REJECTED

## 🔒 Security Features

- JWT-based authentication
- BCrypt password encryption
- Role-based access control
- Protected API endpoints
- CORS configuration
- Token validation on each request

## 📊 Database Schema

### Users Table
- id, name, email, password, phone, role, status, created_at, deleted

### Resources Table
- id, name, type, capacity, status

### Bookings Table
- id, user_id, resource_id, booking_date, time_slot, status

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file: `mvn clean package`
2. Run: `java -jar target/resource-management-1.0.0.jar`

### Frontend Deployment
1. Build: `npm run build`
2. Deploy the `dist` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Sabarisan**
- GitHub: [@sabarisan28](https://github.com/sabarisan28)
- -Email: sabarisan5070@gmail.com

**Arshath**
- GitHub: [@arshath-2004](https://github.com/arshath-2004)
- Email: arshath696@gmail.com

## 🙏 Acknowledgments

- Spring Boot Documentation
- React Documentation
- Supabase for database hosting

## 📞 Support

For support, email : sabarisan5070@gmail.com,arshath696@gmail.com or create an issue in the repository.

---

**Made with ❤️ by Sabarisan and Arshath**
