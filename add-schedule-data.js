#!/usr/bin/env node

/**
 * Add Schedule Data Script
 * Adds sample schedule data to the database
 */

const SimpleDB = require('./server/database');

const db = new SimpleDB();

// Sample schedule data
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

console.log('🏫 Adding Schedule Data to Database...');

// Insert sample schedules
sampleSchedules.forEach(schedule => {
  db.insert('schedules', schedule);
  console.log(`✅ Added: ${schedule.course_name} - ${schedule.teacher_name}`);
});

console.log(`\n🎉 Successfully added ${sampleSchedules.length} schedule entries!`);
console.log('📊 Schedule Summary:');
console.log(`   • Total Schedules: ${sampleSchedules.length}`);
console.log(`   • Total Students: ${sampleSchedules.reduce((sum, s) => sum + s.current_enrollment, 0)}`);
console.log(`   • Total Teachers: ${new Set(sampleSchedules.map(s => s.teacher_name)).size}`);
console.log(`   • Total Classrooms: ${new Set(sampleSchedules.map(s => s.classroom)).size}`);
console.log(`   • Days Covered: ${new Set(sampleSchedules.map(s => s.day)).size}`);
console.log(`   • Periods Used: ${new Set(sampleSchedules.map(s => s.period)).size}`);

console.log('\n✅ Schedule data addition complete!');


