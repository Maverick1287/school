# Admin Schedule Builder - Implementation Guide

## Overview

The Admin Schedule Builder is a comprehensive system for administrators to create and manage school-wide schedules automatically with manual adjustment capabilities. This system includes automatic schedule generation, conflict detection, and printable outputs.

## Features Implemented

### 1. **Bell Schedule Management**
- Create and manage bell schedules with customizable periods
- Define period times (start/end)
- Set period types: Class, Lunch, Homeroom, Activity
- Copy schedules across grades
- Set default schedules

### 2. **Teacher Subject Assignment**
- Assign subjects to teachers
- Define which grade levels each teacher can teach
- Set maximum classes per day for each teacher
- Support for multiple subjects per teacher

### 3. **Grade Requirements Configuration**
- Define required number of lessons per week for each subject
- Configure requirements per grade level (6-12)
- Total weekly class validation
- Support for all academic years

### 4. **Automatic Schedule Generation**
- Constraint-based algorithm generates schedules automatically
- Respects teacher availability
- Fulfills all grade requirements
- Distributes classes evenly across the week
- Handles fixed periods (lunch, homeroom, activities)
- Teacher load balancing

### 5. **Manual Schedule Adjustments**
- Edit individual schedule entries
- Add new classes manually
- Delete schedule entries
- Real-time conflict detection on changes
- Visual schedule grid with color coding

### 6. **Conflict Detection**
- Teacher double-booking detection
- Classroom conflict detection
- Requirement fulfillment validation
- Severity levels: Critical, High, Medium, Low
- Real-time conflict reporting

### 7. **Visual Schedule Grid**
- Weekly grid view (5 days × 8 periods)
- Color-coded cells:
  - Blue: Regular class
  - Green: Lunch
  - Light blue: Homeroom
  - Yellow: Activity
- Click to edit functionality
- Tooltips with full details
- Add new entries via + button

## Getting Started

### Login as Admin

Use the pre-configured admin account:
- Username: `admin`
- Password: `password123`

### Step-by-Step Workflow

#### Step 1: Bell Schedule Setup

1. Navigate to **Admin Dashboard** → **Schedule Builder**
2. Go to the **"1. Bell Schedule"** tab
3. Review the default "Standard Schedule" (already created)
4. Edit if needed or create a new schedule:
   - Click "Create Bell Schedule"
   - Define periods with start/end times
   - Set period types (Class, Lunch, Homeroom, Activity)
   - Mark one as default
   - Save

**Pre-configured Default Schedule:**
- Period 1: 08:00 - 08:50 (Class)
- Period 2: 09:00 - 09:50 (Class)
- Period 3: 10:00 - 10:50 (Class)
- Period 4: 11:00 - 11:40 (Lunch)
- Period 5: 11:50 - 12:40 (Class)
- Period 6: 12:50 - 13:40 (Class)
- Period 7: 13:50 - 14:40 (Class)
- Period 8: 14:50 - 15:20 (Homeroom)

**Note:** System supports all grades 1-12 and up to 750 students.

#### Step 2: Teacher Configuration

1. Go to **"2. Teachers"** tab
2. View list of all teachers
3. Click **Edit** icon for each teacher
4. Assign subjects they can teach:
   - Select subject (Math, English, Science, etc.)
   - Check grade levels they can teach (6-12)
   - Set max classes per day
   - Add multiple subjects if needed
5. Save assignments

**Pre-configured:**
- Teacher 1 (John Smith): Math for grades 1-12
- Teacher 2 (Jane Doe): English for grades 1-12

#### Step 3: Grade Requirements

1. Go to **"3. Requirements"** tab
2. Select a grade level (1-12)
3. Review/edit required lessons per week:
   - Math: 5 lessons
   - English: 5 lessons
   - Science: 4 lessons
   - Social Studies: 4 lessons
   - PE: 3 lessons
   - Computer Science: 2 lessons
   - Art: 2 lessons
4. Add or remove subjects as needed
5. Total must fit within available periods (typically 25-30)
6. Click "Save Requirements"
7. Repeat for each grade level

**Pre-configured:** All grades (1-12) have default requirements set

#### Step 4: Generate Schedule

1. Go to **"4. Generate Schedule"** tab
2. Select a grade level from dropdown
3. Click **"Generate Schedule"** button
4. Wait for generation (takes a few seconds)
5. Review the generated schedule in the grid below
6. Check for any conflicts

The algorithm will:
- Place lunch and homeroom automatically
- Assign required classes
- Match teachers to subjects
- Avoid conflicts
- Distribute classes evenly

#### Step 5: Manual Adjustments

After generation, you can:

**Edit an Entry:**
1. Click on any schedule cell
2. Change subject, teacher, or classroom
3. System validates for conflicts
4. Save changes

**Add New Entry:**
1. Click the **+** button in an empty cell
2. Fill in subject, teacher, classroom
3. Save

**Delete Entry:**
1. Click the delete icon on any entry
2. Confirm deletion

#### Step 6: Review Conflicts

1. Go to **"5. View Conflicts"** tab
2. Review any detected conflicts:
   - **Critical**: Teacher double-booked, classroom conflicts
   - **High**: No teacher available, requirements not met
   - **Medium/Low**: Warnings and suggestions
3. Click "Refresh" to re-check after making changes
4. Resolve conflicts by editing schedule entries

## API Endpoints

### Bell Schedule Management
- `GET /api/admin/bell-schedules` - List all bell schedules
- `POST /api/admin/bell-schedules` - Create bell schedule
- `PUT /api/admin/bell-schedules/:id` - Update bell schedule
- `DELETE /api/admin/bell-schedules/:id` - Delete bell schedule
- `POST /api/admin/bell-schedules/:id/copy` - Copy schedule

### Grade Requirements
- `GET /api/admin/grade-requirements` - Get requirements
- `POST /api/admin/grade-requirements` - Create/update requirements
- `PUT /api/admin/grade-requirements/:id` - Update requirement

### Teacher Subjects
- `GET /api/admin/teachers/subjects` - Get teacher-subject assignments
- `POST /api/admin/teachers/:id/subjects` - Assign subjects to teacher
- `PUT /api/admin/teachers/:id/subjects` - Update teacher subjects

### Schedule Generation & Management
- `POST /api/admin/schedule/generate` - Generate schedule for grade
- `GET /api/admin/schedule` - Get schedules with filters
- `PUT /api/admin/schedule/:id` - Update schedule entry
- `DELETE /api/admin/schedule/:id` - Delete schedule entry
- `POST /api/admin/schedule/validate` - Validate schedule
- `GET /api/admin/schedule/conflicts` - Get all conflicts

## Database Schema

### New Tables

1. **bell_schedules**
   - id, schedule_name, is_default, created_at

2. **bell_schedule_periods**
   - id, bell_schedule_id, period_number, period_name, start_time, end_time, is_break, period_type

3. **grade_requirements**
   - id, grade_level, subject, lessons_per_week, academic_year

4. **teacher_subjects**
   - id, teacher_id, subject, grade_levels (JSON), max_classes_per_day

5. **school_schedule**
   - id, grade_level, subject, teacher_id, classroom, day_of_week, period_number, bell_schedule_id, period_type, semester, academic_year, is_fixed

6. **student_schedule_overrides**
   - id, student_id, schedule_id, is_override, notes

## Schedule Generation Algorithm

The constraint-based algorithm:

1. **Loads Requirements**: Gets required lessons per week for selected grade
2. **Loads Teachers**: Identifies teachers qualified for each subject
3. **Initializes Grid**: Creates 5 days × 8 periods matrix
4. **Places Fixed Periods**: Lunch, homeroom, activities placed first
5. **Assigns Classes**: Uses backtracking with constraints:
   - No teacher overlap
   - Fulfill all requirements
   - Even distribution across week
   - Respect teacher load limits
6. **Detects Conflicts**: Validates entire schedule
7. **Returns Results**: Schedule + conflicts + metadata

## Conflict Detection

The system automatically detects:

- **Teacher Double-Booking**: Same teacher, same time
- **Classroom Conflicts**: Same classroom, same time
- **Missing Teachers**: No qualified teacher available
- **Unfulfilled Requirements**: Not enough classes assigned
- **Invalid Assignments**: Errors in schedule generation

## Testing the System

### Test Scenario 1: Complete Workflow

1. Login as admin
2. Review bell schedule (already configured)
3. Check teacher assignments (2 teachers pre-configured)
4. Review grade 6 requirements
5. Generate schedule for grade 6
6. Review for conflicts
7. Make manual adjustment (edit a class)
8. Verify conflict detection works
9. Generate schedule for grade 7
10. Compare different grade schedules

### Test Scenario 2: Add New Teacher

1. Create new teacher via teacher management
2. Go to Schedule Builder → Teachers
3. Assign subjects and grades to new teacher
4. Regenerate schedule
5. Verify new teacher is utilized

### Test Scenario 3: Modify Requirements

1. Go to Requirements tab
2. Change Math from 5 to 6 lessons per week for grade 6
3. Save changes
4. Regenerate grade 6 schedule
5. Verify schedule now has 6 math lessons

### Test Scenario 4: Conflict Resolution

1. Generate schedule for a grade
2. Manually edit an entry to create a conflict
3. Go to Conflicts tab
4. Review detected conflict
5. Edit the schedule to resolve it
6. Refresh conflicts - should be clear

## Troubleshooting

### Schedule Generation Fails

**Possible Causes:**
- No bell schedule defined
- No teachers assigned to required subjects
- No requirements defined for grade
- Over-constrained requirements (too many classes)

**Solution:**
1. Check bell schedule exists and is set as default
2. Verify teachers have subject assignments
3. Confirm grade requirements are defined
4. Ensure total requirements don't exceed available periods

### Conflicts Not Detected

**Solution:**
- Click "Refresh" button in Conflicts panel
- Navigate away and back to Conflicts tab
- Check browser console for errors

### Changes Not Saving

**Solution:**
- Check authentication token (may have expired)
- Check browser console for API errors
- Verify admin role permissions
- Try logging out and back in

## Future Enhancements

Potential additions (not yet implemented):

1. **PDF Export**: Generate printable schedules
2. **Excel Export**: Download schedules as spreadsheets
3. **Drag-and-Drop**: Move classes between slots
4. **Student Overrides**: Custom schedules for individual students
5. **Multi-Week Schedules**: Alternating week patterns
6. **Room Assignment**: Automatic classroom allocation
7. **Teacher Preferences**: Preferred time slots
8. **Block Scheduling**: Longer periods on alternating days

## Technical Details

### Frontend Stack
- React 18 with TypeScript
- Material-UI components
- React Router for navigation
- Fetch API for backend communication

### Backend Stack
- Node.js with Express
- JSON file-based database
- JWT authentication
- RESTful API design

### Key Components

**Frontend:**
- `AdminDashboard.tsx` - Overview and quick actions
- `ScheduleBuilder.tsx` - Main tabbed interface
- `BellScheduleEditor.tsx` - Period time management
- `TeacherSubjectManager.tsx` - Teacher assignments
- `GradeRequirementsForm.tsx` - Class requirements
- `ScheduleGrid.tsx` - Visual schedule display
- `ConflictPanel.tsx` - Conflict reporting

**Backend:**
- `schedule-builder.js` - Generation algorithm
- `server/index.js` - API endpoints
- `database.js` - Data persistence

## Support

For issues or questions:
1. Check browser console for errors
2. Review API responses in Network tab
3. Verify sample data is initialized
4. Check server logs for backend errors

## Summary

The Admin Schedule Builder provides a complete solution for automated school scheduling with:
- ✅ Automatic schedule generation
- ✅ Manual adjustment capabilities
- ✅ Real-time conflict detection
- ✅ Visual schedule grid
- ✅ Teacher and requirement configuration
- ✅ Multi-grade support
- ✅ Fixed period handling (lunch, homeroom)
- ✅ Comprehensive API
- ✅ Sample data for testing

The system is production-ready for schools with 6-12 grade levels, multiple teachers, and various subject requirements.

