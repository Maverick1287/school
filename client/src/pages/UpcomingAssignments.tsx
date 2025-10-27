import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  Search as SearchIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  ViewList as ListIcon,
  CalendarMonth as CalendarMonthIcon,
  Timeline as TimelineIcon,
} from '@mui/icons-material';
import axios from 'axios';
import AssignmentCalendar from '../components/AssignmentCalendar';
import AssignmentTimeline from '../components/AssignmentTimeline';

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

interface AssignmentAnalytics {
  total_upcoming: number;
  due_this_week: number;
  due_next_week: number;
  urgent: number;
  high_priority: number;
  total_estimated_hours: number;
  subject_breakdown: {
    [subject: string]: {
      total: number;
      completed: number;
      remaining: number;
    };
  };
}

const UpcomingAssignments: React.FC = () => {
  const [assignments, setAssignments] = useState<UpcomingAssignment[]>([]);
  const [analytics, setAnalytics] = useState<AssignmentAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [daysFilter, setDaysFilter] = useState<number>(30);
  const [subjectFilter, setSubjectFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // View mode
  const [viewMode, setViewMode] = useState<'list' | 'calendar' | 'timeline'>('list');
  const [selectedAssignment, setSelectedAssignment] = useState<UpcomingAssignment | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    fetchUpcomingAssignments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daysFilter, subjectFilter, typeFilter, priorityFilter]);

  const fetchUpcomingAssignments = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        days: daysFilter.toString(),
        ...(subjectFilter && { subject: subjectFilter }),
        ...(typeFilter && { type: typeFilter }),
        ...(priorityFilter && { priority: priorityFilter }),
      });

      const response = await axios.get(`/api/student/assignments/upcoming?${params}`);
      setAssignments(response.data.assignments);
      setAnalytics(response.data.analytics);
    } catch (error) {
      console.error('Error fetching upcoming assignments:', error);
      setError('Failed to load upcoming assignments');
    } finally {
      setLoading(false);
    }
  };

  const filteredAssignments = useMemo(() => {
    let filtered = assignments;

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(assignment =>
        assignment.name.toLowerCase().includes(searchLower) ||
        assignment.description.toLowerCase().includes(searchLower) ||
        assignment.subject.toLowerCase().includes(searchLower) ||
        assignment.teacher_name.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [assignments, searchTerm]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'error';
      case 'high': return 'warning';
      case 'medium': return 'info';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return <ErrorIcon />;
      case 'high': return <WarningIcon />;
      case 'medium': return <InfoIcon />;
      case 'low': return <CheckIcon />;
      default: return <InfoIcon />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'hard': return 'error';
      case 'medium': return 'warning';
      case 'easy': return 'success';
      default: return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'graded': return 'success';
      case 'submitted': return 'info';
      case 'in_progress': return 'warning';
      case 'not_started': return 'default';
      default: return 'default';
    }
  };

  const formatDueDate = (dueDate: string, daysUntilDue: number) => {
    const date = new Date(dueDate);
    
    if (daysUntilDue === 0) return 'Due today';
    if (daysUntilDue === 1) return 'Due tomorrow';
    if (daysUntilDue <= 7) return `Due in ${daysUntilDue} days`;
    
    return date.toLocaleDateString();
  };

  const handleAssignmentClick = (assignment: UpcomingAssignment) => {
    setSelectedAssignment(assignment);
    setDetailsOpen(true);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Upcoming Assignments</Typography>
        <Box display="flex" gap={1}>
          <Button
            variant={viewMode === 'list' ? 'contained' : 'outlined'}
            startIcon={<ListIcon />}
            onClick={() => setViewMode('list')}
          >
            List
          </Button>
          <Button
            variant={viewMode === 'calendar' ? 'contained' : 'outlined'}
            startIcon={<CalendarMonthIcon />}
            onClick={() => setViewMode('calendar')}
          >
            Calendar
          </Button>
          <Button
            variant={viewMode === 'timeline' ? 'contained' : 'outlined'}
            startIcon={<TimelineIcon />}
            onClick={() => setViewMode('timeline')}
          >
            Timeline
          </Button>
        </Box>
      </Box>

      {/* Analytics Cards */}
      {analytics && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1}>
                  <AssignmentIcon color="primary" />
                  <Typography variant="h6">{analytics.total_upcoming}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Upcoming
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1}>
                  <ScheduleIcon color="warning" />
                  <Typography variant="h6">{analytics.due_this_week}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Due This Week
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1}>
                  <WarningIcon color="error" />
                  <Typography variant="h6">{analytics.urgent}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Urgent
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1}>
                  <TimeIcon color="info" />
                  <Typography variant="h6">{analytics.total_estimated_hours}h</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Estimated Time
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Days Ahead</InputLabel>
                <Select
                  value={daysFilter}
                  onChange={(e) => setDaysFilter(e.target.value as number)}
                  label="Days Ahead"
                >
                  <MenuItem value={7}>Next 7 days</MenuItem>
                  <MenuItem value={14}>Next 14 days</MenuItem>
                  <MenuItem value={30}>Next 30 days</MenuItem>
                  <MenuItem value={60}>Next 60 days</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Subject</InputLabel>
                <Select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  label="Subject"
                >
                  <MenuItem value="">All Subjects</MenuItem>
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="History">History</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Type</InputLabel>
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  label="Type"
                >
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="homework">Homework</MenuItem>
                  <MenuItem value="quiz">Quiz</MenuItem>
                  <MenuItem value="test">Test</MenuItem>
                  <MenuItem value="project">Project</MenuItem>
                  <MenuItem value="essay">Essay</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Priority</InputLabel>
                <Select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  label="Priority"
                >
                  <MenuItem value="">All Priorities</MenuItem>
                  <MenuItem value="urgent">Urgent</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="low">Low</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search assignments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
                }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Assignments Views */}
      {viewMode === 'list' && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Assignment</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAssignments.map((assignment) => (
                <TableRow key={assignment.id} hover>
                  <TableCell>
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {assignment.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {assignment.class_name} • {assignment.teacher_name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={assignment.subject}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <CalendarIcon fontSize="small" />
                      <Typography variant="body2">
                        {formatDueDate(assignment.due_date, assignment.days_until_due)}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={getPriorityIcon(assignment.priority)}
                      label={assignment.priority.toUpperCase()}
                      color={getPriorityColor(assignment.priority) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={assignment.status.replace('_', ' ').toUpperCase()}
                      color={getStatusColor(assignment.status) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <TimeIcon fontSize="small" />
                      <Typography variant="body2">
                        {assignment.estimated_time}h
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => handleAssignmentClick(assignment)}
                    >
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {viewMode === 'calendar' && (
        <AssignmentCalendar
          assignments={filteredAssignments}
          onAssignmentClick={handleAssignmentClick}
        />
      )}

      {viewMode === 'timeline' && (
        <AssignmentTimeline
          assignments={filteredAssignments}
          onAssignmentClick={handleAssignmentClick}
        />
      )}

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
                  icon={getPriorityIcon(selectedAssignment.priority)}
                  label={`Priority: ${selectedAssignment.priority.toUpperCase()}`}
                  color={getPriorityColor(selectedAssignment.priority) as any}
                  size="small"
                />
                <Chip
                  label={`Type: ${selectedAssignment.assignment_type.toUpperCase()}`}
                  color="secondary"
                  size="small"
                />
                <Chip
                  label={`Difficulty: ${selectedAssignment.difficulty.toUpperCase()}`}
                  color={getDifficultyColor(selectedAssignment.difficulty) as any}
                  size="small"
                />
                <Chip
                  label={`Status: ${selectedAssignment.status.replace('_', ' ').toUpperCase()}`}
                  color={getStatusColor(selectedAssignment.status) as any}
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

      {filteredAssignments.length === 0 && (
        <Box textAlign="center" py={4}>
          <AssignmentIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No upcoming assignments found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your filters or check back later
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default UpcomingAssignments;
