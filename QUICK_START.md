# Admin Schedule Builder - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Start the Application

```bash
cd /home/denys/projects/school
npm run dev
```

Wait for both frontend (port 3000) and backend (port 5000) to start.

### Step 2: Login as Admin

1. Open browser to `http://localhost:3000`
2. Login with:
   - Username: `admin`
   - Password: `password123`

### Step 3: Access Schedule Builder

1. Click **"Admin Dashboard"** in the sidebar
2. Click **"Open Schedule Builder"** button
   - OR click **"Schedule Builder"** directly in the sidebar

### Step 4: Generate Your First Schedule

The system comes pre-configured with:
- ✅ Bell schedule (8 periods with lunch and homeroom)
- ✅ 2 teachers assigned to Math and English
- ✅ Requirements set for all grades 1-12

**To generate a schedule:**

1. Go to **"4. Generate Schedule"** tab
2. Select **Grade 1** (or any grade 1-12) from dropdown
3. Click **"Generate Schedule"** button
4. Wait 2-3 seconds
5. View the generated schedule in the grid below!

### Step 5: Explore Features

**Try these actions:**

1. **Edit a class**: Click any schedule cell → change teacher or subject → Save
2. **Add a class**: Click the + button in an empty cell → fill details → Save
3. **View conflicts**: Go to "5. View Conflicts" tab
4. **Generate more**: Repeat Step 4 for all grades (1-12)
5. **Modify requirements**: Go to "3. Requirements" tab → change lessons/week → Regenerate

## 📋 What's Already Configured

### Default Bell Schedule
- Period 1: 08:00 - 08:50 (Class)
- Period 2: 09:00 - 09:50 (Class)
- Period 3: 10:00 - 10:50 (Class)
- **Period 4: 11:00 - 11:40 (Lunch)** 🍕
- Period 5: 11:50 - 12:40 (Class)
- Period 6: 12:50 - 13:40 (Class)
- Period 7: 13:50 - 14:40 (Class)
- **Period 8: 14:50 - 15:20 (Homeroom)** 🏫

### Pre-assigned Teachers
- **John Smith (Teacher 1)**: Math for grades 1-12
- **Jane Doe (Teacher 2)**: English for grades 1-12

### Default Requirements
**Elementary Grades (1-5):**
- Math: 5 lessons/week
- English: 6 lessons/week
- Science: 3 lessons/week
- Social Studies: 3 lessons/week
- PE: 3 lessons/week
- Art: 2 lessons/week
- Music: 2 lessons/week
**Total**: 24 classes per grade per week

**Middle/High School Grades (6-12):**
- Math: 5 lessons/week
- English: 5 lessons/week
- Science: 4 lessons/week
- Social Studies: 4 lessons/week
- PE: 3 lessons/week
- Computer Science: 2 lessons/week
- Art: 2 lessons/week
**Total**: 25 classes per grade per week

## 🎯 Common Tasks

### Add a New Teacher's Subjects

1. Go to **"2. Teachers"** tab
2. Find the teacher in the list
3. Click the **Edit** icon (pencil)
4. Click **"Add Subject"**
5. Select subject and check grade levels
6. Click **"Save Assignments"**

### Modify Grade Requirements

1. Go to **"3. Requirements"** tab
2. Select grade level
3. Change lessons per week for any subject
4. Or click **"Add Subject"** for new subjects
5. Click **"Save Requirements"**
6. Regenerate schedule to see changes

### Resolve a Conflict

1. Go to **"5. View Conflicts"** tab
2. Read conflict description
3. Go to **"4. Generate Schedule"** tab
4. Click the conflicting schedule cell
5. Change teacher or time
6. Go back to Conflicts → Click **"Refresh"**
7. Conflict should be resolved!

### Create a New Bell Schedule

1. Go to **"1. Bell Schedule"** tab
2. Click **"Create Bell Schedule"**
3. Enter schedule name
4. Click **"Add Period"** to add periods
5. Set start/end times for each
6. Choose period type (Class/Lunch/Homeroom/Activity)
7. Check "Set as default schedule" if desired
8. Click **"Save Schedule"**

## 🔍 Understanding the Schedule Grid

**Colors:**
- 🔵 **Blue**: Regular class
- 🟢 **Green**: Lunch period
- 💙 **Light Blue**: Homeroom
- 🟡 **Yellow**: Activity period

**Actions:**
- **Click a cell**: Edit that schedule entry
- **Click + button**: Add new entry
- **Click trash icon**: Delete entry
- **Hover**: See tooltip with full details

## 📊 Dashboard Statistics

The Admin Dashboard shows:
- **Total Schedules**: Number of classes scheduled
- **Conflicts**: Number of detected issues
- **Completion**: Percentage of schedules filled
- **Grades Covered**: How many grades have schedules

## ⚠️ Important Notes

1. **Always check conflicts** after making manual changes
2. **Regenerating a schedule** will replace existing schedule for that grade
3. **Lunch and Homeroom** are automatically placed as fixed periods
4. **Teachers must be assigned to subjects** before generation works
5. **Grade requirements must be set** for each grade

## 🆘 Troubleshooting

### "No teachers available" error
**Fix**: Go to Teachers tab → Assign subjects to teachers

### "No requirements defined" error
**Fix**: Go to Requirements tab → Set lessons per week

### "No bell schedule found" error
**Fix**: Go to Bell Schedule tab → Create or set a default schedule

### Schedule won't generate
**Check**:
1. Is there a default bell schedule?
2. Are teachers assigned to required subjects?
3. Are requirements defined for this grade?
4. Is total requirements < 30 (within available periods)?

### Changes not saving
**Try**:
1. Refresh the page
2. Log out and back in
3. Check browser console for errors

## 📚 More Information

- **Full documentation**: See `ADMIN_SCHEDULE_BUILDER_README.md`
- **Implementation details**: See `IMPLEMENTATION_SUMMARY.md`
- **Architecture**: See `admin-schedule-builder.plan.md`

## 🎓 Next Steps

1. ✅ Generate schedules for all grades (6-12)
2. ✅ Review conflicts and resolve them
3. ✅ Adjust teacher assignments as needed
4. ✅ Modify requirements based on school needs
5. ✅ Fine-tune schedules with manual edits
6. ✅ Export/print schedules (visual grid ready)

## 💡 Tips

- Start with **Grade 1** or **Grade 6** to test the system
- **Generate one grade at a time** to catch issues early
- **Check conflicts after each generation** before moving to next grade
- Use **"Copy Schedule"** to duplicate bell schedules quickly
- **Save frequently** when making manual adjustments
- The system **auto-saves** when you make changes
- System supports **all grades 1-12** and up to **750 students**

## ✨ You're Ready!

The Admin Schedule Builder is fully operational and ready to create schedules for your school. Start with the Quick Start steps above and explore the features!

---

**Need Help?** Check the browser console (F12) for error messages, or review the full documentation files.

