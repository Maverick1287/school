import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  CircularProgress,
  Grid,
  FormControlLabel,
  Switch,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Checkbox,
  Card,
  CardContent,
} from '@mui/material';
import {
  Announcement as AnnouncementIcon,
  School as SchoolIcon,
  Send as SendIcon,
  Schedule as ScheduleIcon,
  People as PeopleIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Class {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  student_count: number;
}

interface QuickClassAnnouncementDialogProps {
  open: boolean;
  onClose: () => void;
  onAnnouncementSent: () => void;
}

const QuickClassAnnouncementDialog: React.FC<QuickClassAnnouncementDialogProps> = ({
  open,
  onClose,
  onAnnouncementSent,
}) => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    selected_classes: [] as number[],
    announcement_type: 'general',
    priority: 'normal',
    send_immediately: true,
    scheduled_time: '',
    show_until: '',
  });

  const announcementTemplates = [
    {
      type: 'general',
      title: 'Class Update',
      message: 'Hello students,\n\nI wanted to share an important update about our class. Please read this carefully.\n\nBest regards,',
    },
    {
      type: 'homework',
      title: 'Homework Reminder',
      message: 'Hello students,\n\nThis is a reminder about your upcoming homework assignment. Please make sure to complete it on time.\n\nDue date: [DATE]\n\nBest regards,',
    },
    {
      type: 'event',
      title: 'Upcoming Event',
      message: 'Hello students,\n\nWe have an exciting event coming up! Please mark your calendars and prepare accordingly.\n\nEvent: [EVENT NAME]\nDate: [DATE]\nTime: [TIME]\n\nBest regards,',
    },
    {
      type: 'exam',
      title: 'Exam Announcement',
      message: 'Hello students,\n\nI wanted to remind you about our upcoming exam. Please prepare thoroughly and bring all necessary materials.\n\nExam: [EXAM NAME]\nDate: [DATE]\nTime: [TIME]\n\nBest regards,',
    },
    {
      type: 'achievement',
      title: 'Congratulations!',
      message: 'Hello students,\n\nI wanted to congratulate you on your excellent work! Keep up the great effort.\n\nBest regards,',
    },
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low', color: 'success' },
    { value: 'normal', label: 'Normal', color: 'info' },
    { value: 'high', label: 'High', color: 'warning' },
    { value: 'urgent', label: 'Urgent', color: 'error' },
  ];

  useEffect(() => {
    if (open) {
      fetchClasses();
    }
  }, [open]);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get('/api/teacher/classes');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
      setError('Failed to load classes');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleClassToggle = (classId: number) => {
    setFormData(prev => ({
      ...prev,
      selected_classes: prev.selected_classes.includes(classId)
        ? prev.selected_classes.filter(id => id !== classId)
        : [...prev.selected_classes, classId],
    }));
  };

  const handleTemplateSelect = (template: any) => {
    setFormData(prev => ({
      ...prev,
      announcement_type: template.type,
      title: template.title,
      message: template.message,
    }));
  };

  const handleSend = async () => {
    if (!formData.title.trim() || !formData.message.trim()) {
      setError('Title and message are required');
      return;
    }

    if (formData.selected_classes.length === 0) {
      setError('Please select at least one class');
      return;
    }

    try {
      setSending(true);
      setError(null);

      const announcementData = {
        ...formData,
        scheduled_time: formData.send_immediately ? null : formData.scheduled_time,
        show_until: formData.show_until || null,
      };

      await axios.post('/api/teacher/announcements', announcementData);
      
      onAnnouncementSent();
      onClose();
      
      // Reset form
      setFormData({
        title: '',
        message: '',
        selected_classes: [],
        announcement_type: 'general',
        priority: 'normal',
        send_immediately: true,
        scheduled_time: '',
        show_until: '',
      });
    } catch (error) {
      console.error('Error sending announcement:', error);
      setError('Failed to send announcement');
    } finally {
      setSending(false);
    }
  };

  const getSelectedClasses = () => {
    return classes.filter(c => formData.selected_classes.includes(c.id));
  };

  const getPriorityColor = (priority: string) => {
    const option = priorityOptions.find(p => p.value === priority);
    return option?.color || 'default';
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <AnnouncementIcon color="primary" />
          <Typography variant="h6">Class Announcement</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {loading ? (
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Announcement Templates
              </Typography>
              <Grid container spacing={1}>
                {announcementTemplates.map((template) => (
                  <Grid item xs={12} sm={6} key={template.type}>
                    <Card 
                      sx={{ 
                        cursor: 'pointer',
                        border: formData.announcement_type === template.type ? 2 : 1,
                        borderColor: formData.announcement_type === template.type ? 'primary.main' : 'divider',
                      }}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <CardContent sx={{ p: 2 }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {template.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {template.message.substring(0, 80)}...
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Select Classes
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={1}>
                {classes.map((classItem) => (
                  <Chip
                    key={classItem.id}
                    label={`${classItem.name} (${classItem.student_count} students)`}
                    color={formData.selected_classes.includes(classItem.id) ? 'primary' : 'default'}
                    onClick={() => handleClassToggle(classItem.id)}
                    clickable
                    variant={formData.selected_classes.includes(classItem.id) ? 'filled' : 'outlined'}
                  />
                ))}
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Announcement Details
              </Typography>
              
              <TextField
                label="Title"
                fullWidth
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <TextField
                label="Message"
                multiline
                rows={6}
                fullWidth
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                placeholder="Type your announcement here..."
                sx={{ mb: 2 }}
              />
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Priority</InputLabel>
                    <Select
                      value={formData.priority}
                      onChange={(e) => handleInputChange('priority', e.target.value)}
                      label="Priority"
                    >
                      {priorityOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Chip 
                              label={option.label} 
                              color={option.color as any} 
                              size="small" 
                            />
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Type</InputLabel>
                    <Select
                      value={formData.announcement_type}
                      onChange={(e) => handleInputChange('announcement_type', e.target.value)}
                      label="Type"
                    >
                      <MenuItem value="general">General</MenuItem>
                      <MenuItem value="homework">Homework</MenuItem>
                      <MenuItem value="event">Event</MenuItem>
                      <MenuItem value="exam">Exam</MenuItem>
                      <MenuItem value="achievement">Achievement</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.send_immediately}
                    onChange={(e) => handleInputChange('send_immediately', e.target.checked)}
                  />
                }
                label="Send immediately"
                sx={{ mb: 2 }}
              />
              
              {!formData.send_immediately && (
                <TextField
                  label="Schedule for"
                  type="datetime-local"
                  fullWidth
                  value={formData.scheduled_time}
                  onChange={(e) => handleInputChange('scheduled_time', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  sx={{ mb: 2 }}
                />
              )}
              
              <TextField
                label="Show until (optional)"
                type="datetime-local"
                fullWidth
                value={formData.show_until}
                onChange={(e) => handleInputChange('show_until', e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 2 }}
              />
              
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" gutterBottom>
                    Recipients ({getSelectedClasses().length} classes):
                  </Typography>
                  <Box maxHeight={150} overflow="auto">
                    {getSelectedClasses().map((classItem) => (
                      <Typography key={classItem.id} variant="body2" color="text.secondary">
                        {classItem.name} - {classItem.student_count} students
                      </Typography>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose} disabled={sending}>
          Cancel
        </Button>
        <Button 
          variant="contained" 
          onClick={handleSend}
          disabled={sending || !formData.title.trim() || !formData.message.trim() || formData.selected_classes.length === 0}
          startIcon={sending ? <CircularProgress size={20} /> : <SendIcon />}
        >
          {sending ? 'Sending...' : 'Send Announcement'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuickClassAnnouncementDialog;

