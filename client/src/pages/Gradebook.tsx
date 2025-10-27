import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  IconButton,
  Alert,
  Snackbar,
  CircularProgress,
  LinearProgress,
} from '@mui/material';
import {
  Grade as GradeIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Assessment as AssessmentIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Grade {
  id: number;
  student_id: number;
  assignment_id: number;
  points_earned: number;
  max_points: number;
  percentage: number;
  letter_grade: string;
  feedback: string;
  graded_at: string;
  status: string;
}

interface Student {
  id: number;
  name: string;
  email: string;
  grades: Grade[];
  statistics: {
    totalPoints: number;
    maxPoints: number;
    average: number;
    letterGrade: string;
  };
}

interface Assignment {
  id: number;
  name: string;
  due_date: string;
  max_points: number;
  assignment_type: string;
  statistics: {
    totalGraded: number;
    average: number;
    grades: Grade[];
  };
}

interface GradebookData {
  class: {
    id: number;
    name: string;
    subject: string;
    grade_level: string;
  };
  students: Student[];
  assignments: Assignment[];
}

const Gradebook: React.FC = () => {
  const [gradebookData, setGradebookData] = useState<GradebookData | null>(null);
  const [selectedClass, setSelectedClass] = useState<number | ''>('');
  const [classes, setClasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Grade dialog states
  const [gradeDialogOpen, setGradeDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [gradeForm, setGradeForm] = useState({
    pointsEarned: '',
    feedback: ''
  });
  const [submittingGrade, setSubmittingGrade] = useState(false);
  
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info',
  });

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchGradebook();
    }
  }, [selectedClass]);

  const fetchClasses = async () => {
    try {
      const response = await axios.get('/api/teacher/classes');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
      setError('Failed to fetch classes');
    }
  };

  const fetchGradebook = async () => {
    if (!selectedClass) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`/api/classes/${selectedClass}/gradebook`);
      setGradebookData(response.data);
    } catch (error) {
      console.error('Error fetching gradebook:', error);
      setError('Failed to fetch gradebook data');
    } finally {
      setLoading(false);
    }
  };

  const handleGradeStudent = (student: Student, assignment: Assignment) => {
    setSelectedStudent(student);
    setSelectedAssignment(assignment);
    
    // Check if grade already exists
    const existingGrade = student.grades.find(g => g.assignment_id === assignment.id);
    if (existingGrade) {
      setGradeForm({
        pointsEarned: existingGrade.points_earned.toString(),
        feedback: existingGrade.feedback
      });
    } else {
      setGradeForm({
        pointsEarned: '',
        feedback: ''
      });
    }
    
    setGradeDialogOpen(true);
  };

  const handleSubmitGrade = async () => {
    if (!selectedStudent || !selectedAssignment) return;
    
    setSubmittingGrade(true);
    try {
      await axios.post(`/api/assignments/${selectedAssignment.id}/grade`, {
        studentId: selectedStudent.id,
        pointsEarned: parseFloat(gradeForm.pointsEarned),
        feedback: gradeForm.feedback
      });
      
      setSnackbar({
        open: true,
        message: 'Grade recorded successfully!',
        severity: 'success',
      });
      
      setGradeDialogOpen(false);
      fetchGradebook(); // Refresh gradebook
    } catch (error) {
      console.error('Error submitting grade:', error);
      setSnackbar({
        open: true,
        message: 'Error recording grade. Please try again.',
        severity: 'error',
      });
    } finally {
      setSubmittingGrade(false);
    }
  };

  const getGradeColor = (letterGrade: string) => {
    switch (letterGrade) {
      case 'A': return 'success';
      case 'B': return 'primary';
      case 'C': return 'warning';
      case 'D': return 'error';
      case 'F': return 'error';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Gradebook</Typography>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Select Class</InputLabel>
          <Select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value as number)}
            label="Select Class"
          >
            {classes.map((cls) => (
              <MenuItem key={cls.id} value={cls.id}>
                {cls.name} - {cls.subject}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {gradebookData && selectedClass ? (
        <Box>
          {/* Class Information */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                {gradebookData.class.name} - {gradebookData.class.subject}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Grade Level: {gradebookData.class.grade_level}
              </Typography>
            </CardContent>
          </Card>

          {/* Gradebook Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student</TableCell>
                  {gradebookData.assignments.map((assignment) => (
                    <TableCell key={assignment.id} align="center">
                      <Box>
                        <Typography variant="subtitle2">{assignment.name}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {assignment.max_points} pts
                        </Typography>
                      </Box>
                    </TableCell>
                  ))}
                  <TableCell align="center">Average</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {gradebookData.students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2">{student.name}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {student.email}
                        </Typography>
                      </Box>
                    </TableCell>
                    {gradebookData.assignments.map((assignment) => {
                      const grade = student.grades.find(g => g.assignment_id === assignment.id);
                      return (
                        <TableCell key={assignment.id} align="center">
                          {grade ? (
                            <Box>
                              <Chip
                                label={`${grade.points_earned}/${grade.max_points}`}
                                color={getGradeColor(grade.letter_grade) as any}
                                size="small"
                              />
                              <Typography variant="caption" display="block">
                                {grade.letter_grade} ({grade.percentage.toFixed(1)}%)
                              </Typography>
                            </Box>
                          ) : (
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleGradeStudent(student, assignment)}
                            >
                              Grade
                            </Button>
                          )}
                        </TableCell>
                      );
                    })}
                    <TableCell align="center">
                      <Chip
                        label={`${student.statistics.average.toFixed(1)}%`}
                        color={getGradeColor(student.statistics.letterGrade) as any}
                        icon={<AssessmentIcon />}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <IconButton size="small" title="View Student Details">
                        <ViewIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      ) : (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="text.secondary">
            Please select a class to view the gradebook
          </Typography>
        </Box>
      )}

      {/* Grade Dialog */}
      <Dialog open={gradeDialogOpen} onClose={() => setGradeDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Grade Assignment: {selectedAssignment?.name}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Student: {selectedStudent?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Max Points: {selectedAssignment?.max_points}
            </Typography>
            
            <TextField
              fullWidth
              label="Points Earned"
              type="number"
              value={gradeForm.pointsEarned}
              onChange={(e) => setGradeForm({ ...gradeForm, pointsEarned: e.target.value })}
              inputProps={{ max: selectedAssignment?.max_points }}
              sx={{ mt: 2 }}
            />
            
            <TextField
              fullWidth
              label="Feedback"
              multiline
              rows={3}
              value={gradeForm.feedback}
              onChange={(e) => setGradeForm({ ...gradeForm, feedback: e.target.value })}
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setGradeDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmitGrade}
            variant="contained"
            disabled={submittingGrade || !gradeForm.pointsEarned}
            startIcon={submittingGrade ? <CircularProgress size={20} /> : <GradeIcon />}
          >
            {submittingGrade ? 'Recording...' : 'Record Grade'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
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

export default Gradebook;


