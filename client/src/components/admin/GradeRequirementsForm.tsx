import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Card, CardContent, TextField, FormControl,
  InputLabel, Select, MenuItem, Alert, Snackbar, IconButton, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow
} from '@mui/material';
import {
  Add as AddIcon, Delete as DeleteIcon, Save as SaveIcon
} from '@mui/icons-material';

interface Requirement {
  subject: string;
  lessons_per_week: number;
}

interface GradeRequirement {
  grade_level: number;
  requirements: Requirement[];
}

const SUBJECTS = ['Math', 'English', 'Science', 'Social Studies', 'Computer Science', 'PE', 'Art', 'Music'];
const GRADE_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const ACADEMIC_YEAR = '2025-2026';

const GradeRequirementsForm: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState<number>(1);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRequirements(selectedGrade);
  }, [selectedGrade]);

  const loadRequirements = async (grade: number) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/grade-requirements?grade_level=${grade}&academic_year=${ACADEMIC_YEAR}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (data.success) {
        const reqs = data.data.map((req: any) => ({
          subject: req.subject,
          lessons_per_week: req.lessons_per_week
        }));
        
        if (reqs.length === 0) {
          // Set default requirements
          setRequirements([
            { subject: 'Math', lessons_per_week: 5 },
            { subject: 'English', lessons_per_week: 5 },
            { subject: 'Science', lessons_per_week: 4 },
            { subject: 'Social Studies', lessons_per_week: 4 },
            { subject: 'PE', lessons_per_week: 3 }
          ]);
        } else {
          setRequirements(reqs);
        }
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading requirements:', error);
      showSnackbar('Error loading requirements', 'error');
      setLoading(false);
    }
  };

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleAddRequirement = () => {
    setRequirements([
      ...requirements,
      { subject: '', lessons_per_week: 5 }
    ]);
  };

  const handleRemoveRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleRequirementChange = (index: number, field: keyof Requirement, value: any) => {
    const updated = [...requirements];
    updated[index] = { ...updated[index], [field]: value };
    setRequirements(updated);
  };

  const calculateTotalLessons = () => {
    return requirements.reduce((sum, req) => sum + req.lessons_per_week, 0);
  };

  const handleSave = async () => {
    // Validate
    for (const req of requirements) {
      if (!req.subject) {
        showSnackbar('Please select a subject for all requirements', 'error');
        return;
      }
      if (req.lessons_per_week < 1) {
        showSnackbar('Lessons per week must be at least 1', 'error');
        return;
      }
    }

    // Check for duplicates
    const subjects = requirements.map(r => r.subject);
    const hasDuplicates = subjects.some((subject, index) => subjects.indexOf(subject) !== index);
    if (hasDuplicates) {
      showSnackbar('Duplicate subjects found. Each subject should appear only once.', 'error');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/grade-requirements', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          grade_level: selectedGrade,
          requirements,
          academic_year: ACADEMIC_YEAR
        })
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar(data.message, 'success');
      } else {
        showSnackbar(data.message || 'Error saving requirements', 'error');
      }
    } catch (error) {
      console.error('Error saving requirements:', error);
      showSnackbar('Error saving requirements', 'error');
    }
  };

  const totalLessons = calculateTotalLessons();

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight="bold">
          Grade Requirements
        </Typography>
        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          disabled={loading}
        >
          Save Requirements
        </Button>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Grade Level</InputLabel>
            <Select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value as number)}
              label="Select Grade Level"
            >
              {GRADE_LEVELS.map((grade) => (
                <MenuItem key={grade} value={grade}>
                  Grade {grade}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Alert severity="info" sx={{ mb: 2 }}>
            Define how many lessons per week are required for each subject in Grade {selectedGrade}.
            These requirements will be used when generating the schedule.
          </Alert>

          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="body1" fontWeight="bold">
              Total Weekly Classes: {totalLessons}
            </Typography>
            <Button
              size="small"
              startIcon={<AddIcon />}
              onClick={handleAddRequirement}
            >
              Add Subject
            </Button>
          </Box>

          {requirements.length === 0 ? (
            <Alert severity="warning">
              No requirements defined. Click "Add Subject" to start.
            </Alert>
          ) : (
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Subject</TableCell>
                    <TableCell>Lessons Per Week</TableCell>
                    <TableCell width={80}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {requirements.map((req, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <FormControl fullWidth size="small">
                          <Select
                            value={req.subject}
                            onChange={(e) => handleRequirementChange(index, 'subject', e.target.value)}
                          >
                            <MenuItem value="">
                              <em>Select Subject</em>
                            </MenuItem>
                            {SUBJECTS.map((subject) => (
                              <MenuItem key={subject} value={subject}>
                                {subject}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="number"
                          value={req.lessons_per_week}
                          onChange={(e) => handleRequirementChange(index, 'lessons_per_week', parseInt(e.target.value) || 0)}
                          InputProps={{
                            inputProps: { min: 1, max: 25 }
                          }}
                          fullWidth
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => handleRemoveRequirement(index)}
                          color="error"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {totalLessons > 40 && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              Warning: Total lessons ({totalLessons}) exceeds typical weekly capacity (40 periods).
              Consider reducing requirements or extending the school day.
            </Alert>
          )}
        </CardContent>
      </Card>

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

export default GradeRequirementsForm;

