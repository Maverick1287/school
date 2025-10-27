-- Sample Data for School Schedule System
-- 150 students, grades 6-12, 5 core subjects

-- 1. Insert School Periods (8 periods + lunch)
INSERT INTO school_periods (period_number, start_time, end_time, period_name, is_break) VALUES
(1, '08:00:00', '08:50:00', 'Period 1', FALSE),
(2, '08:55:00', '09:45:00', 'Period 2', FALSE),
(3, '09:50:00', '10:40:00', 'Period 3', FALSE),
(4, '10:45:00', '11:35:00', 'Period 4', FALSE),
(5, '11:40:00', '12:30:00', 'Lunch', TRUE),
(6, '12:35:00', '13:25:00', 'Period 5', FALSE),
(7, '13:30:00', '14:20:00', 'Period 6', FALSE),
(8, '14:25:00', '15:15:00', 'Period 7', FALSE);

-- 2. Insert School Days
INSERT INTO school_days (day_name, day_order) VALUES
('Monday', 1),
('Tuesday', 2),
('Wednesday', 3),
('Thursday', 4),
('Friday', 5);

-- 3. Insert Classrooms (25 classrooms)
INSERT INTO classrooms (room_number, room_name, capacity, room_type, floor_number, building) VALUES
-- Regular Classrooms (20)
('101', 'English 101', 30, 'classroom', 1, 'Main Building'),
('102', 'English 102', 30, 'classroom', 1, 'Main Building'),
('103', 'English 103', 30, 'classroom', 1, 'Main Building'),
('104', 'English 104', 30, 'classroom', 1, 'Main Building'),
('201', 'Math 201', 30, 'classroom', 2, 'Main Building'),
('202', 'Math 202', 30, 'classroom', 2, 'Main Building'),
('203', 'Math 203', 30, 'classroom', 2, 'Main Building'),
('204', 'Math 204', 30, 'classroom', 2, 'Main Building'),
('301', 'Science 301', 30, 'classroom', 3, 'Main Building'),
('302', 'Science 302', 30, 'classroom', 3, 'Main Building'),
('303', 'Science 303', 30, 'classroom', 3, 'Main Building'),
('304', 'Science 304', 30, 'classroom', 3, 'Main Building'),
('401', 'Social Studies 401', 30, 'classroom', 4, 'Main Building'),
('402', 'Social Studies 402', 30, 'classroom', 4, 'Main Building'),
('403', 'Social Studies 403', 30, 'classroom', 4, 'Main Building'),
('404', 'Social Studies 404', 30, 'classroom', 4, 'Main Building'),
('501', 'PE 501', 30, 'classroom', 5, 'Main Building'),
('502', 'PE 502', 30, 'classroom', 5, 'Main Building'),
('503', 'PE 503', 30, 'classroom', 5, 'Main Building'),
('504', 'PE 504', 30, 'classroom', 5, 'Main Building'),
-- Special Rooms (5)
('Gym', 'Main Gymnasium', 50, 'gym', 1, 'Gymnasium'),
('Lab1', 'Science Lab 1', 24, 'lab', 3, 'Main Building'),
('Lab2', 'Science Lab 2', 24, 'lab', 3, 'Main Building'),
('Library', 'School Library', 40, 'library', 2, 'Main Building'),
('Auditorium', 'Main Auditorium', 200, 'auditorium', 1, 'Main Building');

-- 4. Insert Subjects
INSERT INTO subjects (subject_code, subject_name, description, department, credits, is_core, grade_levels) VALUES
('ENG', 'English Language Arts', 'Reading, writing, and communication skills', 'English', 1.0, TRUE, '[6,7,8,9,10,11,12]'),
('MATH', 'Mathematics', 'Mathematical concepts and problem solving', 'Mathematics', 1.0, TRUE, '[6,7,8,9,10,11,12]'),
('SS', 'Social Studies', 'History, geography, and social sciences', 'Social Studies', 1.0, TRUE, '[6,7,8,9,10,11,12]'),
('PE', 'Physical Education', 'Physical fitness and sports', 'Physical Education', 0.5, TRUE, '[6,7,8,9,10,11,12]'),
('SCI', 'Science', 'Scientific concepts and laboratory work', 'Science', 1.0, TRUE, '[6,7,8,9,10,11,12]');

-- 5. Insert Course Templates (35 courses: 5 subjects × 7 grade levels)
INSERT INTO course_templates (subject_id, grade_level, course_name, course_code, description, credits) VALUES
-- English (7 courses)
(1, 6, 'English 6', 'ENG6', 'Sixth Grade English', 1.0),
(1, 7, 'English 7', 'ENG7', 'Seventh Grade English', 1.0),
(1, 8, 'English 8', 'ENG8', 'Eighth Grade English', 1.0),
(1, 9, 'English 9', 'ENG9', 'Ninth Grade English', 1.0),
(1, 10, 'English 10', 'ENG10', 'Tenth Grade English', 1.0),
(1, 11, 'English 11', 'ENG11', 'Eleventh Grade English', 1.0),
(1, 12, 'English 12', 'ENG12', 'Twelfth Grade English', 1.0),

-- Math (7 courses)
(2, 6, 'Math 6', 'MATH6', 'Sixth Grade Mathematics', 1.0),
(2, 7, 'Math 7', 'MATH7', 'Seventh Grade Mathematics', 1.0),
(2, 8, 'Math 8', 'MATH8', 'Eighth Grade Mathematics', 1.0),
(2, 9, 'Algebra I', 'ALG1', 'Algebra I', 1.0),
(2, 10, 'Geometry', 'GEOM', 'Geometry', 1.0),
(2, 11, 'Algebra II', 'ALG2', 'Algebra II', 1.0),
(2, 12, 'Pre-Calculus', 'PRECALC', 'Pre-Calculus', 1.0),

-- Social Studies (7 courses)
(3, 6, 'Social Studies 6', 'SS6', 'Sixth Grade Social Studies', 1.0),
(3, 7, 'Social Studies 7', 'SS7', 'Seventh Grade Social Studies', 1.0),
(3, 8, 'Social Studies 8', 'SS8', 'Eighth Grade Social Studies', 1.0),
(3, 9, 'World History', 'WHIST', 'World History', 1.0),
(3, 10, 'US History', 'USHIST', 'US History', 1.0),
(3, 11, 'Government', 'GOVT', 'Government', 1.0),
(3, 12, 'Economics', 'ECON', 'Economics', 1.0),

-- PE (7 courses)
(4, 6, 'PE 6', 'PE6', 'Sixth Grade Physical Education', 0.5),
(4, 7, 'PE 7', 'PE7', 'Seventh Grade Physical Education', 0.5),
(4, 8, 'PE 8', 'PE8', 'Eighth Grade Physical Education', 0.5),
(4, 9, 'PE 9', 'PE9', 'Ninth Grade Physical Education', 0.5),
(4, 10, 'PE 10', 'PE10', 'Tenth Grade Physical Education', 0.5),
(4, 11, 'PE 11', 'PE11', 'Eleventh Grade Physical Education', 0.5),
(4, 12, 'PE 12', 'PE12', 'Twelfth Grade Physical Education', 0.5),

-- Science (7 courses)
(5, 6, 'Science 6', 'SCI6', 'Sixth Grade Science', 1.0),
(5, 7, 'Science 7', 'SCI7', 'Seventh Grade Science', 1.0),
(5, 8, 'Science 8', 'SCI8', 'Eighth Grade Science', 1.0),
(5, 9, 'Biology', 'BIO', 'Biology', 1.0),
(5, 10, 'Chemistry', 'CHEM', 'Chemistry', 1.0),
(5, 11, 'Physics', 'PHYS', 'Physics', 1.0),
(5, 12, 'Advanced Science', 'ADVSCI', 'Advanced Science', 1.0);

-- 6. Insert Teachers (15 teachers - 3 per subject)
INSERT INTO teachers (user_id, employee_id, first_name, last_name, email, department) VALUES
-- English Teachers (3)
(2, 'T001', 'John', 'Smith', 'john.smith@school.edu', 'English'),
(7, 'T002', 'Sarah', 'Johnson', 'sarah.johnson@school.edu', 'English'),
(8, 'T003', 'Michael', 'Brown', 'michael.brown@school.edu', 'English'),

-- Math Teachers (3)
(9, 'T004', 'Emily', 'Davis', 'emily.davis@school.edu', 'Mathematics'),
(10, 'T005', 'David', 'Wilson', 'david.wilson@school.edu', 'Mathematics'),
(11, 'T006', 'Lisa', 'Anderson', 'lisa.anderson@school.edu', 'Mathematics'),

-- Social Studies Teachers (3)
(12, 'T007', 'Robert', 'Taylor', 'robert.taylor@school.edu', 'Social Studies'),
(13, 'T008', 'Jennifer', 'Thomas', 'jennifer.thomas@school.edu', 'Social Studies'),
(14, 'T009', 'Christopher', 'Jackson', 'christopher.jackson@school.edu', 'Social Studies'),

-- PE Teachers (3)
(15, 'T010', 'Amanda', 'White', 'amanda.white@school.edu', 'Physical Education'),
(16, 'T011', 'Daniel', 'Harris', 'daniel.harris@school.edu', 'Physical Education'),
(17, 'T012', 'Jessica', 'Martin', 'jessica.martin@school.edu', 'Physical Education'),

-- Science Teachers (3)
(18, 'T013', 'Matthew', 'Thompson', 'matthew.thompson@school.edu', 'Science'),
(19, 'T014', 'Ashley', 'Garcia', 'ashley.garcia@school.edu', 'Science'),
(20, 'T015', 'Andrew', 'Martinez', 'andrew.martinez@school.edu', 'Science');


