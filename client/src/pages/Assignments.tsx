import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Grade as GradeIcon,
} from '@mui/icons-material';
import { useData } from '../contexts/DataContext';
import { AssignmentTableSkeleton } from '../components/Skeletons';
import QuickGradeDialog from '../components/QuickGradeDialog';

interface Assignment {
  id: number;
  name: string;
  description: string;
  due_date: string;
  max_points: number;
  assignment_type: string;
  points_earned?: number;
  feedback?: string;
}

interface Class {
  id: number;
  name: string;
  subject: string;
}

const Assignments: React.FC = () => {
  const location = useLocation();
  const { state, fetchClasses, fetchAssignments, createAssignment, deleteAssignment } = useData();
  const { classes, assignments, loading } = state;
  
  // Get selected class from navigation state or default to empty
  const [selectedClass, setSelectedClass] = useState<number | ''>(
    location.state?.selectedClassId || ''
  );
  
  // Filter assignments by selected class
  const filteredAssignments = selectedClass 
    ? assignments.filter(assignment => assignment.class_id === selectedClass)
    : [];
  const [openDialog, setOpenDialog] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    name: '',
    description: '',
    due_date: '',
    max_points: 100,
    assignment_type: 'homework',
  });
  
  // Delete assignment states
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [assignmentToDelete, setAssignmentToDelete] = useState<number | null>(null);
  
  // Quick grade states
  const [quickGradeDialogOpen, setQuickGradeDialogOpen] = useState(false);
  const [assignmentToGrade, setAssignmentToGrade] = useState<Assignment | null>(null);
  
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info',
  });

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  useEffect(() => {
    if (selectedClass) {
      fetchAssignments(selectedClass);
    }
  }, [selectedClass, fetchAssignments]);

  // Debug logging
  useEffect(() => {
    console.log('Assignments state:', { assignments, loading, selectedClass });
  }, [assignments, loading, selectedClass]);

  // fetchClasses and fetchAssignments are now provided by the global context

  const handleCreateAssignment = async () => {
    if (!selectedClass) return;
    
    try {
      const assignmentData = {
        name: newAssignment.name,
        description: newAssignment.description,
        due_date: newAssignment.due_date,
        max_points: newAssignment.max_points,
        assignment_type: newAssignment.assignment_type
      };
      
      await createAssignment(selectedClass, assignmentData);
      setOpenDialog(false);
      setNewAssignment({ name: '', description: '', due_date: '', max_points: 100, assignment_type: 'homework' });
    } catch (error) {
      console.error('Error creating assignment:', error);
    }
  };

  const handleDeleteClick = (assignmentId: number) => {
    setAssignmentToDelete(assignmentId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!assignmentToDelete || !selectedClass) return;
    
    try {
      await deleteAssignment(assignmentToDelete, selectedClass);
      setDeleteDialogOpen(false);
      setAssignmentToDelete(null);
      setSnackbar({
        open: true,
        message: 'Assignment deleted successfully!',
        severity: 'success',
      });
    } catch (error) {
      console.error('Error deleting assignment:', error);
      setSnackbar({
        open: true,
        message: 'Error deleting assignment. Please try again.',
        severity: 'error',
      });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setAssignmentToDelete(null);
  };

  const handleQuickGrade = (assignment: Assignment) => {
    setAssignmentToGrade(assignment);
    setQuickGradeDialogOpen(true);
  };

  const handleGradeSubmitted = () => {
    setSnackbar({
      open: true,
      message: 'Grade recorded successfully!',
      severity: 'success',
    });
  };

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      homework: 'primary',
      quiz: 'secondary',
      test: 'error',
      project: 'warning',
      exam: 'info',
    };
    return colors[type] || 'default';
  };

  if (loading.classes || loading.assignments) {
    return <AssignmentTableSkeleton />;
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Assignments</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          disabled={!selectedClass}
        >
          Create Assignment
        </Button>
      </Box>

      <Box mb={3}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Select Class</InputLabel>
          <Select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value as number)}
          >
            {classes.map((classItem) => (
              <MenuItem key={classItem.id} value={classItem.id}>
                {classItem.name} - {classItem.subject}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {assignments.length === 0 ? (
        <Card>
          <CardContent>
            <Typography color="text.secondary" textAlign="center">
              No assignments found for this class
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Assignment</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Points</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAssignments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Typography variant="body2" color="text.secondary">
                      {selectedClass ? 'No assignments found for this class.' : 'Please select a class to view assignments.'}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredAssignments.map((assignment) => (
                  <TableRow key={assignment.id}>
                  <TableCell>
                    <Typography variant="subtitle2">{assignment.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {assignment.description}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={assignment.assignment_type}
                      color={getTypeColor(assignment.assignment_type) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {new Date(assignment.due_date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {assignment.max_points} pts
                  </TableCell>
                  <TableCell>
                    {assignment.points_earned !== undefined ? (
                      <Chip
                        label={`${assignment.points_earned}/${assignment.max_points}`}
                        color="success"
                        size="small"
                      />
                    ) : (
                      <Chip label="Not Graded" color="default" size="small" />
                    )}
                  </TableCell>
                  <TableCell>
                    <Box display="flex" gap={1}>
                      <Button 
                        size="small" 
                        variant="outlined"
                        onClick={() => handleQuickGrade(assignment)}
                        startIcon={<GradeIcon />}
                      >
                        Grade
                      </Button>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteClick(assignment.id)}
                        title="Delete Assignment"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Assignment</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Assignment Name"
                value={newAssignment.name}
                onChange={(e) => setNewAssignment({ ...newAssignment, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Due Date"
                type="date"
                value={newAssignment.due_date}
                onChange={(e) => setNewAssignment({ ...newAssignment, due_date: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Max Points"
                type="number"
                value={newAssignment.max_points}
                onChange={(e) => setNewAssignment({ ...newAssignment, max_points: parseInt(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Assignment Type</InputLabel>
                <Select
                  value={newAssignment.assignment_type}
                  onChange={(e) => setNewAssignment({ ...newAssignment, assignment_type: e.target.value })}
                >
                  <MenuItem value="homework">Homework</MenuItem>
                  <MenuItem value="quiz">Quiz</MenuItem>
                  <MenuItem value="test">Test</MenuItem>
                  <MenuItem value="project">Project</MenuItem>
                  <MenuItem value="exam">Exam</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateAssignment} variant="contained">
            Create Assignment
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Assignment</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this assignment? This action cannot be undone and will also delete all associated grades.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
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

      {/* Quick Grade Dialog */}
      {selectedClass && (
        <QuickGradeDialog
          open={quickGradeDialogOpen}
          onClose={() => setQuickGradeDialogOpen(false)}
          assignment={assignmentToGrade}
          classId={selectedClass}
          onGradeSubmitted={handleGradeSubmitted}
        />
      )}
    </Box>
  );
};

export default Assignments;