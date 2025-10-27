import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  Alert,
  CircularProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  People as PeopleIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Schedule as ScheduleIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface PendingClass {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  room_number: string;
  start_time: string;
  end_time: string;
  day_of_week: string;
  attendance_taken: boolean;
  student_count: number;
  last_attendance_date?: string;
}

interface QuickPendingAttendanceDialogProps {
  open: boolean;
  onClose: () => void;
  onAttendanceRecorded: () => void;
}

const QuickPendingAttendanceDialog: React.FC<QuickPendingAttendanceDialogProps> = ({
  open,
  onClose,
  onAttendanceRecorded,
}) => {
  const [classes, setClasses] = useState<PendingClass[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      fetchPendingClasses();
    }
  }, [open]);

  const fetchPendingClasses = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch classes that need attendance
      const response = await axios.get('/api/teacher/classes/pending-attendance');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching pending classes:', error);
      setError('Failed to load pending attendance classes');
    } finally {
      setLoading(false);
    }
  };

  const handleTakeAttendance = async (classId: number) => {
    try {
      // Navigate to attendance page for specific class
      window.location.href = `/teacher/attendance?classId=${classId}`;
    } catch (error) {
      console.error('Error opening attendance:', error);
    }
  };

  const handleTakeAllAttendance = () => {
    // Navigate to attendance page for all classes
    window.location.href = '/teacher/attendance';
  };

  const getStatusColor = (attendanceTaken: boolean, lastDate?: string) => {
    if (attendanceTaken) return 'success';
    if (lastDate) return 'warning';
    return 'error';
  };

  const getStatusText = (attendanceTaken: boolean, lastDate?: string) => {
    if (attendanceTaken) return 'Completed';
    if (lastDate) return `Last taken: ${lastDate}`;
    return 'Not taken';
  };

  const getPriorityIcon = (attendanceTaken: boolean, lastDate?: string) => {
    if (attendanceTaken) return <CheckIcon />;
    if (lastDate) return <WarningIcon />;
    return <ScheduleIcon />;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <PeopleIcon color="primary" />
          <Typography variant="h6">Pending Attendance</Typography>
          <Chip 
            label={`${classes.filter(c => !c.attendance_taken).length} pending`} 
            color="error" 
            size="small" 
          />
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {loading ? (
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : classes.length === 0 ? (
          <Box textAlign="center" py={3}>
            <CheckIcon color="success" sx={{ fontSize: 48, mb: 1 }} />
            <Typography variant="h6" color="success.main">
              All caught up!
            </Typography>
            <Typography variant="body2" color="text.secondary">
              No classes need attendance taken.
            </Typography>
          </Box>
        ) : (
          <List>
            {classes.map((classItem) => (
              <ListItem key={classItem.id} divider>
                <ListItemText
                  primary={
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {classItem.name}
                      </Typography>
                      <Chip 
                        label={classItem.subject} 
                        size="small" 
                        color="primary" 
                        variant="outlined"
                      />
                      <Chip 
                        label={classItem.grade_level} 
                        size="small" 
                        color="secondary" 
                        variant="outlined"
                      />
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        {classItem.day_of_week} • {classItem.start_time} - {classItem.end_time}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Room {classItem.room_number} • {classItem.student_count} students
                      </Typography>
                    </Box>
                  }
                />
                <ListItemSecondaryAction>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Chip
                      icon={getPriorityIcon(classItem.attendance_taken, classItem.last_attendance_date)}
                      label={getStatusText(classItem.attendance_taken, classItem.last_attendance_date)}
                      color={getStatusColor(classItem.attendance_taken, classItem.last_attendance_date)}
                      size="small"
                    />
                    <Tooltip title="Take Attendance">
                      <IconButton
                        onClick={() => handleTakeAttendance(classItem.id)}
                        color="primary"
                        disabled={classItem.attendance_taken}
                      >
                        <PeopleIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        )}
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        {classes.length > 0 && (
          <Button 
            variant="contained" 
            onClick={handleTakeAllAttendance}
            startIcon={<PeopleIcon />}
          >
            Take All Attendance
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default QuickPendingAttendanceDialog;

