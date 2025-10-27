#!/usr/bin/env node

/**
 * Simple Schedule Test
 * Test the schedule generation logic
 */

// Mock data for testing
const mockSchedules = [
  {
    id: 1,
    course_name: 'English 6',
    course_code: 'ENG6',
    teacher_name: 'John Smith',
    teacher_id: 'T001',
    classroom_id: '101',
    period_id: 1,
    day_id: 1,
    day_name: 'Monday',
    start_time: '08:00:00',
    end_time: '08:50:00',
    max_students: 2,
    current_enrollment: 2
  },
  {
    id: 2,
    course_name: 'Math 6',
    course_code: 'MATH6',
    teacher_name: 'Emily Davis',
    teacher_id: 'T004',
    classroom_id: '201',
    period_id: 2,
    day_id: 1,
    day_name: 'Monday',
    start_time: '08:55:00',
    end_time: '09:45:00',
    max_students: 2,
    current_enrollment: 2
  },
  {
    id: 3,
    course_name: 'Science 6',
    course_code: 'SCI6',
    teacher_name: 'Matthew Thompson',
    teacher_id: 'T013',
    classroom_id: '301',
    period_id: 3,
    day_id: 1,
    day_name: 'Monday',
    start_time: '09:50:00',
    end_time: '10:40:00',
    max_students: 2,
    current_enrollment: 2
  }
];

// Simple conflict detection
function detectConflicts(schedules) {
  const conflicts = [];
  const teacherSchedules = {};
  const classroomSchedules = {};
  
  schedules.forEach(schedule => {
    // Check teacher conflicts
    const teacherKey = `${schedule.teacher_id}_${schedule.day_id}_${schedule.period_id}`;
    if (teacherSchedules[teacherKey]) {
      conflicts.push({
        type: 'teacher_double_booked',
        severity: 'critical',
        description: `Teacher ${schedule.teacher_name} is scheduled for multiple classes at the same time`,
        affected_schedules: [teacherSchedules[teacherKey].id, schedule.id]
      });
    } else {
      teacherSchedules[teacherKey] = schedule;
    }
    
    // Check classroom conflicts
    const classroomKey = `${schedule.classroom_id}_${schedule.day_id}_${schedule.period_id}`;
    if (classroomSchedules[classroomKey]) {
      conflicts.push({
        type: 'classroom_double_booked',
        severity: 'critical',
        description: `Classroom ${schedule.classroom_id} is booked for multiple classes simultaneously`,
        affected_schedules: [classroomSchedules[classroomKey].id, schedule.id]
      });
    } else {
      classroomSchedules[classroomKey] = schedule;
    }
  });
  
  return conflicts;
}

// Test the conflict detection
console.log('🏫 School Schedule Test');
console.log('═══════════════════════════════════════════════════════════════');
console.log('');

console.log('📊 Test Data:');
console.log(`   • Total Schedules: ${mockSchedules.length}`);
console.log(`   • Total Students: ${mockSchedules.reduce((sum, s) => sum + s.current_enrollment, 0)}`);
console.log(`   • Total Teachers: ${new Set(mockSchedules.map(s => s.teacher_id)).size}`);
console.log(`   • Total Classrooms: ${new Set(mockSchedules.map(s => s.classroom_id)).size}`);
console.log('');

console.log('🔍 Conflict Detection:');
const conflicts = detectConflicts(mockSchedules);
console.log(`   • Total Conflicts: ${conflicts.length}`);

if (conflicts.length > 0) {
  console.log('   • Conflicts Found:');
  conflicts.forEach((conflict, index) => {
    console.log(`     ${index + 1}. ${conflict.type.toUpperCase()} (${conflict.severity})`);
    console.log(`        ${conflict.description}`);
    console.log(`        Affected Schedules: ${conflict.affected_schedules.join(', ')}`);
  });
} else {
  console.log('   ✅ No conflicts detected!');
}

console.log('');
console.log('📋 Schedule Summary:');
mockSchedules.forEach(schedule => {
  console.log(`   • ${schedule.course_name} (${schedule.course_code})`);
  console.log(`     Teacher: ${schedule.teacher_name}`);
  console.log(`     Classroom: ${schedule.classroom_id}`);
  console.log(`     Time: ${schedule.day_name} Period ${schedule.period_id} (${schedule.start_time} - ${schedule.end_time})`);
  console.log(`     Enrollment: ${schedule.current_enrollment}/${schedule.max_students}`);
  console.log('');
});

console.log('✅ Schedule test complete!');


