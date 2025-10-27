import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Paper,
} from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';

interface UpcomingAssignment {
  id: number;
  name: string;
  description: string;
  class_name: string;
  subject: string;
  teacher_name: string;
  due_date: string;
  max_points: number;
  assignment_type: string;
  days_until_due: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  estimated_time: number;
  status: 'not_started' | 'in_progress' | 'submitted' | 'graded';
  progress_percentage: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface AssignmentCalendarProps {
  assignments: UpcomingAssignment[];
  onAssignmentClick: (assignment: UpcomingAssignment) => void;
}

const AssignmentCalendar: React.FC<AssignmentCalendarProps> = ({
  assignments,
  onAssignmentClick,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedAssignments, setSelectedAssignments] = useState<UpcomingAssignment[]>([]);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const calendarData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      const dayAssignments = assignments.filter(assignment => {
        const assignmentDate = new Date(assignment.due_date);
        return assignmentDate.toDateString() === current.toDateString();
      });
      
      days.push({
        date: new Date(current),
        assignments: dayAssignments,
        isCurrentMonth: current.getMonth() === month,
        isToday: current.toDateString() === new Date().toDateString(),
      });
      
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  }, [currentDate, assignments]);

  const handlePreviousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleDateClick = (date: Date, dayAssignments: UpcomingAssignment[]) => {
    setSelectedDate(date);
    setSelectedAssignments(dayAssignments);
    if (dayAssignments.length > 0) {
      setDetailsOpen(true);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return '#f44336';
      case 'high': return '#ff9800';
      case 'medium': return '#2196f3';
      case 'low': return '#4caf50';
      default: return '#9e9e9e';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'graded': return <CheckIcon fontSize="small" />;
      case 'submitted': return <ScheduleIcon fontSize="small" />;
      case 'in_progress': return <AssignmentIcon fontSize="small" />;
      case 'not_started': return <WarningIcon fontSize="small" />;
      default: return <AssignmentIcon fontSize="small" />;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Box>
      {/* Calendar Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </Typography>
        <Box>
          <IconButton onClick={handlePreviousMonth}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton onClick={handleNextMonth}>
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Calendar Grid */}
      <Paper elevation={1}>
        {/* Day Headers */}
        <Grid container>
          {dayNames.map(day => (
            <Grid item xs key={day}>
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight={40}
                bgcolor="grey.100"
                borderBottom={1}
                borderColor="grey.300"
              >
                <Typography variant="subtitle2" fontWeight="bold">
                  {day}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Calendar Days */}
        {Array.from({ length: 6 }, (_, weekIndex) => (
          <Grid container key={weekIndex}>
            {calendarData.slice(weekIndex * 7, (weekIndex + 1) * 7).map((day, dayIndex) => (
              <Grid item xs key={dayIndex}>
                <Box
                  minHeight={120}
                  border={1}
                  borderColor="grey.300"
                  borderTop={weekIndex === 0 ? 0 : 1}
                  borderLeft={dayIndex === 0 ? 0 : 1}
                  bgcolor={day.isCurrentMonth ? 'white' : 'grey.50'}
                  p={1}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: day.isCurrentMonth ? 'grey.100' : 'grey.200',
                    },
                    ...(day.isToday && {
                      bgcolor: 'primary.light',
                      color: 'primary.contrastText',
                    }),
                  }}
                  onClick={() => handleDateClick(day.date, day.assignments)}
                >
                  <Typography
                    variant="body2"
                    fontWeight={day.isToday ? 'bold' : 'normal'}
                    color={day.isCurrentMonth ? 'text.primary' : 'text.secondary'}
                  >
                    {day.date.getDate()}
                  </Typography>
                  
                  {/* Assignment Indicators */}
                  <Box mt={0.5}>
                    {day.assignments.slice(0, 3).map((assignment, index) => (
                      <Box
                        key={assignment.id}
                        display="flex"
                        alignItems="center"
                        gap={0.5}
                        mb={0.5}
                        onClick={(e) => {
                          e.stopPropagation();
                          onAssignmentClick(assignment);
                        }}
                        sx={{
                          cursor: 'pointer',
                          '&:hover': {
                            bgcolor: 'rgba(0,0,0,0.1)',
                            borderRadius: 1,
                          },
                        }}
                      >
                        <Box
                          width={8}
                          height={8}
                          borderRadius="50%"
                          bgcolor={getPriorityColor(assignment.priority)}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: '100%',
                            display: 'block',
                          }}
                        >
                          {assignment.name}
                        </Typography>
                      </Box>
                    ))}
                    {day.assignments.length > 3 && (
                      <Typography variant="caption" color="text.secondary">
                        +{day.assignments.length - 3} more
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        ))}
      </Paper>

      {/* Assignment Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <ScheduleIcon />
            Assignments for {selectedDate && formatDate(selectedDate)}
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedAssignments.length === 0 ? (
            <Typography variant="body1" color="text.secondary">
              No assignments due on this date.
            </Typography>
          ) : (
            <Box>
              {selectedAssignments.map((assignment) => (
                <Card key={assignment.id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
                      <Typography variant="h6" fontWeight="bold">
                        {assignment.name}
                      </Typography>
                      <Chip
                        label={assignment.priority.toUpperCase()}
                        size="small"
                        sx={{
                          bgcolor: getPriorityColor(assignment.priority),
                          color: 'white',
                          fontWeight: 'bold',
                        }}
                      />
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {assignment.description}
                    </Typography>
                    
                    <Box display="flex" gap={1} flexWrap="wrap" mb={2}>
                      <Chip
                        icon={<AssignmentIcon />}
                        label={assignment.class_name}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      <Chip
                        label={assignment.subject}
                        size="small"
                        color="secondary"
                        variant="outlined"
                      />
                      <Chip
                        label={`${assignment.max_points} pts`}
                        size="small"
                        color="info"
                        variant="outlined"
                      />
                      <Chip
                        label={`${assignment.estimated_time}h`}
                        size="small"
                        color="success"
                        variant="outlined"
                      />
                    </Box>
                    
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box display="flex" alignItems="center" gap={1}>
                        {getStatusIcon(assignment.status)}
                        <Typography variant="body2">
                          {assignment.status.replace('_', ' ').toUpperCase()}
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => {
                          setDetailsOpen(false);
                          onAssignmentClick(assignment);
                        }}
                      >
                        View Details
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AssignmentCalendar;
