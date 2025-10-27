import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Grade as GradeIcon,
  Assignment as AssignmentIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Grade {
  id: number;
  assignment_name: string;
  points_earned: number;
  max_points: number;
  assignment_type: string;
  class_name: string;
  subject: string;
  graded_date: string;
  feedback?: string;
}

const Grades: React.FC = () => {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState<string>('all');

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    try {
      const response = await axios.get('/api/student/grades');
      setGrades(response.data);
    } catch (error) {
      console.error('Error fetching grades:', error);
    } finally {
      setLoading(false);
    }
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

  const getGradeColor = (earned: number, max: number) => {
    const percentage = (earned / max) * 100;
    if (percentage >= 90) return 'success';
    if (percentage >= 80) return 'info';
    if (percentage >= 70) return 'warning';
    return 'error';
  };

  const filteredGrades = selectedClass === 'all' 
    ? grades 
    : grades.filter(grade => grade.class_name === selectedClass);

  const uniqueClasses = [...new Set(grades.map(grade => grade.class_name))];

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        My Grades
      </Typography>

      <Box mb={3}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Filter by Class</InputLabel>
          <Select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <MenuItem value="all">All Classes</MenuItem>
            {uniqueClasses.map((className) => (
              <MenuItem key={className} value={className}>
                {className}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Card>
        <CardContent>
          <Box display="flex" alignItems="center" mb={2}>
            <GradeIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="h6">Grade History</Typography>
          </Box>

          {filteredGrades.length === 0 ? (
            <Typography color="text.secondary" textAlign="center">
              No grades found
            </Typography>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Assignment</TableCell>
                    <TableCell>Class</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Grade</TableCell>
                    <TableCell>Percentage</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Feedback</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredGrades.map((grade) => (
                    <TableRow key={grade.id}>
                      <TableCell>
                        <Typography variant="subtitle2">
                          {grade.assignment_name}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {grade.class_name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {grade.subject}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={grade.assignment_type}
                          color={getTypeColor(grade.assignment_type) as any}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={`${grade.points_earned}/${grade.max_points}`}
                          color={getGradeColor(grade.points_earned, grade.max_points) as any}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="bold">
                          {((grade.points_earned / grade.max_points) * 100).toFixed(1)}%
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {new Date(grade.graded_date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {grade.feedback || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <AssignmentIcon color="secondary" sx={{ mr: 1 }} />
                <Typography variant="h6">Grade Summary</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Total Assignments: {filteredGrades.length}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Average Grade: {filteredGrades.length > 0 
                  ? (filteredGrades.reduce((sum, grade) => sum + (grade.points_earned / grade.max_points) * 100, 0) / filteredGrades.length).toFixed(1) + '%'
                  : 'N/A'
                }
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Grades;