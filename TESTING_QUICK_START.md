# 🚀 **Testing Quick Start Guide**

## 📍 **Application Access**

### **URLs:**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

### **Test Accounts:**

| Role | Username | Password | Dashboard URL |
|------|----------|----------|---------------|
| Teacher | `teacher1` | `password123` | http://localhost:3000/teacher |
| Student | `student1` | `password123` | http://localhost:3000/student |
| Parent | `parent1` | `password123` | http://localhost:3000/parent |

---

## ✅ **What Has Been Tested (Automated)**

### **Backend API - FULLY TESTED ✅**
- ✅ Authentication endpoints
- ✅ Teacher class endpoints
- ✅ Assignment creation endpoints
- ✅ Student upcoming assignments endpoints
- ✅ Assignment analytics endpoints
- ✅ Smart calculations (priority, time, difficulty)
- ✅ Data filtering and sorting
- ✅ Response times (<100ms)

### **Test Data Created:**
1. **Assignment #4:** "Quadratic Equations Practice"
   - Due: 2 days from now
   - Priority: HIGH
   - Type: Homework
   - Points: 50

2. **Assignment #5:** "Algebra Final Project"
   - Due: 14 days from now
   - Priority: LOW
   - Type: Project
   - Points: 100

3. **Assignment #6:** "Historical Analysis Essay"
   - Due: 7 days from now
   - Priority: MEDIUM
   - Type: Essay
   - Points: 75

---

## ⏳ **What Needs Manual Testing**

### **Frontend Components - READY FOR TESTING**

#### **High Priority:**
1. **Upcoming Assignments Page** (`/student/assignments`)
   - List View functionality
   - Calendar View rendering and interaction
   - Timeline View display
   - Filtering (days, subject, type, priority)
   - Search functionality
   - Analytics cards

2. **Notifications System**
   - Notification bell icon
   - Badge count
   - Popover display
   - Assignment list in notifications
   - Click to navigate

3. **Smart Quick Actions**
   - Teacher quick actions
   - Student quick actions
   - Time-based actions
   - Badge counts
   - Action execution

#### **Medium Priority:**
4. **Class Management** (`/teacher/classes`)
   - Create class
   - Edit class
   - Delete class
   - Add schedule
   - Search and filter

5. **Assignment Management** (`/teacher/assignments`)
   - Create assignment
   - Delete assignment
   - Quick grading dialog
   - Assignment list display

6. **Gradebook** (`/teacher/gradebook`)
   - Grade display
   - Student statistics
   - Assignment statistics
   - Grade calculations

#### **Lower Priority:**
7. **Responsive Design**
   - Desktop layout (>1200px)
   - Tablet layout (768-1200px)
   - Mobile layout (<768px)

8. **Error Handling**
   - Form validation
   - Network errors
   - Empty states
   - Edge cases

---

## 🧪 **Quick Test Scenarios**

### **5-Minute Smoke Test:**
1. Login as `student1`
2. Click notification bell → verify assignments show
3. Navigate to Assignments page
4. Switch between List/Calendar/Timeline views
5. Try one filter (e.g., "Next 7 days")
6. Search for an assignment
7. Click "View Details" on an assignment

**Expected:** All features work without errors

### **15-Minute Core Feature Test:**
1. Login as `teacher1`
2. Navigate to Classes
3. Create a new class
4. Navigate to Assignments
5. Create a new assignment
6. Use Quick Grade to grade it
7. Navigate to Gradebook
8. Verify grade appears
9. Logout and login as `student1`
10. View Upcoming Assignments
11. Verify new assignment appears
12. Check notification bell

**Expected:** Full workflow works end-to-end

### **30-Minute Comprehensive Test:**
Follow the "MANUAL_TESTING_CHECKLIST.md" document

---

## 🔧 **Troubleshooting**

### **If Application Won't Load:**
```bash
# Check if containers are running
docker ps

# Restart containers if needed
cd /home/denys/projects/school
./start.sh dev
```

### **If Backend Returns Errors:**
```bash
# Check backend logs
docker logs school-backend-dev

# Restart backend only
docker restart school-backend-dev
```

### **If Frontend Shows Errors:**
```bash
# Check frontend logs
docker logs school-frontend-dev

# Restart frontend only
docker restart school-frontend-dev
```

### **To Clear All Data:**
```bash
# Stop containers
docker-compose down

# Remove data volumes
docker volume rm school_data

# Restart
./start.sh dev
```

---

## 📊 **Expected Test Results**

### **Analytics Cards Should Show:**
- Total Upcoming: **3 assignments**
- Due This Week: **2 assignments**
- Due Next Week: **1 assignment**
- Urgent Count: **0**
- High Priority: **1 assignment**
- Total Estimated Hours: **9 hours**

### **Assignment List Should Show:**
1. Quadratic Equations Practice (HIGH priority, 2 days)
2. Historical Analysis Essay (MEDIUM priority, 7 days)
3. Algebra Final Project (LOW priority, 14 days)

### **Priority Colors:**
- 🔴 **Urgent** (due ≤1 day): Red (#f44336)
- 🟠 **High** (due ≤3 days): Orange (#ff9800)
- 🔵 **Medium** (due ≤7 days): Blue (#2196f3)
- 🟢 **Low** (due >7 days): Green (#4caf50)

---

## 📝 **Test Documentation**

### **Where to Record Results:**
1. **TEST_RESULTS.md** - Automated test results (already populated)
2. **MANUAL_TESTING_CHECKLIST.md** - Manual testing checklist (use this!)
3. Bug reports - Document any issues found

### **How to Report Bugs:**
Use the template in MANUAL_TESTING_CHECKLIST.md:
- Severity level
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser/device info

---

## 🎯 **Testing Goals**

### **Must Pass:**
- [ ] All three view modes work (List, Calendar, Timeline)
- [ ] Filtering and search function correctly
- [ ] Notifications display upcoming assignments
- [ ] No critical JavaScript errors
- [ ] Authentication and authorization work
- [ ] Data persists across sessions

### **Should Pass:**
- [ ] Responsive design works on mobile
- [ ] All CRUD operations complete successfully
- [ ] Error messages are user-friendly
- [ ] Loading states display correctly
- [ ] Smart calculations are accurate

### **Nice to Have:**
- [ ] Performance under 3 seconds
- [ ] Works on all browsers
- [ ] Handles large datasets smoothly
- [ ] Advanced filtering combinations work

---

## ✨ **Success Criteria**

The system is ready for production when:
- ✅ 90%+ of manual tests pass
- ✅ No critical bugs found
- ✅ Core workflows complete successfully
- ✅ User experience is smooth and intuitive
- ✅ Data integrity maintained
- ✅ Security properly implemented

---

## 📞 **Need Help?**

### **Common Issues:**
1. **Can't login:** Verify Docker containers are running
2. **Page won't load:** Check browser console for errors
3. **Data not showing:** Verify backend API is responding
4. **Blank screen:** Check for JavaScript errors in console

### **Useful Commands:**
```bash
# View all containers
docker ps -a

# View backend logs
docker logs school-backend-dev --tail 50

# View frontend logs
docker logs school-frontend-dev --tail 50

# Restart everything
docker-compose down && ./start.sh dev
```

---

**Happy Testing! 🧪**

*Remember: The goal is to find issues before users do. Be thorough, be creative, and test everything!*


