/**
 * School Schedule Generator
 * Generates a complete schedule for 150 students across grades 6-12
 * 5 core subjects: English, Math, Social Studies, PE, Science
 * 2 students per class for testing
 */

const scheduleGenerator = {
    // Configuration
    config: {
        totalStudents: 150,
        studentsPerClass: 2,
        totalClasses: 75, // 150 ÷ 2
        subjects: ['English', 'Math', 'Social Studies', 'PE', 'Science'],
        gradeLevels: [6, 7, 8, 9, 10, 11, 12],
        periodsPerDay: 7,
        daysPerWeek: 5,
        teachersPerSubject: 3,
        totalTeachers: 15
    },

    // Generate complete schedule
    generateSchedule() {
        console.log('🏫 Starting School Schedule Generation...');
        
        const schedule = {
            periods: this.generatePeriods(),
            days: this.generateDays(),
            classrooms: this.generateClassrooms(),
            teachers: this.generateTeachers(),
            subjects: this.generateSubjects(),
            courseTemplates: this.generateCourseTemplates(),
            schoolSchedule: this.generateSchoolSchedule(),
            studentEnrollments: this.generateStudentEnrollments()
        };

        console.log('✅ Schedule generation complete!');
        return schedule;
    },

    // Generate school periods (8 periods + lunch)
    generatePeriods() {
        const periods = [
            { period_number: 1, start_time: '08:00:00', end_time: '08:50:00', period_name: 'Period 1', is_break: false },
            { period_number: 2, start_time: '08:55:00', end_time: '09:45:00', period_name: 'Period 2', is_break: false },
            { period_number: 3, start_time: '09:50:00', end_time: '10:40:00', period_name: 'Period 3', is_break: false },
            { period_number: 4, start_time: '10:45:00', end_time: '11:35:00', period_name: 'Period 4', is_break: false },
            { period_number: 5, start_time: '11:40:00', end_time: '12:30:00', period_name: 'Lunch', is_break: true },
            { period_number: 6, start_time: '12:35:00', end_time: '13:25:00', period_name: 'Period 5', is_break: false },
            { period_number: 7, start_time: '13:30:00', end_time: '14:20:00', period_name: 'Period 6', is_break: false },
            { period_number: 8, start_time: '14:25:00', end_time: '15:15:00', period_name: 'Period 7', is_break: false }
        ];
        
        console.log(`📅 Generated ${periods.length} school periods`);
        return periods;
    },

    // Generate school days
    generateDays() {
        const days = [
            { day_name: 'Monday', day_order: 1 },
            { day_name: 'Tuesday', day_order: 2 },
            { day_name: 'Wednesday', day_order: 3 },
            { day_name: 'Thursday', day_order: 4 },
            { day_name: 'Friday', day_order: 5 }
        ];
        
        console.log(`📆 Generated ${days.length} school days`);
        return days;
    },

    // Generate classrooms (25 total)
    generateClassrooms() {
        const classrooms = [];
        
        // Regular classrooms (20)
        for (let floor = 1; floor <= 4; floor++) {
            for (let room = 1; room <= 5; room++) {
                const roomNumber = `${floor}0${room}`;
                classrooms.push({
                    room_number: roomNumber,
                    room_name: `Room ${roomNumber}`,
                    capacity: 30,
                    room_type: 'classroom',
                    floor_number: floor,
                    building: 'Main Building'
                });
            }
        }
        
        // Special rooms (5)
        const specialRooms = [
            { room_number: 'Gym', room_name: 'Main Gymnasium', capacity: 50, room_type: 'gym', floor_number: 1, building: 'Gymnasium' },
            { room_number: 'Lab1', room_name: 'Science Lab 1', capacity: 24, room_type: 'lab', floor_number: 3, building: 'Main Building' },
            { room_number: 'Lab2', room_name: 'Science Lab 2', capacity: 24, room_type: 'lab', floor_number: 3, building: 'Main Building' },
            { room_number: 'Library', room_name: 'School Library', capacity: 40, room_type: 'library', floor_number: 2, building: 'Main Building' },
            { room_number: 'Auditorium', room_name: 'Main Auditorium', capacity: 200, room_type: 'auditorium', floor_number: 1, building: 'Main Building' }
        ];
        
        classrooms.push(...specialRooms);
        console.log(`🏢 Generated ${classrooms.length} classrooms`);
        return classrooms;
    },

    // Generate teachers (15 total - 3 per subject)
    generateTeachers() {
        const teachers = [];
        const subjects = ['English', 'Math', 'Social Studies', 'PE', 'Science'];
        const firstNames = ['John', 'Sarah', 'Michael', 'Emily', 'David', 'Lisa', 'Robert', 'Jennifer', 'Christopher', 'Amanda', 'Daniel', 'Jessica', 'Matthew', 'Ashley', 'Andrew'];
        const lastNames = ['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia', 'Martinez'];
        
        let teacherIndex = 0;
        subjects.forEach((subject, subjectIndex) => {
            for (let i = 0; i < 3; i++) {
                const teacherId = `T${String(teacherIndex + 1).padStart(3, '0')}`;
                teachers.push({
                    employee_id: teacherId,
                    first_name: firstNames[teacherIndex],
                    last_name: lastNames[teacherIndex],
                    email: `${firstNames[teacherIndex].toLowerCase()}.${lastNames[teacherIndex].toLowerCase()}@school.edu`,
                    department: subject,
                    hire_date: '2020-08-15'
                });
                teacherIndex++;
            }
        });
        
        console.log(`👨‍🏫 Generated ${teachers.length} teachers`);
        return teachers;
    },

    // Generate subjects
    generateSubjects() {
        const subjects = [
            { subject_code: 'ENG', subject_name: 'English Language Arts', description: 'Reading, writing, and communication skills', department: 'English', credits: 1.0, is_core: true, grade_levels: [6,7,8,9,10,11,12] },
            { subject_code: 'MATH', subject_name: 'Mathematics', description: 'Mathematical concepts and problem solving', department: 'Mathematics', credits: 1.0, is_core: true, grade_levels: [6,7,8,9,10,11,12] },
            { subject_code: 'SS', subject_name: 'Social Studies', description: 'History, geography, and social sciences', department: 'Social Studies', credits: 1.0, is_core: true, grade_levels: [6,7,8,9,10,11,12] },
            { subject_code: 'PE', subject_name: 'Physical Education', description: 'Physical fitness and sports', department: 'Physical Education', credits: 0.5, is_core: true, grade_levels: [6,7,8,9,10,11,12] },
            { subject_code: 'SCI', subject_name: 'Science', description: 'Scientific concepts and laboratory work', department: 'Science', credits: 1.0, is_core: true, grade_levels: [6,7,8,9,10,11,12] }
        ];
        
        console.log(`📚 Generated ${subjects.length} subjects`);
        return subjects;
    },

    // Generate course templates (35 total: 5 subjects × 7 grade levels)
    generateCourseTemplates() {
        const templates = [];
        const subjects = [
            { id: 1, name: 'English', code: 'ENG' },
            { id: 2, name: 'Math', code: 'MATH' },
            { id: 3, name: 'Social Studies', code: 'SS' },
            { id: 4, name: 'PE', code: 'PE' },
            { id: 5, name: 'Science', code: 'SCI' }
        ];
        
        const gradeLevels = [6, 7, 8, 9, 10, 11, 12];
        
        subjects.forEach(subject => {
            gradeLevels.forEach(grade => {
                let courseName, courseCode;
                
                if (subject.name === 'Math') {
                    // Special math course names
                    const mathCourses = ['Math 6', 'Math 7', 'Math 8', 'Algebra I', 'Geometry', 'Algebra II', 'Pre-Calculus'];
                    const mathCodes = ['MATH6', 'MATH7', 'MATH8', 'ALG1', 'GEOM', 'ALG2', 'PRECALC'];
                    courseName = mathCourses[grade - 6];
                    courseCode = mathCodes[grade - 6];
                } else if (subject.name === 'Social Studies') {
                    // Special social studies course names
                    const ssCourses = ['Social Studies 6', 'Social Studies 7', 'Social Studies 8', 'World History', 'US History', 'Government', 'Economics'];
                    const ssCodes = ['SS6', 'SS7', 'SS8', 'WHIST', 'USHIST', 'GOVT', 'ECON'];
                    courseName = ssCourses[grade - 6];
                    courseCode = ssCodes[grade - 6];
                } else {
                    courseName = `${subject.name} ${grade}`;
                    courseCode = `${subject.code}${grade}`;
                }
                
                templates.push({
                    subject_id: subject.id,
                    grade_level: grade,
                    course_name: courseName,
                    course_code: courseCode,
                    description: `${courseName} - ${subject.name} for Grade ${grade}`,
                    credits: subject.name === 'PE' ? 0.5 : 1.0
                });
            });
        });
        
        console.log(`📋 Generated ${templates.length} course templates`);
        return templates;
    },

    // Generate school schedule (main scheduling logic)
    generateSchoolSchedule() {
        const schedule = [];
        const courseTemplates = this.generateCourseTemplates();
        const teachers = this.generateTeachers();
        const classrooms = this.generateClassrooms();
        const periods = this.generatePeriods();
        const days = this.generateDays();
        
        let scheduleId = 1;
        let teacherIndex = 0;
        let classroomIndex = 0;
        
        // Generate 2-3 sections per course (to accommodate 150 students with 2 per class)
        courseTemplates.forEach(course => {
            const sectionsPerCourse = 2; // 2 sections per course
            
            for (let section = 1; section <= sectionsPerCourse; section++) {
                // Assign teacher (rotate through teachers in same department)
                const subjectTeachers = teachers.filter(t => 
                    t.department === this.getSubjectName(course.subject_id)
                );
                const teacher = subjectTeachers[teacherIndex % subjectTeachers.length];
                
                // Assign classroom
                const classroom = classrooms[classroomIndex % classrooms.length];
                
                // Assign period and day (distribute evenly)
                const period = periods[scheduleId % periods.length];
                const day = days[scheduleId % days.length];
                
                schedule.push({
                    id: scheduleId,
                    course_template_id: course.subject_id,
                    teacher_id: teacher.employee_id,
                    classroom_id: classroom.room_number,
                    period_id: period.period_number,
                    day_id: day.day_order,
                    semester: 'Fall 2025',
                    academic_year: '2025-2026',
                    max_students: 2, // For testing
                    current_enrollment: 0,
                    is_active: true
                });
                
                scheduleId++;
                teacherIndex++;
                classroomIndex++;
            }
        });
        
        console.log(`📅 Generated ${schedule.length} schedule entries`);
        return schedule;
    },

    // Generate student enrollments
    generateStudentEnrollments() {
        const enrollments = [];
        const schedule = this.generateSchoolSchedule();
        const totalStudents = 150;
        const studentsPerClass = 2;
        
        let studentId = 1;
        
        schedule.forEach(classSchedule => {
            for (let i = 0; i < studentsPerClass; i++) {
                enrollments.push({
                    student_id: studentId,
                    schedule_id: classSchedule.id,
                    enrollment_date: '2025-08-15',
                    status: 'enrolled'
                });
                studentId++;
            }
        });
        
        console.log(`👥 Generated ${enrollments.length} student enrollments`);
        return enrollments;
    },

    // Helper function to get subject name by ID
    getSubjectName(subjectId) {
        const subjects = ['English', 'Math', 'Social Studies', 'PE', 'Science'];
        return subjects[subjectId - 1] || 'Unknown';
    },

    // Generate schedule summary
    generateSummary() {
        const schedule = this.generateSchedule();
        
        return {
            totalPeriods: schedule.periods.length,
            totalDays: schedule.days.length,
            totalClassrooms: schedule.classrooms.length,
            totalTeachers: schedule.teachers.length,
            totalSubjects: schedule.subjects.length,
            totalCourseTemplates: schedule.courseTemplates.length,
            totalScheduleEntries: schedule.schoolSchedule.length,
            totalEnrollments: schedule.studentEnrollments.length,
            studentsPerClass: this.config.studentsPerClass,
            totalStudents: this.config.totalStudents
        };
    }
};

module.exports = scheduleGenerator;


