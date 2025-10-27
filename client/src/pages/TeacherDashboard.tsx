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
  Alert,
  Snackbar,
} from '@mui/material';
import {
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import axios from 'axios';
import SmartQuickActions from '../components/SmartQuickActions';
import QuickAttendanceDialog from '../components/QuickAttendanceDialog';
import QuickPendingAttendanceDialog from '../components/QuickPendingAttendanceDialog';
import QuickPlanTomorrowDialog from '../components/QuickPlanTomorrowDialog';
import QuickCreateAssignmentDialog from '../components/QuickCreateAssignmentDialog';
import QuickMessageParentsDialog from '../components/QuickMessageParentsDialog';
import QuickClassAnnouncementDialog from '../components/QuickClassAnnouncementDialog';
import { useAuth } from '../contexts/AuthContext';

interface Class {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  room_number: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
}

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info',
  });
  const [quickAttendanceOpen, setQuickAttendanceOpen] = useState(false);
  const [quickPendingAttendanceOpen, setQuickPendingAttendanceOpen] = useState(false);
  const [quickPlanTomorrowOpen, setQuickPlanTomorrowOpen] = useState(false);
  const [quickCreateAssignmentOpen, setQuickCreateAssignmentOpen] = useState(false);
  const [quickMessageParentsOpen, setQuickMessageParentsOpen] = useState(false);
  const [quickClassAnnouncementOpen, setQuickClassAnnouncementOpen] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await axios.get('/api/teacher/classes');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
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

  const handleQuickAction = (actionId: string, actionData?: any) => {
    switch (actionId) {
      case 'prepare-class':
        setSnackbar({
          open: true,
          message: `Preparing for ${actionData?.className || 'class'}...`,
          severity: 'info',
        });
        // Navigate to class preparation page
        window.location.href = `/teacher/classes/${actionData?.classId}`;
        break;
      
      case 'take-attendance':
        setQuickAttendanceOpen(true);
        break;
      
      case 'grade-assignments':
        setSnackbar({
          open: true,
          message: 'Opening gradebook...',
          severity: 'info',
        });
        window.location.href = '/teacher/gradebook';
        break;
      
      case 'urgent-grading':
        setSnackbar({
          open: true,
          message: 'Opening urgent assignments...',
          severity: 'warning',
        });
        window.location.href = '/teacher/assignments';
        break;
      
      case 'pending-attendance':
        setQuickPendingAttendanceOpen(true);
        break;
      
      case 'plan-tomorrow':
        setQuickPlanTomorrowOpen(true);
        break;
      
      case 'create-assignment':
        setQuickCreateAssignmentOpen(true);
        break;
      
      case 'message-parents':
        setQuickMessageParentsOpen(true);
        break;
      
      case 'class-announcement':
        setQuickClassAnnouncementOpen(true);
        break;
      
      default:
        setSnackbar({
          open: true,
          message: 'Action executed successfully!',
          severity: 'success',
        });
    }
  };

  const handleAttendanceRecorded = () => {
    setSnackbar({
      open: true,
      message: 'Attendance recorded successfully!',
      severity: 'success',
    });
  };

  const handlePendingAttendanceRecorded = () => {
    setSnackbar({
      open: true,
      message: 'Pending attendance processed!',
      severity: 'success',
    });
  };

  const handlePlanningComplete = () => {
    setSnackbar({
      open: true,
      message: 'Lesson planning completed!',
      severity: 'success',
    });
  };

  const handleAssignmentCreated = () => {
    setSnackbar({
      open: true,
      message: 'Assignment created successfully!',
      severity: 'success',
    });
  };

  const handleMessageSent = () => {
    setSnackbar({
      open: true,
      message: 'Message sent to parents!',
      severity: 'success',
    });
  };

  const handleAnnouncementSent = () => {
    setSnackbar({
      open: true,
      message: 'Announcement sent to students!',
      severity: 'success',
    });
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Teacher Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <SchoolIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">My Classes</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {classes.length} classes assigned
              </Typography>
              <Button variant="outlined" size="small" href="/teacher/classes">
                View All Classes
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <SmartQuickActions
            userId={user?.id || 0}
            role="teacher"
            onActionClick={handleQuickAction}
          />
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <ScheduleIcon color="info" sx={{ mr: 1 }} />
                <Typography variant="h6">Today's Schedule</Typography>
              </Box>
              {classes.length === 0 ? (
                <Typography color="text.secondary">No classes scheduled</Typography>
              ) : (
                <List>
                  {classes.map((classItem) => (
                    <ListItem key={classItem.id} divider>
                      <ListItemText
                        primary={`${classItem.name} - ${classItem.subject}`}
                        secondary={`${classItem.grade_level} • ${classItem.room_number}`}
                      />
                      <Box display="flex" alignItems="center" gap={1}>
                        <Chip
                          label={classItem.day_of_week}
                          color={getDayColor(classItem.day_of_week) as any}
                          size="small"
                        />
                        <Typography variant="body2">
                          {classItem.start_time} - {classItem.end_time}
                        </Typography>
                      </Box>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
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

      {/* Quick Attendance Dialog */}
      <QuickAttendanceDialog
        open={quickAttendanceOpen}
        onClose={() => setQuickAttendanceOpen(false)}
        onAttendanceRecorded={handleAttendanceRecorded}
      />

      {/* Quick Pending Attendance Dialog */}
      <QuickPendingAttendanceDialog
        open={quickPendingAttendanceOpen}
        onClose={() => setQuickPendingAttendanceOpen(false)}
        onAttendanceRecorded={handlePendingAttendanceRecorded}
      />

      {/* Quick Plan Tomorrow Dialog */}
      <QuickPlanTomorrowDialog
        open={quickPlanTomorrowOpen}
        onClose={() => setQuickPlanTomorrowOpen(false)}
        onPlanningComplete={handlePlanningComplete}
      />

      {/* Quick Create Assignment Dialog */}
      <QuickCreateAssignmentDialog
        open={quickCreateAssignmentOpen}
        onClose={() => setQuickCreateAssignmentOpen(false)}
        onAssignmentCreated={handleAssignmentCreated}
      />

      {/* Quick Message Parents Dialog */}
      <QuickMessageParentsDialog
        open={quickMessageParentsOpen}
        onClose={() => setQuickMessageParentsOpen(false)}
        onMessageSent={handleMessageSent}
      />

      {/* Quick Class Announcement Dialog */}
      <QuickClassAnnouncementDialog
        open={quickClassAnnouncementOpen}
        onClose={() => setQuickClassAnnouncementOpen(false)}
        onAnnouncementSent={handleAnnouncementSent}
      />
    </Box>
  );
};

export default TeacherDashboard;