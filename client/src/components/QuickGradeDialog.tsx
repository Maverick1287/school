import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
} from '@mui/material';
import { Grade as GradeIcon } from '@mui/icons-material';
import axios from 'axios';

interface Student {
  id: number;
  name: string;
  email: string;
}

interface Assignment {
  id: number;
  name: string;
  max_points: number;
  due_date: string;
}

interface QuickGradeDialogProps {
  open: boolean;
  onClose: () => void;
  assignment: Assignment | null;
  classId: number;
  onGradeSubmitted: () => void;
}

const QuickGradeDialog: React.FC<QuickGradeDialogProps> = ({
  open,
  onClose,
  assignment,
  classId,
  onGradeSubmitted,
}) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [pointsEarned, setPointsEarned] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && classId) {
      fetchStudents();
    }
  }, [open, classId]);

  useEffect(() => {
    if (assignment) {
      setPointsEarned('');
      setFeedback('');
      setSelectedStudent(null);
    }
  }, [assignment]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`/api/classes/${classId}/students`);
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
      setError('Failed to fetch students');
    }
  };

  const handleSubmit = async () => {
    if (!selectedStudent || !pointsEarned || !assignment) return;

    setLoading(true);
    setError(null);

    try {
      await axios.post(`/api/assignments/${assignment.id}/grade`, {
        studentId: selectedStudent,
        pointsEarned: parseFloat(pointsEarned),
        feedback: feedback,
      });

      onGradeSubmitted();
      onClose();
    } catch (error: any) {
      console.error('Error submitting grade:', error);
      setError(error.response?.data?.message || 'Failed to submit grade');
    } finally {
      setLoading(false);
    }
  };

  const calculatePercentage = () => {
    if (!assignment || !pointsEarned) return 0;
    return (parseFloat(pointsEarned) / assignment.max_points) * 100;
  };

  const getLetterGrade = (percentage: number) => {
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
  };

  const percentage = calculatePercentage();
  const letterGrade = getLetterGrade(percentage);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <GradeIcon />
          Quick Grade Assignment
        </Box>
      </DialogTitle>
      <DialogContent>
        {assignment && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" gutterBottom>
              {assignment.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Due: {new Date(assignment.due_date).toLocaleDateString()} | 
              Max Points: {assignment.max_points}
            </Typography>
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Select Student</InputLabel>
          <Select
            value={selectedStudent || ''}
            onChange={(e) => setSelectedStudent(e.target.value as number)}
            label="Select Student"
          >
            {students.map((student) => (
              <MenuItem key={student.id} value={student.id}>
                {student.name} ({student.email})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Points Earned"
          type="number"
          value={pointsEarned}
          onChange={(e) => setPointsEarned(e.target.value)}
          inputProps={{ 
            max: assignment?.max_points,
            min: 0,
            step: 0.1
          }}
          sx={{ mb: 2 }}
        />

        {pointsEarned && assignment && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Grade Preview:
            </Typography>
            <Box display="flex" gap={1} alignItems="center">
              <Chip
                label={`${percentage.toFixed(1)}%`}
                color={percentage >= 70 ? 'success' : percentage >= 60 ? 'warning' : 'error'}
                size="small"
              />
              <Chip
                label={letterGrade}
                color={percentage >= 70 ? 'success' : percentage >= 60 ? 'warning' : 'error'}
                size="small"
              />
            </Box>
          </Box>
        )}

        <TextField
          fullWidth
          label="Feedback (Optional)"
          multiline
          rows={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Add feedback for the student..."
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || !selectedStudent || !pointsEarned}
          startIcon={loading ? <CircularProgress size={20} /> : <GradeIcon />}
        >
          {loading ? 'Recording...' : 'Record Grade'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuickGradeDialog;
