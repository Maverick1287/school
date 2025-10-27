import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import {
  Assignment as AssignmentIcon,
  AccessTime as TimeIcon,
  School as SchoolIcon,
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

interface AssignmentTimelineProps {
  assignments: UpcomingAssignment[];
  onAssignmentClick: (assignment: UpcomingAssignment) => void;
}

const AssignmentTimeline: React.FC<AssignmentTimelineProps> = ({
  assignments,
  onAssignmentClick,
}) => {
  const [selectedAssignment, setSelectedAssignment] = useState<UpcomingAssignment | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const timelineData = useMemo(() => {
    const today = new Date();
    const next30Days = new Date();
    next30Days.setDate(today.getDate() + 30);

    // Group assignments by week
    const weeks: { [key: string]: UpcomingAssignment[] } = {};
    
    assignments.forEach(assignment => {
      const dueDate = new Date(assignment.due_date);
      const weekStart = new Date(dueDate);
      weekStart.setDate(dueDate.getDate() - dueDate.getDay());
      const weekKey = weekStart.toISOString().split('T')[0];
      
      if (!weeks[weekKey]) {
        weeks[weekKey] = [];
      }
      weeks[weekKey].push(assignment);
    });

    // Convert to array and sort by week
    return Object.entries(weeks)
      .map(([weekKey, weekAssignments]) => ({
        weekStart: new Date(weekKey),
        weekEnd: new Date(weekKey),
        assignments: weekAssignments.sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()),
      }))
      .sort((a, b) => a.weekStart.getTime() - b.weekStart.getTime());
  }, [assignments]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return '#f44336';
      case 'high': return '#ff9800';
      case 'medium': return '#2196f3';
      case 'low': return '#4caf50';
      default: return '#9e9e9e';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'hard': return '#f44336';
      case 'medium': return '#ff9800';
      case 'easy': return '#4caf50';
      default: return '#9e9e9e';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'graded': return '#4caf50';
      case 'submitted': return '#2196f3';
      case 'in_progress': return '#ff9800';
      case 'not_started': return '#9e9e9e';
      default: return '#9e9e9e';
    }
  };

  const formatWeekRange = (weekStart: Date) => {
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    return `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const formatDueDate = (dueDate: string, daysUntilDue: number) => {
    const date = new Date(dueDate);
    
    if (daysUntilDue === 0) return 'Due today';
    if (daysUntilDue === 1) return 'Due tomorrow';
    if (daysUntilDue <= 7) return `Due in ${daysUntilDue} days`;
    
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const calculateWeekWorkload = (weekAssignments: UpcomingAssignment[]) => {
    return weekAssignments.reduce((total, assignment) => total + assignment.estimated_time, 0);
  };

  const getWorkloadColor = (hours: number) => {
    if (hours <= 5) return '#4caf50'; // Green - Light workload
    if (hours <= 10) return '#ff9800'; // Orange - Medium workload
    return '#f44336'; // Red - Heavy workload
  };

  const handleAssignmentClick = (assignment: UpcomingAssignment) => {
    setSelectedAssignment(assignment);
    setDetailsOpen(true);
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Assignment Timeline
      </Typography>
      
      {timelineData.map((week, weekIndex) => (
        <Card key={week.weekStart.toISOString()} sx={{ mb: 3 }}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">
                Week of {formatWeekRange(week.weekStart)}
              </Typography>
              <Box display="flex" alignItems="center" gap={1}>
                <TimeIcon color="action" />
                <Typography variant="body2" color="text.secondary">
                  {calculateWeekWorkload(week.assignments)}h estimated
                </Typography>
                <Box
                  width={12}
                  height={12}
                  borderRadius="50%"
                  bgcolor={getWorkloadColor(calculateWeekWorkload(week.assignments))}
                />
              </Box>
            </Box>

            <Grid container spacing={2}>
              {week.assignments.map((assignment, assignmentIndex) => (
                <Grid item xs={12} md={6} key={assignment.id}>
                  <Card
                    variant="outlined"
                    sx={{
                      cursor: 'pointer',
                      '&:hover': {
                        boxShadow: 2,
                      },
                      borderLeft: 4,
                      borderLeftColor: getPriorityColor(assignment.priority),
                    }}
                    onClick={() => handleAssignmentClick(assignment)}
                  >
                    <CardContent>
                      <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
                        <Typography variant="subtitle1" fontWeight="bold" sx={{ flex: 1 }}>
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
                          icon={<SchoolIcon />}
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
                      
                      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                        <Typography variant="body2" color="text.secondary">
                          {formatDueDate(assignment.due_date, assignment.days_until_due)}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {assignment.teacher_name}
                        </Typography>
                      </Box>
                      
                      {/* Progress Bar */}
                      {assignment.status === 'in_progress' && (
                        <Box mb={1}>
                          <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
                            <Typography variant="caption" color="text.secondary">
                              Progress
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {assignment.progress_percentage}%
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={assignment.progress_percentage}
                            sx={{
                              height: 6,
                              borderRadius: 3,
                              bgcolor: 'grey.200',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: getStatusColor(assignment.status),
                              },
                            }}
                          />
                        </Box>
                      )}
                      
                      <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Box display="flex" alignItems="center" gap={1}>
                          <Box
                            width={8}
                            height={8}
                            borderRadius="50%"
                            bgcolor={getStatusColor(assignment.status)}
                          />
                          <Typography variant="body2">
                            {assignment.status.replace('_', ' ').toUpperCase()}
                          </Typography>
                        </Box>
                        <Button size="small" variant="outlined">
                          View Details
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      ))}

      {/* Assignment Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <AssignmentIcon />
            {selectedAssignment?.name}
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedAssignment && (
            <Box>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Class
                  </Typography>
                  <Typography variant="body1">
                    {selectedAssignment.class_name}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Subject
                  </Typography>
                  <Typography variant="body1">
                    {selectedAssignment.subject}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Teacher
                  </Typography>
                  <Typography variant="body1">
                    {selectedAssignment.teacher_name}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Due Date
                  </Typography>
                  <Typography variant="body1">
                    {formatDueDate(selectedAssignment.due_date, selectedAssignment.days_until_due)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Points
                  </Typography>
                  <Typography variant="body1">
                    {selectedAssignment.max_points} points
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Estimated Time
                  </Typography>
                  <Typography variant="body1">
                    {selectedAssignment.estimated_time} hours
                  </Typography>
                </Grid>
              </Grid>
              
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Description
              </Typography>
              <Typography variant="body1" paragraph>
                {selectedAssignment.description}
              </Typography>
              
              <Box display="flex" gap={1} flexWrap="wrap">
                <Chip
                  label={`Priority: ${selectedAssignment.priority.toUpperCase()}`}
                  sx={{
                    bgcolor: getPriorityColor(selectedAssignment.priority),
                    color: 'white',
                    fontWeight: 'bold',
                  }}
                  size="small"
                />
                <Chip
                  label={`Type: ${selectedAssignment.assignment_type.toUpperCase()}`}
                  color="secondary"
                  size="small"
                />
                <Chip
                  label={`Difficulty: ${selectedAssignment.difficulty.toUpperCase()}`}
                  sx={{
                    bgcolor: getDifficultyColor(selectedAssignment.difficulty),
                    color: 'white',
                    fontWeight: 'bold',
                  }}
                  size="small"
                />
                <Chip
                  label={`Status: ${selectedAssignment.status.replace('_', ' ').toUpperCase()}`}
                  sx={{
                    bgcolor: getStatusColor(selectedAssignment.status),
                    color: 'white',
                    fontWeight: 'bold',
                  }}
                  size="small"
                />
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)}>
            Close
          </Button>
          <Button variant="contained">
            Start Assignment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AssignmentTimeline;
