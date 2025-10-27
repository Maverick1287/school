import React, { useState, useMemo } from 'react';
import {
  Box, Typography, Grid, Card, CardContent, Button, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, FormControl, InputLabel, Select,
  MenuItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Chip, IconButton, Alert, Snackbar, Tabs, Tab, LinearProgress
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon,
  Download as DownloadIcon, Upload as UploadIcon,
  School as SchoolIcon, Person as PersonIcon
} from '@mui/icons-material';

interface ScheduleEntry {
  id: number;
  course_name: string;
  course_code: string;
  teacher_name: string;
  classroom: string;
  period: number;
  day: string;
  max_students: number;
  current_enrollment: number;
  semester: string;
  academic_year: string;
}

interface ScheduleFilters {
  grade: string;
  subject: string;
  teacher: string;
  classroom: string;
  day: string;
  period: string;
}

// Mock data for demonstration
const mockSchedules: ScheduleEntry[] = [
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

const ScheduleManagement: React.FC = () => {
  // State management
  const [schedules, setSchedules] = useState<ScheduleEntry[]>([]);
  const [filters, setFilters] = useState<ScheduleFilters>({
    grade: '',
    subject: '',
    teacher: '',
    classroom: '',
    day: '',
    period: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState(0);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduleEntry | null>(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info'
  });

// Filter and search logic
  const filteredSchedules = useMemo(() => {
    return mockSchedules.filter(schedule => {
      const matchesSearch = schedule.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           schedule.teacher_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           schedule.classroom.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilters = (!filters.grade || schedule.course_name.includes(filters.grade)) &&
                            (!filters.subject || schedule.course_name.includes(filters.subject)) &&
                            (!filters.teacher || schedule.teacher_name.includes(filters.teacher)) &&
                            (!filters.classroom || schedule.classroom.includes(filters.classroom)) &&
                            (!filters.day || schedule.day === filters.day) &&
                            (!filters.period || schedule.period.toString() === filters.period);
      
      return matchesSearch && matchesFilters;
    });
  }, [mockSchedules, searchTerm, filters]);

  // Group schedules by day for calendar view
  const schedulesByDay = useMemo(() => {
    const grouped: { [key: string]: ScheduleEntry[] } = {};
    filteredSchedules.forEach(schedule => {
      if (!grouped[schedule.day]) {
        grouped[schedule.day] = [];
      }
      grouped[schedule.day].push(schedule);
    });
    return grouped;
  }, [filteredSchedules]);

  // Handle filter changes
  const handleFilterChange = (filterType: keyof ScheduleFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Handle schedule creation
  const handleCreateSchedule = () => {
    setSnackbar({
      open: true,
      message: 'Schedule creation feature coming soon!',
      severity: 'info'
    });
    setOpenCreateDialog(false);
  };

  // Handle schedule editing
  const handleEditSchedule = (schedule: ScheduleEntry) => {
    setSelectedSchedule(schedule);
    setOpenEditDialog(true);
  };

  // Handle schedule deletion
  const handleDeleteSchedule = (scheduleId: number) => {
    setSnackbar({
      open: true,
      message: 'Schedule deletion feature coming soon!',
      severity: 'info'
    });
  };

  // Handle export
  const handleExport = () => {
    setSnackbar({
      open: true,
      message: 'Export functionality coming soon!',
      severity: 'info'
    });
  };

  // Handle import
  const handleImport = () => {
    setSnackbar({
      open: true,
      message: 'Import functionality coming soon!',
      severity: 'info'
    });
  };

  // Tab content components
  const renderListView = () => (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Course</TableCell>
            <TableCell>Teacher</TableCell>
            <TableCell>Classroom</TableCell>
            <TableCell>Day</TableCell>
            <TableCell>Period</TableCell>
            <TableCell>Enrollment</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredSchedules.map((schedule) => (
            <TableRow key={schedule.id}>
              <TableCell>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">
                    {schedule.course_name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {schedule.course_code}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>{schedule.teacher_name}</TableCell>
              <TableCell>
                <Chip label={schedule.classroom} size="small" color="primary" />
              </TableCell>
              <TableCell>{schedule.day}</TableCell>
              <TableCell>Period {schedule.period}</TableCell>
              <TableCell>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2">
                    {schedule.current_enrollment}/{schedule.max_students}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={(schedule.current_enrollment / schedule.max_students) * 100}
                    sx={{ width: 50, height: 6 }}
                  />
                </Box>
              </TableCell>
              <TableCell>
                <IconButton size="small" onClick={() => handleEditSchedule(schedule)}>
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" onClick={() => handleDeleteSchedule(schedule.id)}>
                  <DeleteIcon fontSize="small" color="error" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderCalendarView = () => (
    <Grid container spacing={2}>
      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
        <Grid item xs={12} md={6} lg={2.4} key={day}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {day}
              </Typography>
              {schedulesByDay[day]?.map(schedule => (
                <Card key={schedule.id} sx={{ mb: 1, p: 1 }}>
                  <Typography variant="body2" fontWeight="bold">
                    {schedule.course_name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Period {schedule.period} • {schedule.classroom}
                  </Typography>
                  <Typography variant="caption" display="block">
                    {schedule.teacher_name}
                  </Typography>
                </Card>
              )) || (
                <Typography variant="body2" color="text.secondary">
                  No classes scheduled
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  const renderConflictsView = () => (
    <Box>
      <Alert severity="info" sx={{ mb: 2 }}>
        Conflict detection feature coming soon! This will identify scheduling conflicts,
        teacher double-bookings, and classroom overlaps.
      </Alert>
      <Typography variant="h6" gutterBottom>
        Potential Conflicts
      </Typography>
      <Typography variant="body2" color="text.secondary">
        No conflicts detected in the current schedule.
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Schedule Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage school schedules, classes, and conflicts
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<UploadIcon />}
            onClick={handleImport}
          >
            Import
          </Button>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleExport}
          >
            Export
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenCreateDialog(true)}
          >
            Create Schedule
          </Button>
        </Box>
      </Box>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search schedules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
                }}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Grade</InputLabel>
                <Select
                  value={filters.grade}
                  onChange={(e) => handleFilterChange('grade', e.target.value)}
                >
                  <MenuItem value="">All Grades</MenuItem>
                  {[6, 7, 8, 9, 10, 11, 12].map(grade => (
                    <MenuItem key={grade} value={grade.toString()}>
                      Grade {grade}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Subject</InputLabel>
                <Select
                  value={filters.subject}
                  onChange={(e) => handleFilterChange('subject', e.target.value)}
                >
                  <MenuItem value="">All Subjects</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Math">Math</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="Social Studies">Social Studies</MenuItem>
                  <MenuItem value="PE">PE</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Day</InputLabel>
                <Select
                  value={filters.day}
                  onChange={(e) => handleFilterChange('day', e.target.value)}
                >
                  <MenuItem value="">All Days</MenuItem>
                  <MenuItem value="Monday">Monday</MenuItem>
                  <MenuItem value="Tuesday">Tuesday</MenuItem>
                  <MenuItem value="Wednesday">Wednesday</MenuItem>
                  <MenuItem value="Thursday">Thursday</MenuItem>
                  <MenuItem value="Friday">Friday</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Period</InputLabel>
                <Select
                  value={filters.period}
                  onChange={(e) => handleFilterChange('period', e.target.value)}
                >
                  <MenuItem value="">All Periods</MenuItem>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(period => (
                    <MenuItem key={period} value={period.toString()}>
                      Period {period}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="body1" color="text.secondary">
          Showing {filteredSchedules.length} schedule entries
        </Typography>
        <Box display="flex" gap={1}>
          <Chip
            icon={<SchoolIcon />}
            label={`${filteredSchedules.length} Classes`}
            color="primary"
            variant="outlined"
          />
          <Chip
            icon={<PersonIcon />}
            label={`${filteredSchedules.reduce((sum, s) => sum + s.current_enrollment, 0)} Students`}
            color="secondary"
            variant="outlined"
          />
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={selectedTab} onChange={(e, newValue) => setSelectedTab(newValue)}>
          <Tab label="List View" />
          <Tab label="Calendar View" />
          <Tab label="Conflicts" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      {selectedTab === 0 && renderListView()}
      {selectedTab === 1 && renderCalendarView()}
      {selectedTab === 2 && renderConflictsView()}

      {/* Create Schedule Dialog */}
      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Schedule</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            Schedule creation form coming soon! This will include course selection,
            teacher assignment, classroom booking, and time slot management.
          </Alert>
          <Typography variant="body2" color="text.secondary">
            The form will include:
          </Typography>
          <Box component="ul" sx={{ mt: 1 }}>
            <li>Course template selection</li>
            <li>Teacher assignment</li>
            <li>Classroom booking</li>
            <li>Time slot selection</li>
            <li>Student capacity management</li>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateSchedule}>
            Create Schedule
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Schedule Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Schedule</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            Schedule editing form coming soon! This will allow modification of
            course details, teacher assignments, and scheduling.
          </Alert>
          {selectedSchedule && (
            <Typography variant="body2" color="text.secondary">
              Editing: {selectedSchedule.course_name} - {selectedSchedule.teacher_name}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditDialog(false)}>Cancel</Button>
          <Button variant="contained">Save Changes</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ScheduleManagement;
