import React, { useState, useEffect } from 'react';
import {
  Box,
  Badge,
  IconButton,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Divider,
  Chip,
  Button,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Assignment as AssignmentIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface AssignmentNotification {
  id: number;
  assignment_id: number;
  assignment_name: string;
  class_name: string;
  due_date: string;
  days_until_due: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  type: 'upcoming' | 'overdue' | 'reminder';
}

const AssignmentNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<AssignmentNotification[]>([]);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
    // Poll for new notifications every 5 minutes
    const interval = setInterval(fetchNotifications, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/student/assignments/upcoming?days=7');
      const assignments = response.data.assignments || [];
      
      // Convert assignments to notifications
      const notifs: AssignmentNotification[] = assignments
        .filter((assignment: any) => assignment.status !== 'graded' && assignment.status !== 'submitted')
        .map((assignment: any) => ({
          id: assignment.id,
          assignment_id: assignment.id,
          assignment_name: assignment.name,
          class_name: assignment.class_name,
          due_date: assignment.due_date,
          days_until_due: assignment.days_until_due,
          priority: assignment.priority,
          type: assignment.days_until_due < 0 ? 'overdue' : 
                assignment.days_until_due <= 1 ? 'urgent' : 'upcoming',
        }));
      
      setNotifications(notifs);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationClick = (notification: AssignmentNotification) => {
    handleClose();
    navigate('/student/assignments');
  };

  const handleViewAll = () => {
    handleClose();
    navigate('/student/assignments');
  };

  const open = Boolean(anchorEl);
  const id = open ? 'assignment-notifications-popover' : undefined;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'overdue': return <ErrorIcon color="error" />;
      case 'urgent': return <WarningIcon color="warning" />;
      case 'upcoming': return <InfoIcon color="info" />;
      default: return <AssignmentIcon />;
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

  const formatDueDate = (dueDate: string, daysUntilDue: number) => {
    if (daysUntilDue < 0) return `Overdue by ${Math.abs(daysUntilDue)} day(s)`;
    if (daysUntilDue === 0) return 'Due today';
    if (daysUntilDue === 1) return 'Due tomorrow';
    return `Due in ${daysUntilDue} days`;
  };

  return (
    <Box>
      <IconButton
        color="inherit"
        onClick={handleClick}
        aria-describedby={id}
      >
        <Badge badgeContent={notifications.length} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ width: 400, maxHeight: 500, overflow: 'auto' }}>
          <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
            <Typography variant="h6">Assignment Notifications</Typography>
            <Typography variant="caption">
              You have {notifications.length} upcoming assignment(s)
            </Typography>
          </Box>

          {loading ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Loading notifications...
              </Typography>
            </Box>
          ) : notifications.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <AssignmentIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
              <Typography variant="body2" color="text.secondary">
                No upcoming assignments
              </Typography>
              <Typography variant="caption" color="text.secondary">
                You're all caught up!
              </Typography>
            </Box>
          ) : (
            <>
              <List sx={{ p: 0 }}>
                {notifications.slice(0, 5).map((notification, index) => (
                  <React.Fragment key={notification.id}>
                    {index > 0 && <Divider />}
                    <ListItem
                      button
                      onClick={() => handleNotificationClick(notification)}
                      sx={{
                        '&:hover': {
                          bgcolor: 'action.hover',
                        },
                      }}
                    >
                      <ListItemIcon>
                        {getNotificationIcon(notification.type)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="subtitle2" noWrap sx={{ flex: 1 }}>
                              {notification.assignment_name}
                            </Typography>
                            <Chip
                              size="small"
                              label={notification.priority.toUpperCase()}
                              sx={{
                                bgcolor: getPriorityColor(notification.priority),
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: '0.65rem',
                                height: 20,
                              }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="caption" color="text.secondary" display="block">
                              {notification.class_name}
                            </Typography>
                            <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
                              <TimeIcon sx={{ fontSize: 14 }} />
                              <Typography variant="caption" color="text.secondary">
                                {formatDueDate(notification.due_date, notification.days_until_due)}
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>

              {notifications.length > 5 && (
                <>
                  <Divider />
                  <Box sx={{ p: 1, textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary">
                      +{notifications.length - 5} more notifications
                    </Typography>
                  </Box>
                </>
              )}

              <Divider />
              <Box sx={{ p: 2 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={handleViewAll}
                  startIcon={<AssignmentIcon />}
                >
                  View All Assignments
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Popover>
    </Box>
  );
};

export default AssignmentNotifications;


