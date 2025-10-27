import React, { useState, useEffect, useCallback } from 'react';
import {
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
  Divider,
} from '@mui/material';
import {
  School as SchoolIcon,
  Comment as CommentIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Grade {
  class_name: string;
  subject: string;
  average_grade: number;
  total_assignments: number;
}

interface Comment {
  class_name: string;
  subject: string;
  comment: string;
  first_name: string;
  last_name: string;
}

const ReportCard: React.FC = () => {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [semester, setSemester] = useState('Fall');
  const [year, setYear] = useState(2024);

  const fetchReportCard = useCallback(async () => {
    try {
      const response = await axios.get(`/api/student/report-card?semester=${semester}&year=${year}`);
      setGrades(response.data.grades);
      setComments(response.data.comments);
    } catch (error) {
      console.error('Error fetching report card:', error);
    } finally {
      setLoading(false);
    }
  }, [semester, year]);

  useEffect(() => {
    fetchReportCard();
  }, [fetchReportCard]);

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return 'success';
    if (grade >= 80) return 'info';
    if (grade >= 70) return 'warning';
    return 'error';
  };

  const getLetterGrade = (grade: number) => {
    if (grade >= 97) return 'A+';
    if (grade >= 93) return 'A';
    if (grade >= 90) return 'A-';
    if (grade >= 87) return 'B+';
    if (grade >= 83) return 'B';
    if (grade >= 80) return 'B-';
    if (grade >= 77) return 'C+';
    if (grade >= 73) return 'C';
    if (grade >= 70) return 'C-';
    if (grade >= 67) return 'D+';
    if (grade >= 63) return 'D';
    if (grade >= 60) return 'D-';
    return 'F';
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Report Card
      </Typography>

      <Box mb={3} display="flex" gap={2}>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Semester</InputLabel>
          <Select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <MenuItem value="Fall">Fall</MenuItem>
            <MenuItem value="Spring">Spring</MenuItem>
            <MenuItem value="Summer">Summer</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Year</InputLabel>
          <Select
            value={year}
            onChange={(e) => setYear(e.target.value as number)}
          >
            <MenuItem value={2023}>2023</MenuItem>
            <MenuItem value={2024}>2024</MenuItem>
            <MenuItem value={2025}>2025</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" alignItems="center" mb={2}>
            <SchoolIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="h5">Academic Report</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {semester} {year} Semester
          </Typography>
          
          {grades.length === 0 ? (
            <Typography color="text.secondary" textAlign="center">
              No grades available for this semester
            </Typography>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Subject</TableCell>
                    <TableCell>Class</TableCell>
                    <TableCell>Grade</TableCell>
                    <TableCell>Letter Grade</TableCell>
                    <TableCell>Assignments</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {grades.map((grade, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Typography variant="subtitle2">
                          {grade.subject}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {grade.class_name}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={`${grade.average_grade.toFixed(1)}%`}
                          color={getGradeColor(grade.average_grade) as any}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="h6" fontWeight="bold">
                          {getLetterGrade(grade.average_grade)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {grade.total_assignments}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Box display="flex" alignItems="center" mb={2}>
            <CommentIcon color="secondary" sx={{ mr: 1 }} />
            <Typography variant="h5">Teacher Comments</Typography>
          </Box>
          
          {comments.length === 0 ? (
            <Typography color="text.secondary" textAlign="center">
              No comments available for this semester
            </Typography>
          ) : (
            <Box>
              {comments.map((comment, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="subtitle2">
                      {comment.class_name} - {comment.subject}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {comment.first_name} {comment.last_name}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ pl: 2, borderLeft: '3px solid', borderColor: 'primary.main' }}>
                    {comment.comment}
                  </Typography>
                  {index < comments.length - 1 && <Divider sx={{ mt: 2 }} />}
                </Box>
              ))}
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default ReportCard;