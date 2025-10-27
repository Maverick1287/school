const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SimpleDB = require('./database');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());
// Serve built React assets only in production to avoid ENOENT in dev
if (process.env.NODE_ENV === 'production') {
app.use(express.static(path.join(__dirname, '../client/build')));
}

// Database setup
const db = new SimpleDB();

// Initialize database with sample data
const initDatabase = () => {
  // Check if data already exists
  if (db.tables.users.length > 0) {
    return; // Data already initialized
  }

  const hashedPassword = bcrypt.hashSync('password123', 10);
  
  // Insert sample users
  db.insert('users', {
    username: 'admin',
    email: 'admin@school.com',
    password: hashedPassword,
    role: 'admin',
    first_name: 'Admin',
    last_name: 'User'
  });

  db.insert('users', {
    username: 'teacher1',
    email: 'teacher1@school.com',
    password: hashedPassword,
    role: 'teacher',
    first_name: 'John',
    last_name: 'Smith'
  });

  db.insert('users', {
    username: 'teacher2',
    email: 'teacher2@school.com',
    password: hashedPassword,
    role: 'teacher',
    first_name: 'Jane',
    last_name: 'Doe'
  });

  db.insert('users', {
    username: 'student1',
    email: 'student1@school.com',
    password: hashedPassword,
    role: 'student',
    first_name: 'Alice',
    last_name: 'Johnson'
  });

  db.insert('users', {
    username: 'student2',
    email: 'student2@school.com',
    password: hashedPassword,
    role: 'student',
    first_name: 'Bob',
    last_name: 'Wilson'
  });

  db.insert('users', {
    username: 'parent1',
    email: 'parent1@school.com',
    password: hashedPassword,
    role: 'parent',
    first_name: 'Mary',
    last_name: 'Johnson'
  });

  db.insert('users', {
    username: 'parent2',
    email: 'parent2@school.com',
    password: hashedPassword,
    role: 'parent',
    first_name: 'David',
    last_name: 'Wilson'
  });

  // Insert sample teachers
  db.insert('teachers', {
    user_id: 2,
    employee_id: 'T001',
    department: 'Mathematics'
  });

  db.insert('teachers', {
    user_id: 3,
    employee_id: 'T002',
    department: 'English'
  });

  // Insert sample students
  db.insert('students', {
    user_id: 4,
    student_id: 'S001',
    grade_level: '10',
    parent_id: 6
  });

  db.insert('students', {
    user_id: 5,
    student_id: 'S002',
    grade_level: '11',
    parent_id: 7
  });

  // Insert sample classes
  db.insert('classes', {
    name: 'Algebra II',
    subject: 'Mathematics',
    teacher_id: 1,
    grade_level: '10',
    room_number: 'Room 101'
  });

  db.insert('classes', {
    name: 'English Literature',
    subject: 'English',
    teacher_id: 2,
    grade_level: '10',
    room_number: 'Room 102'
  });

  db.insert('classes', {
    name: 'Advanced Math',
    subject: 'Mathematics',
    teacher_id: 1,
    grade_level: '11',
    room_number: 'Room 103'
  });

  // Insert sample schedules
  db.insert('class_schedules', {
    class_id: 1,
    day_of_week: 'Monday',
    start_time: '09:00',
    end_time: '10:00'
  });

  db.insert('class_schedules', {
    class_id: 1,
    day_of_week: 'Wednesday',
    start_time: '09:00',
    end_time: '10:00'
  });

  db.insert('class_schedules', {
    class_id: 1,
    day_of_week: 'Friday',
    start_time: '09:00',
    end_time: '10:00'
  });

  db.insert('class_schedules', {
    class_id: 2,
    day_of_week: 'Tuesday',
    start_time: '10:00',
    end_time: '11:00'
  });

  db.insert('class_schedules', {
    class_id: 2,
    day_of_week: 'Thursday',
    start_time: '10:00',
    end_time: '11:00'
  });

  db.insert('class_schedules', {
    class_id: 3,
    day_of_week: 'Monday',
    start_time: '11:00',
    end_time: '12:00'
  });

  db.insert('class_schedules', {
    class_id: 3,
    day_of_week: 'Wednesday',
    start_time: '11:00',
    end_time: '12:00'
  });

  db.insert('class_schedules', {
    class_id: 3,
    day_of_week: 'Friday',
    start_time: '11:00',
    end_time: '12:00'
  });

  // Insert sample enrollments
  db.insert('student_enrollments', {
    student_id: 1,
    class_id: 1,
    semester: 'Fall',
    year: 2024
  });

  db.insert('student_enrollments', {
    student_id: 1,
    class_id: 2,
    semester: 'Fall',
    year: 2024
  });

  db.insert('student_enrollments', {
    student_id: 2,
    class_id: 3,
    semester: 'Fall',
    year: 2024
  });

  // Add sample schedule data
  const sampleSchedules = [
    {
      id: 1,
      course_name: 'English 6',
      course_code: 'ENG6',
      teacher_name: 'John Smith',
      classroom: '101',
      period: 1,
      day: 'Monday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      course_name: 'Math 6',
      course_code: 'MATH6',
      teacher_name: 'Emily Davis',
      classroom: '201',
      period: 2,
      day: 'Monday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    },
    {
      id: 3,
      course_name: 'Science 6',
      course_code: 'SCI6',
      teacher_name: 'Matthew Thompson',
      classroom: '301',
      period: 3,
      day: 'Monday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    },
    {
      id: 4,
      course_name: 'Social Studies 6',
      course_code: 'SS6',
      teacher_name: 'Robert Taylor',
      classroom: '401',
      period: 4,
      day: 'Monday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    },
    {
      id: 5,
      course_name: 'PE 6',
      course_code: 'PE6',
      teacher_name: 'Amanda White',
      classroom: 'Gym',
      period: 5,
      day: 'Monday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    },
    {
      id: 6,
      course_name: 'English 7',
      course_code: 'ENG7',
      teacher_name: 'Sarah Johnson',
      classroom: '102',
      period: 1,
      day: 'Tuesday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    },
    {
      id: 7,
      course_name: 'Math 7',
      course_code: 'MATH7',
      teacher_name: 'David Wilson',
      classroom: '202',
      period: 2,
      day: 'Tuesday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    },
    {
      id: 8,
      course_name: 'Science 7',
      course_code: 'SCI7',
      teacher_name: 'Ashley Garcia',
      classroom: '302',
      period: 3,
      day: 'Tuesday',
      max_students: 2,
      current_enrollment: 2,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    }
  ];

  // Insert sample schedules
  sampleSchedules.forEach(schedule => {
    db.insert('schedules', schedule);
  });

  // Initialize admin schedule builder data
  initAdminScheduleBuilderData();
};

// Initialize admin schedule builder sample data
const initAdminScheduleBuilderData = () => {
  // Check if already initialized
  if (db.tables.bell_schedules.length > 0) {
    return;
  }

  // Create default bell schedule
  const bellScheduleResult = db.insert('bell_schedules', {
    schedule_name: 'Standard Schedule',
    is_default: true,
    created_at: new Date().toISOString()
  });

  const bellScheduleId = bellScheduleResult.lastInsertRowid;

  // Create periods
  const periods = [
    { period_number: 1, period_name: 'Period 1', start_time: '08:00', end_time: '08:50', is_break: false, period_type: 'class' },
    { period_number: 2, period_name: 'Period 2', start_time: '09:00', end_time: '09:50', is_break: false, period_type: 'class' },
    { period_number: 3, period_name: 'Period 3', start_time: '10:00', end_time: '10:50', is_break: false, period_type: 'class' },
    { period_number: 4, period_name: 'Lunch', start_time: '11:00', end_time: '11:40', is_break: true, period_type: 'lunch' },
    { period_number: 5, period_name: 'Period 5', start_time: '11:50', end_time: '12:40', is_break: false, period_type: 'class' },
    { period_number: 6, period_name: 'Period 6', start_time: '12:50', end_time: '13:40', is_break: false, period_type: 'class' },
    { period_number: 7, period_name: 'Period 7', start_time: '13:50', end_time: '14:40', is_break: false, period_type: 'class' },
    { period_number: 8, period_name: 'Homeroom', start_time: '14:50', end_time: '15:20', is_break: false, period_type: 'homeroom' }
  ];

  periods.forEach(period => {
    db.insert('bell_schedule_periods', {
      ...period,
      bell_schedule_id: bellScheduleId
    });
  });

  // Assign subjects to teachers
  const teacher1 = db.findOne('teachers', { employee_id: 'T001' });
  const teacher2 = db.findOne('teachers', { employee_id: 'T002' });

  if (teacher1) {
    db.insert('teacher_subjects', {
      teacher_id: teacher1.id,
      subject: 'Math',
      grade_levels: JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
      max_classes_per_day: 6
    });
  }

  if (teacher2) {
    db.insert('teacher_subjects', {
      teacher_id: teacher2.id,
      subject: 'English',
      grade_levels: JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
      max_classes_per_day: 6
    });
  }

  // Set up grade requirements for all grades (1-12)
  const academicYear = '2025-2026';
  const gradeLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  
  gradeLevels.forEach(gradeLevel => {
    // Elementary grades (1-5) have slightly different requirements
    const requirements = gradeLevel <= 5 ? [
      { subject: 'Math', lessons_per_week: 5 },
      { subject: 'English', lessons_per_week: 6 },
      { subject: 'Science', lessons_per_week: 3 },
      { subject: 'Social Studies', lessons_per_week: 3 },
      { subject: 'PE', lessons_per_week: 3 },
      { subject: 'Art', lessons_per_week: 2 },
      { subject: 'Music', lessons_per_week: 2 }
    ] : [
      { subject: 'Math', lessons_per_week: 5 },
      { subject: 'English', lessons_per_week: 5 },
      { subject: 'Science', lessons_per_week: 4 },
      { subject: 'Social Studies', lessons_per_week: 4 },
      { subject: 'PE', lessons_per_week: 3 },
      { subject: 'Computer Science', lessons_per_week: 2 },
      { subject: 'Art', lessons_per_week: 2 }
    ];

    requirements.forEach(req => {
      db.insert('grade_requirements', {
        grade_level: gradeLevel,
        subject: req.subject,
        lessons_per_week: req.lessons_per_week,
        academic_year: academicYear
      });
    });
  });

  console.log('Admin schedule builder sample data initialized');
};

// Initialize the database
initDatabase();

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Authentication routes
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  try {
    const user = db.findOne('users', { username });

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        firstName: user.first_name,
        lastName: user.last_name
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { username, email, password, role, firstName, lastName } = req.body;

  try {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const result = db.insert('users', {
      username,
      email,
      password: hashedPassword,
      role,
      first_name: firstName,
      last_name: lastName
    });
    res.json({ message: 'User created successfully', userId: result.lastInsertRowid });
  } catch (error) {
    res.status(400).json({ message: 'User already exists' });
  }
});

// Get user profile
app.get('/api/profile', authenticateToken, (req, res) => {
  try {
    const user = db.findOne('users', { id: req.user.id });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      firstName: user.first_name,
      lastName: user.last_name
    });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get classes for a teacher (grouped schedules)
app.get('/api/teacher/classes', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    const classes = db.find('classes', { teacher_id: teacher.id });
    const schedules = db.find('class_schedules');
    
    const classesWithSchedules = classes.map(cls => {
      const classSchedules = schedules
        .filter(s => s.class_id === cls.id)
        .map(s => ({ day_of_week: s.day_of_week, start_time: s.start_time, end_time: s.end_time }));
      return { ...cls, schedules: classSchedules };
    });

    res.json(classesWithSchedules);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get student schedule
app.get('/api/student/schedule', authenticateToken, (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const student = db.findOne('students', { user_id: req.user.id });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const enrollments = db.find('student_enrollments', { student_id: student.id });
    const classes = db.find('classes');
    const schedules = db.find('class_schedules');
    const teachers = db.find('teachers');
    const users = db.find('users');

    const schedule = enrollments.map(enrollment => {
      const classInfo = classes.find(c => c.id === enrollment.class_id);
      const classSchedules = schedules.filter(s => s.class_id === classInfo.id);
      const teacher = teachers.find(t => t.id === classInfo.teacher_id);
      const teacherUser = users.find(u => u.id === teacher.user_id);

      return classSchedules.map(schedule => ({
        ...classInfo,
        day_of_week: schedule.day_of_week,
        start_time: schedule.start_time,
        end_time: schedule.end_time,
        first_name: teacherUser.first_name,
        last_name: teacherUser.last_name
      }));
    }).flat();

    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get parent's children schedule
app.get('/api/parent/children', authenticateToken, (req, res) => {
  if (req.user.role !== 'parent') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const children = db.find('students', { parent_id: req.user.id });
    const users = db.find('users');
    const enrollments = db.find('student_enrollments');
    const classes = db.find('classes');
    const schedules = db.find('class_schedules');

    const childrenData = children.map(child => {
      const childUser = users.find(u => u.id === child.user_id);
      const childEnrollments = enrollments.filter(e => e.student_id === child.id);
      
      return childEnrollments.map(enrollment => {
        const classInfo = classes.find(c => c.id === enrollment.class_id);
        const classSchedules = schedules.filter(s => s.class_id === classInfo.id);
        
        return classSchedules.map(schedule => ({
          ...child,
          first_name: childUser.first_name,
          last_name: childUser.last_name,
          class_name: classInfo.name,
          subject: classInfo.subject,
          day_of_week: schedule.day_of_week,
          start_time: schedule.start_time,
          end_time: schedule.end_time
        }));
      }).flat();
    }).flat();

    res.json(childrenData);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get assignments for a class
app.get('/api/classes/:classId/assignments', authenticateToken, (req, res) => {
  const { classId } = req.params;

  try {
    const assignments = db.find('assignments', { class_id: parseInt(classId) });
    const grades = db.find('grades');
    const student = db.findOne('students', { user_id: req.user.id });

    const assignmentsWithGrades = assignments.map(assignment => {
      const grade = grades.find(g => 
        g.assignment_id === assignment.id && 
        g.student_id === student?.id
      );

      return {
        ...assignment,
        points_earned: grade ? grade.points_earned : null,
        feedback: grade ? grade.feedback : null
      };
    });

    res.json(assignmentsWithGrades);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Create assignment
app.post('/api/classes/:classId/assignments', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;
  const { name, description, dueDate, maxPoints, assignmentType } = req.body;

  try {
    const result = db.insert('assignments', {
      class_id: parseInt(classId),
      name,
      description,
      due_date: dueDate,
      max_points: parseInt(maxPoints),
      assignment_type: assignmentType
    });
    res.json({ message: 'Assignment created', assignmentId: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Delete assignment
app.delete('/api/classes/:classId/assignments/:assignmentId', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId, assignmentId } = req.params;

  try {
    // Verify the teacher owns this class
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo || classInfo.teacher_id !== teacher.id) {
      return res.status(403).json({ message: 'Access denied to this class' });
    }

    // Verify the assignment exists and belongs to this class
    const assignment = db.findOne('assignments', { 
      id: parseInt(assignmentId),
      class_id: parseInt(classId)
    });
    
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Delete the assignment
    db.delete('assignments', parseInt(assignmentId));
    
    // Also delete any associated grades
    const grades = db.find('grades', { assignment_id: parseInt(assignmentId) });
    grades.forEach(grade => {
      db.delete('grades', grade.id);
    });

    res.json({ message: 'Assignment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Grade assignment
app.post('/api/assignments/:assignmentId/grade', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { assignmentId } = req.params;
  const { studentId, pointsEarned, feedback } = req.body;

  try {
    // Get assignment details for validation
    const assignment = db.findOne('assignments', { id: parseInt(assignmentId) });
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Validate points earned is not greater than max points
    if (parseFloat(pointsEarned) > assignment.max_points) {
      return res.status(400).json({ message: 'Points earned cannot exceed maximum points' });
    }

    // Calculate percentage
    const percentage = (parseFloat(pointsEarned) / assignment.max_points) * 100;
    
    // Determine letter grade
    let letterGrade = 'F';
    if (percentage >= 90) letterGrade = 'A';
    else if (percentage >= 80) letterGrade = 'B';
    else if (percentage >= 70) letterGrade = 'C';
    else if (percentage >= 60) letterGrade = 'D';

    // Check if grade already exists
    const existingGrade = db.findOne('grades', {
      student_id: parseInt(studentId),
      assignment_id: parseInt(assignmentId)
    });

    const gradeData = {
      student_id: parseInt(studentId),
      assignment_id: parseInt(assignmentId),
      points_earned: parseFloat(pointsEarned),
      max_points: assignment.max_points,
      percentage: percentage,
      letter_grade: letterGrade,
      feedback: feedback || '',
      graded_by: req.user.id,
      graded_at: new Date().toISOString(),
      status: 'graded'
    };

    if (existingGrade) {
      db.update('grades', 
        { student_id: parseInt(studentId), assignment_id: parseInt(assignmentId) },
        gradeData
      );
    } else {
      db.insert('grades', gradeData);
    }
    
    res.json({ message: 'Grade recorded', grade: gradeData });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get class gradebook
app.get('/api/classes/:classId/gradebook', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;

  try {
    // Get class details
    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo) {
      return res.status(404).json({ message: 'Class not found' });
    }

    // Get enrolled students
    const enrollments = db.find('student_enrollments', { class_id: parseInt(classId) });
    const students = db.find('students');
    const users = db.find('users');
    
    // Get assignments for this class
    const assignments = db.find('assignments', { class_id: parseInt(classId) });
    
    // Get all grades for this class
    const grades = db.find('grades');
    
    // Build gradebook data
    const gradebook = {
      class: classInfo,
      students: enrollments.map(enrollment => {
        const student = students.find(s => s.id === enrollment.student_id);
        const studentUser = users.find(u => u.id === student?.user_id);
        
        const studentGrades = grades.filter(grade => 
          grade.student_id === student?.id && 
          assignments.some(assignment => assignment.id === grade.assignment_id)
        );

        // Calculate student statistics
        const totalPoints = studentGrades.reduce((sum, grade) => sum + grade.points_earned, 0);
        const maxPoints = studentGrades.reduce((sum, grade) => sum + grade.max_points, 0);
        const average = maxPoints > 0 ? (totalPoints / maxPoints) * 100 : 0;

        return {
          id: student?.id,
          name: studentUser ? `${studentUser.first_name} ${studentUser.last_name}` : 'Unknown',
          email: studentUser?.email,
          grades: studentGrades,
          statistics: {
            totalPoints,
            maxPoints,
            average: Math.round(average * 100) / 100,
            letterGrade: average >= 90 ? 'A' : average >= 80 ? 'B' : average >= 70 ? 'C' : average >= 60 ? 'D' : 'F'
          }
        };
      }),
      assignments: assignments.map(assignment => {
        const assignmentGrades = grades.filter(grade => grade.assignment_id === assignment.id);
        const average = assignmentGrades.length > 0 
          ? assignmentGrades.reduce((sum, grade) => sum + grade.percentage, 0) / assignmentGrades.length 
          : 0;

        return {
          ...assignment,
          statistics: {
            totalGraded: assignmentGrades.length,
            average: Math.round(average * 100) / 100,
            grades: assignmentGrades
          }
        };
      })
    };

    res.json(gradebook);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get grades for a specific assignment
app.get('/api/assignments/:assignmentId/grades', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { assignmentId } = req.params;

  try {
    const assignment = db.findOne('assignments', { id: parseInt(assignmentId) });
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Get all grades for this assignment
    const grades = db.find('grades', { assignment_id: parseInt(assignmentId) });
    const students = db.find('students');
    const users = db.find('users');

    const gradesWithDetails = grades.map(grade => {
      const student = students.find(s => s.id === grade.student_id);
      const studentUser = users.find(u => u.id === student?.user_id);

      return {
        ...grade,
        student: {
          id: student?.id,
          name: studentUser ? `${studentUser.first_name} ${studentUser.last_name}` : 'Unknown',
          email: studentUser?.email
        }
      };
    });

    res.json({
      assignment,
      grades: gradesWithDetails,
      statistics: {
        totalGraded: grades.length,
        average: grades.length > 0 
          ? Math.round((grades.reduce((sum, grade) => sum + grade.percentage, 0) / grades.length) * 100) / 100 
          : 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Update a specific grade
app.put('/api/grades/:gradeId', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { gradeId } = req.params;
  const { pointsEarned, feedback } = req.body;

  try {
    const grade = db.findOne('grades', { id: parseInt(gradeId) });
    if (!grade) {
      return res.status(404).json({ message: 'Grade not found' });
    }

    // Get assignment for validation
    const assignment = db.findOne('assignments', { id: grade.assignment_id });
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Validate points earned
    if (parseFloat(pointsEarned) > assignment.max_points) {
      return res.status(400).json({ message: 'Points earned cannot exceed maximum points' });
    }

    // Calculate new percentage and letter grade
    const percentage = (parseFloat(pointsEarned) / assignment.max_points) * 100;
    let letterGrade = 'F';
    if (percentage >= 90) letterGrade = 'A';
    else if (percentage >= 80) letterGrade = 'B';
    else if (percentage >= 70) letterGrade = 'C';
    else if (percentage >= 60) letterGrade = 'D';

    const updatedGrade = {
      ...grade,
      points_earned: parseFloat(pointsEarned),
      percentage: percentage,
      letter_grade: letterGrade,
      feedback: feedback || grade.feedback,
      graded_at: new Date().toISOString()
    };

    db.update('grades', { id: parseInt(gradeId) }, updatedGrade);
    res.json({ message: 'Grade updated', grade: updatedGrade });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Record attendance
app.post('/api/attendance', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { studentId, classId, date, status, notes } = req.body;

  try {
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    // Check if attendance already exists
    const existingAttendance = db.findOne('attendance', {
      student_id: parseInt(studentId),
      class_id: parseInt(classId),
      date
    });

    if (existingAttendance) {
      db.update('attendance', 
        { student_id: parseInt(studentId), class_id: parseInt(classId), date },
        { status, notes, recorded_by: teacher.id }
      );
    } else {
      db.insert('attendance', {
        student_id: parseInt(studentId),
        class_id: parseInt(classId),
        date,
        status,
        notes,
        recorded_by: teacher.id
      });
    }
    
    res.json({ message: 'Attendance recorded' });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get students for a class
app.get('/api/classes/:classId/students', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;

  try {
    // Verify the class belongs to the teacher
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo || classInfo.teacher_id !== teacher.id) {
      return res.status(403).json({ message: 'Access denied to this class' });
    }

    // Get students enrolled in this class
    const enrollments = db.find('student_enrollments', { class_id: parseInt(classId) });
    const students = db.find('students');
    const users = db.find('users');

    const studentsInClass = enrollments.map(enrollment => {
      const student = students.find(s => s.id === enrollment.student_id);
      const user = users.find(u => u.id === student.user_id);
      
      return {
        id: student.id,
        first_name: user.first_name,
        last_name: user.last_name,
        student_id: student.student_id
      };
    });

    res.json(studentsInClass);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get attendance for a class on a specific date
app.get('/api/classes/:classId/attendance', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;
  const { date } = req.query;

  try {
    // Verify the class belongs to the teacher
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo || classInfo.teacher_id !== teacher.id) {
      return res.status(403).json({ message: 'Access denied to this class' });
    }

    // Get attendance records for the class and date
    const attendance = db.find('attendance', { 
      class_id: parseInt(classId),
      date: date || new Date().toISOString().split('T')[0]
    });
    
    const students = db.find('students');
    const users = db.find('users');

    const attendanceWithDetails = attendance.map(record => {
      const student = students.find(s => s.id === record.student_id);
      const user = users.find(u => u.id === student.user_id);

      return {
        id: record.id,
        student_id: record.student_id,
        first_name: user.first_name,
        last_name: user.last_name,
        class_name: classInfo.name,
        subject: classInfo.subject,
        date: record.date,
        status: record.status,
        notes: record.notes
      };
    });

    res.json(attendanceWithDetails);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get attendance for a student
app.get('/api/student/:studentId/attendance', authenticateToken, (req, res) => {
  const { studentId } = req.params;

  try {
    const attendance = db.find('attendance', { student_id: parseInt(studentId) });
    const classes = db.find('classes');
    const teachers = db.find('teachers');
    const users = db.find('users');

    const attendanceWithDetails = attendance.map(record => {
      const classInfo = classes.find(c => c.id === record.class_id);
      const teacher = teachers.find(t => t.id === record.recorded_by);
      const teacherUser = users.find(u => u.id === teacher.user_id);

      return {
        ...record,
        class_name: classInfo.name,
        subject: classInfo.subject,
        first_name: teacherUser.first_name,
        last_name: teacherUser.last_name
      };
    });

    res.json(attendanceWithDetails);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Add teacher comment
app.post('/api/comments', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { studentId, classId, comment, semester, year } = req.body;

  try {
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    db.insert('comments', {
      student_id: parseInt(studentId),
      class_id: parseInt(classId),
      teacher_id: teacher.id,
      comment,
      semester,
      year: parseInt(year)
    });
    
    res.json({ message: 'Comment added' });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get teacher assignments for quick actions
app.get('/api/teacher/assignments', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    const classes = db.find('classes', { teacher_id: teacher.id });
    const assignments = db.find('assignments');
    const grades = db.find('grades');

    const teacherAssignments = assignments.filter(assignment => 
      classes.some(cls => cls.id === assignment.class_id)
    ).map(assignment => {
      const classInfo = classes.find(cls => cls.id === assignment.class_id);
      const assignmentGrades = grades.filter(grade => grade.assignment_id === assignment.id);
      const totalSubmissions = assignmentGrades.length;
      const gradedSubmissions = assignmentGrades.filter(grade => grade.status === 'graded').length;
      
      return {
        ...assignment,
        class_name: classInfo?.name,
        subject: classInfo?.subject,
        total_submissions: totalSubmissions,
        graded_submissions: gradedSubmissions,
        graded: gradedSubmissions === totalSubmissions && totalSubmissions > 0,
        submissions: assignmentGrades
      };
    });

    res.json(teacherAssignments);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Create assignment for teacher (quick action)
app.post('/api/teacher/assignments', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    const { title, description, due_date, max_points, assignment_type, selected_classes, is_published } = req.body;
    
    // Verify teacher owns the selected classes
    const classes = db.find('classes', { teacher_id: teacher.id });
    const validClassIds = classes.map(cls => cls.id);
    const invalidClasses = selected_classes.filter(classId => !validClassIds.includes(classId));
    
    if (invalidClasses.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Some selected classes do not belong to this teacher' 
      });
    }
    
    const createdAssignments = [];
    
    // Create assignment for each selected class
    for (const classId of selected_classes) {
      const assignment = db.insert('assignments', {
        name: title,
        description: description || '',
        due_date: due_date,
        max_points: max_points || 100,
        assignment_type: assignment_type || 'homework',
        class_id: classId,
        teacher_id: teacher.id,
        is_published: is_published || false,
        created_at: new Date().toISOString()
      });
      
      createdAssignments.push({
        id: assignment.lastInsertRowid,
        class_id: classId,
        name: title
      });
    }
    
    res.json({ 
      success: true, 
      message: `Assignment created for ${createdAssignments.length} class(es)`,
      assignments: createdAssignments
    });
  } catch (error) {
    console.error('Error creating teacher assignment:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Get teacher attendance data for quick actions
app.get('/api/teacher/attendance', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    const classes = db.find('classes', { teacher_id: teacher.id });
    const attendance = db.find('attendance');
    const today = new Date().toISOString().split('T')[0];

    const teacherAttendance = attendance.filter(record => 
      classes.some(cls => cls.id === record.class_id) &&
      record.date === today
    );

    res.json(teacherAttendance);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get upcoming assignments for students
app.get('/api/student/assignments/upcoming', authenticateToken, (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const student = db.findOne('students', { user_id: req.user.id });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const { days = 30, subject, type, priority } = req.query;
    const daysFromNow = parseInt(days);
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + daysFromNow);

    // Get student's enrolled classes
    const enrollments = db.find('student_enrollments', { student_id: student.id });
    const classIds = enrollments.map(enrollment => enrollment.class_id);
    
    // Get assignments for enrolled classes
    const allAssignments = db.find('assignments');
    const classes = db.find('classes');
    const teachers = db.find('teachers');
    const users = db.find('users');
    const grades = db.find('grades');

    const upcomingAssignments = allAssignments
      .filter(assignment => {
        const assignmentDate = new Date(assignment.due_date);
        const isUpcoming = assignmentDate >= today && assignmentDate <= futureDate;
        const isEnrolled = classIds.includes(assignment.class_id);
        
        return isUpcoming && isEnrolled;
      })
      .map(assignment => {
        const classInfo = classes.find(c => c.id === assignment.class_id);
        const teacher = teachers.find(t => t.id === classInfo?.teacher_id);
        const teacherUser = users.find(u => u.id === teacher?.user_id);
        const grade = grades.find(g => g.assignment_id === assignment.id && g.student_id === student.id);
        
        // Calculate days until due
        const dueDate = new Date(assignment.due_date);
        const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        
        // Determine priority based on due date
        let priority = 'low';
        if (daysUntilDue <= 1) priority = 'urgent';
        else if (daysUntilDue <= 3) priority = 'high';
        else if (daysUntilDue <= 7) priority = 'medium';
        
        // Estimate time based on assignment type and points
        let estimatedTime = 1; // default 1 hour
        if (assignment.assignment_type === 'project') estimatedTime = Math.max(4, assignment.max_points / 25);
        else if (assignment.assignment_type === 'test') estimatedTime = Math.max(2, assignment.max_points / 50);
        else if (assignment.assignment_type === 'essay') estimatedTime = Math.max(3, assignment.max_points / 20);
        else estimatedTime = Math.max(1, assignment.max_points / 100);
        
        return {
          ...assignment,
          class_name: classInfo?.name || 'Unknown Class',
          subject: classInfo?.subject || 'Unknown Subject',
          teacher_name: teacherUser ? `${teacherUser.first_name} ${teacherUser.last_name}` : 'Unknown Teacher',
          days_until_due: daysUntilDue,
          priority: priority,
          estimated_time: Math.round(estimatedTime),
          status: grade ? (grade.status === 'graded' ? 'graded' : 'submitted') : 'not_started',
          progress_percentage: grade ? Math.round((grade.points_earned / assignment.max_points) * 100) : 0,
          difficulty: assignment.max_points > 80 ? 'hard' : assignment.max_points > 40 ? 'medium' : 'easy'
        };
      })
      .sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

    // Apply filters
    let filteredAssignments = upcomingAssignments;
    
    if (subject) {
      filteredAssignments = filteredAssignments.filter(a => 
        a.subject.toLowerCase().includes(subject.toLowerCase())
      );
    }
    
    if (type) {
      filteredAssignments = filteredAssignments.filter(a => 
        a.assignment_type === type
      );
    }
    
    if (priority) {
      filteredAssignments = filteredAssignments.filter(a => 
        a.priority === priority
      );
    }

    // Calculate analytics
    const analytics = {
      total_upcoming: filteredAssignments.length,
      due_this_week: filteredAssignments.filter(a => a.days_until_due <= 7).length,
      due_next_week: filteredAssignments.filter(a => a.days_until_due > 7 && a.days_until_due <= 14).length,
      urgent: filteredAssignments.filter(a => a.priority === 'urgent').length,
      high_priority: filteredAssignments.filter(a => a.priority === 'high').length,
      total_estimated_hours: filteredAssignments.reduce((sum, a) => sum + a.estimated_time, 0),
      subject_breakdown: {}
    };

    // Calculate subject breakdown
    filteredAssignments.forEach(assignment => {
      if (!analytics.subject_breakdown[assignment.subject]) {
        analytics.subject_breakdown[assignment.subject] = {
          total: 0,
          completed: 0,
          remaining: 0
        };
      }
      analytics.subject_breakdown[assignment.subject].total++;
      if (assignment.status === 'graded') {
        analytics.subject_breakdown[assignment.subject].completed++;
      } else {
        analytics.subject_breakdown[assignment.subject].remaining++;
      }
    });

    res.json({
      assignments: filteredAssignments,
      analytics: analytics,
      filters_applied: {
        days: daysFromNow,
        subject: subject || null,
        type: type || null,
        priority: priority || null
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get assignments due in specific number of days
app.get('/api/student/assignments/upcoming/:days', authenticateToken, (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { days } = req.params;
  req.query.days = days;
  
  // Reuse the main upcoming assignments endpoint
  return app._router.handle({ ...req, url: '/api/student/assignments/upcoming' }, res);
});

// Get assignment analytics
app.get('/api/student/assignments/analytics', authenticateToken, (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const student = db.findOne('students', { user_id: req.user.id });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const enrollments = db.find('student_enrollments', { student_id: student.id });
    const classIds = enrollments.map(enrollment => enrollment.class_id);
    const allAssignments = db.find('assignments');
    const classes = db.find('classes');
    const grades = db.find('grades', { student_id: student.id });

    const studentAssignments = allAssignments.filter(assignment => 
      classIds.includes(assignment.class_id)
    );

    const today = new Date();
    const thisWeek = new Date();
    thisWeek.setDate(today.getDate() + 7);
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 14);

    const analytics = {
      total_assignments: studentAssignments.length,
      completed_this_week: grades.filter(grade => {
        const gradeDate = new Date(grade.graded_at);
        return gradeDate >= today && gradeDate <= thisWeek;
      }).length,
      due_this_week: studentAssignments.filter(a => {
        const dueDate = new Date(a.due_date);
        return dueDate >= today && dueDate <= thisWeek;
      }).length,
      due_next_week: studentAssignments.filter(a => {
        const dueDate = new Date(a.due_date);
        return dueDate > thisWeek && dueDate <= nextWeek;
      }).length,
      overdue: studentAssignments.filter(a => {
        const dueDate = new Date(a.due_date);
        return dueDate < today && !grades.some(g => g.assignment_id === a.id);
      }).length,
      average_grade: grades.length > 0 ? 
        Math.round(grades.reduce((sum, grade) => sum + grade.percentage, 0) / grades.length) : 0,
      subject_performance: {}
    };

    // Calculate subject performance
    grades.forEach(grade => {
      const assignment = studentAssignments.find(a => a.id === grade.assignment_id);
      if (assignment) {
        const classInfo = classes.find(c => c.id === assignment.class_id);
        const subject = classInfo?.subject || 'Unknown';
        
        if (!analytics.subject_performance[subject]) {
          analytics.subject_performance[subject] = {
            total_assignments: 0,
            completed: 0,
            average_grade: 0,
            grades: []
          };
        }
        
        analytics.subject_performance[subject].total_assignments++;
        analytics.subject_performance[subject].completed++;
        analytics.subject_performance[subject].grades.push(grade.percentage);
        analytics.subject_performance[subject].average_grade = 
          Math.round(analytics.subject_performance[subject].grades.reduce((sum, g) => sum + g, 0) / 
          analytics.subject_performance[subject].grades.length);
      }
    });

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get student grades
app.get('/api/student/grades', authenticateToken, (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Access denied' });
  }

  try {
    const student = db.findOne('students', { user_id: req.user.id });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const grades = db.find('grades', { student_id: student.id });
    const assignments = db.find('assignments');
    const classes = db.find('classes');
    const teachers = db.find('teachers');
    const users = db.find('users');

    const gradesWithDetails = grades.map(grade => {
      const assignment = assignments.find(a => a.id === grade.assignment_id);
      const classInfo = classes.find(c => c.id === assignment.class_id);
      const teacher = teachers.find(t => t.id === classInfo.teacher_id);
      const teacherUser = users.find(u => u.id === teacher.user_id);

      return {
        ...grade,
        assignment_name: assignment.name,
        max_points: assignment.max_points,
        assignment_type: assignment.assignment_type,
        class_name: classInfo.name,
        subject: classInfo.subject,
        first_name: teacherUser.first_name,
        last_name: teacherUser.last_name
      };
    });

    res.json(gradesWithDetails);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get student report card
app.get('/api/student/report-card', authenticateToken, (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const studentId = req.query.studentId || req.user.id;
  const semester = req.query.semester || 'Fall';
  const year = req.query.year || 2024;

  try {
    const student = db.findOne('students', { user_id: studentId });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const enrollments = db.find('student_enrollments', { 
      student_id: student.id, 
      semester, 
      year: parseInt(year) 
    });
    const classes = db.find('classes');
    const assignments = db.find('assignments');
    const grades = db.find('grades', { student_id: student.id });

    // Calculate average grades for each class
    const classGrades = enrollments.map(enrollment => {
      const classInfo = classes.find(c => c.id === enrollment.class_id);
      const classAssignments = assignments.filter(a => a.class_id === classInfo.id);
      const classGradesData = grades.filter(g => 
        classAssignments.some(a => a.id === g.assignment_id)
      );

      const totalPoints = classGradesData.reduce((sum, g) => {
        const assignment = classAssignments.find(a => a.id === g.assignment_id);
        return sum + (g.points_earned / assignment.max_points) * 100;
      }, 0);

      const averageGrade = classGradesData.length > 0 ? totalPoints / classGradesData.length : 0;

      return {
        class_name: classInfo.name,
        subject: classInfo.subject,
        average_grade: averageGrade,
        total_assignments: classGradesData.length
      };
    });

    // Get comments
    const comments = db.find('comments', { 
      student_id: student.id, 
      semester, 
      year: parseInt(year) 
    });
    const teachers = db.find('teachers');
    const users = db.find('users');

    const commentsWithDetails = comments.map(comment => {
      const classInfo = classes.find(c => c.id === comment.class_id);
      const teacher = teachers.find(t => t.id === comment.teacher_id);
      const teacherUser = users.find(u => u.id === teacher.user_id);

      return {
        class_name: classInfo.name,
        subject: classInfo.subject,
        comment: comment.comment,
        first_name: teacherUser.first_name,
        last_name: teacherUser.last_name
      };
    });

    res.json({ grades: classGrades, comments: commentsWithDetails });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Class Management Routes

// Create new class
app.post('/api/classes', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { 
    name, 
    subject, 
    grade_level, 
    room_number, 
    section, 
    semester, 
    year, 
    capacity, 
    credits, 
    description 
  } = req.body;

  // Validation
  if (!name || !subject || !grade_level || !room_number) {
    return res.status(400).json({ message: 'Required fields: name, subject, grade_level, room_number' });
  }

  try {
    // Get teacher_id from the authenticated user
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    // Check for duplicate class name for this teacher
    const existingClass = db.findOne('classes', { 
      name, 
      teacher_id: teacher.id,
      semester: semester || 'Fall',
      year: year || new Date().getFullYear()
    });
    
    if (existingClass) {
      return res.status(400).json({ message: 'A class with this name already exists for this semester' });
    }

    const result = db.insert('classes', {
      name,
      subject,
      grade_level,
      room_number,
      section: section || null,
      semester: semester || 'Fall',
      year: year || new Date().getFullYear(),
      capacity: capacity || null,
      credits: credits || null,
      description: description || null,
      teacher_id: teacher.id
    });

    res.json({ 
      message: 'Class created successfully', 
      classId: result.lastInsertRowid,
      class: {
        id: result.lastInsertRowid,
        name,
        subject,
        grade_level,
        room_number,
        section,
        semester: semester || 'Fall',
        year: year || new Date().getFullYear(),
        capacity,
        credits,
        description,
        teacher_id: teacher.id
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Add schedule to class
app.post('/api/classes/:classId/schedules', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;
  const { day_of_week, start_time, end_time } = req.body;

  try {
    // Verify the class belongs to the teacher
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo || classInfo.teacher_id !== teacher.id) {
      return res.status(403).json({ message: 'Access denied to this class' });
    }

    const result = db.insert('class_schedules', {
      class_id: parseInt(classId),
      day_of_week,
      start_time,
      end_time
    });

    res.json({ 
      message: 'Schedule added successfully', 
      scheduleId: result.lastInsertRowid 
    });
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Get class schedules
app.get('/api/classes/:classId/schedules', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;

  try {
    // Verify the class belongs to the teacher
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo || classInfo.teacher_id !== teacher.id) {
      return res.status(403).json({ message: 'Access denied to this class' });
    }

    const schedules = db.find('class_schedules', { class_id: parseInt(classId) });
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Update class
app.put('/api/classes/:classId', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;
  const { name, subject, grade_level, room_number } = req.body;

  try {
    // Verify the class belongs to the teacher
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo || classInfo.teacher_id !== teacher.id) {
      return res.status(403).json({ message: 'Access denied to this class' });
    }

    const result = db.update('classes', 
      { id: parseInt(classId) }, 
      { name, subject, grade_level, room_number }
    );

    if (result.changes > 0) {
      res.json({ message: 'Class updated successfully' });
    } else {
      res.status(404).json({ message: 'Class not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// Delete class
app.delete('/api/classes/:classId', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { classId } = req.params;

  try {
    // Verify the class belongs to the teacher
    const teacher = db.findOne('teachers', { user_id: req.user.id });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    const classInfo = db.findOne('classes', { id: parseInt(classId) });
    if (!classInfo || classInfo.teacher_id !== teacher.id) {
      return res.status(403).json({ message: 'Access denied to this class' });
    }

    // Delete associated schedules first
    db.delete('class_schedules', { class_id: parseInt(classId) });
    
    // Delete the class
    const result = db.delete('classes', { id: parseInt(classId) });

    if (result.changes > 0) {
      res.json({ message: 'Class deleted successfully' });
    } else {
      res.status(404).json({ message: 'Class not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Database error' });
  }
});

// ============================================
// ADMIN SCHEDULE BUILDER API ENDPOINTS
// ============================================

const ScheduleBuilder = require('./schedule-builder');

// Middleware to check admin access
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// ========== Bell Schedule Management ==========

// Get all bell schedules
app.get('/api/admin/bell-schedules', authenticateToken, requireAdmin, (req, res) => {
  try {
    const bellSchedules = db.find('bell_schedules');
    
    const schedulesWithPeriods = bellSchedules.map(schedule => {
      const periods = db.find('bell_schedule_periods', { 
        bell_schedule_id: schedule.id 
      }).sort((a, b) => a.period_number - b.period_number);
      
      return {
        ...schedule,
        periods
      };
    });
    
    res.json({ success: true, data: schedulesWithPeriods });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Create bell schedule with periods
app.post('/api/admin/bell-schedules', authenticateToken, requireAdmin, (req, res) => {
  try {
    console.log('Bell schedule POST request body:', req.body);
    const { schedule_name, is_default, periods } = req.body;
    
    if (!schedule_name || !periods || periods.length === 0) {
      console.log('Validation failed:', { schedule_name, periods });
      return res.status(400).json({ 
        success: false, 
        message: 'Schedule name and periods are required' 
      });
    }
    
    // If this is default, unset other defaults
    if (is_default) {
      const existingDefaults = db.find('bell_schedules', { is_default: true });
      existingDefaults.forEach(schedule => {
        db.update('bell_schedules', { id: schedule.id }, { is_default: false });
      });
    }
    
    // Create bell schedule
    const result = db.insert('bell_schedules', {
      schedule_name,
      is_default: is_default || false,
      created_at: new Date().toISOString()
    });
    
    const scheduleId = result.lastInsertRowid;
    
    // Create periods
    periods.forEach(period => {
      db.insert('bell_schedule_periods', {
        bell_schedule_id: scheduleId,
        period_number: period.period_number,
        period_name: period.period_name || `Period ${period.period_number}`,
        start_time: period.start_time,
        end_time: period.end_time,
        is_break: period.is_break || false,
        period_type: period.period_type || 'class'
      });
    });
    
    console.log('Bell schedule created successfully with ID:', scheduleId);
    res.json({ 
      success: true, 
      message: 'Bell schedule created successfully',
      scheduleId 
    });
  } catch (error) {
    console.error('Error creating bell schedule:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Update bell schedule
app.put('/api/admin/bell-schedules/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { schedule_name, is_default, periods } = req.body;
    
    const schedule = db.findOne('bell_schedules', { id: parseInt(id) });
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Bell schedule not found' });
    }
    
    // If setting as default, unset other defaults
    if (is_default) {
      const existingDefaults = db.find('bell_schedules', { is_default: true });
      existingDefaults.forEach(s => {
        if (s.id !== parseInt(id)) {
          db.update('bell_schedules', { id: s.id }, { is_default: false });
        }
      });
    }
    
    // Update schedule
    db.update('bell_schedules', { id: parseInt(id) }, {
      schedule_name: schedule_name || schedule.schedule_name,
      is_default: is_default !== undefined ? is_default : schedule.is_default
    });
    
    // Update periods if provided
    if (periods) {
      // Delete existing periods
      const existingPeriods = db.find('bell_schedule_periods', { bell_schedule_id: parseInt(id) });
      existingPeriods.forEach(p => {
        db.delete('bell_schedule_periods', { id: p.id });
      });
      
      // Create new periods
      periods.forEach(period => {
        db.insert('bell_schedule_periods', {
          bell_schedule_id: parseInt(id),
          period_number: period.period_number,
          period_name: period.period_name || `Period ${period.period_number}`,
          start_time: period.start_time,
          end_time: period.end_time,
          is_break: period.is_break || false,
          period_type: period.period_type || 'class'
        });
      });
    }
    
    res.json({ success: true, message: 'Bell schedule updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Delete bell schedule
app.delete('/api/admin/bell-schedules/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    
    // Delete periods first
    const periods = db.find('bell_schedule_periods', { bell_schedule_id: parseInt(id) });
    periods.forEach(p => {
      db.delete('bell_schedule_periods', { id: p.id });
    });
    
    // Delete schedule
    const result = db.delete('bell_schedules', { id: parseInt(id) });
    
    if (result.changes > 0) {
      res.json({ success: true, message: 'Bell schedule deleted successfully' });
    } else {
      res.status(404).json({ success: false, message: 'Bell schedule not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Copy bell schedule to other grades
app.post('/api/admin/bell-schedules/:id/copy', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { target_name } = req.body;
    
    const sourceSchedule = db.findOne('bell_schedules', { id: parseInt(id) });
    if (!sourceSchedule) {
      return res.status(404).json({ success: false, message: 'Source schedule not found' });
    }
    
    const sourcePeriods = db.find('bell_schedule_periods', { bell_schedule_id: parseInt(id) });
    
    // Create new schedule
    const result = db.insert('bell_schedules', {
      schedule_name: target_name || `${sourceSchedule.schedule_name} (Copy)`,
      is_default: false,
      created_at: new Date().toISOString()
    });
    
    const newScheduleId = result.lastInsertRowid;
    
    // Copy periods
    sourcePeriods.forEach(period => {
      db.insert('bell_schedule_periods', {
        bell_schedule_id: newScheduleId,
        period_number: period.period_number,
        period_name: period.period_name,
        start_time: period.start_time,
        end_time: period.end_time,
        is_break: period.is_break,
        period_type: period.period_type
      });
    });
    
    res.json({ 
      success: true, 
      message: 'Bell schedule copied successfully',
      newScheduleId 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// ========== Grade Requirements ==========

// Get grade requirements
app.get('/api/admin/grade-requirements', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { grade_level, academic_year } = req.query;
    
    let requirements = db.find('grade_requirements');
    
    if (grade_level) {
      requirements = requirements.filter(r => r.grade_level === parseInt(grade_level));
    }
    
    if (academic_year) {
      requirements = requirements.filter(r => r.academic_year === academic_year);
    }
    
    res.json({ success: true, data: requirements });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Set/Create grade requirements
app.post('/api/admin/grade-requirements', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { grade_level, requirements, academic_year } = req.body;
    
    if (!grade_level || !requirements || !academic_year) {
      return res.status(400).json({ 
        success: false, 
        message: 'Grade level, requirements, and academic year are required' 
      });
    }
    
    // Delete existing requirements for this grade/year
    const existing = db.find('grade_requirements', { 
      grade_level: parseInt(grade_level),
      academic_year 
    });
    existing.forEach(req => {
      db.delete('grade_requirements', { id: req.id });
    });
    
    // Create new requirements
    requirements.forEach(req => {
      db.insert('grade_requirements', {
        grade_level: parseInt(grade_level),
        subject: req.subject,
        lessons_per_week: parseInt(req.lessons_per_week),
        academic_year
      });
    });
    
    res.json({ 
      success: true, 
      message: 'Grade requirements saved successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Update grade requirement
app.put('/api/admin/grade-requirements/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { subject, lessons_per_week } = req.body;
    
    const requirement = db.findOne('grade_requirements', { id: parseInt(id) });
    if (!requirement) {
      return res.status(404).json({ success: false, message: 'Requirement not found' });
    }
    
    db.update('grade_requirements', { id: parseInt(id) }, {
      subject: subject || requirement.subject,
      lessons_per_week: lessons_per_week || requirement.lessons_per_week
    });
    
    res.json({ success: true, message: 'Requirement updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// ========== Teacher Management ==========

// Create new teacher
app.post('/api/admin/teachers', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { first_name, last_name, email, department, password } = req.body;
    
    if (!first_name || !last_name || !email || !department || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Check if user already exists
    const existingUser = db.findOne('users', { email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'User with this email already exists' 
      });
    }

    // Hash password
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Create user account
    const userResult = db.insert('users', {
      first_name,
      last_name,
      email,
      password: hashedPassword,
      role: 'teacher',
      created_at: new Date().toISOString()
    });

    const userId = userResult.lastInsertRowid;

    // Generate employee ID
    const teacherCount = db.find('teachers').length;
    const employeeId = `T${String(teacherCount + 1).padStart(3, '0')}`;

    // Create teacher record
    const teacherResult = db.insert('teachers', {
      user_id: userId,
      employee_id: employeeId,
      department,
      hire_date: new Date().toISOString()
    });

    const teacherId = teacherResult.lastInsertRowid;

    res.json({ 
      success: true, 
      message: 'Teacher created successfully',
      teacher: {
        id: teacherId,
        user_id: userId,
        employee_id: employeeId,
        first_name,
        last_name,
        email,
        department
      }
    });
  } catch (error) {
    console.error('Error creating teacher:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Update teacher information
app.put('/api/admin/teachers/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, email, department } = req.body;
    
    if (!first_name || !last_name || !email || !department) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Find the teacher
    const teacher = db.findOne('teachers', { id: parseInt(id) });
    if (!teacher) {
      return res.status(404).json({ 
        success: false, 
        message: 'Teacher not found' 
      });
    }

    // Check if email is being changed and if it already exists
    const user = db.findOne('users', { id: teacher.user_id });
    if (user.email !== email) {
      const existingUser = db.findOne('users', { email });
      if (existingUser) {
        return res.status(400).json({ 
          success: false, 
          message: 'Email already exists' 
        });
      }
    }

    // Update user information
    db.update('users', { id: teacher.user_id }, {
      first_name,
      last_name,
      email
    });

    // Update teacher information
    db.update('teachers', { id: parseInt(id) }, {
      department
    });

    res.json({ 
      success: true, 
      message: 'Teacher updated successfully',
      teacher: {
        id: parseInt(id),
        first_name,
        last_name,
        email,
        department
      }
    });
  } catch (error) {
    console.error('Error updating teacher:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// ========== Teacher Subject Management ==========

// Get all teacher-subject assignments
app.get('/api/admin/teachers/subjects', authenticateToken, requireAdmin, (req, res) => {
  try {
    const teachers = db.find('teachers');
    const users = db.find('users');
    
    const teachersWithSubjects = teachers.map(teacher => {
      const user = users.find(u => u.id === teacher.user_id);
      const subjects = db.find('teacher_subjects', { teacher_id: teacher.id });
      
      return {
        id: teacher.id,
        user_id: teacher.user_id,
        employee_id: teacher.employee_id,
        first_name: user?.first_name,
        last_name: user?.last_name,
        email: user?.email,
        department: teacher.department,
        subjects: subjects.map(s => ({
          id: s.id,
          subject: s.subject,
          grade_levels: JSON.parse(s.grade_levels || '[]'),
          max_classes_per_day: s.max_classes_per_day
        }))
      };
    });
    
    res.json({ success: true, data: teachersWithSubjects });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Assign subjects to teacher
app.post('/api/admin/teachers/:id/subjects', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { subjects } = req.body;
    
    if (!subjects || subjects.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Subjects array is required' 
      });
    }
    
    const teacher = db.findOne('teachers', { id: parseInt(id) });
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }
    
    // Delete existing subject assignments
    const existing = db.find('teacher_subjects', { teacher_id: parseInt(id) });
    existing.forEach(s => {
      db.delete('teacher_subjects', { id: s.id });
    });
    
    // Create new assignments
    subjects.forEach(subject => {
      db.insert('teacher_subjects', {
        teacher_id: parseInt(id),
        subject: subject.subject,
        grade_levels: JSON.stringify(subject.grade_levels || []),
        max_classes_per_day: subject.max_classes_per_day || 6
      });
    });
    
    res.json({ 
      success: true, 
      message: 'Teacher subjects assigned successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Update teacher subject capabilities
app.put('/api/admin/teachers/:id/subjects', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { subjects } = req.body;
    
    if (!subjects) {
      return res.status(400).json({ 
        success: false, 
        message: 'Subjects array is required' 
      });
    }
    
    const teacher = db.findOne('teachers', { id: parseInt(id) });
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }
    
    // Delete existing and recreate (simpler than update)
    const existing = db.find('teacher_subjects', { teacher_id: parseInt(id) });
    existing.forEach(s => {
      db.delete('teacher_subjects', { id: s.id });
    });
    
    subjects.forEach(subject => {
      db.insert('teacher_subjects', {
        teacher_id: parseInt(id),
        subject: subject.subject,
        grade_levels: JSON.stringify(subject.grade_levels || []),
        max_classes_per_day: subject.max_classes_per_day || 6
      });
    });
    
    res.json({ 
      success: true, 
      message: 'Teacher subjects updated successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// ========== Schedule Generation & Management ==========

// Generate schedule for grade level
app.post('/api/admin/schedule/generate', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { grade_level, semester, academic_year } = req.body;
    
    if (!grade_level || !semester || !academic_year) {
      return res.status(400).json({ 
        success: false, 
        message: 'Grade level, semester, and academic year are required' 
      });
    }
    
    const builder = new ScheduleBuilder(db);
    const result = await builder.generateSchedule(
      parseInt(grade_level),
      semester,
      academic_year
    );
    
    if (result.success) {
      // Save generated schedule to database
      result.schedule.forEach(entry => {
        if (!entry.error && entry.day_of_week && entry.period_number) {
          db.insert('school_schedule', {
            grade_level: entry.grade_level,
            subject: entry.subject,
            teacher_id: entry.teacher_id,
            classroom: entry.classroom,
            day_of_week: entry.day_of_week,
            period_number: entry.period_number,
            bell_schedule_id: entry.bell_schedule_id || null,
            period_type: entry.period_type || 'class',
            semester: entry.semester,
            academic_year: entry.academic_year,
            is_fixed: entry.is_fixed || false
          });
        }
      });
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error generating schedule', 
      error: error.message 
    });
  }
});

// Get schedules with filters
app.get('/api/admin/schedule', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { grade_level, subject, teacher_id, day_of_week, semester, academic_year } = req.query;
    
    let schedules = db.find('school_schedule');
    
    // Apply filters
    if (grade_level) {
      schedules = schedules.filter(s => s.grade_level === parseInt(grade_level));
    }
    if (subject) {
      schedules = schedules.filter(s => s.subject === subject);
    }
    if (teacher_id) {
      schedules = schedules.filter(s => s.teacher_id === parseInt(teacher_id));
    }
    if (day_of_week) {
      schedules = schedules.filter(s => s.day_of_week === day_of_week);
    }
    if (semester) {
      schedules = schedules.filter(s => s.semester === semester);
    }
    if (academic_year) {
      schedules = schedules.filter(s => s.academic_year === academic_year);
    }
    
    // Enrich with teacher names
    const teachers = db.find('teachers');
    const users = db.find('users');
    
    const enrichedSchedules = schedules.map(schedule => {
      const teacher = teachers.find(t => t.id === schedule.teacher_id);
      const user = users.find(u => u.id === teacher?.user_id);
      
      return {
        ...schedule,
        teacher_name: user ? `${user.first_name} ${user.last_name}` : null
      };
    });
    
    res.json({ success: true, data: enrichedSchedules });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Update schedule entry (manual adjustment)
app.put('/api/admin/schedule/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { subject, teacher_id, classroom, day_of_week, period_number } = req.body;
    
    const schedule = db.findOne('school_schedule', { id: parseInt(id) });
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule entry not found' });
    }
    
    // Validate for conflicts before updating
    const builder = new ScheduleBuilder(db);
    const updatedEntry = {
      ...schedule,
      subject: subject || schedule.subject,
      teacher_id: teacher_id !== undefined ? teacher_id : schedule.teacher_id,
      classroom: classroom || schedule.classroom,
      day_of_week: day_of_week || schedule.day_of_week,
      period_number: period_number || schedule.period_number
    };
    
    const existingSchedules = db.find('school_schedule');
    const conflicts = builder.validateScheduleEntry(updatedEntry, existingSchedules);
    
    if (conflicts.length > 0) {
      return res.json({ 
        success: false, 
        message: 'Conflicts detected',
        conflicts: conflicts,
        allowOverride: true
      });
    }
    
    // Update if no conflicts
    db.update('school_schedule', { id: parseInt(id) }, {
      subject: updatedEntry.subject,
      teacher_id: updatedEntry.teacher_id,
      classroom: updatedEntry.classroom,
      day_of_week: updatedEntry.day_of_week,
      period_number: updatedEntry.period_number
    });
    
    res.json({ success: true, message: 'Schedule updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Delete schedule entry
app.delete('/api/admin/schedule/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    
    const result = db.delete('school_schedule', { id: parseInt(id) });
    
    if (result.changes > 0) {
      res.json({ success: true, message: 'Schedule entry deleted successfully' });
    } else {
      res.status(404).json({ success: false, message: 'Schedule entry not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Validate schedule for conflicts
app.post('/api/admin/schedule/validate', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { grade_level, semester, academic_year } = req.body;
    
    let schedules = db.find('school_schedule');
    
    if (grade_level) {
      schedules = schedules.filter(s => s.grade_level === parseInt(grade_level));
    }
    if (semester) {
      schedules = schedules.filter(s => s.semester === semester);
    }
    if (academic_year) {
      schedules = schedules.filter(s => s.academic_year === academic_year);
    }
    
    const builder = new ScheduleBuilder(db);
    const conflicts = builder.detectConflicts(schedules);
    
    res.json({ 
      success: true, 
      conflicts: conflicts,
      hasConflicts: conflicts.length > 0
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error validating schedule', error: error.message });
  }
});

// Get all conflicts
app.get('/api/admin/schedule/conflicts', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { grade_level, semester, academic_year } = req.query;
    
    let schedules = db.find('school_schedule');
    
    if (grade_level) {
      schedules = schedules.filter(s => s.grade_level === parseInt(grade_level));
    }
    if (semester) {
      schedules = schedules.filter(s => s.semester === semester);
    }
    if (academic_year) {
      schedules = schedules.filter(s => s.academic_year === academic_year);
    }
    
    const builder = new ScheduleBuilder(db);
    const conflicts = builder.detectConflicts(schedules);
    
    res.json({ 
      success: true, 
      data: conflicts,
      total: conflicts.length
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching conflicts', error: error.message });
  }
});

// Serve React app (only in production)
// Schedule API endpoints
// GET /api/schedules - Get all schedules with filtering
app.get('/api/schedules', (req, res) => {
  try {
    const { grade, subject, teacher, classroom, day, period, search } = req.query;
    
    // Get all schedules from database
    let schedules = db.find('schedules') || [];
    
    // Apply filters
    if (grade) {
      schedules = schedules.filter(s => s.course_name && s.course_name.includes(grade));
    }
    if (subject) {
      schedules = schedules.filter(s => s.course_name && s.course_name.includes(subject));
    }
    if (teacher) {
      schedules = schedules.filter(s => s.teacher_name && s.teacher_name.toLowerCase().includes(teacher.toLowerCase()));
    }
    if (classroom) {
      schedules = schedules.filter(s => s.classroom && s.classroom.includes(classroom));
    }
    if (day) {
      schedules = schedules.filter(s => s.day === day);
    }
    if (period) {
      schedules = schedules.filter(s => s.period && s.period.toString() === period);
    }
    if (search) {
      const searchLower = search.toLowerCase();
      schedules = schedules.filter(s => 
        (s.course_name && s.course_name.toLowerCase().includes(searchLower)) ||
        (s.teacher_name && s.teacher_name.toLowerCase().includes(searchLower)) ||
        (s.classroom && s.classroom.toLowerCase().includes(searchLower))
      );
    }
    
    res.json({
      success: true,
      data: schedules,
      total: schedules.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching schedules',
      error: error.message
    });
  }
});

// GET /api/schedules/conflicts - Get schedule conflicts (must be before /:id route)
app.get('/api/schedules/conflicts', (req, res) => {
  try {
    const schedules = db.find('schedules') || [];
    const conflicts = [];
    
    // Simple conflict detection
    const teacherSchedules = {};
    const classroomSchedules = {};
    
    schedules.forEach(schedule => {
      // Check teacher conflicts
      const teacherKey = `${schedule.teacher_name}_${schedule.day}_${schedule.period}`;
      if (teacherSchedules[teacherKey]) {
        conflicts.push({
          id: conflicts.length + 1,
          type: 'teacher_double_booked',
          severity: 'critical',
          description: `Teacher ${schedule.teacher_name} is scheduled for multiple classes at the same time`,
          affected_schedules: [teacherSchedules[teacherKey].id, schedule.id]
        });
      } else {
        teacherSchedules[teacherKey] = schedule;
      }
      
      // Check classroom conflicts
      const classroomKey = `${schedule.classroom}_${schedule.day}_${schedule.period}`;
      if (classroomSchedules[classroomKey]) {
        conflicts.push({
          id: conflicts.length + 1,
          type: 'classroom_double_booked',
          severity: 'critical',
          description: `Classroom ${schedule.classroom} is booked for multiple classes simultaneously`,
          affected_schedules: [classroomSchedules[classroomKey].id, schedule.id]
        });
      } else {
        classroomSchedules[classroomKey] = schedule;
      }
    });
    
    res.json({
      success: true,
      data: conflicts,
      total: conflicts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching conflicts',
      error: error.message
    });
  }
});

// GET /api/schedules/analytics - Get schedule analytics (must be before /:id route)
app.get('/api/schedules/analytics', (req, res) => {
  try {
    const schedules = db.find('schedules') || [];
    
    const analytics = {
      total_schedules: schedules.length,
      total_students: schedules.reduce((sum, s) => sum + (s.current_enrollment || 0), 0),
      total_teachers: new Set(schedules.map(s => s.teacher_name)).size,
      total_classrooms: new Set(schedules.map(s => s.classroom)).size,
      schedules_by_day: {
        Monday: schedules.filter(s => s.day === 'Monday').length,
        Tuesday: schedules.filter(s => s.day === 'Tuesday').length,
        Wednesday: schedules.filter(s => s.day === 'Wednesday').length,
        Thursday: schedules.filter(s => s.day === 'Thursday').length,
        Friday: schedules.filter(s => s.day === 'Friday').length
      },
      schedules_by_period: {
        1: schedules.filter(s => s.period === 1).length,
        2: schedules.filter(s => s.period === 2).length,
        3: schedules.filter(s => s.period === 3).length,
        4: schedules.filter(s => s.period === 4).length,
        5: schedules.filter(s => s.period === 5).length,
        6: schedules.filter(s => s.period === 6).length,
        7: schedules.filter(s => s.period === 7).length,
        8: schedules.filter(s => s.period === 8).length
      },
      enrollment_rate: schedules.length > 0 ? 
        schedules.reduce((sum, s) => sum + ((s.current_enrollment || 0) / (s.max_students || 30)), 0) / schedules.length * 100 : 0
    };
    
    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics',
      error: error.message
    });
  }
});

// GET /api/schedules/:id - Get specific schedule
app.get('/api/schedules/:id', (req, res) => {
  try {
    const scheduleId = parseInt(req.params.id);
    const schedules = db.find('schedules') || [];
    const schedule = schedules.find(s => s.id === scheduleId);
    
    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }
    
    res.json({
      success: true,
      data: schedule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching schedule',
      error: error.message
    });
  }
});

// POST /api/schedules - Create new schedule
app.post('/api/schedules', (req, res) => {
  try {
    const { course_template_id, teacher_id, classroom_id, period_id, day_id, max_students } = req.body;
    
    // Validation
    if (!course_template_id || !teacher_id || !classroom_id || !period_id || !day_id) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }
    
    // Create new schedule entry
    const newSchedule = {
      id: Date.now(), // Simple ID generation
      course_name: `Course ${Date.now()}`,
      course_code: `CODE${Date.now()}`,
      teacher_name: `Teacher ${teacher_id}`,
      classroom: classroom_id,
      period: period_id,
      day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'][day_id - 1],
      max_students: max_students || 30,
      current_enrollment: 0,
      semester: 'Fall 2025',
      academic_year: '2025-2026',
      created_at: new Date().toISOString()
    };
    
    db.insert('schedules', newSchedule);
    
    res.status(201).json({
      success: true,
      message: 'Schedule created successfully',
      data: newSchedule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating schedule',
      error: error.message
    });
  }
});

// PUT /api/schedules/:id - Update schedule
app.put('/api/schedules/:id', (req, res) => {
  try {
    const scheduleId = parseInt(req.params.id);
    const schedules = db.find('schedules') || [];
    const schedule = schedules.find(s => s.id === scheduleId);
    
    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }
    
    const updatedSchedule = {
      ...schedule,
      ...req.body,
      updated_at: new Date().toISOString()
    };
    
    db.update('schedules', { id: scheduleId }, updatedSchedule);
    
    res.json({
      success: true,
      message: 'Schedule updated successfully',
      data: updatedSchedule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating schedule',
      error: error.message
    });
  }
});

// DELETE /api/schedules/:id - Delete schedule
app.delete('/api/schedules/:id', (req, res) => {
  try {
    const scheduleId = parseInt(req.params.id);
    const schedules = db.find('schedules') || [];
    const schedule = schedules.find(s => s.id === scheduleId);
    
    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }
    
    db.delete('schedules', { id: scheduleId });
    
    res.json({
      success: true,
      message: 'Schedule deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting schedule',
      error: error.message
    });
  }
});


if (process.env.NODE_ENV === 'production') {
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});
}

// Quick Actions API Endpoints

// Get classes with pending attendance
app.get('/api/teacher/classes/pending-attendance', authenticateToken, (req, res) => {
  try {
    const teacherId = req.user.teacher_id;
    const classes = db.find('classes', { teacher_id: teacherId });
    
    const classesWithAttendance = classes.map(cls => {
      const attendance = db.find('attendance', { class_id: cls.id });
      const lastAttendance = attendance.length > 0 ? attendance[attendance.length - 1] : null;
      
      return {
        ...cls,
        attendance_taken: lastAttendance ? lastAttendance.attendance_taken : false,
        last_attendance_date: lastAttendance ? lastAttendance.date : null,
        student_count: db.find('enrollments', { class_id: cls.id }).length,
      };
    });
    
    res.json(classesWithAttendance);
  } catch (error) {
    console.error('Error fetching pending attendance classes:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Get tomorrow's classes
app.get('/api/teacher/classes/tomorrow', authenticateToken, (req, res) => {
  try {
    const teacherId = req.user.teacher_id;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    const classes = db.find('classes', { teacher_id: teacherId });
    
    const tomorrowClasses = classes.map(cls => {
      const lessonPlan = db.findOne('lesson_plans', { class_id: cls.id, date: tomorrowStr });
      
      return {
        ...cls,
        lesson_plan: lessonPlan ? lessonPlan.content : null,
        materials_needed: lessonPlan ? JSON.parse(lessonPlan.materials || '[]') : [],
        preparation_complete: lessonPlan ? lessonPlan.completed : false,
        student_count: db.find('enrollments', { class_id: cls.id }).length,
      };
    });
    
    res.json(tomorrowClasses);
  } catch (error) {
    console.error('Error fetching tomorrow classes:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Update lesson plan
app.put('/api/teacher/classes/:id/lesson-plan', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const { lesson_plan, materials_needed, preparation_complete } = req.body;
    const teacherId = req.user.teacher_id;
    
    // Verify teacher owns this class
    const classItem = db.findOne('classes', { id: parseInt(id), teacher_id: teacherId });
    if (!classItem) {
      return res.status(404).json({ success: false, message: 'Class not found' });
    }
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    // Update or create lesson plan
    const existingPlan = db.findOne('lesson_plans', { class_id: parseInt(id), date: tomorrowStr });
    
    if (existingPlan) {
      db.update('lesson_plans', { id: existingPlan.id }, {
        content: lesson_plan,
        materials: JSON.stringify(materials_needed),
        completed: preparation_complete,
        updated_at: new Date().toISOString()
      });
    } else {
      db.insert('lesson_plans', {
        class_id: parseInt(id),
        date: tomorrowStr,
        content: lesson_plan,
        materials: JSON.stringify(materials_needed),
        completed: preparation_complete,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    }
    
    res.json({ success: true, message: 'Lesson plan updated successfully' });
  } catch (error) {
    console.error('Error updating lesson plan:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Mark preparation complete
app.put('/api/teacher/classes/:id/preparation', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const { preparation_complete } = req.body;
    const teacherId = req.user.teacher_id;
    
    // Verify teacher owns this class
    const classItem = db.findOne('classes', { id: parseInt(id), teacher_id: teacherId });
    if (!classItem) {
      return res.status(404).json({ success: false, message: 'Class not found' });
    }
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    const existingPlan = db.findOne('lesson_plans', { class_id: parseInt(id), date: tomorrowStr });
    
    if (existingPlan) {
      db.update('lesson_plans', { id: existingPlan.id }, {
        completed: preparation_complete,
        updated_at: new Date().toISOString()
      });
    } else {
      db.insert('lesson_plans', {
        class_id: parseInt(id),
        date: tomorrowStr,
        content: '',
        materials: '[]',
        completed: preparation_complete,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    }
    
    res.json({ success: true, message: 'Preparation status updated' });
  } catch (error) {
    console.error('Error updating preparation:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Get classes with students for messaging
app.get('/api/teacher/classes/with-students', authenticateToken, (req, res) => {
  try {
    const teacherId = req.user.teacher_id;
    const classes = db.find('classes', { teacher_id: teacherId });
    
    const classesWithStudents = classes.map(cls => {
      const enrollments = db.find('enrollments', { class_id: cls.id });
      const students = enrollments.map(enrollment => {
        const student = db.findOne('students', { id: enrollment.student_id });
        const user = student ? db.findOne('users', { id: student.user_id }) : null;
        return {
          id: student ? student.id : 0,
          first_name: user ? user.first_name : '',
          last_name: user ? user.last_name : '',
          student_id: student ? student.student_id : '',
          parent_email: student ? student.parent_email : '',
          parent_name: student ? student.parent_name : '',
        };
      }).filter(student => student.id > 0);
      
      return {
        ...cls,
        students
      };
    });
    
    res.json(classesWithStudents);
  } catch (error) {
    console.error('Error fetching classes with students:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Send message to parents
app.post('/api/teacher/messages/parents', authenticateToken, (req, res) => {
  try {
    const { subject, message, selected_classes, selected_students, scheduled_time } = req.body;
    const teacherId = req.user.teacher_id;
    
    // Get all recipient students
    const students = [];
    
    // Add students from selected classes
    selected_classes.forEach(classId => {
      const enrollments = db.find('enrollments', { class_id: classId });
      enrollments.forEach(enrollment => {
        const student = db.findOne('students', { id: enrollment.student_id });
        if (student && !students.find(s => s.id === student.id)) {
          students.push(student);
        }
      });
    });
    
    // Add individually selected students
    selected_students.forEach(studentId => {
      const student = db.findOne('students', { id: studentId });
      if (student && !students.find(s => s.id === student.id)) {
        students.push(student);
      }
    });
    
    // Create message records
    students.forEach(student => {
      db.insert('messages', {
        teacher_id: teacherId,
        student_id: student.id,
        parent_email: student.parent_email,
        subject,
        message,
        message_type: 'parent_communication',
        scheduled_time: scheduled_time || null,
        sent_at: scheduled_time ? null : new Date().toISOString(),
        created_at: new Date().toISOString()
      });
    });
    
    res.json({ 
      success: true, 
      message: `Message sent to ${students.length} parents`,
      recipients: students.length
    });
  } catch (error) {
    console.error('Error sending message to parents:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Send class announcement
app.post('/api/teacher/announcements', authenticateToken, (req, res) => {
  try {
    const { title, message, selected_classes, priority, scheduled_time, show_until } = req.body;
    const teacherId = req.user.teacher_id;
    
    // Create announcement records for each selected class
    selected_classes.forEach(classId => {
      db.insert('announcements', {
        teacher_id: teacherId,
        class_id: classId,
        title,
        message,
        priority,
        scheduled_time: scheduled_time || null,
        show_until: show_until || null,
        published_at: scheduled_time ? null : new Date().toISOString(),
        created_at: new Date().toISOString()
      });
    });
    
    res.json({ 
      success: true, 
      message: `Announcement sent to ${selected_classes.length} classes`,
      classes: selected_classes.length
    });
  } catch (error) {
    console.error('Error sending announcement:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Messaging System API Endpoints

// Get parent conversations
app.get('/api/parent/conversations', authenticateToken, (req, res) => {
  try {
    const parentId = req.user.parent_id;
    const conversations = db.find('conversations', { parent_id: parentId });
    
    const conversationsWithDetails = conversations.map(conv => {
      const teacher = db.findOne('teachers', { id: conv.teacher_id });
      const teacherUser = teacher ? db.findOne('users', { id: teacher.user_id }) : null;
      const student = db.findOne('students', { id: conv.student_id });
      const studentUser = student ? db.findOne('users', { id: student.user_id }) : null;
      
      // Get unread count
      const unreadMessages = db.find('messages', { 
        conversation_id: conv.id, 
        sender_role: 'teacher',
        read_at: null 
      });
      
      // Get last message
      const lastMessage = db.find('messages', { conversation_id: conv.id })
        .sort((a, b) => new Date(b.sent_at) - new Date(a.sent_at))[0];
      
      return {
        id: conv.id,
        teacher_name: teacherUser ? `${teacherUser.first_name} ${teacherUser.last_name}` : 'Unknown Teacher',
        teacher_subject: teacher ? teacher.department : 'Unknown Subject',
        teacher_email: teacherUser ? teacherUser.email : '',
        child_name: studentUser ? `${studentUser.first_name} ${studentUser.last_name}` : 'Unknown Student',
        last_message: lastMessage ? lastMessage.content.substring(0, 50) + '...' : 'No messages',
        last_message_time: lastMessage ? lastMessage.sent_at : conv.created_at,
        unread_count: unreadMessages.length,
        is_important: conv.is_important || false,
        message_type: lastMessage ? lastMessage.message_type : 'general'
      };
    });
    
    res.json(conversationsWithDetails);
  } catch (error) {
    console.error('Error fetching parent conversations:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Get parent conversation messages
app.get('/api/parent/conversations/:id/messages', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const parentId = req.user.parent_id;
    
    // Verify conversation belongs to parent
    const conversation = db.findOne('conversations', { id: parseInt(id), parent_id: parentId });
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }
    
    const messages = db.find('messages', { conversation_id: parseInt(id) })
      .sort((a, b) => new Date(a.sent_at) - new Date(b.sent_at));
    
    const messagesWithDetails = messages.map(msg => {
      const senderUser = db.findOne('users', { id: msg.sender_id });
      return {
        id: msg.id,
        subject: msg.subject,
        content: msg.content,
        sender_name: senderUser ? `${senderUser.first_name} ${senderUser.last_name}` : 'Unknown',
        sender_role: msg.sender_role,
        recipient_name: msg.recipient_name,
        sent_at: msg.sent_at,
        read_at: msg.read_at,
        is_important: msg.is_important || false,
        message_type: msg.message_type || 'general'
      };
    });
    
    res.json(messagesWithDetails);
  } catch (error) {
    console.error('Error fetching conversation messages:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Mark conversation as read
app.put('/api/parent/conversations/:id/read', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const parentId = req.user.parent_id;
    
    // Verify conversation belongs to parent
    const conversation = db.findOne('conversations', { id: parseInt(id), parent_id: parentId });
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }
    
    // Mark all teacher messages as read
    const teacherMessages = db.find('messages', { 
      conversation_id: parseInt(id), 
      sender_role: 'teacher' 
    });
    
    teacherMessages.forEach(msg => {
      if (!msg.read_at) {
        db.update('messages', { id: msg.id }, { read_at: new Date().toISOString() });
      }
    });
    
    res.json({ success: true, message: 'Messages marked as read' });
  } catch (error) {
    console.error('Error marking messages as read:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Send message from parent
app.post('/api/parent/messages', authenticateToken, (req, res) => {
  try {
    const { conversation_id, subject, content, message_type } = req.body;
    const parentId = req.user.parent_id;
    
    // Verify conversation belongs to parent
    const conversation = db.findOne('conversations', { id: conversation_id, parent_id: parentId });
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }
    
    const parentUser = db.findOne('users', { id: parentId });
    const teacher = db.findOne('teachers', { id: conversation.teacher_id });
    const teacherUser = teacher ? db.findOne('users', { id: teacher.user_id }) : null;
    
    const message = db.insert('messages', {
      conversation_id: conversation_id,
      sender_id: parentId,
      sender_role: 'parent',
      recipient_id: teacher.user_id,
      recipient_name: teacherUser ? `${teacherUser.first_name} ${teacherUser.last_name}` : 'Teacher',
      subject: subject || 'Message from Parent',
      content: content,
      message_type: message_type || 'general',
      sent_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    });
    
    res.json({ 
      success: true, 
      message: 'Message sent successfully',
      message_id: message.lastInsertRowid
    });
  } catch (error) {
    console.error('Error sending parent message:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Start new conversation from parent
app.post('/api/parent/conversations', authenticateToken, (req, res) => {
  try {
    const { teacher_id, subject, content, message_type } = req.body;
    const parentId = req.user.parent_id;
    
    // Get parent's student
    const student = db.findOne('students', { parent_id: parentId });
    if (!student) {
      return res.status(404).json({ success: false, message: 'No student found for parent' });
    }
    
    // Create conversation
    const conversation = db.insert('conversations', {
      parent_id: parentId,
      teacher_id: teacher_id,
      student_id: student.id,
      created_at: new Date().toISOString()
    });
    
    const conversationId = conversation.lastInsertRowid;
    
    // Send initial message
    const parentUser = db.findOne('users', { id: parentId });
    const teacher = db.findOne('teachers', { id: teacher_id });
    const teacherUser = teacher ? db.findOne('users', { id: teacher.user_id }) : null;
    
    db.insert('messages', {
      conversation_id: conversationId,
      sender_id: parentId,
      sender_role: 'parent',
      recipient_id: teacher.user_id,
      recipient_name: teacherUser ? `${teacherUser.first_name} ${teacherUser.last_name}` : 'Teacher',
      subject: subject || 'Message from Parent',
      content: content,
      message_type: message_type || 'general',
      sent_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    });
    
    res.json({ 
      success: true, 
      message: 'Conversation started successfully',
      conversation_id: conversationId
    });
  } catch (error) {
    console.error('Error starting parent conversation:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Get teacher conversations
app.get('/api/teacher/conversations', authenticateToken, (req, res) => {
  try {
    const teacherId = req.user.teacher_id;
    const conversations = db.find('conversations', { teacher_id: teacherId });
    
    const conversationsWithDetails = conversations.map(conv => {
      const parent = db.findOne('parents', { id: conv.parent_id });
      const parentUser = parent ? db.findOne('users', { id: parent.user_id }) : null;
      const student = db.findOne('students', { id: conv.student_id });
      const studentUser = student ? db.findOne('users', { id: student.user_id }) : null;
      
      // Get unread count
      const unreadMessages = db.find('messages', { 
        conversation_id: conv.id, 
        sender_role: 'parent',
        read_at: null 
      });
      
      // Get last message
      const lastMessage = db.find('messages', { conversation_id: conv.id })
        .sort((a, b) => new Date(b.sent_at) - new Date(a.sent_at))[0];
      
      return {
        id: conv.id,
        parent_name: parentUser ? `${parentUser.first_name} ${parentUser.last_name}` : 'Unknown Parent',
        parent_email: parentUser ? parentUser.email : '',
        child_name: studentUser ? `${studentUser.first_name} ${studentUser.last_name}` : 'Unknown Student',
        child_grade: student ? student.grade_level : 'Unknown',
        last_message: lastMessage ? lastMessage.content.substring(0, 50) + '...' : 'No messages',
        last_message_time: lastMessage ? lastMessage.sent_at : conv.created_at,
        unread_count: unreadMessages.length,
        is_important: conv.is_important || false,
        message_type: lastMessage ? lastMessage.message_type : 'general'
      };
    });
    
    res.json(conversationsWithDetails);
  } catch (error) {
    console.error('Error fetching teacher conversations:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Get teacher conversation messages
app.get('/api/teacher/conversations/:id/messages', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const teacherId = req.user.teacher_id;
    
    // Verify conversation belongs to teacher
    const conversation = db.findOne('conversations', { id: parseInt(id), teacher_id: teacherId });
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }
    
    const messages = db.find('messages', { conversation_id: parseInt(id) })
      .sort((a, b) => new Date(a.sent_at) - new Date(b.sent_at));
    
    const messagesWithDetails = messages.map(msg => {
      const senderUser = db.findOne('users', { id: msg.sender_id });
      return {
        id: msg.id,
        subject: msg.subject,
        content: msg.content,
        sender_name: senderUser ? `${senderUser.first_name} ${senderUser.last_name}` : 'Unknown',
        sender_role: msg.sender_role,
        recipient_name: msg.recipient_name,
        sent_at: msg.sent_at,
        read_at: msg.read_at,
        is_important: msg.is_important || false,
        message_type: msg.message_type || 'general'
      };
    });
    
    res.json(messagesWithDetails);
  } catch (error) {
    console.error('Error fetching conversation messages:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Mark teacher conversation as read
app.put('/api/teacher/conversations/:id/read', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const teacherId = req.user.teacher_id;
    
    // Verify conversation belongs to teacher
    const conversation = db.findOne('conversations', { id: parseInt(id), teacher_id: teacherId });
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }
    
    // Mark all parent messages as read
    const parentMessages = db.find('messages', { 
      conversation_id: parseInt(id), 
      sender_role: 'parent' 
    });
    
    parentMessages.forEach(msg => {
      if (!msg.read_at) {
        db.update('messages', { id: msg.id }, { read_at: new Date().toISOString() });
      }
    });
    
    res.json({ success: true, message: 'Messages marked as read' });
  } catch (error) {
    console.error('Error marking messages as read:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Send message from teacher
app.post('/api/teacher/messages', authenticateToken, (req, res) => {
  try {
    const { conversation_id, subject, content, message_type, is_important } = req.body;
    const teacherId = req.user.teacher_id;
    
    // Verify conversation belongs to teacher
    const conversation = db.findOne('conversations', { id: conversation_id, teacher_id: teacherId });
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }
    
    const teacherUser = db.findOne('users', { id: req.user.id });
    const parent = db.findOne('parents', { id: conversation.parent_id });
    const parentUser = parent ? db.findOne('users', { id: parent.user_id }) : null;
    
    const message = db.insert('messages', {
      conversation_id: conversation_id,
      sender_id: req.user.id,
      sender_role: 'teacher',
      recipient_id: parent.user_id,
      recipient_name: parentUser ? `${parentUser.first_name} ${parentUser.last_name}` : 'Parent',
      subject: subject || 'Message from Teacher',
      content: content,
      message_type: message_type || 'general',
      is_important: is_important || false,
      sent_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    });
    
    res.json({ 
      success: true, 
      message: 'Message sent successfully',
      message_id: message.lastInsertRowid
    });
  } catch (error) {
    console.error('Error sending teacher message:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Start new conversation from teacher
app.post('/api/teacher/conversations', authenticateToken, (req, res) => {
  try {
    const { student_id, subject, content, message_type, is_important } = req.body;
    const teacherId = req.user.teacher_id;
    
    // Get student's parent
    const student = db.findOne('students', { id: student_id });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    
    const parent = db.findOne('parents', { id: student.parent_id });
    if (!parent) {
      return res.status(404).json({ success: false, message: 'Parent not found for student' });
    }
    
    // Create conversation
    const conversation = db.insert('conversations', {
      parent_id: parent.id,
      teacher_id: teacherId,
      student_id: student_id,
      is_important: is_important || false,
      created_at: new Date().toISOString()
    });
    
    const conversationId = conversation.lastInsertRowid;
    
    // Send initial message
    const teacherUser = db.findOne('users', { id: req.user.id });
    const parentUser = db.findOne('users', { id: parent.user_id });
    
    db.insert('messages', {
      conversation_id: conversationId,
      sender_id: req.user.id,
      sender_role: 'teacher',
      recipient_id: parent.user_id,
      recipient_name: parentUser ? `${parentUser.first_name} ${parentUser.last_name}` : 'Parent',
      subject: subject || 'Message from Teacher',
      content: content,
      message_type: message_type || 'general',
      is_important: is_important || false,
      sent_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    });
    
    res.json({ 
      success: true, 
      message: 'Conversation started successfully',
      conversation_id: conversationId
    });
  } catch (error) {
    console.error('Error starting teacher conversation:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Get teacher's students for messaging
app.get('/api/teacher/students', authenticateToken, (req, res) => {
  try {
    const teacherId = req.user.teacher_id;
    
    // Get classes taught by teacher
    const classes = db.find('classes', { teacher_id: teacherId });
    const classIds = classes.map(cls => cls.id);
    
    // Get students enrolled in these classes
    const enrollments = db.find('enrollments', { class_id: { $in: classIds } });
    const studentIds = [...new Set(enrollments.map(enrollment => enrollment.student_id))];
    
    const students = studentIds.map(studentId => {
      const student = db.findOne('students', { id: studentId });
      const studentUser = student ? db.findOne('users', { id: student.user_id }) : null;
      const parent = student ? db.findOne('parents', { id: student.parent_id }) : null;
      const parentUser = parent ? db.findOne('users', { id: parent.user_id }) : null;
      
      return {
        id: student ? student.id : 0,
        first_name: studentUser ? studentUser.first_name : '',
        last_name: studentUser ? studentUser.last_name : '',
        student_id: student ? student.student_id : '',
        grade_level: student ? student.grade_level : '',
        parent_name: parentUser ? `${parentUser.first_name} ${parentUser.last_name}` : '',
        parent_email: parentUser ? parentUser.email : ''
      };
    }).filter(student => student.id > 0);
    
    res.json(students);
  } catch (error) {
    console.error('Error fetching teacher students:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

// Start new conversation with entire class
app.post('/api/teacher/conversations/class', authenticateToken, (req, res) => {
  try {
    const { class_id, subject, content, message_type, is_important } = req.body;
    const teacherId = req.user.teacher_id;
    
    // Verify teacher owns this class
    const classItem = db.findOne('classes', { id: class_id, teacher_id: teacherId });
    if (!classItem) {
      return res.status(404).json({ success: false, message: 'Class not found or not owned by teacher' });
    }
    
    // Get all students in this class
    const enrollments = db.find('enrollments', { class_id: class_id });
    const students = enrollments.map(enrollment => {
      return db.findOne('students', { id: enrollment.student_id });
    }).filter(student => student);
    
    const conversations = [];
    const messages = [];
    
    // Create conversation for each student
    students.forEach(student => {
      const parent = db.findOne('parents', { id: student.parent_id });
      if (!parent) return;
      
      // Check if conversation already exists
      let conversation = db.findOne('conversations', { 
        parent_id: parent.id, 
        teacher_id: teacherId, 
        student_id: student.id 
      });
      
      if (!conversation) {
        // Create new conversation
        conversation = db.insert('conversations', {
          parent_id: parent.id,
          teacher_id: teacherId,
          student_id: student.id,
          is_important: is_important || false,
          created_at: new Date().toISOString()
        });
      }
      
      const conversationId = conversation.id || conversation.lastInsertRowid;
      conversations.push(conversationId);
      
      // Send message
      const teacherUser = db.findOne('users', { id: req.user.id });
      const parentUser = db.findOne('users', { id: parent.user_id });
      
      const message = db.insert('messages', {
        conversation_id: conversationId,
        sender_id: req.user.id,
        sender_role: 'teacher',
        recipient_id: parent.user_id,
        recipient_name: parentUser ? `${parentUser.first_name} ${parentUser.last_name}` : 'Parent',
        subject: subject || 'Message from Teacher',
        content: content,
        message_type: message_type || 'general',
        is_important: is_important || false,
        sent_at: new Date().toISOString(),
        created_at: new Date().toISOString()
      });
      
      messages.push(message.lastInsertRowid);
    });
    
    res.json({ 
      success: true, 
      message: `Message sent to ${students.length} parents`,
      conversations: conversations.length,
      recipients: students.length
    });
  } catch (error) {
    console.error('Error starting class conversation:', error);
    res.status(500).json({ success: false, message: 'Database error', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});