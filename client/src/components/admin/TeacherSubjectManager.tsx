import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Chip, Alert, Snackbar, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, IconButton, FormControl, InputLabel, Select,
  MenuItem, Checkbox, FormGroup, FormControlLabel, OutlinedInput
} from '@mui/material';
import {
  Edit as EditIcon, Save as SaveIcon, Add as AddIcon, PersonAdd as PersonAddIcon, 
  Settings as SettingsIcon, Refresh as RefreshIcon
} from '@mui/icons-material';

interface TeacherSubject {
  id?: number;
  subject: string;
  grade_levels: number[];
  max_classes_per_day: number;
}

interface Teacher {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  department: string;
  subjects: TeacherSubject[];
}

const SUBJECTS = ['Math', 'English', 'Science', 'Social Studies', 'Computer Science', 'PE', 'Art', 'Music'];
const GRADE_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const TeacherSubjectManager: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [openAddTeacherDialog, setOpenAddTeacherDialog] = useState(false);
  const [openEditTeacherDialog, setOpenEditTeacherDialog] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [newSubjects, setNewSubjects] = useState<TeacherSubject[]>([]);
  const [newTeacher, setNewTeacher] = useState({
    first_name: '',
    last_name: '',
    email: '',
    department: '',
    password: ''
  });
  const [editingTeacherInfo, setEditingTeacherInfo] = useState({
    first_name: '',
    last_name: '',
    email: '',
    department: ''
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    if (loading) return; // Prevent multiple simultaneous requests
    
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      console.log('Fetching teachers...');
      
      const response = await fetch('/api/admin/teachers/subjects', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Teachers response:', data);
      
      if (data.success) {
        setTeachers(data.data);
        console.log('Teachers updated:', data.data.length, 'teachers');
      } else {
        console.error('API error:', data.message);
        showSnackbar(data.message || 'Error fetching teachers', 'error');
      }
    } catch (error) {
      console.error('Error fetching teachers:', error);
      showSnackbar('Error fetching teachers', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleOpenDialog = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setNewSubjects(teacher.subjects.length > 0 ? [...teacher.subjects] : []);
    setOpenDialog(true);
  };

  const handleOpenAddTeacherDialog = () => {
    setNewTeacher({
      first_name: '',
      last_name: '',
      email: '',
      department: '',
      password: ''
    });
    setOpenAddTeacherDialog(true);
  };

  const handleNewTeacherChange = (field: string, value: string) => {
    setNewTeacher(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddTeacher = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/teachers', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newTeacher)
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar('Teacher added successfully', 'success');
        setOpenAddTeacherDialog(false);
        // Refresh teachers list immediately
        await fetchTeachers();
      } else {
        showSnackbar(data.message || 'Error adding teacher', 'error');
      }
    } catch (error) {
      console.error('Error adding teacher:', error);
      showSnackbar('Error adding teacher', 'error');
    }
  };

  const handleOpenEditTeacherDialog = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setEditingTeacherInfo({
      first_name: teacher.first_name,
      last_name: teacher.last_name,
      email: teacher.email,
      department: teacher.department
    });
    setOpenEditTeacherDialog(true);
  };

  const handleEditTeacherInfoChange = (field: string, value: string) => {
    setEditingTeacherInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUpdateTeacher = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/teachers/${editingTeacher?.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editingTeacherInfo)
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar('Teacher updated successfully', 'success');
        setOpenEditTeacherDialog(false);
        // Refresh teachers list immediately
        await fetchTeachers();
      } else {
        showSnackbar(data.message || 'Error updating teacher', 'error');
      }
    } catch (error) {
      console.error('Error updating teacher:', error);
      showSnackbar('Error updating teacher', 'error');
    }
  };

  const handleAddSubject = () => {
    setNewSubjects([
      ...newSubjects,
      {
        subject: '',
        grade_levels: [],
        max_classes_per_day: 6
      }
    ]);
  };

  const handleRemoveSubject = (index: number) => {
    setNewSubjects(newSubjects.filter((_, i) => i !== index));
  };

  const handleSubjectChange = (index: number, field: keyof TeacherSubject, value: any) => {
    const updated = [...newSubjects];
    updated[index] = { ...updated[index], [field]: value };
    setNewSubjects(updated);
  };

  const handleGradeLevelToggle = (index: number, grade: number) => {
    const updated = [...newSubjects];
    const grades = updated[index].grade_levels;
    if (grades.includes(grade)) {
      updated[index].grade_levels = grades.filter(g => g !== grade);
    } else {
      updated[index].grade_levels = [...grades, grade].sort();
    }
    setNewSubjects(updated);
  };

  const handleSave = async () => {
    if (!editingTeacher) return;

    // Validate
    for (const subject of newSubjects) {
      if (!subject.subject) {
        showSnackbar('Please select a subject for all entries', 'error');
        return;
      }
      if (subject.grade_levels.length === 0) {
        showSnackbar('Please select at least one grade level for each subject', 'error');
        return;
      }
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/teachers/${editingTeacher.id}/subjects`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ subjects: newSubjects })
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar(data.message, 'success');
        setOpenDialog(false);
        // Refresh teachers list immediately
        await fetchTeachers();
      } else {
        showSnackbar(data.message || 'Error saving teacher subjects', 'error');
      }
    } catch (error) {
      console.error('Error saving teacher subjects:', error);
      showSnackbar('Error saving teacher subjects', 'error');
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight="bold">
          Teacher Subject Assignments
        </Typography>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={fetchTeachers}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<PersonAddIcon />}
            onClick={handleOpenAddTeacherDialog}
          >
            Add Teacher
          </Button>
        </Box>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" p={3}>
          <Typography>Loading teachers...</Typography>
        </Box>
      ) : teachers.length === 0 ? (
        <Alert severity="info">
          No teachers found. Add teachers to the system first.
        </Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Teacher</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Assigned Subjects</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {teachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {teacher.first_name} {teacher.last_name}
                    </Typography>
                  </TableCell>
                  <TableCell>{teacher.email}</TableCell>
                  <TableCell>{teacher.department}</TableCell>
                  <TableCell>
                    <Box display="flex" gap={0.5} flexWrap="wrap">
                      {teacher.subjects.length === 0 ? (
                        <Typography variant="body2" color="text.secondary">
                          No subjects assigned
                        </Typography>
                      ) : (
                        teacher.subjects.map((subject, idx) => (
                          <Chip
                            key={idx}
                            label={`${subject.subject} (Grades ${subject.grade_levels.join(', ')})`}
                            size="small"
                            color="primary"
                          />
                        ))
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" gap={1}>
                      <IconButton
                        size="small"
                        onClick={() => handleOpenDialog(teacher)}
                        color="primary"
                        title="Edit Subjects"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleOpenEditTeacherDialog(teacher)}
                        color="secondary"
                        title="Edit Teacher Info"
                      >
                        <SettingsIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          Assign Subjects to {editingTeacher?.first_name} {editingTeacher?.last_name}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="body2" color="text.secondary">
                Define which subjects and grade levels this teacher can teach
              </Typography>
              <Button size="small" onClick={handleAddSubject}>
                Add Subject
              </Button>
            </Box>

            {newSubjects.length === 0 ? (
              <Alert severity="info">
                No subjects assigned. Click "Add Subject" to start.
              </Alert>
            ) : (
              <Box display="flex" flexDirection="column" gap={2}>
                {newSubjects.map((subject, index) => (
                  <Paper key={index} variant="outlined" sx={{ p: 2 }}>
                    <Box display="flex" flexDirection="column" gap={2}>
                      <Box display="flex" gap={2} alignItems="center">
                        <FormControl fullWidth>
                          <InputLabel>Subject</InputLabel>
                          <Select
                            value={subject.subject}
                            onChange={(e) => handleSubjectChange(index, 'subject', e.target.value)}
                            label="Subject"
                          >
                            {SUBJECTS.map((subj) => (
                              <MenuItem key={subj} value={subj}>
                                {subj}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        <TextField
                          label="Max Classes/Day"
                          type="number"
                          value={subject.max_classes_per_day}
                          onChange={(e) => handleSubjectChange(index, 'max_classes_per_day', parseInt(e.target.value))}
                          sx={{ width: 150 }}
                          InputProps={{ inputProps: { min: 1, max: 8 } }}
                        />

                        <IconButton
                          onClick={() => handleRemoveSubject(index)}
                          color="error"
                        >
                          <EditIcon />
                        </IconButton>
                      </Box>

                      <Box>
                        <Typography variant="body2" gutterBottom>
                          Grade Levels:
                        </Typography>
                        <FormGroup row>
                          {GRADE_LEVELS.map((grade) => (
                            <FormControlLabel
                              key={grade}
                              control={
                                <Checkbox
                                  checked={subject.grade_levels.includes(grade)}
                                  onChange={() => handleGradeLevelToggle(index, grade)}
                                />
                              }
                              label={`Grade ${grade}`}
                            />
                          ))}
                        </FormGroup>
                      </Box>
                    </Box>
                  </Paper>
                ))}
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" startIcon={<SaveIcon />}>
            Save Assignments
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Teacher Dialog */}
      <Dialog open={openAddTeacherDialog} onClose={() => setOpenAddTeacherDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Add New Teacher
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                label="First Name"
                value={newTeacher.first_name}
                onChange={(e) => handleNewTeacherChange('first_name', e.target.value)}
                fullWidth
                required
              />
              <TextField
                label="Last Name"
                value={newTeacher.last_name}
                onChange={(e) => handleNewTeacherChange('last_name', e.target.value)}
                fullWidth
                required
              />
              <TextField
                label="Email"
                type="email"
                value={newTeacher.email}
                onChange={(e) => handleNewTeacherChange('email', e.target.value)}
                fullWidth
                required
              />
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={newTeacher.department}
                  onChange={(e) => handleNewTeacherChange('department', e.target.value)}
                  label="Department"
                >
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="Social Studies">Social Studies</MenuItem>
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="PE">Physical Education</MenuItem>
                  <MenuItem value="Art">Art</MenuItem>
                  <MenuItem value="Music">Music</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="Password"
                type="password"
                value={newTeacher.password}
                onChange={(e) => handleNewTeacherChange('password', e.target.value)}
                fullWidth
                required
                helperText="Temporary password for the teacher to login"
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddTeacherDialog(false)}>Cancel</Button>
          <Button onClick={handleAddTeacher} variant="contained" startIcon={<AddIcon />}>
            Add Teacher
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Teacher Dialog */}
      <Dialog open={openEditTeacherDialog} onClose={() => setOpenEditTeacherDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Edit Teacher Information
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                label="First Name"
                value={editingTeacherInfo.first_name}
                onChange={(e) => handleEditTeacherInfoChange('first_name', e.target.value)}
                fullWidth
                required
              />
              <TextField
                label="Last Name"
                value={editingTeacherInfo.last_name}
                onChange={(e) => handleEditTeacherInfoChange('last_name', e.target.value)}
                fullWidth
                required
              />
              <TextField
                label="Email"
                type="email"
                value={editingTeacherInfo.email}
                onChange={(e) => handleEditTeacherInfoChange('email', e.target.value)}
                fullWidth
                required
              />
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={editingTeacherInfo.department}
                  onChange={(e) => handleEditTeacherInfoChange('department', e.target.value)}
                  label="Department"
                >
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="Social Studies">Social Studies</MenuItem>
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="PE">Physical Education</MenuItem>
                  <MenuItem value="Art">Art</MenuItem>
                  <MenuItem value="Music">Music</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditTeacherDialog(false)}>Cancel</Button>
          <Button onClick={handleUpdateTeacher} variant="contained" startIcon={<SaveIcon />}>
            Update Teacher
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default TeacherSubjectManager;

