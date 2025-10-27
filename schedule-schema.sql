-- School Schedule System Database Schema
-- For 150 students, grades 6-12, 5 core subjects

-- 1. School Periods (Time Slots)
CREATE TABLE school_periods (
    id INT PRIMARY KEY AUTO_INCREMENT,
    period_number INT NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    period_name VARCHAR(50),
    is_break BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. School Days (Monday-Friday)
CREATE TABLE school_days (
    id INT PRIMARY KEY AUTO_INCREMENT,
    day_name VARCHAR(10) NOT NULL,
    day_order INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- 3. Classrooms
CREATE TABLE classrooms (
    id INT PRIMARY KEY AUTO_INCREMENT,
    room_number VARCHAR(20) NOT NULL,
    room_name VARCHAR(100),
    capacity INT DEFAULT 30,
    room_type ENUM('classroom', 'lab', 'gym', 'library', 'auditorium') DEFAULT 'classroom',
    floor_number INT,
    building VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE
);

-- 4. Teachers (Extended)
CREATE TABLE teachers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    employee_id VARCHAR(20) UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    department VARCHAR(50),
    hire_date DATE,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 5. Subjects
CREATE TABLE subjects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    subject_code VARCHAR(10) UNIQUE,
    subject_name VARCHAR(100) NOT NULL,
    description TEXT,
    department VARCHAR(50),
    credits DECIMAL(3,1) DEFAULT 1.0,
    is_core BOOLEAN DEFAULT TRUE,
    grade_levels JSON, -- Array of grade levels [6,7,8,9,10,11,12]
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Course Templates (Subject + Grade Level combinations)
CREATE TABLE course_templates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    subject_id INT,
    grade_level INT NOT NULL,
    course_name VARCHAR(100) NOT NULL,
    course_code VARCHAR(20) UNIQUE,
    description TEXT,
    credits DECIMAL(3,1) DEFAULT 1.0,
    prerequisites TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

-- 7. School Schedule (Main scheduling table)
CREATE TABLE school_schedule (
    id INT PRIMARY KEY AUTO_INCREMENT,
    course_template_id INT,
    teacher_id INT,
    classroom_id INT,
    period_id INT,
    day_id INT,
    semester VARCHAR(20) DEFAULT 'Fall 2025',
    academic_year VARCHAR(10) DEFAULT '2025-2026',
    max_students INT DEFAULT 30,
    current_enrollment INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_template_id) REFERENCES course_templates(id),
    FOREIGN KEY (teacher_id) REFERENCES teachers(id),
    FOREIGN KEY (classroom_id) REFERENCES classrooms(id),
    FOREIGN KEY (period_id) REFERENCES school_periods(id),
    FOREIGN KEY (day_id) REFERENCES school_days(id),
    UNIQUE KEY unique_schedule (teacher_id, period_id, day_id, semester),
    UNIQUE KEY unique_classroom (classroom_id, period_id, day_id, semester)
);

-- 8. Student Enrollments
CREATE TABLE student_enrollments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    schedule_id INT,
    enrollment_date DATE DEFAULT (CURRENT_DATE),
    status ENUM('enrolled', 'dropped', 'completed') DEFAULT 'enrolled',
    grade_earned VARCHAR(2),
    credits_earned DECIMAL(3,1),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (schedule_id) REFERENCES school_schedule(id)
);

-- 9. Schedule Conflicts (For conflict detection)
CREATE TABLE schedule_conflicts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    conflict_type ENUM('teacher_double_booked', 'classroom_double_booked', 'student_conflict', 'teacher_overload'),
    entity_type ENUM('teacher', 'student', 'classroom'),
    entity_id INT,
    schedule_id INT,
    conflicting_schedule_id INT,
    conflict_description TEXT,
    severity ENUM('low', 'medium', 'high', 'critical'),
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (schedule_id) REFERENCES school_schedule(id),
    FOREIGN KEY (conflicting_schedule_id) REFERENCES school_schedule(id)
);

-- 10. Schedule Templates (For quick schedule generation)
CREATE TABLE schedule_templates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    template_name VARCHAR(100) NOT NULL,
    description TEXT,
    grade_levels JSON,
    subjects JSON,
    periods_per_day INT DEFAULT 8,
    template_data JSON,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


