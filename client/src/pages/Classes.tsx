import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
  IconButton,
  InputAdornment,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  CircularProgress,
  LinearProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  School as SchoolIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Schedule as ScheduleIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  ViewList as ListIcon,
  ViewModule as GridIcon,
} from '@mui/icons-material';
import { useData } from '../contexts/DataContext';
import { ClassGridSkeleton } from '../components/Skeletons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface ClassSchedule {
  day_of_week: string;
  start_time: string;
  end_time: string;
}

interface Class {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  room_number: string;
  section?: string;
  semester?: string;
  year?: number;
  capacity?: number;
  credits?: number;
  description?: string;
  schedules: ClassSchedule[];
}

const Classes: React.FC = () => {
  const navigate = useNavigate();
  const { state, fetchClasses, createClass, deleteClass } = useData();
  const { classes, loading, error } = state;
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterGrade, setFilterGrade] = useState('');
  const [filterSemester, setFilterSemester] = useState('');
  const [filterSchedule, setFilterSchedule] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [openDialog, setOpenDialog] = useState(false);
  const [openScheduleDialog, setOpenScheduleDialog] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  
  // Performance optimization states
  const [isCreatingClass, setIsCreatingClass] = useState(false);
  const [isAddingSchedule, setIsAddingSchedule] = useState(false);
  const [newClass, setNewClass] = useState({
    name: '',
    subject: '',
    grade_level: '',
    room_number: '',
    section: '',
    semester: 'Fall',
    year: new Date().getFullYear(),
    capacity: 0,
    credits: 0,
    description: '',
  });
  const [newSchedule, setNewSchedule] = useState({
    day_of_week: '',
    start_time: '',
    end_time: '',
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error',
  });

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  // Optimized filtering with useMemo
  const filteredClasses = useMemo(() => {
    let filtered = [...classes];

    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(classItem =>
        classItem.name.toLowerCase().includes(searchLower) ||
        classItem.subject.toLowerCase().includes(searchLower) ||
        classItem.room_number.toLowerCase().includes(searchLower)
      );
    }

    // Subject filter
    if (filterSubject) {
      filtered = filtered.filter(classItem => classItem.subject === filterSubject);
    }

    // Grade filter
    if (filterGrade) {
      filtered = filtered.filter(classItem => classItem.grade_level === filterGrade);
    }

    // Semester filter
    if (filterSemester) {
      filtered = filtered.filter(classItem => classItem.semester === filterSemester);
    }

    // Schedule filter
    if (filterSchedule === 'with_schedules') {
      filtered = filtered.filter(classItem => classItem.schedules && classItem.schedules.length > 0);
    } else if (filterSchedule === 'no_schedules') {
      filtered = filtered.filter(classItem => !classItem.schedules || classItem.schedules.length === 0);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'subject':
          return a.subject.localeCompare(b.subject);
        case 'grade':
          return a.grade_level.localeCompare(b.grade_level);
        case 'room':
          return a.room_number.localeCompare(b.room_number);
        default:
          return 0;
      }
    });

    return filtered;
  }, [classes, searchTerm, filterSubject, filterGrade, filterSemester, filterSchedule, sortBy]);

  // fetchClasses is now provided by the global context

  const handleCreateClass = useCallback(async () => {
    if (isCreatingClass) return; // Prevent multiple submissions
    
    setIsCreatingClass(true);
    try {
      await createClass(newClass);
      setOpenDialog(false);
      setNewClass({
        name: '',
        subject: '',
        grade_level: '',
        room_number: '',
        section: '',
        semester: 'Fall',
        year: new Date().getFullYear(),
        capacity: 0,
        credits: 0,
        description: ''
      });
      setSnackbar({
        open: true,
        message: 'Class created successfully!',
        severity: 'success',
      });
    } catch (error) {
      console.error('Error creating class:', error);
      setSnackbar({
        open: true,
        message: 'Error creating class. Please try again.',
        severity: 'error',
      });
    } finally {
      setIsCreatingClass(false);
    }
  }, [createClass, newClass, isCreatingClass]);

  const handleAddSchedule = useCallback(async () => {
    if (!selectedClassId || isAddingSchedule) return;
    
    setIsAddingSchedule(true);
    try {
      await axios.post(`/api/classes/${selectedClassId}/schedules`, newSchedule);
      setOpenScheduleDialog(false);
      setNewSchedule({ day_of_week: '', start_time: '', end_time: '' });
      fetchClasses();
      setSnackbar({
        open: true,
        message: 'Schedule added successfully!',
        severity: 'success',
      });
    } catch (error) {
      console.error('Error adding schedule:', error);
      setSnackbar({
        open: true,
        message: 'Error adding schedule. Please try again.',
        severity: 'error',
      });
    } finally {
      setIsAddingSchedule(false);
    }
  }, [selectedClassId, newSchedule, isAddingSchedule, fetchClasses]);

  const handleDeleteClass = async (classId: number) => {
    if (!window.confirm('Are you sure you want to delete this class? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteClass(classId);
      setSnackbar({
        open: true,
        message: 'Class deleted successfully!',
        severity: 'success',
      });
    } catch (error) {
      console.error('Error deleting class:', error);
      setSnackbar({
        open: true,
        message: 'Error deleting class. Please try again.',
        severity: 'error',
      });
    }
  };

  const openScheduleDialogForClass = (classId: number) => {
    setSelectedClassId(classId);
    setOpenScheduleDialog(true);
  };

  // Navigation handlers for quick actions
  const handleViewAssignments = (classId: number) => {
    navigate('/teacher/assignments', { 
      state: { selectedClassId: classId } 
    });
  };

  const handleViewAttendance = (classId: number) => {
    navigate('/teacher/attendance', { 
      state: { selectedClassId: classId } 
    });
  };

  const getDayColor = (day: string) => {
    const colors: { [key: string]: string } = {
      Monday: 'primary',
      Tuesday: 'secondary',
      Wednesday: 'success',
      Thursday: 'warning',
      Friday: 'error',
    };
    return colors[day] || 'default';
  };

  if (loading.classes) {
    return <ClassGridSkeleton />;
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">My Classes</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
        >
          Add Class
        </Button>
      </Box>

      {/* Search and Filter Bar */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          {/* Search */}
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              placeholder="Search classes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              size="small"
            />
          </Grid>

          {/* Subject Filter */}
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Subject</InputLabel>
              <Select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                label="Subject"
              >
                <MenuItem value="">All Subjects</MenuItem>
                <MenuItem value="Mathematics">Mathematics</MenuItem>
                <MenuItem value="Physics">Physics</MenuItem>
                <MenuItem value="Chemistry">Chemistry</MenuItem>
                <MenuItem value="Biology">Biology</MenuItem>
                <MenuItem value="English">English</MenuItem>
                <MenuItem value="History">History</MenuItem>
                <MenuItem value="Geography">Geography</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Grade Filter */}
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Grade</InputLabel>
              <Select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                label="Grade"
              >
                <MenuItem value="">All Grades</MenuItem>
                <MenuItem value="9">Grade 9</MenuItem>
                <MenuItem value="10">Grade 10</MenuItem>
                <MenuItem value="11">Grade 11</MenuItem>
                <MenuItem value="12">Grade 12</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Semester Filter */}
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Semester</InputLabel>
              <Select
                value={filterSemester}
                onChange={(e) => setFilterSemester(e.target.value)}
                label="Semester"
              >
                <MenuItem value="">All Semesters</MenuItem>
                <MenuItem value="Fall">Fall</MenuItem>
                <MenuItem value="Spring">Spring</MenuItem>
                <MenuItem value="Summer">Summer</MenuItem>
                <MenuItem value="FullYear">Full Year</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Schedule Filter */}
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Schedule</InputLabel>
              <Select
                value={filterSchedule}
                onChange={(e) => setFilterSchedule(e.target.value)}
                label="Schedule"
              >
                <MenuItem value="">All Classes</MenuItem>
                <MenuItem value="with_schedules">With Schedules</MenuItem>
                <MenuItem value="no_schedules">No Schedules</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Sort and View Controls */}
          <Grid item xs={12} sm={6} md={1}>
            <Box display="flex" gap={1}>
              <FormControl size="small" sx={{ minWidth: 80 }}>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="name">Name</MenuItem>
                  <MenuItem value="subject">Subject</MenuItem>
                  <MenuItem value="grade">Grade</MenuItem>
                  <MenuItem value="room">Room</MenuItem>
                </Select>
              </FormControl>
              
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, newView) => setViewMode(newView)}
                size="small"
              >
                <ToggleButton value="grid">
                  <GridIcon />
                </ToggleButton>
                <ToggleButton value="list">
                  <ListIcon />
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Results Summary */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="body2" color="text.secondary">
          Showing {filteredClasses.length} of {classes.length} classes
        </Typography>
        {(searchTerm || filterSubject || filterGrade || filterSemester || filterSchedule) && (
          <Button
            size="small"
            onClick={() => {
              setSearchTerm('');
              setFilterSubject('');
              setFilterGrade('');
              setFilterSemester('');
              setFilterSchedule('');
            }}
          >
            Clear Filters
          </Button>
        )}
      </Box>

      {filteredClasses.length === 0 ? (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No classes found
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            {classes.length === 0 
              ? "You haven't created any classes yet. Click 'Add Class' to get started."
              : "Try adjusting your search or filter criteria."
            }
          </Typography>
          {classes.length === 0 && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenDialog(true)}
            >
              Create Your First Class
            </Button>
          )}
        </Box>
      ) : (
        <Grid container spacing={3}>
        {filteredClasses.map((classItem) => (
          <Grid item xs={12} md={6} lg={4} key={classItem.id}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <SchoolIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">{classItem.name}</Typography>
                </Box>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {classItem.subject} • Grade {classItem.grade_level}
                  {classItem.section && ` • Section ${classItem.section}`}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Room: {classItem.room_number}
                  {classItem.capacity && ` • Capacity: ${classItem.capacity}`}
                </Typography>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {classItem.semester} {classItem.year}
                  {classItem.credits && ` • ${classItem.credits} credits`}
                </Typography>

                {classItem.description && (
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {classItem.description}
                  </Typography>
                )}

                <Box display="flex" flexDirection="column" gap={0.5} mb={2}>
                  {classItem.schedules && classItem.schedules.length > 0 ? (
                    classItem.schedules.map((s, idx) => (
                      <Box key={idx} display="flex" alignItems="center" gap={1}>
                        <Chip
                          label={s.day_of_week}
                          color={getDayColor(s.day_of_week) as any}
                          size="small"
                        />
                        <Typography variant="body2">
                          {s.start_time} - {s.end_time}
                        </Typography>
                      </Box>
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">No schedules yet</Typography>
                  )}
                </Box>

                <Box display="flex" gap={1} flexWrap="wrap">
                  <Button 
                    size="small" 
                    variant="outlined" 
                    onClick={() => handleViewAssignments(classItem.id)}
                  >
                    Assignments
                  </Button>
                  <Button 
                    size="small" 
                    variant="outlined" 
                    onClick={() => handleViewAttendance(classItem.id)}
                  >
                    Attendance
                  </Button>
                  <Button 
                    size="small" 
                    variant="outlined" 
                    startIcon={<ScheduleIcon />}
                    onClick={() => openScheduleDialogForClass(classItem.id)}
                  >
                    Add Schedule
                  </Button>
                  <IconButton 
                    size="small" 
                    color="error"
                    onClick={() => handleDeleteClass(classItem.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
        </Grid>
      )}

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Class</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {/* Basic Information */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Basic Information</Typography>
            </Grid>
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                label="Class Name"
                value={newClass.name}
                onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Section"
                value={newClass.section}
                onChange={(e) => setNewClass({ ...newClass, section: e.target.value })}
                placeholder="e.g., A, Period 2"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Subject"
                value={newClass.subject}
                onChange={(e) => setNewClass({ ...newClass, subject: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Grade Level</InputLabel>
                <Select
                  value={newClass.grade_level}
                  onChange={(e) => setNewClass({ ...newClass, grade_level: e.target.value })}
                >
                  <MenuItem value="9">Grade 9</MenuItem>
                  <MenuItem value="10">Grade 10</MenuItem>
                  <MenuItem value="11">Grade 11</MenuItem>
                  <MenuItem value="12">Grade 12</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Room Number"
                value={newClass.room_number}
                onChange={(e) => setNewClass({ ...newClass, room_number: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Capacity"
                type="number"
                value={newClass.capacity}
                onChange={(e) => setNewClass({ ...newClass, capacity: parseInt(e.target.value) || 0 })}
                placeholder="Max students"
              />
            </Grid>

            {/* Academic Information */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Academic Information</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel>Semester</InputLabel>
                <Select
                  value={newClass.semester}
                  onChange={(e) => setNewClass({ ...newClass, semester: e.target.value })}
                >
                  <MenuItem value="Fall">Fall</MenuItem>
                  <MenuItem value="Spring">Spring</MenuItem>
                  <MenuItem value="Summer">Summer</MenuItem>
                  <MenuItem value="FullYear">Full Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Year"
                type="number"
                value={newClass.year}
                onChange={(e) => setNewClass({ ...newClass, year: parseInt(e.target.value) || new Date().getFullYear() })}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Credits"
                type="number"
                value={newClass.credits}
                onChange={(e) => setNewClass({ ...newClass, credits: parseInt(e.target.value) || 0 })}
                placeholder="Credit hours"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={newClass.description}
                onChange={(e) => setNewClass({ ...newClass, description: e.target.value })}
                placeholder="Brief description of the class..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} disabled={isCreatingClass}>
            Cancel
          </Button>
          <Button 
            onClick={handleCreateClass} 
            variant="contained" 
            disabled={isCreatingClass}
            startIcon={isCreatingClass ? <CircularProgress size={20} /> : null}
          >
            {isCreatingClass ? 'Creating...' : 'Create Class'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Schedule Dialog */}
      <Dialog open={openScheduleDialog} onClose={() => setOpenScheduleDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Schedule</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Day of Week</InputLabel>
                <Select
                  value={newSchedule.day_of_week}
                  onChange={(e) => setNewSchedule({ ...newSchedule, day_of_week: e.target.value })}
                >
                  <MenuItem value="Monday">Monday</MenuItem>
                  <MenuItem value="Tuesday">Tuesday</MenuItem>
                  <MenuItem value="Wednesday">Wednesday</MenuItem>
                  <MenuItem value="Thursday">Thursday</MenuItem>
                  <MenuItem value="Friday">Friday</MenuItem>
                  <MenuItem value="Saturday">Saturday</MenuItem>
                  <MenuItem value="Sunday">Sunday</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Start Time"
                type="time"
                value={newSchedule.start_time}
                onChange={(e) => setNewSchedule({ ...newSchedule, start_time: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="End Time"
                type="time"
                value={newSchedule.end_time}
                onChange={(e) => setNewSchedule({ ...newSchedule, end_time: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenScheduleDialog(false)} disabled={isAddingSchedule}>
            Cancel
          </Button>
          <Button 
            onClick={handleAddSchedule} 
            variant="contained" 
            disabled={isAddingSchedule}
            startIcon={isAddingSchedule ? <CircularProgress size={20} /> : null}
          >
            {isAddingSchedule ? 'Adding...' : 'Add Schedule'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Classes;