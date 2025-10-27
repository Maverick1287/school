/**
 * Schedule Builder - Automated school schedule generation with constraint satisfaction
 */

class ScheduleBuilder {
  constructor(db) {
    this.db = db;
    this.daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  }

  /**
   * Generate schedule for a specific grade level
   * @param {number} gradeLevel - Grade level (6-12)
   * @param {string} semester - Semester name
   * @param {string} academicYear - Academic year
   * @returns {Object} Generated schedule with metadata
   */
  async generateSchedule(gradeLevel, semester, academicYear) {
    try {
      // 1. Validate inputs and load data
      const requirements = this.db.find('grade_requirements', { 
        grade_level: gradeLevel,
        academic_year: academicYear
      });

      if (requirements.length === 0) {
        throw new Error(`No requirements defined for grade ${gradeLevel}`);
      }

      const bellSchedule = this.db.findOne('bell_schedules', { is_default: true });
      if (!bellSchedule) {
        throw new Error('No default bell schedule found');
      }

      const periods = this.db.find('bell_schedule_periods', { 
        bell_schedule_id: bellSchedule.id 
      }).sort((a, b) => a.period_number - b.period_number);

      // Get available teachers
      const teachers = this.getAvailableTeachers();

      // 2. Initialize empty schedule grid (5 days × periods)
      const scheduleGrid = this.initializeScheduleGrid(periods);

      // 3. Place fixed periods first (lunch, homeroom, activities)
      const fixedPeriods = periods.filter(p => p.period_type !== 'class');
      this.placeFixedPeriods(scheduleGrid, fixedPeriods, gradeLevel, semester, academicYear);

      // 4. Assign required classes using constraint satisfaction
      const classSlots = this.generateClassSlots(requirements, periods);
      const assignments = this.assignClassesWithConstraints(
        classSlots, 
        scheduleGrid, 
        teachers, 
        gradeLevel,
        semester,
        academicYear
      );

      // 5. Detect conflicts
      const conflicts = this.detectConflicts(assignments);

      return {
        success: true,
        schedule: assignments,
        conflicts: conflicts,
        metadata: {
          gradeLevel,
          semester,
          academicYear,
          totalClasses: assignments.length,
          requirementsFulfilled: this.checkRequirementsFulfilled(requirements, assignments)
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        schedule: [],
        conflicts: []
      };
    }
  }

  /**
   * Initialize empty schedule grid
   */
  initializeScheduleGrid(periods) {
    const grid = {};
    this.daysOfWeek.forEach(day => {
      grid[day] = {};
      periods.forEach(period => {
        grid[day][period.period_number] = null;
      });
    });
    return grid;
  }

  /**
   * Place fixed periods (lunch, homeroom, activities)
   */
  placeFixedPeriods(scheduleGrid, fixedPeriods, gradeLevel, semester, academicYear) {
    const assignments = [];
    
    fixedPeriods.forEach(period => {
      this.daysOfWeek.forEach(day => {
        const entry = {
          id: Date.now() + Math.random(), // Temporary ID
          grade_level: gradeLevel,
          subject: period.period_name,
          teacher_id: null,
          classroom: null,
          day_of_week: day,
          period_number: period.period_number,
          bell_schedule_id: period.bell_schedule_id,
          period_type: period.period_type,
          semester: semester,
          academic_year: academicYear,
          is_fixed: true
        };
        
        scheduleGrid[day][period.period_number] = entry;
        assignments.push(entry);
      });
    });
    
    return assignments;
  }

  /**
   * Generate class slots based on requirements
   */
  generateClassSlots(requirements, periods) {
    const slots = [];
    
    // Only count class periods (not lunch/homeroom)
    const classPeriods = periods.filter(p => p.period_type === 'class');
    
    requirements.forEach(req => {
      for (let i = 0; i < req.lessons_per_week; i++) {
        slots.push({
          subject: req.subject,
          grade_level: req.grade_level
        });
      }
    });
    
    return slots;
  }

  /**
   * Assign classes using constraint satisfaction with backtracking
   */
  assignClassesWithConstraints(classSlots, scheduleGrid, teachers, gradeLevel, semester, academicYear) {
    const assignments = [];
    const teacherSchedule = {}; // Track teacher assignments
    const classroomSchedule = {}; // Track classroom usage

    // Get available time slots (excluding fixed periods)
    const availableSlots = this.getAvailableTimeSlots(scheduleGrid);

    // Shuffle slots for better distribution
    const shuffledSlots = this.shuffleArray([...classSlots]);

    // Try to assign each class
    for (const classSlot of shuffledSlots) {
      const teacher = this.findAvailableTeacher(
        classSlot.subject,
        gradeLevel,
        teachers,
        teacherSchedule,
        availableSlots
      );

      if (!teacher) {
        // No teacher available - add to conflicts
        assignments.push({
          ...classSlot,
          teacher_id: null,
          classroom: null,
          day_of_week: null,
          period_number: null,
          semester,
          academic_year: academicYear,
          error: 'No available teacher'
        });
        continue;
      }

      // Find available time slot
      const timeSlot = this.findAvailableTimeSlot(
        teacher.id,
        teacherSchedule,
        classroomSchedule,
        availableSlots
      );

      if (!timeSlot) {
        assignments.push({
          ...classSlot,
          teacher_id: teacher.id,
          classroom: null,
          day_of_week: null,
          period_number: null,
          semester,
          academic_year: academicYear,
          error: 'No available time slot'
        });
        continue;
      }

      // Assign classroom
      const classroom = this.assignClassroom(
        timeSlot.day,
        timeSlot.period,
        classroomSchedule
      );

      // Create assignment
      const assignment = {
        grade_level: gradeLevel,
        subject: classSlot.subject,
        teacher_id: teacher.id,
        teacher_name: `${teacher.first_name} ${teacher.last_name}`,
        classroom: classroom,
        day_of_week: timeSlot.day,
        period_number: timeSlot.period,
        semester: semester,
        academic_year: academicYear,
        is_fixed: false
      };

      assignments.push(assignment);

      // Update schedules
      scheduleGrid[timeSlot.day][timeSlot.period] = assignment;
      
      const scheduleKey = `${teacher.id}_${timeSlot.day}_${timeSlot.period}`;
      teacherSchedule[scheduleKey] = true;
      
      const classroomKey = `${classroom}_${timeSlot.day}_${timeSlot.period}`;
      classroomSchedule[classroomKey] = true;
    }

    return assignments;
  }

  /**
   * Get available time slots from schedule grid
   */
  getAvailableTimeSlots(scheduleGrid) {
    const slots = [];
    
    this.daysOfWeek.forEach(day => {
      Object.keys(scheduleGrid[day]).forEach(period => {
        if (scheduleGrid[day][period] === null) {
          slots.push({ day, period: parseInt(period) });
        }
      });
    });
    
    return slots;
  }

  /**
   * Find available teacher for a subject
   */
  findAvailableTeacher(subject, gradeLevel, teachers, teacherSchedule, availableSlots) {
    // Get teachers who can teach this subject for this grade
    const teacherSubjects = this.db.find('teacher_subjects', { subject });
    
    const qualifiedTeachers = teacherSubjects
      .filter(ts => {
        const gradeLevels = JSON.parse(ts.grade_levels || '[]');
        return gradeLevels.includes(gradeLevel);
      })
      .map(ts => {
        const teacher = this.db.findOne('teachers', { id: ts.teacher_id });
        const user = this.db.findOne('users', { id: teacher?.user_id });
        return teacher ? { ...teacher, ...user, max_classes_per_day: ts.max_classes_per_day } : null;
      })
      .filter(t => t !== null);

    if (qualifiedTeachers.length === 0) {
      return null;
    }

    // Find teacher with least assignments
    const teacherLoads = qualifiedTeachers.map(teacher => {
      const assignments = Object.keys(teacherSchedule).filter(key => 
        key.startsWith(`${teacher.id}_`)
      ).length;
      return { teacher, assignments };
    });

    teacherLoads.sort((a, b) => a.assignments - b.assignments);
    return teacherLoads[0].teacher;
  }

  /**
   * Find available time slot
   */
  findAvailableTimeSlot(teacherId, teacherSchedule, classroomSchedule, availableSlots) {
    // Try to distribute classes evenly across the week
    const shuffled = this.shuffleArray([...availableSlots]);
    
    for (const slot of shuffled) {
      const teacherKey = `${teacherId}_${slot.day}_${slot.period}`;
      
      if (!teacherSchedule[teacherKey]) {
        return slot;
      }
    }
    
    return null;
  }

  /**
   * Assign a classroom for the time slot
   */
  assignClassroom(day, period, classroomSchedule) {
    // Simple classroom assignment - use room numbers 101-120
    for (let room = 101; room <= 120; room++) {
      const classroomKey = `${room}_${day}_${period}`;
      if (!classroomSchedule[classroomKey]) {
        return room.toString();
      }
    }
    
    // If all classrooms taken, return a conflict marker
    return `CONFLICT-${Date.now()}`;
  }

  /**
   * Get available teachers from database
   */
  getAvailableTeachers() {
    const teachers = this.db.find('teachers');
    return teachers.map(teacher => {
      const user = this.db.findOne('users', { id: teacher.user_id });
      return { ...teacher, ...user };
    });
  }

  /**
   * Detect scheduling conflicts
   */
  detectConflicts(schedule) {
    const conflicts = [];
    const teacherSchedule = {};
    const classroomSchedule = {};

    schedule.forEach(entry => {
      if (!entry.teacher_id || !entry.day_of_week || !entry.period_number) {
        return;
      }

      // Check teacher double-booking
      const teacherKey = `${entry.teacher_id}_${entry.day_of_week}_${entry.period_number}`;
      if (teacherSchedule[teacherKey]) {
        conflicts.push({
          type: 'teacher_double_booked',
          severity: 'critical',
          description: `Teacher ${entry.teacher_name} is scheduled for multiple classes at ${entry.day_of_week} Period ${entry.period_number}`,
          entry1: teacherSchedule[teacherKey],
          entry2: entry
        });
      } else {
        teacherSchedule[teacherKey] = entry;
      }

      // Check classroom conflicts
      if (entry.classroom && !entry.classroom.startsWith('CONFLICT')) {
        const classroomKey = `${entry.classroom}_${entry.day_of_week}_${entry.period_number}`;
        if (classroomSchedule[classroomKey]) {
          conflicts.push({
            type: 'classroom_double_booked',
            severity: 'critical',
            description: `Classroom ${entry.classroom} is booked for multiple classes at ${entry.day_of_week} Period ${entry.period_number}`,
            entry1: classroomSchedule[classroomKey],
            entry2: entry
          });
        } else {
          classroomSchedule[classroomKey] = entry;
        }
      }

      // Check for conflict markers
      if (entry.classroom && entry.classroom.startsWith('CONFLICT')) {
        conflicts.push({
          type: 'no_classroom_available',
          severity: 'high',
          description: `No classroom available for ${entry.subject} at ${entry.day_of_week} Period ${entry.period_number}`,
          entry: entry
        });
      }

      // Check for missing assignments
      if (entry.error) {
        conflicts.push({
          type: 'assignment_error',
          severity: 'critical',
          description: entry.error,
          entry: entry
        });
      }
    });

    return conflicts;
  }

  /**
   * Check if all requirements are fulfilled
   */
  checkRequirementsFulfilled(requirements, schedule) {
    const fulfilled = {};
    
    requirements.forEach(req => {
      const count = schedule.filter(s => 
        s.subject === req.subject && 
        !s.error
      ).length;
      
      fulfilled[req.subject] = {
        required: req.lessons_per_week,
        assigned: count,
        fulfilled: count >= req.lessons_per_week
      };
    });
    
    return fulfilled;
  }

  /**
   * Shuffle array for random distribution
   */
  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  /**
   * Validate an existing schedule entry for conflicts
   */
  validateScheduleEntry(entry, existingSchedule) {
    const conflicts = [];

    // Check teacher availability
    const teacherConflict = existingSchedule.find(e => 
      e.id !== entry.id &&
      e.teacher_id === entry.teacher_id &&
      e.day_of_week === entry.day_of_week &&
      e.period_number === entry.period_number
    );

    if (teacherConflict) {
      conflicts.push({
        type: 'teacher_double_booked',
        severity: 'critical',
        description: `Teacher is already scheduled for another class at this time`,
        conflicting_entry: teacherConflict
      });
    }

    // Check classroom availability
    const classroomConflict = existingSchedule.find(e =>
      e.id !== entry.id &&
      e.classroom === entry.classroom &&
      e.day_of_week === entry.day_of_week &&
      e.period_number === entry.period_number
    );

    if (classroomConflict) {
      conflicts.push({
        type: 'classroom_double_booked',
        severity: 'critical',
        description: `Classroom is already booked at this time`,
        conflicting_entry: classroomConflict
      });
    }

    return conflicts;
  }
}

module.exports = ScheduleBuilder;


