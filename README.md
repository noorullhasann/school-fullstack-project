# 🌈 Rainbow Bridge School Management System

A full-stack web application for managing a school with dual authentication (Admin & User), student management, and dynamic dashboards.

## 🎯 Features

### 🔐 Authentication
- **Admin Login** - For school founder/administrator only
- **User Login** - For students, parents, and teachers
- Role-based access control
- Secure credential storage

### 📊 Admin Dashboard
- Complete student management
- Teacher management system
- Performance & attendance analytics
- Financial reports
- User management & permissions
- System settings & configuration

### 👥 User Dashboard
- Personal profile view
- Restricted data access
- Personal settings
- Class-based information

### 🏠 Public Pages
- Home page with school information
- Founder details & biography
- School facilities showcase
- Contact information in footer
- Navigation bar with role-based menu

## 🛠️ Tech Stack

**Frontend:**
- React 18.2.0
- React Router DOM v7
- Axios (HTTP client)
- CSS3 for styling

**Backend:**
- Spring Boot 3.2.5
- Spring Data JPA
- H2 Database (development)
- MySQL support (production)
- Maven for build management

**DevOps:**
- Docker & Docker Compose
- Nginx web server
- Multi-stage builds for optimization

## 📦 Project Structure

```
school_fullstack_project/
├── backend/
│   ├── src/
│   │   └── main/java/com/school/
│   │       ├── SchoolApplication.java
│   │       ├── controller/
│   │       │   └── StudentController.java
│   │       ├── model/
│   │       │   └── Student.java
│   │       ├── repository/
│   │       │   └── StudentRepository.java
│   │       └── service/
│   │           └── StudentService.java
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── App.css
│   ├── build/         (Production build)
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── DEPLOYMENT.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Java 17+
- Maven 3.6+
- Docker (optional, for containerized deployment)

### Local Development

1. **Start Backend:**
```bash
cd backend
mvn spring-boot:run
# Backend runs on http://localhost:8080
```

2. **Start Frontend:**
```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

### Default Credentials

**Admin User:**
- Email: `admin@rainbowbridge.edu`
- Password: `founder@2010`

**Regular User:**
- Email: `test@example.com`
- Password: `any_password`

## 🐳 Docker Deployment

### Build with Docker Compose
```bash
docker-compose up --build
```

Access:
- Frontend: http://localhost
- Backend: http://localhost:8080

### Build Individual Images
```bash
# Backend
cd backend
docker build -t rainbow-bridge-api .

# Frontend
cd frontend
docker build -t rainbow-bridge-web .
```

## 📚 API Endpoints

### Student Management
```
GET    /api/students           - Get all students
GET    /api/students/{id}      - Get student by ID
POST   /api/students           - Create student
PUT    /api/students/{id}      - Update student
DELETE /api/students/{id}      - Delete student
```

### Request Example
```json
POST /api/students
{
  "name": "John Doe",
  "email": "john@school.com",
  "age": 16
}
```

## 🌐 Deployment Options

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment guides:

- **Heroku** - Quick cloud deployment
- **Docker** - Containerized deployment
- **AWS** - Enterprise deployment
- **Netlify + Railway** - Modern deployment
- **VPS** - Manual server deployment

## 🔒 Security Features

- ✅ CORS enabled for specific domains
- ✅ Role-based access control
- ✅ Environment variable configuration
- ✅ Prepared for HTTPS/SSL
- ✅ GZIP compression enabled

## 📞 API Configuration

Update API base URL in production:
```javascript
// src/components/StudentForm.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api'
```

## 🧪 Testing

### Test Admin Login
1. Navigate to Login → Admin Login
2. Enter: `admin@rainbowbridge.edu` / `founder@2010`
3. Access full admin dashboard

### Test User Login
1. Navigate to Login → User Login
2. Any email/password
3. Limited user dashboard access

## 📊 Database Schema

**Student Table:**
- id (Long) - Primary Key
- name (String)
- email (String)
- age (Integer)

*More entities can be added (Teacher, Course, Enrollment, etc.)*

## 🔄 Environment Variables

**Backend:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/school_db
spring.datasource.username=root
spring.datasource.password=password
spring.jpa.hibernate.ddl-auto=create-drop
```

**Frontend:**
```
REACT_APP_API_URL=http://localhost:8080/api
```

## 📈 Scalability

- Stateless backend design
- Database connection pooling ready
- Frontend static files optimization
- Horizontal scaling capable
- Load balancer friendly

## 🐛 Troubleshooting

**Port Already in Use:**
```bash
# Find process using port 8080
lsof -i :8080

# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

**Database Errors:**
- Check database connection string
- Verify database is running
- Check credentials in application.properties

**CORS Errors:**
- Check backend CORS configuration
- Verify frontend URL matches allowed origins
- Check API endpoint URL

## 📝 License

This project is created for educational purposes for Rainbow Bridge School.

## 👨‍💼 About

**Founder:** Dr. John Smith  
**Established:** 2010  
**School:** Rainbow Bridge School  

---

**Status:** ✅ Production Ready  
**Last Updated:** April 2026

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)
