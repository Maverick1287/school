import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Grid,
  IconButton,
  Tooltip,
  Badge,
  LinearProgress,
  Alert,
  Collapse,
} from '@mui/material';
import {
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  People as PeopleIcon,
  Schedule as ScheduleIcon,
  Grade as GradeIcon,
  Notifications as NotificationsIcon,
  TrendingUp as TrendingUpIcon,
  AccessTime as TimeIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Help as HelpIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface SmartQuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  priority: 'high' | 'medium' | 'low';
  category: 'time' | 'assignment' | 'attendance' | 'communication' | 'planning';
  action: () => void;
  badge?: number;
  disabled?: boolean;
  tooltip?: string;
}

interface TeacherContext {
  currentTime: Date;
  upcomingClasses: any[];
  todayClasses: any[];
  ungradedAssignments: any[];
  pendingAttendance: any[];
  recentGrades: any[];
  urgentTasks: any[];
}

interface SmartQuickActionsProps {
  userId: number;
  role: 'teacher' | 'student' | 'parent';
  onActionClick: (actionId: string, actionData?: any) => void;
}

const SmartQuickActions: React.FC<SmartQuickActionsProps> = ({
  userId,
  role,
  onActionClick,
}) => {
  const [context, setContext] = useState<TeacherContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchContext();
    // Refresh context every 5 minutes
    const interval = setInterval(fetchContext, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [userId]);

  const fetchContext = async () => {
    try {
      setLoading(true);
      const [classesRes, assignmentsRes, attendanceRes] = await Promise.all([
        axios.get('/api/teacher/classes'),
        axios.get('/api/teacher/assignments'),
        axios.get('/api/teacher/attendance'),
      ]);

      const currentTime = new Date();
      const today = new Date().toDateString();
      
      // Process classes for today and upcoming
      const allClasses = classesRes.data || [];
      const todayClasses = allClasses.filter((cls: any) => {
        const classDate = new Date(cls.schedules?.[0]?.date || today);
        return classDate.toDateString() === today;
      });

      const upcomingClasses = allClasses.filter((cls: any) => {
        const classDate = new Date(cls.schedules?.[0]?.date || today);
        return classDate > currentTime;
      });

      // Process assignments for ungraded work
      const allAssignments = assignmentsRes.data || [];
      const ungradedAssignments = allAssignments.filter((assignment: any) => 
        !assignment.graded || assignment.submissions?.some((sub: any) => !sub.graded)
      );

      // Process attendance for pending records
      const attendanceData = attendanceRes.data || [];
      const pendingAttendance = attendanceData.filter((record: any) => 
        !record.attendance_taken
      );

      setContext({
        currentTime,
        upcomingClasses,
        todayClasses,
        ungradedAssignments,
        pendingAttendance,
        recentGrades: [],
        urgentTasks: [],
      });
    } catch (error) {
      console.error('Error fetching context:', error);
      setError('Failed to load quick actions data');
    } finally {
      setLoading(false);
    }
  };

  const getTimeBasedActions = (): SmartQuickAction[] => {
    if (!context) return [];

    const currentHour = context.currentTime.getHours();
    const actions: SmartQuickAction[] = [];

    if (role === 'teacher') {
      // Teacher-specific time-based actions
      // Before class actions (30 minutes before)
      if (context.upcomingClasses.length > 0) {
        const nextClass = context.upcomingClasses[0];
        const timeUntilClass = new Date(nextClass.schedules?.[0]?.start_time || '09:00').getTime() - context.currentTime.getTime();
        
        if (timeUntilClass <= 30 * 60 * 1000 && timeUntilClass > 0) {
          actions.push({
            id: 'prepare-class',
            title: `Prepare for ${nextClass.name}`,
            description: `Review lesson plan and materials`,
            icon: <SchoolIcon />,
            color: 'primary',
            priority: 'high',
            category: 'time',
            action: () => onActionClick('prepare-class', { classId: nextClass.id }),
            tooltip: `Class starts in ${Math.round(timeUntilClass / 60000)} minutes`,
          });
        }
      }

      // During class hours (9 AM - 3 PM)
      if (currentHour >= 9 && currentHour <= 15) {
        if (context.todayClasses.length > 0) {
          actions.push({
            id: 'take-attendance',
            title: 'Take Attendance',
            description: 'Record attendance for current class',
            icon: <PeopleIcon />,
            color: 'success',
            priority: 'high',
            category: 'attendance',
            action: () => onActionClick('take-attendance'),
            badge: context.pendingAttendance.length,
          });
        }
      }

      // End of day actions (after 3 PM)
      if (currentHour >= 15) {
        if (context.ungradedAssignments.length > 0) {
          actions.push({
            id: 'grade-assignments',
            title: 'Grade Assignments',
            description: `${context.ungradedAssignments.length} assignments need grading`,
            icon: <GradeIcon />,
            color: 'warning',
            priority: 'medium',
            category: 'assignment',
            action: () => onActionClick('grade-assignments'),
            badge: context.ungradedAssignments.length,
          });
        }

        actions.push({
          id: 'plan-tomorrow',
          title: 'Plan Tomorrow',
          description: 'Review tomorrow\'s schedule and prepare',
          icon: <ScheduleIcon />,
          color: 'info',
          priority: 'medium',
          category: 'planning',
          action: () => onActionClick('plan-tomorrow'),
        });
      }
    } else if (role === 'student') {
      // Student-specific time-based actions
      // Morning study time (7-9 AM)
      if (currentHour >= 7 && currentHour < 9) {
        actions.push({
          id: 'morning-study',
          title: 'Morning Study Session',
          description: 'Start your day with focused studying',
          icon: <SchoolIcon />,
          color: 'primary',
          priority: 'medium',
          category: 'time',
          action: () => onActionClick('morning-study'),
        });
      }

      // After school study time (3-6 PM)
      if (currentHour >= 15 && currentHour <= 18) {
        actions.push({
          id: 'after-school-study',
          title: 'After School Study',
          description: 'Review today\'s lessons and prepare for tomorrow',
          icon: <SchoolIcon />,
          color: 'info',
          priority: 'high',
          category: 'time',
          action: () => onActionClick('after-school-study'),
        });
      }

      // Evening planning (6-9 PM)
      if (currentHour >= 18 && currentHour <= 21) {
        actions.push({
          id: 'evening-planning',
          title: 'Plan Tomorrow',
          description: 'Prepare for tomorrow\'s classes and assignments',
          icon: <ScheduleIcon />,
          color: 'secondary',
          priority: 'medium',
          category: 'planning',
          action: () => onActionClick('evening-planning'),
        });
      }
    }

    return actions;
  };

  const getAssignmentBasedActions = (): SmartQuickAction[] => {
    if (!context) return [];

    const actions: SmartQuickAction[] = [];

    if (role === 'teacher') {
      // Teacher-specific assignment actions
      // Urgent grading
      if (context.ungradedAssignments.length > 0) {
        const urgentAssignments = context.ungradedAssignments.filter((assignment: any) => {
          const dueDate = new Date(assignment.due_date);
          const daysUntilDue = (dueDate.getTime() - context.currentTime.getTime()) / (1000 * 60 * 60 * 24);
          return daysUntilDue <= 1;
        });

        if (urgentAssignments.length > 0) {
          actions.push({
            id: 'urgent-grading',
            title: 'Urgent Grading',
            description: `${urgentAssignments.length} assignments due soon`,
            icon: <WarningIcon />,
            color: 'error',
            priority: 'high',
            category: 'assignment',
            action: () => onActionClick('urgent-grading'),
            badge: urgentAssignments.length,
          });
        }
      }

      // Create new assignment
      actions.push({
        id: 'create-assignment',
        title: 'Create Assignment',
        description: 'Add new assignment for your classes',
        icon: <AssignmentIcon />,
        color: 'primary',
        priority: 'medium',
        category: 'assignment',
        action: () => onActionClick('create-assignment'),
      });
    } else if (role === 'student') {
          // Student-specific assignment actions
          // Upcoming assignments - always show
          actions.push({
            id: 'upcoming-assignments',
            title: 'Upcoming Assignments',
            description: 'View all your upcoming assignments',
            icon: <AssignmentIcon />,
            color: 'primary',
            priority: 'high',
            category: 'assignment',
            action: () => onActionClick('upcoming-assignments'),
          });

          // Urgent assignments
          if (context.ungradedAssignments && context.ungradedAssignments.length > 0) {
            const upcomingAssignments = context.ungradedAssignments.filter((assignment: any) => {
              const dueDate = new Date(assignment.due_date);
              const daysUntilDue = (dueDate.getTime() - context.currentTime.getTime()) / (1000 * 60 * 60 * 24);
              return daysUntilDue <= 3 && daysUntilDue >= 0;
            });

            if (upcomingAssignments.length > 0) {
              actions.push({
                id: 'urgent-assignments',
                title: 'Urgent Assignments',
                description: `${upcomingAssignments.length} assignments due within 3 days`,
                icon: <WarningIcon />,
                color: 'warning',
                priority: 'high',
                category: 'assignment',
                action: () => onActionClick('urgent-assignments'),
                badge: upcomingAssignments.length,
              });
            }
          }

      // Study plan
      actions.push({
        id: 'study-plan',
        title: 'Create Study Plan',
        description: 'Plan your study schedule for the week',
        icon: <SchoolIcon />,
        color: 'info',
        priority: 'medium',
        category: 'planning',
        action: () => onActionClick('study-plan'),
      });
    }

    return actions;
  };

  const getAttendanceBasedActions = (): SmartQuickAction[] => {
    if (!context) return [];

    const actions: SmartQuickAction[] = [];

    if (context.pendingAttendance.length > 0) {
      actions.push({
        id: 'pending-attendance',
        title: 'Pending Attendance',
        description: `${context.pendingAttendance.length} classes need attendance`,
        icon: <PeopleIcon />,
        color: 'warning',
        priority: 'high',
        category: 'attendance',
        action: () => onActionClick('pending-attendance'),
        badge: context.pendingAttendance.length,
      });
    }

    return actions;
  };

  const getCommunicationActions = (): SmartQuickAction[] => {
    if (role === 'teacher') {
      return [
        {
          id: 'message-parents',
          title: 'Message Parents',
          description: 'Send updates to parents',
          icon: <NotificationsIcon />,
          color: 'info',
          priority: 'medium',
          category: 'communication',
          action: () => onActionClick('message-parents'),
        },
        {
          id: 'class-announcement',
          title: 'Class Announcement',
          description: 'Send announcement to students',
          icon: <NotificationsIcon />,
          color: 'secondary',
          priority: 'low',
          category: 'communication',
          action: () => onActionClick('class-announcement'),
        },
      ];
    } else if (role === 'student') {
      return [
        {
          id: 'ask-help',
          title: 'Ask for Help',
          description: 'Get help from teachers or classmates',
          icon: <HelpIcon />,
          color: 'primary',
          priority: 'medium',
          category: 'communication',
          action: () => onActionClick('ask-help'),
        },
        {
          id: 'contact-teacher',
          title: 'Contact Teacher',
          description: 'Send message to your teacher',
          icon: <NotificationsIcon />,
          color: 'info',
          priority: 'low',
          category: 'communication',
          action: () => onActionClick('contact-teacher'),
        },
        {
          id: 'view-feedback',
          title: 'View Feedback',
          description: 'Check recent grade feedback',
          icon: <GradeIcon />,
          color: 'secondary',
          priority: 'medium',
          category: 'communication',
          action: () => onActionClick('view-feedback'),
        },
      ];
    }
    
    return [];
  };

  const allActions = useMemo(() => {
    if (!context) return [];

    const timeActions = getTimeBasedActions();
    const assignmentActions = getAssignmentBasedActions();
    const attendanceActions = getAttendanceBasedActions();
    const communicationActions = getCommunicationActions();

    // Combine and sort by priority
    const combined = [
      ...timeActions,
      ...assignmentActions,
      ...attendanceActions,
      ...communicationActions,
    ];

    return combined.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }, [context]);

  const highPriorityActions = allActions.filter(action => action.priority === 'high');
  const mediumPriorityActions = allActions.filter(action => action.priority === 'medium');
  const lowPriorityActions = allActions.filter(action => action.priority === 'low');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Box display="flex" alignItems="center" gap={2}>
            <LinearProgress sx={{ flexGrow: 1 }} />
            <Typography variant="body2">Loading smart actions...</Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <Alert severity="error">{error}</Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Box display="flex" alignItems="center" gap={1}>
            <TrendingUpIcon color="primary" />
            <Typography variant="h6">Smart Quick Actions</Typography>
            <Chip 
              label={`${allActions.length} actions`} 
              size="small" 
              color="primary" 
              variant="outlined"
            />
          </Box>
          <IconButton 
            onClick={() => setExpanded(!expanded)}
            size="small"
          >
            {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Box>

        {/* High Priority Actions */}
        {highPriorityActions.length > 0 && (
          <Box mb={2}>
            <Typography variant="subtitle2" color="error" gutterBottom>
              <WarningIcon sx={{ mr: 1, fontSize: 16 }} />
              High Priority ({highPriorityActions.length})
            </Typography>
            <Grid container spacing={1}>
              {highPriorityActions.map((action) => (
                <Grid item xs={12} sm={6} md={4} key={action.id}>
                  <Tooltip title={action.tooltip || action.description}>
                    <Button
                      fullWidth
                      variant="contained"
                      color={action.color}
                      startIcon={action.icon}
                      onClick={action.action}
                      disabled={action.disabled}
                      sx={{ 
                        justifyContent: 'flex-start',
                        textAlign: 'left',
                        height: 'auto',
                        py: 1.5,
                        px: 2,
                      }}
                    >
                      <Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="body2" fontWeight="bold">
                            {action.title}
                          </Typography>
                          {action.badge && (
                            <Badge badgeContent={action.badge} color="error">
                              <CheckIcon fontSize="small" />
                            </Badge>
                          )}
                        </Box>
                        <Typography variant="caption" color="inherit" sx={{ opacity: 0.8 }}>
                          {action.description}
                        </Typography>
                      </Box>
                    </Button>
                  </Tooltip>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Medium Priority Actions */}
        {mediumPriorityActions.length > 0 && (
          <Box mb={2}>
            <Typography variant="subtitle2" color="warning.main" gutterBottom>
              <TimeIcon sx={{ mr: 1, fontSize: 16 }} />
              Medium Priority ({mediumPriorityActions.length})
            </Typography>
            <Grid container spacing={1}>
              {mediumPriorityActions.map((action) => (
                <Grid item xs={12} sm={6} md={4} key={action.id}>
                  <Tooltip title={action.tooltip || action.description}>
                    <Button
                      fullWidth
                      variant="outlined"
                      color={action.color}
                      startIcon={action.icon}
                      onClick={action.action}
                      disabled={action.disabled}
                      sx={{ 
                        justifyContent: 'flex-start',
                        textAlign: 'left',
                        height: 'auto',
                        py: 1.5,
                        px: 2,
                      }}
                    >
                      <Box>
                        <Typography variant="body2" fontWeight="bold">
                          {action.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {action.description}
                        </Typography>
                      </Box>
                    </Button>
                  </Tooltip>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Low Priority Actions - Collapsible */}
        <Collapse in={expanded}>
          {lowPriorityActions.length > 0 && (
            <Box>
              <Typography variant="subtitle2" color="info.main" gutterBottom>
                <InfoIcon sx={{ mr: 1, fontSize: 16 }} />
                Low Priority ({lowPriorityActions.length})
              </Typography>
              <Grid container spacing={1}>
                {lowPriorityActions.map((action) => (
                  <Grid item xs={12} sm={6} md={4} key={action.id}>
                    <Tooltip title={action.tooltip || action.description}>
                      <Button
                        fullWidth
                        variant="text"
                        color={action.color}
                        startIcon={action.icon}
                        onClick={action.action}
                        disabled={action.disabled}
                        sx={{ 
                          justifyContent: 'flex-start',
                          textAlign: 'left',
                          height: 'auto',
                          py: 1,
                          px: 2,
                        }}
                      >
                        <Box>
                          <Typography variant="body2">
                            {action.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {action.description}
                          </Typography>
                        </Box>
                      </Button>
                    </Tooltip>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Collapse>

        {allActions.length === 0 && (
          <Box textAlign="center" py={3}>
            <CheckIcon color="success" sx={{ fontSize: 48, mb: 1 }} />
            <Typography variant="h6" color="success.main">
              All caught up!
            </Typography>
            <Typography variant="body2" color="text.secondary">
              No urgent actions needed at this time.
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default SmartQuickActions;
