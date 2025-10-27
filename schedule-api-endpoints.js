/**
 * School Schedule API Endpoints
 * Backend API routes for schedule management
 */

const express = require('express');
const router = express.Router();

// Mock data for demonstration
const mockSchedules = [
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
    academic_year: '2025-2026'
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
    academic_year: '2025-2026'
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
    academic_year: '2025-2026'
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
    academic_year: '2025-2026'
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
    academic_year: '2025-2026'
  }
];

// GET /api/schedules - Get all schedules
router.get('/schedules', (req, res) => {
  try {
    const { grade, subject, teacher, classroom, day, period, search } = req.query;
    
    let filteredSchedules = [...mockSchedules];
    
    // Apply filters
    if (grade) {
      filteredSchedules = filteredSchedules.filter(s => s.course_name.includes(grade));
    }
    if (subject) {
      filteredSchedules = filteredSchedules.filter(s => s.course_name.includes(subject));
    }
    if (teacher) {
      filteredSchedules = filteredSchedules.filter(s => s.teacher_name.includes(teacher));
    }
    if (classroom) {
      filteredSchedules = filteredSchedules.filter(s => s.classroom.includes(classroom));
    }
    if (day) {
      filteredSchedules = filteredSchedules.filter(s => s.day === day);
    }
    if (period) {
      filteredSchedules = filteredSchedules.filter(s => s.period.toString() === period);
    }
    if (search) {
      const searchLower = search.toLowerCase();
      filteredSchedules = filteredSchedules.filter(s => 
        s.course_name.toLowerCase().includes(searchLower) ||
        s.teacher_name.toLowerCase().includes(searchLower) ||
        s.classroom.toLowerCase().includes(searchLower)
      );
    }
    
    res.json({
      success: true,
      data: filteredSchedules,
      total: filteredSchedules.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching schedules',
      error: error.message
    });
  }
});

// GET /api/schedules/:id - Get specific schedule
router.get('/schedules/:id', (req, res) => {
  try {
    const scheduleId = parseInt(req.params.id);
    const schedule = mockSchedules.find(s => s.id === scheduleId);
    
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
router.post('/schedules', (req, res) => {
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
      id: mockSchedules.length + 1,
      course_name: `Course ${mockSchedules.length + 1}`,
      course_code: `CODE${mockSchedules.length + 1}`,
      teacher_name: `Teacher ${teacher_id}`,
      classroom: classroom_id,
      period: period_id,
      day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'][day_id - 1],
      max_students: max_students || 30,
      current_enrollment: 0,
      semester: 'Fall 2025',
      academic_year: '2025-2026'
    };
    
    mockSchedules.push(newSchedule);
    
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
router.put('/schedules/:id', (req, res) => {
  try {
    const scheduleId = parseInt(req.params.id);
    const scheduleIndex = mockSchedules.findIndex(s => s.id === scheduleId);
    
    if (scheduleIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }
    
    const updatedSchedule = {
      ...mockSchedules[scheduleIndex],
      ...req.body
    };
    
    mockSchedules[scheduleIndex] = updatedSchedule;
    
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
router.delete('/schedules/:id', (req, res) => {
  try {
    const scheduleId = parseInt(req.params.id);
    const scheduleIndex = mockSchedules.findIndex(s => s.id === scheduleId);
    
    if (scheduleIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }
    
    mockSchedules.splice(scheduleIndex, 1);
    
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

// GET /api/schedules/conflicts - Get schedule conflicts
router.get('/schedules/conflicts', (req, res) => {
  try {
    // Mock conflict detection
    const conflicts = [
      {
        id: 1,
        type: 'teacher_double_booked',
        description: 'Teacher John Smith is scheduled for two classes at the same time',
        severity: 'high',
        affected_schedules: [1, 2]
      },
      {
        id: 2,
        type: 'classroom_double_booked',
        description: 'Classroom 101 is booked for two classes simultaneously',
        severity: 'critical',
        affected_schedules: [1, 3]
      }
    ];
    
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

// GET /api/schedules/export - Export schedules
router.get('/schedules/export', (req, res) => {
  try {
    const { format = 'json' } = req.query;
    
    if (format === 'csv') {
      // Generate CSV
      const csv = 'ID,Course,Teacher,Classroom,Day,Period,Enrollment\n' +
        mockSchedules.map(s => 
          `${s.id},${s.course_name},${s.teacher_name},${s.classroom},${s.day},${s.period},${s.current_enrollment}`
        ).join('\n');
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=schedules.csv');
      res.send(csv);
    } else {
      // Return JSON
      res.json({
        success: true,
        data: mockSchedules,
        export_date: new Date().toISOString()
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error exporting schedules',
      error: error.message
    });
  }
});

// GET /api/schedules/analytics - Get schedule analytics
router.get('/schedules/analytics', (req, res) => {
  try {
    const analytics = {
      total_schedules: mockSchedules.length,
      total_students: mockSchedules.reduce((sum, s) => sum + s.current_enrollment, 0),
      total_teachers: new Set(mockSchedules.map(s => s.teacher_name)).size,
      total_classrooms: new Set(mockSchedules.map(s => s.classroom)).size,
      schedules_by_day: {
        Monday: mockSchedules.filter(s => s.day === 'Monday').length,
        Tuesday: mockSchedules.filter(s => s.day === 'Tuesday').length,
        Wednesday: mockSchedules.filter(s => s.day === 'Wednesday').length,
        Thursday: mockSchedules.filter(s => s.day === 'Thursday').length,
        Friday: mockSchedules.filter(s => s.day === 'Friday').length
      },
      schedules_by_period: {
        1: mockSchedules.filter(s => s.period === 1).length,
        2: mockSchedules.filter(s => s.period === 2).length,
        3: mockSchedules.filter(s => s.period === 3).length,
        4: mockSchedules.filter(s => s.period === 4).length,
        5: mockSchedules.filter(s => s.period === 5).length,
        6: mockSchedules.filter(s => s.period === 6).length,
        7: mockSchedules.filter(s => s.period === 7).length,
        8: mockSchedules.filter(s => s.period === 8).length
      },
      enrollment_rate: mockSchedules.reduce((sum, s) => sum + (s.current_enrollment / s.max_students), 0) / mockSchedules.length * 100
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

module.exports = router;


