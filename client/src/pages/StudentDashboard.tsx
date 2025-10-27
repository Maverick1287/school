import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  List,
  ListItem,
  ListItemText,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Schedule as ScheduleIcon,
  Grade as GradeIcon,
  Assignment as AssignmentIcon,
  TrendingUp as TrendingUpIcon,
  School as SchoolIcon,
  Notifications as NotificationsIcon,
  Help as HelpIcon,
  Star as StarIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import axios from 'axios';
import SmartQuickActions from '../components/SmartQuickActions';
import AssignmentNotifications from '../components/AssignmentNotifications';
import { useAuth } from '../contexts/AuthContext';

interface ScheduleItem {
  id: number;
  name: string;
  subject: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  first_name: string;
  last_name: string;
}

interface Grade {
  id: number;
  assignment_name: string;
  points_earned: number;
  max_points: number;
  assignment_type: string;
  class_name: string;
  subject: string;
  graded_date: string;
}

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [recentGrades, setRecentGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [scheduleResponse, gradesResponse] = await Promise.all([
        axios.get('/api/student/schedule'),
        axios.get('/api/student/grades'),
      ]);
      setSchedule(scheduleResponse.data);
      setRecentGrades(gradesResponse.data.slice(0, 5)); // Show only recent 5 grades
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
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

  const getGradeColor = (earned: number, max: number) => {
    const percentage = (earned / max) * 100;
    if (percentage >= 90) return 'success';
    if (percentage >= 80) return 'info';
    if (percentage >= 70) return 'warning';
    return 'error';
  };

  const handleQuickAction = (actionId: string, actionData?: any) => {
    switch (actionId) {
        case 'upcoming-assignments':
        case 'urgent-assignments':
        case 'view-assignments':
          setSnackbar({
            open: true,
            message: 'Opening upcoming assignments...',
            severity: 'info',
          });
          window.location.href = '/student/assignments';
          break;
      
      case 'study-plan':
        setSnackbar({
          open: true,
          message: 'Creating study plan...',
          severity: 'info',
        });
        // TODO: Implement study plan creation
        break;
      
      case 'ask-help':
        setSnackbar({
          open: true,
          message: 'Opening help request...',
          severity: 'info',
        });
        // TODO: Implement help request system
        break;
      
      case 'set-goals':
        setSnackbar({
          open: true,
          message: 'Opening goal setting...',
          severity: 'info',
        });
        // TODO: Implement goal setting
        break;
      
      case 'view-feedback':
        setSnackbar({
          open: true,
          message: 'Opening grade feedback...',
          severity: 'info',
        });
        window.location.href = '/student/grades';
        break;
      
      case 'schedule-study':
        setSnackbar({
          open: true,
          message: 'Opening study scheduler...',
          severity: 'info',
        });
        // TODO: Implement study scheduling
        break;
      
      case 'contact-teacher':
        setSnackbar({
          open: true,
          message: 'Opening teacher contact...',
          severity: 'info',
        });
        // TODO: Implement teacher contact
        break;
      
      case 'view-progress':
        setSnackbar({
          open: true,
          message: 'Opening progress tracker...',
          severity: 'info',
        });
        window.location.href = '/student/report-card';
        break;
      
      default:
        setSnackbar({
          open: true,
          message: 'Action executed successfully!',
          severity: 'success',
        });
    }
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">
          Student Dashboard
        </Typography>
        <AssignmentNotifications />
      </Box>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <ScheduleIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">My Schedule</Typography>
              </Box>
              {schedule.length === 0 ? (
                <Typography color="text.secondary">No classes scheduled</Typography>
              ) : (
                <List>
                  {schedule.slice(0, 5).map((item) => (
                    <ListItem key={item.id} divider>
                      <ListItemText
                        primary={`${item.name} - ${item.subject}`}
                        secondary={`${item.first_name} ${item.last_name}`}
                      />
                      <Box display="flex" alignItems="center" gap={1}>
                        <Chip
                          label={item.day_of_week}
                          color={getDayColor(item.day_of_week) as any}
                          size="small"
                        />
                        <Typography variant="body2">
                          {item.start_time} - {item.end_time}
                        </Typography>
                      </Box>
                    </ListItem>
                  ))}
                </List>
              )}
              <Button variant="outlined" size="small" href="/student/schedule" sx={{ mt: 1 }}>
                View Full Schedule
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <GradeIcon color="secondary" sx={{ mr: 1 }} />
                <Typography variant="h6">Recent Grades</Typography>
              </Box>
              {recentGrades.length === 0 ? (
                <Typography color="text.secondary">No grades yet</Typography>
              ) : (
                <TableContainer component={Paper} elevation={0}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Assignment</TableCell>
                        <TableCell align="right">Grade</TableCell>
                        <TableCell align="right">%</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentGrades.map((grade) => (
                        <TableRow key={grade.id}>
                          <TableCell>
                            <Typography variant="body2">
                              {grade.assignment_name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {grade.class_name}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Chip
                              label={`${grade.points_earned}/${grade.max_points}`}
                              color={getGradeColor(grade.points_earned, grade.max_points) as any}
                              size="small"
                            />
                          </TableCell>
                          <TableCell align="right">
                            {((grade.points_earned / grade.max_points) * 100).toFixed(1)}%
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
              <Button variant="outlined" size="small" href="/student/grades" sx={{ mt: 1 }}>
                View All Grades
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <SmartQuickActions
            userId={user?.id || 0}
            role="student"
            onActionClick={handleQuickAction}
          />
        </Grid>
      </Grid>

      {/* Snackbar for action feedback */}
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

export default StudentDashboard;