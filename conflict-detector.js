/**
 * School Schedule Conflict Detection System
 * Detects and reports scheduling conflicts
 */

class ConflictDetector {
  constructor() {
    this.conflicts = [];
    this.severityLevels = {
      low: 1,
      medium: 2,
      high: 3,
      critical: 4
    };
  }

  // Main conflict detection method
  detectConflicts(schedules) {
    console.log('🔍 Starting conflict detection...');
    
    this.conflicts = [];
    
    // Detect different types of conflicts
    this.detectTeacherConflicts(schedules);
    this.detectClassroomConflicts(schedules);
    this.detectStudentConflicts(schedules);
    this.detectTeacherOverload(schedules);
    this.detectClassroomCapacity(schedules);
    this.detectTimeConflicts(schedules);
    
    console.log(`⚠️  Found ${this.conflicts.length} conflicts`);
    return this.conflicts;
  }

  // Detect teacher double-booking
  detectTeacherConflicts(schedules) {
    const teacherSchedules = {};
    
    schedules.forEach(schedule => {
      const key = `${schedule.teacher_id}_${schedule.day_id}_${schedule.period_id}`;
      
      if (teacherSchedules[key]) {
        this.conflicts.push({
          id: this.conflicts.length + 1,
          type: 'teacher_double_booked',
          severity: 'critical',
          description: `Teacher ${schedule.teacher_name} is scheduled for multiple classes at the same time`,
          affected_schedules: [teacherSchedules[key].id, schedule.id],
          teacher_id: schedule.teacher_id,
          day: schedule.day_name,
          period: schedule.period_id,
          time: schedule.start_time
        });
      } else {
        teacherSchedules[key] = schedule;
      }
    });
  }

  // Detect classroom double-booking
  detectClassroomConflicts(schedules) {
    const classroomSchedules = {};
    
    schedules.forEach(schedule => {
      const key = `${schedule.classroom_id}_${schedule.day_id}_${schedule.period_id}`;
      
      if (classroomSchedules[key]) {
        this.conflicts.push({
          id: this.conflicts.length + 1,
          type: 'classroom_double_booked',
          severity: 'critical',
          description: `Classroom ${schedule.classroom_id} is booked for multiple classes simultaneously`,
          affected_schedules: [classroomSchedules[key].id, schedule.id],
          classroom_id: schedule.classroom_id,
          day: schedule.day_name,
          period: schedule.period_id,
          time: schedule.start_time
        });
      } else {
        classroomSchedules[key] = schedule;
      }
    });
  }

  // Detect student conflicts (if students are enrolled in overlapping classes)
  detectStudentConflicts(schedules) {
    // This would require student enrollment data
    // For now, we'll create a mock implementation
    const studentSchedules = {};
    
    // Mock student enrollment data
    const mockEnrollments = [
      { student_id: 1, schedule_id: 1 },
      { student_id: 1, schedule_id: 2 },
      { student_id: 2, schedule_id: 1 },
      { student_id: 2, schedule_id: 3 }
    ];
    
    mockEnrollments.forEach(enrollment => {
      const schedule = schedules.find(s => s.id === enrollment.schedule_id);
      if (schedule) {
        const key = `${enrollment.student_id}_${schedule.day_id}_${schedule.period_id}`;
        
        if (studentSchedules[key]) {
          this.conflicts.push({
            id: this.conflicts.length + 1,
            type: 'student_conflict',
            severity: 'high',
            description: `Student ${enrollment.student_id} is enrolled in overlapping classes`,
            affected_schedules: [studentSchedules[key].id, schedule.id],
            student_id: enrollment.student_id,
            day: schedule.day_name,
            period: schedule.period_id,
            time: schedule.start_time
          });
        } else {
          studentSchedules[key] = schedule;
        }
      }
    });
  }

  // Detect teacher overload (too many classes per day)
  detectTeacherOverload(schedules) {
    const teacherDailyLoad = {};
    
    schedules.forEach(schedule => {
      const key = `${schedule.teacher_id}_${schedule.day_id}`;
      
      if (!teacherDailyLoad[key]) {
        teacherDailyLoad[key] = [];
      }
      teacherDailyLoad[key].push(schedule);
    });
    
    Object.entries(teacherDailyLoad).forEach(([key, teacherSchedules]) => {
      if (teacherSchedules.length > 6) { // More than 6 classes per day
        this.conflicts.push({
          id: this.conflicts.length + 1,
          type: 'teacher_overload',
          severity: 'high',
          description: `Teacher ${teacherSchedules[0].teacher_name} has ${teacherSchedules.length} classes on ${teacherSchedules[0].day_name}`,
          affected_schedules: teacherSchedules.map(s => s.id),
          teacher_id: teacherSchedules[0].teacher_id,
          day: teacherSchedules[0].day_name,
          class_count: teacherSchedules.length
        });
      }
    });
  }

  // Detect classroom capacity issues
  detectClassroomCapacity(schedules) {
    schedules.forEach(schedule => {
      if (schedule.current_enrollment > schedule.max_students) {
        this.conflicts.push({
          id: this.conflicts.length + 1,
          type: 'classroom_capacity_exceeded',
          severity: 'medium',
          description: `Classroom ${schedule.classroom_id} is over capacity (${schedule.current_enrollment}/${schedule.max_students})`,
          affected_schedules: [schedule.id],
          classroom_id: schedule.classroom_id,
          current_enrollment: schedule.current_enrollment,
          max_capacity: schedule.max_students
        });
      }
    });
  }

  // Detect time conflicts (overlapping time slots)
  detectTimeConflicts(schedules) {
    const timeSlots = {};
    
    schedules.forEach(schedule => {
      const key = `${schedule.day_id}_${schedule.period_id}`;
      
      if (!timeSlots[key]) {
        timeSlots[key] = [];
      }
      timeSlots[key].push(schedule);
    });
    
    Object.entries(timeSlots).forEach(([key, schedulesInSlot]) => {
      if (schedulesInSlot.length > 1) {
        // Check for overlapping time periods
        const sortedSchedules = schedulesInSlot.sort((a, b) => 
          new Date(`1970-01-01 ${a.start_time}`) - new Date(`1970-01-01 ${b.start_time}`)
        );
        
        for (let i = 0; i < sortedSchedules.length - 1; i++) {
          const current = sortedSchedules[i];
          const next = sortedSchedules[i + 1];
          
          if (new Date(`1970-01-01 ${current.end_time}`) > new Date(`1970-01-01 ${next.start_time}`)) {
            this.conflicts.push({
              id: this.conflicts.length + 1,
              type: 'time_overlap',
              severity: 'high',
              description: `Time overlap detected between classes`,
              affected_schedules: [current.id, next.id],
              day: current.day_name,
              period: current.period_id,
              overlap_time: `${current.end_time} - ${next.start_time}`
            });
          }
        }
      }
    });
  }

  // Get conflicts by severity
  getConflictsBySeverity(severity) {
    return this.conflicts.filter(conflict => conflict.severity === severity);
  }

  // Get conflicts by type
  getConflictsByType(type) {
    return this.conflicts.filter(conflict => conflict.type === type);
  }

  // Get conflict summary
  getConflictSummary() {
    const summary = {
      total: this.conflicts.length,
      by_severity: {
        critical: this.getConflictsBySeverity('critical').length,
        high: this.getConflictsBySeverity('high').length,
        medium: this.getConflictsBySeverity('medium').length,
        low: this.getConflictsBySeverity('low').length
      },
      by_type: {
        teacher_double_booked: this.getConflictsByType('teacher_double_booked').length,
        classroom_double_booked: this.getConflictsByType('classroom_double_booked').length,
        student_conflict: this.getConflictsByType('student_conflict').length,
        teacher_overload: this.getConflictsByType('teacher_overload').length,
        classroom_capacity_exceeded: this.getConflictsByType('classroom_capacity_exceeded').length,
        time_overlap: this.getConflictsByType('time_overlap').length
      }
    };
    
    return summary;
  }

  // Resolve conflict (mark as resolved)
  resolveConflict(conflictId) {
    const conflict = this.conflicts.find(c => c.id === conflictId);
    if (conflict) {
      conflict.resolved = true;
      conflict.resolved_at = new Date().toISOString();
      return true;
    }
    return false;
  }

  // Generate conflict report
  generateReport() {
    const summary = this.getConflictSummary();
    
    let report = '🔍 SCHEDULE CONFLICT REPORT\n';
    report += '═══════════════════════════════════════════════════════════════\n\n';
    
    report += `📊 SUMMARY:\n`;
    report += `   • Total Conflicts: ${summary.total}\n`;
    report += `   • Critical: ${summary.by_severity.critical}\n`;
    report += `   • High: ${summary.by_severity.high}\n`;
    report += `   • Medium: ${summary.by_severity.medium}\n`;
    report += `   • Low: ${summary.by_severity.low}\n\n`;
    
    report += `📋 BY TYPE:\n`;
    Object.entries(summary.by_type).forEach(([type, count]) => {
      if (count > 0) {
        report += `   • ${type.replace(/_/g, ' ').toUpperCase()}: ${count}\n`;
      }
    });
    
    report += `\n⚠️  DETAILED CONFLICTS:\n`;
    this.conflicts.forEach(conflict => {
      report += `\n${conflict.id}. ${conflict.type.toUpperCase()} (${conflict.severity.toUpperCase()})\n`;
      report += `   Description: ${conflict.description}\n`;
      report += `   Affected Schedules: ${conflict.affected_schedules.join(', ')}\n`;
      if (conflict.day) report += `   Day: ${conflict.day}\n`;
      if (conflict.period) report += `   Period: ${conflict.period}\n`;
      if (conflict.time) report += `   Time: ${conflict.time}\n`;
    });
    
    return report;
  }
}

module.exports = ConflictDetector;


