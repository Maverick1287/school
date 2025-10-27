# 📋 **Manual Testing Checklist**

**Application:** School Management System  
**URL:** http://localhost:3000  
**Testing Date:** ________________  
**Tester Name:** ________________

---

## 🔐 **Phase 1: Authentication Testing (15 minutes)**

### **Test 1.1: Login with Teacher Account**
- [ ] Open http://localhost:3000
- [ ] Verify login page loads
- [ ] Enter username: `teacher1`
- [ ] Enter password: `password123`
- [ ] Click "Login" button
- [ ] **Expected:** Redirect to Teacher Dashboard
- [ ] **Expected:** See "Teacher Dashboard" header
- [ ] **Expected:** See quick actions and class information
- [ ] **Status:** _______________

### **Test 1.2: Logout and Re-login**
- [ ] Click logout button (top right)
- [ ] **Expected:** Redirect to login page
- [ ] **Expected:** Session cleared
- [ ] Log back in with teacher1
- [ ] **Expected:** Successful login
- [ ] **Status:** _______________

### **Test 1.3: Login with Student Account**
- [ ] Logout from teacher account
- [ ] Login with username: `student1`
- [ ] Login with password: `password123`
- [ ] **Expected:** Redirect to Student Dashboard
- [ ] **Expected:** See "Student Dashboard" header
- [ ] **Expected:** See notification bell icon
- [ ] **Status:** _______________

### **Test 1.4: Invalid Login**
- [ ] Logout
- [ ] Try login with: `teacher1` / `wrongpassword`
- [ ] **Expected:** "Invalid credentials" error message
- [ ] Try login with: `invaliduser` / `password123`
- [ ] **Expected:** "Invalid credentials" error message
- [ ] **Status:** _______________

---

## 👨‍🏫 **Phase 2: Teacher Dashboard Testing (20 minutes)**

### **Test 2.1: Dashboard Overview**
Login as `teacher1 / password123`

- [ ] Dashboard loads without errors
- [ ] Statistics cards display (Classes, Students, Assignments)
- [ ] "Quick Actions" section visible
- [ ] Smart Quick Actions component renders
- [ ] Recent assignments table shows data
- [ ] **Status:** _______________

### **Test 2.2: Smart Quick Actions**
- [ ] Verify time-based actions appear
- [ ] Click "Take Attendance" button
- [ ] **Expected:** QuickAttendanceDialog opens
- [ ] **Status:** _______________

### **Test 2.3: Quick Attendance Dialog**
- [ ] Class dropdown populates with teacher's classes
- [ ] Select "Algebra II" from dropdown
- [ ] **Expected:** Student list loads
- [ ] Date picker shows today's date
- [ ] Click attendance status buttons (Present/Absent/Late/Early)
- [ ] **Expected:** Status changes for each student
- [ ] Add notes in notes field
- [ ] Check attendance summary chips update
- [ ] Click "Record Attendance" button
- [ ] **Expected:** Success message appears
- [ ] **Expected:** Dialog closes
- [ ] **Status:** _______________

---

## 📚 **Phase 3: Class Management Testing (25 minutes)**

### **Test 3.1: View Classes**
Still logged in as `teacher1`

- [ ] Navigate to "Classes" page (sidebar or menu)
- [ ] **Expected:** Classes display in card grid
- [ ] Count visible classes: _______
- [ ] Verify "Algebra II" class card shows
- [ ] Verify class information displayed:
  - [ ] Class name
  - [ ] Subject
  - [ ] Grade level
  - [ ] Room number
  - [ ] Schedule times
- [ ] **Status:** _______________

### **Test 3.2: Create New Class**
- [ ] Click "Create New Class" button
- [ ] **Expected:** Dialog opens with form
- [ ] Fill in the form:
  - Name: `Test Mathematics`
  - Subject: `Mathematics`
  - Grade Level: `11`
  - Room Number: `Room 205`
  - Semester: `Fall 2025`
  - Year: `2025`
  - Capacity: `25`
  - Credits: `1`
  - Description: `Test class for QA`
- [ ] Click "Create Class" button
- [ ] **Expected:** Loading indicator appears briefly
- [ ] **Expected:** New class appears in grid immediately
- [ ] **Expected:** Success message displays
- [ ] **Status:** _______________

### **Test 3.3: Search and Filter Classes**
- [ ] Type "Algebra" in search box
- [ ] **Expected:** Only Algebra classes show
- [ ] Clear search box
- [ ] Select "Mathematics" from subject filter
- [ ] **Expected:** Only Math classes show
- [ ] Select "10" from grade level filter
- [ ] **Expected:** Only grade 10 classes show
- [ ] Clear all filters
- [ ] **Expected:** All classes show again
- [ ] **Status:** _______________

### **Test 3.4: Add Schedule to Class**
- [ ] Find "Test Mathematics" class card
- [ ] Click "Add Schedule" button
- [ ] **Expected:** Schedule dialog opens
- [ ] Fill in schedule:
  - Day: `Monday`
  - Start Time: `10:00`
  - End Time: `11:00`
  - Room: `Room 205`
- [ ] Click "Add Schedule"
- [ ] **Expected:** Schedule appears on class card
- [ ] **Status:** _______________

### **Test 3.5: Delete Class**
- [ ] Find "Test Mathematics" class
- [ ] Click delete button (trash icon)
- [ ] **Expected:** Confirmation dialog appears
- [ ] Click "Confirm Delete"
- [ ] **Expected:** Class removed from grid
- [ ] **Expected:** Success message displays
- [ ] **Status:** _______________

---

## 📝 **Phase 4: Assignment Management Testing (30 minutes)**

### **Test 4.1: View Assignments**
Still logged in as `teacher1`

- [ ] Navigate to "Assignments" page
- [ ] Select "Algebra II" from class dropdown
- [ ] **Expected:** Assignments table displays
- [ ] Count visible assignments: _______
- [ ] Verify assignment details show:
  - [ ] Assignment name
  - [ ] Due date
  - [ ] Points
  - [ ] Type
  - [ ] Actions (Grade, Delete buttons)
- [ ] **Status:** _______________

### **Test 4.2: Create New Assignment**
- [ ] Ensure "Algebra II" is selected
- [ ] Click "Create New Assignment" button
- [ ] **Expected:** Dialog opens
- [ ] Fill in assignment details:
  - Name: `Test Homework Assignment`
  - Description: `This is a test assignment for QA purposes`
  - Due Date: Select date 5 days from today
  - Max Points: `50`
  - Assignment Type: `homework`
- [ ] Click "Create Assignment"
- [ ] **Expected:** Assignment appears in table immediately
- [ ] **Expected:** Success message displays
- [ ] **Status:** _______________

### **Test 4.3: Quick Grade Assignment**
- [ ] Find "Test Homework Assignment" in table
- [ ] Click "Grade" button
- [ ] **Expected:** QuickGradeDialog opens
- [ ] **Expected:** Assignment name shown in title
- [ ] Select a student from dropdown
- [ ] Enter points earned: `45`
- [ ] **Expected:** Percentage calculates (45/50 = 90%)
- [ ] **Expected:** Letter grade shows "A"
- [ ] Enter feedback: `Great work!`
- [ ] Click "Record Grade"
- [ ] **Expected:** Success message displays
- [ ] **Expected:** Dialog closes
- [ ] **Status:** _______________

### **Test 4.4: Delete Assignment**
- [ ] Find "Test Homework Assignment"
- [ ] Click delete button (trash icon)
- [ ] **Expected:** Confirmation dialog appears
- [ ] Click "Confirm Delete"
- [ ] **Expected:** Assignment removed from table
- [ ] **Expected:** Success message displays
- [ ] **Status:** _______________

---

## 📊 **Phase 5: Gradebook Testing (15 minutes)**

### **Test 5.1: View Gradebook**
- [ ] Navigate to "Gradebook" page
- [ ] Select "Algebra II" from class dropdown
- [ ] **Expected:** Gradebook table loads
- [ ] **Expected:** Student names in rows
- [ ] **Expected:** Assignment names in columns
- [ ] **Expected:** Grades display in cells
- [ ] **Expected:** Statistics calculate (averages, totals)
- [ ] **Status:** _______________

### **Test 5.2: Verify Grade Calculations**
- [ ] Find the student you graded earlier
- [ ] Verify grade shows as 90% or "A"
- [ ] Check student average calculation
- [ ] Check assignment average calculation
- [ ] **Status:** _______________

---

## 📅 **Phase 6: Student Dashboard Testing (20 minutes)**

### **Test 6.1: Login as Student**
- [ ] Logout from teacher account
- [ ] Login with: `student1 / password123`
- [ ] **Expected:** Student Dashboard loads
- [ ] **Expected:** Today's schedule shows
- [ ] **Expected:** Recent grades display
- [ ] **Expected:** Notification bell visible (top right)
- [ ] **Status:** _______________

### **Test 6.2: Smart Quick Actions (Student)**
- [ ] Verify student-specific quick actions
- [ ] Look for "Upcoming Assignments" action
- [ ] Look for "Study Plan" action
- [ ] Look for "Ask for Help" action
- [ ] Click one quick action
- [ ] **Expected:** Action executes (navigation or dialog)
- [ ] **Expected:** Feedback message shows
- [ ] **Status:** _______________

### **Test 6.3: Notification Bell**
- [ ] Click notification bell icon
- [ ] **Expected:** Popover opens
- [ ] **Expected:** Shows count of upcoming assignments
- [ ] Verify assignment list displays
- [ ] Check priority color coding
- [ ] Check due date formatting
- [ ] Click an assignment in notification
- [ ] **Expected:** Navigate to assignments page
- [ ] **Status:** _______________

---

## 📅 **Phase 7: Upcoming Assignments Testing (40 minutes)**

### **Test 7.1: Access Upcoming Assignments**
Still logged in as `student1`

- [ ] Navigate to "Assignments" page from menu
- [ ] **OR** Click "Upcoming Assignments" quick action
- [ ] **Expected:** Upcoming Assignments page loads
- [ ] **Expected:** Analytics cards display at top:
  - [ ] Total Upcoming count
  - [ ] Due This Week count
  - [ ] Urgent count
  - [ ] Total Estimated Hours
- [ ] **Status:** _______________

### **Test 7.2: List View**
- [ ] Verify "List" view button is active (highlighted)
- [ ] **Expected:** Assignments table displays
- [ ] Verify columns:
  - [ ] Assignment name
  - [ ] Subject
  - [ ] Due Date
  - [ ] Priority (with color chips)
  - [ ] Status
  - [ ] Estimated Time
  - [ ] Actions
- [ ] Count assignments: _______
- [ ] Verify due dates are sorted (earliest first)
- [ ] **Status:** _______________

### **Test 7.3: Priority Color Coding**
Check each assignment's priority chip color:
- [ ] Urgent (due ≤1 day): RED
- [ ] High (due ≤3 days): ORANGE
- [ ] Medium (due ≤7 days): BLUE
- [ ] Low (due >7 days): GREEN
- [ ] **Status:** _______________

### **Test 7.4: View Assignment Details**
- [ ] Click "View Details" on any assignment
- [ ] **Expected:** Dialog opens with full details
- [ ] Verify displayed information:
  - [ ] Assignment name
  - [ ] Class name
  - [ ] Subject
  - [ ] Teacher name
  - [ ] Due date (formatted nicely)
  - [ ] Max points
  - [ ] Estimated time
  - [ ] Description
  - [ ] Priority chip
  - [ ] Type chip
  - [ ] Difficulty chip
  - [ ] Status chip
- [ ] Click "Close" button
- [ ] **Expected:** Dialog closes
- [ ] **Status:** _______________

### **Test 7.5: Calendar View**
- [ ] Click "Calendar" view button
- [ ] **Expected:** Calendar displays current month
- [ ] Verify calendar elements:
  - [ ] Month and year shown
  - [ ] Day names (Sun-Sat) visible
  - [ ] Days of month shown
  - [ ] Current day highlighted
- [ ] Look for colored dots on dates with assignments
- [ ] Click on a date with an assignment
- [ ] **Expected:** Shows assignments for that date
- [ ] Click "Previous Month" button
- [ ] **Expected:** Calendar moves to previous month
- [ ] Click "Next Month" button (twice)
- [ ] **Expected:** Calendar moves forward
- [ ] **Status:** _______________

### **Test 7.6: Timeline View**
- [ ] Click "Timeline" view button
- [ ] **Expected:** Timeline displays assignments by week
- [ ] Verify timeline elements:
  - [ ] Week date ranges shown
  - [ ] Assignments grouped by week
  - [ ] Workload hours calculated per week
  - [ ] Color indicators for workload:
    - [ ] Green (light workload ≤5h)
    - [ ] Orange (medium workload ≤10h)
    - [ ] Red (heavy workload >10h)
- [ ] Verify assignment cards show:
  - [ ] Assignment name
  - [ ] Description
  - [ ] Class and subject chips
  - [ ] Points and time chips
  - [ ] Priority border color (left side)
  - [ ] Due date
  - [ ] Teacher name
  - [ ] "View Details" button
- [ ] **Status:** _______________

### **Test 7.7: Filtering**
Switch back to List View

- [ ] Test "Days Ahead" filter:
  - [ ] Select "Next 7 days"
  - [ ] **Expected:** Only assignments due in 7 days show
  - [ ] Select "Next 14 days"
  - [ ] **Expected:** More assignments appear
  - [ ] Select "Next 30 days"
  - [ ] **Expected:** All upcoming assignments show

- [ ] Test "Subject" filter:
  - [ ] Select "Mathematics"
  - [ ] **Expected:** Only Math assignments show
  - [ ] Select "All Subjects"
  - [ ] **Expected:** All assignments show again

- [ ] Test "Type" filter:
  - [ ] Select "homework"
  - [ ] **Expected:** Only homework assignments show
  - [ ] Select "project"
  - [ ] **Expected:** Only projects show
  - [ ] Select "All Types"

- [ ] Test "Priority" filter:
  - [ ] Select "high"
  - [ ] **Expected:** Only high priority assignments show
  - [ ] Select "All Priorities"

- [ ] Test multiple filters together:
  - [ ] Select "Next 7 days" + "Mathematics" + "high"
  - [ ] **Expected:** Results match ALL filters
  - [ ] Clear all filters

- [ ] **Status:** _______________

### **Test 7.8: Search Functionality**
- [ ] Type "Quadratic" in search box
- [ ] **Expected:** Only matching assignments show
- [ ] **Expected:** Results filter as you type
- [ ] Clear search box
- [ ] Type assignment description text
- [ ] **Expected:** Finds assignments by description too
- [ ] Type teacher name
- [ ] **Expected:** Finds assignments by teacher
- [ ] Clear search
- [ ] **Status:** _______________

### **Test 7.9: Empty State**
- [ ] Set filters that return no results
  - Example: "Next 7 days" + "urgent"
- [ ] **Expected:** Empty state message displays
- [ ] **Expected:** Shows helpful message
- [ ] Clear filters
- [ ] **Status:** _______________

---

## 📱 **Phase 8: Responsive Design Testing (30 minutes)**

### **Test 8.1: Desktop View (>1200px)**
Open browser in full screen on desktop

- [ ] Dashboard displays properly
- [ ] Grid layouts use multiple columns
- [ ] Tables show all columns
- [ ] Cards arrange in rows
- [ ] Sidebar navigation visible
- [ ] No horizontal scrolling
- [ ] **Status:** _______________

### **Test 8.2: Tablet View (768px - 1200px)**
Resize browser window to tablet size

- [ ] Dashboard adapts to narrower width
- [ ] Grid layouts reduce to 2 columns
- [ ] Tables remain readable
- [ ] Cards stack appropriately
- [ ] Dialogs adjust width
- [ ] Touch targets adequate size
- [ ] **Status:** _______________

### **Test 8.3: Mobile View (<768px)**
Resize browser to mobile size (e.g., 375px width)

- [ ] Dashboard displays single column
- [ ] Cards stack vertically
- [ ] Tables scroll horizontally OR adapt
- [ ] Dialogs take full width
- [ ] Navigation menu collapses
- [ ] Touch targets ≥44px
- [ ] Text remains readable
- [ ] Forms easy to fill
- [ ] Calendar adapts to small screen
- [ ] Timeline readable
- [ ] **Status:** _______________

### **Test 8.4: Mobile Device Testing (if available)**
Test on actual mobile device

- [ ] Open on smartphone
- [ ] Login works with on-screen keyboard
- [ ] Touch interactions work smoothly
- [ ] Swipe gestures (if any) work
- [ ] Calendar navigable with touch
- [ ] Dialogs dismissible
- [ ] Forms submit correctly
- [ ] **Status:** _______________

---

## 🌐 **Phase 9: Cross-Browser Testing (20 minutes)**

### **Test 9.1: Google Chrome**
- [ ] Application loads correctly
- [ ] All features work as expected
- [ ] No console errors
- [ ] Styling looks correct
- [ ] **Status:** _______________

### **Test 9.2: Mozilla Firefox**
- [ ] Application loads correctly
- [ ] All features work as expected
- [ ] No console errors
- [ ] Styling looks correct
- [ ] **Status:** _______________

### **Test 9.3: Safari (if on Mac)**
- [ ] Application loads correctly
- [ ] All features work as expected
- [ ] No console errors
- [ ] Styling looks correct
- [ ] **Status:** _______________

### **Test 9.4: Microsoft Edge**
- [ ] Application loads correctly
- [ ] All features work as expected
- [ ] No console errors
- [ ] Styling looks correct
- [ ] **Status:** _______________

---

## ⚠️ **Phase 10: Error Handling Testing (20 minutes)**

### **Test 10.1: Form Validation**
Login as `teacher1`

- [ ] Try creating class with empty name
- [ ] **Expected:** Validation error shows
- [ ] Try creating assignment with negative points
- [ ] **Expected:** Validation error shows
- [ ] Try creating assignment with past due date
- [ ] **Expected:** Validation error or warning
- [ ] **Status:** _______________

### **Test 10.2: Network Simulation**
*(Requires browser dev tools)*

- [ ] Open browser DevTools → Network tab
- [ ] Set throttling to "Slow 3G"
- [ ] Navigate to Assignments page
- [ ] **Expected:** Loading indicators show
- [ ] **Expected:** Page eventually loads
- [ ] Set throttling to "Offline"
- [ ] Try creating a new class
- [ ] **Expected:** Error message shows
- [ ] **Expected:** User-friendly message
- [ ] Restore normal network
- [ ] **Status:** _______________

### **Test 10.3: Edge Cases**
- [ ] Login as student with no enrolled classes
- [ ] **Expected:** Appropriate empty state
- [ ] View class with no students
- [ ] **Expected:** Appropriate empty state  
- [ ] View assignments when none exist
- [ ] **Expected:** Empty state with helpful message
- [ ] **Status:** _______________

---

## 🚀 **Phase 11: Performance Testing (15 minutes)**

### **Test 11.1: Load Times**
Use browser DevTools → Network tab

- [ ] Clear cache
- [ ] Reload login page
- [ ] Record initial load time: _______ seconds
- [ ] **Expected:** < 3 seconds
- [ ] Login and navigate to dashboard
- [ ] Record dashboard load time: _______ seconds
- [ ] **Expected:** < 2 seconds
- [ ] Navigate to Assignments page
- [ ] Record load time: _______ seconds
- [ ] **Expected:** < 2 seconds
- [ ] **Status:** _______________

### **Test 11.2: Large Data Handling**
- [ ] Navigate to Classes page
- [ ] Observe performance with current class count
- [ ] Navigate to Assignments page (with all test assignments)
- [ ] Check calendar view performance
- [ ] Check timeline view performance
- [ ] Test filtering with many results
- [ ] Test search with many results
- [ ] **Expected:** UI remains responsive
- [ ] **Status:** _______________

---

## ✅ **Final Checklist**

### **System Health**
- [ ] No JavaScript errors in console
- [ ] No ESLint warnings in terminal
- [ ] No React warnings in console
- [ ] Backend API responding correctly
- [ ] Database persisting data
- [ ] Authentication working
- [ ] Authorization enforced

### **User Experience**
- [ ] Navigation intuitive
- [ ] Loading states clear
- [ ] Error messages helpful
- [ ] Success feedback visible
- [ ] Color coding consistent
- [ ] Typography readable
- [ ] Layout clean and organized

### **Functionality**
- [ ] All CRUD operations work (Create, Read, Update, Delete)
- [ ] Filtering works correctly
- [ ] Search works correctly
- [ ] Sorting works correctly
- [ ] Calculations are accurate
- [ ] Data persists across sessions
- [ ] Real-time updates work

---

## 📝 **Bug Report Template**

If you find any bugs, document them here:

### **Bug #1**
- **Severity:** [ ] Critical [ ] High [ ] Medium [ ] Low
- **Component:** _______________________
- **Steps to Reproduce:**
  1. _______________________
  2. _______________________
  3. _______________________
- **Expected Behavior:** _______________________
- **Actual Behavior:** _______________________
- **Screenshots:** (if applicable)
- **Browser/Device:** _______________________

### **Bug #2**
*(Repeat above template for each bug found)*

---

## 🎯 **Testing Summary**

**Date Completed:** _______________________  
**Total Time Spent:** _______________________  
**Tests Passed:** _______ / _______  
**Tests Failed:** _______ / _______  
**Critical Bugs Found:** _______  
**Overall Assessment:** [ ] Ready for Production [ ] Needs Fixes [ ] Major Issues

**Notes:**
________________________________________________________________
________________________________________________________________
________________________________________________________________

**Tester Signature:** _______________________


