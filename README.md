# School Management System

A comprehensive school management system similar to PowerSchool, built with React, TypeScript, Node.js, and SQLite.

## Features

### For Teachers
- **Class Management**: Create and manage classes with schedules
- **Assignment Management**: Create assignments, quizzes, tests, and projects
- **Grading System**: Grade student work and provide feedback
- **Attendance Tracking**: Record student attendance (present, absent, late, early)
- **Comments**: Add comments for report cards

### For Students
- **Schedule View**: View class schedules and timetables
- **Grade Tracking**: View grades and academic progress
- **Report Cards**: Access semester report cards with grades and teacher comments

### For Parents
- **Children's Schedules**: View children's class schedules
- **Attendance Monitoring**: Track attendance and punctuality
- **Academic Progress**: Monitor grades and academic performance

### For Administrators
- **Schedule Builder**: Automated school schedule generation
- **Bell Schedule Management**: Configure period times and types
- **Teacher Assignment**: Assign subjects and grade levels to teachers
- **Grade Requirements**: Define required classes per grade
- **Conflict Detection**: Automatic detection of scheduling conflicts
- **Manual Adjustments**: Edit schedules with real-time validation
- **Visual Schedule Grid**: Interactive schedule view and editing

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI)
- **Backend**: Node.js with Express
- **Database**: SQLite
- **Authentication**: JWT tokens
- **Password Hashing**: bcryptjs

## Quick Start with Docker (Recommended)

The easiest way to run the application is using Docker:

```bash
# Start production environment
./start.sh prod

# Or start development environment
./start.sh dev

# Stop all containers
./start.sh stop
```

**Access the application:**
- Frontend: http://localhost (production) or http://localhost:3000 (development)
- Backend API: http://localhost:5000

## Manual Installation

If you prefer to run without Docker:

1. **Install dependencies**:
   ```bash
   npm run install-all
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Demo Accounts

The system comes with pre-configured demo accounts:

- **Teacher**: `teacher1` / `password123`
- **Student**: `student1` / `password123`
- **Parent**: `parent1` / `password123`
- **Admin**: `admin` / `password123` (includes schedule builder access)

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/profile` - Get user profile

### Teacher Endpoints
- `GET /api/teacher/classes` - Get teacher's classes
- `POST /api/classes/:classId/assignments` - Create assignment
- `POST /api/assignments/:assignmentId/grade` - Grade assignment
- `POST /api/attendance` - Record attendance
- `POST /api/comments` - Add teacher comment

### Student Endpoints
- `GET /api/student/schedule` - Get student schedule
- `GET /api/student/grades` - Get student grades
- `GET /api/student/report-card` - Get report card

### Parent Endpoints
- `GET /api/parent/children` - Get children's information

## Database Schema

The system uses SQLite with the following main tables:
- `users` - User accounts and authentication
- `students` - Student information
- `teachers` - Teacher information
- `classes` - Class definitions
- `class_schedules` - Class scheduling
- `student_enrollments` - Student class enrollments
- `assignments` - Assignment definitions
- `grades` - Student grades
- `attendance` - Attendance records
- `comments` - Teacher comments

## Features Overview

### Scheduling System
- Teachers can create classes with specific time slots
- Students can view their complete schedule
- Parents can monitor their children's schedules

### Grading System
- Support for different assignment types (homework, quiz, test, project, exam)
- Automatic grade calculation and percentage conversion
- Grade history and tracking

### Attendance Management
- Record attendance status (present, absent, late, early departure)
- Date-based attendance tracking
- Notes for attendance records

### Report Cards
- Semester-based report cards
- Grade summaries with letter grades
- Teacher comments integration
- Historical report card access

## Docker Commands

### Quick Commands
```bash
./start.sh prod    # Start production environment
./start.sh dev     # Start development environment  
./start.sh stop    # Stop all containers
./start.sh clean   # Clean up everything
./start.sh logs    # View logs
./start.sh status  # Check container status
```

### Manual Docker Commands
```bash
# Development
docker-compose -f docker-compose.dev.yml up --build

# Production
docker-compose -f docker-compose.prod.yml up --build -d

# Stop
docker-compose down
```

## Development

### Project Structure
```
school/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   └── services/       # API services
├── server/                 # Node.js backend
│   ├── index.js           # Main server file
│   └── data/              # Database files (JSON)
├── docker-compose.yml     # Docker Compose configuration
├── Dockerfile.backend     # Backend Docker image
├── Dockerfile.frontend    # Frontend Docker image
└── start.sh              # Quick start script
```

### Adding New Features
1. Create new API endpoints in `server/index.js`
2. Add corresponding frontend components in `client/src/`
3. Update the routing in `App.tsx`
4. Add new database tables if needed

## Security Notes

- Change the JWT secret in production
- Implement proper password policies
- Add input validation and sanitization
- Use HTTPS in production
- Implement rate limiting for API endpoints

## License

MIT License - feel free to use this project for educational purposes.