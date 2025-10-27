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
  Autocomplete,
  Card,
  CardContent,
} from '@mui/material';
import {
  Message as MessageIcon,
  People as PeopleIcon,
  Send as SendIcon,
  Schedule as ScheduleIcon,
  School as SchoolIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  student_id: string;
  parent_email: string;
  parent_name: string;
}

interface Class {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  students: Student[];
}

interface QuickMessageParentsDialogProps {
  open: boolean;
  onClose: () => void;
  onMessageSent: () => void;
}

const QuickMessageParentsDialog: React.FC<QuickMessageParentsDialogProps> = ({
  open,
  onClose,
  onMessageSent,
}) => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    selected_classes: [] as number[],
    selected_students: [] as number[],
    message_type: 'general',
    send_immediately: true,
    scheduled_time: '',
  });

  const messageTemplates = [
    {
      type: 'general',
      subject: 'Class Update',
      message: 'Hello,\n\nI wanted to update you on your child\'s progress in my class. Please feel free to contact me if you have any questions.\n\nBest regards,',
    },
    {
      type: 'homework',
      subject: 'Homework Reminder',
      message: 'Hello,\n\nThis is a friendly reminder that your child has homework due soon. Please encourage them to complete it on time.\n\nThank you for your support,\n',
    },
    {
      type: 'behavior',
      subject: 'Positive Behavior Update',
      message: 'Hello,\n\nI wanted to share that your child has been doing excellent work in class recently. Keep up the great work!\n\nBest regards,',
    },
    {
      type: 'concern',
      subject: 'Academic Concern',
      message: 'Hello,\n\nI wanted to discuss your child\'s recent performance. I would like to schedule a meeting to discuss how we can help them succeed.\n\nPlease contact me to arrange a time.\n\nBest regards,',
    },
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
      
      const response = await axios.get('/api/teacher/classes/with-students');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
      setError('Failed to load classes and students');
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

  const handleStudentToggle = (studentId: number) => {
    setFormData(prev => ({
      ...prev,
      selected_students: prev.selected_students.includes(studentId)
        ? prev.selected_students.filter(id => id !== studentId)
        : [...prev.selected_students, studentId],
    }));
  };

  const handleTemplateSelect = (template: any) => {
    setFormData(prev => ({
      ...prev,
      message_type: template.type,
      subject: template.subject,
      message: template.message,
    }));
  };

  const handleSend = async () => {
    if (!formData.subject.trim() || !formData.message.trim()) {
      setError('Subject and message are required');
      return;
    }

    if (formData.selected_classes.length === 0 && formData.selected_students.length === 0) {
      setError('Please select at least one class or student');
      return;
    }

    try {
      setSending(true);
      setError(null);

      const messageData = {
        ...formData,
        scheduled_time: formData.send_immediately ? null : formData.scheduled_time,
      };

      await axios.post('/api/teacher/messages/parents', messageData);
      
      onMessageSent();
      onClose();
      
      // Reset form
      setFormData({
        subject: '',
        message: '',
        selected_classes: [],
        selected_students: [],
        message_type: 'general',
        send_immediately: true,
        scheduled_time: '',
      });
    } catch (error) {
      console.error('Error sending message:', error);
      setError('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const getSelectedStudents = () => {
    const students: Student[] = [];
    
    // Add students from selected classes
    formData.selected_classes.forEach(classId => {
      const classItem = classes.find(c => c.id === classId);
      if (classItem) {
        students.push(...classItem.students);
      }
    });
    
    // Add individually selected students
    formData.selected_students.forEach(studentId => {
      classes.forEach(classItem => {
        const student = classItem.students.find(s => s.id === studentId);
        if (student && !students.find(s => s.id === studentId)) {
          students.push(student);
        }
      });
    });
    
    return students;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <MessageIcon color="primary" />
          <Typography variant="h6">Message Parents</Typography>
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
                Message Templates
              </Typography>
              <Grid container spacing={1}>
                {messageTemplates.map((template) => (
                  <Grid item xs={12} sm={6} key={template.type}>
                    <Card 
                      sx={{ 
                        cursor: 'pointer',
                        border: formData.message_type === template.type ? 2 : 1,
                        borderColor: formData.message_type === template.type ? 'primary.main' : 'divider',
                      }}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <CardContent sx={{ p: 2 }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {template.subject}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {template.message.substring(0, 100)}...
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Select Recipients
              </Typography>
              
              <Typography variant="subtitle2" gutterBottom>
                Classes:
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                {classes.map((classItem) => (
                  <Chip
                    key={classItem.id}
                    label={`${classItem.name} (${classItem.students.length} students)`}
                    color={formData.selected_classes.includes(classItem.id) ? 'primary' : 'default'}
                    onClick={() => handleClassToggle(classItem.id)}
                    clickable
                    variant={formData.selected_classes.includes(classItem.id) ? 'filled' : 'outlined'}
                  />
                ))}
              </Box>
              
              <Typography variant="subtitle2" gutterBottom>
                Individual Students:
              </Typography>
              <Box maxHeight={200} overflow="auto">
                {classes.map((classItem) => (
                  <Box key={classItem.id} mb={1}>
                    <Typography variant="body2" fontWeight="bold" color="primary">
                      {classItem.name}
                    </Typography>
                    {classItem.students.map((student) => (
                      <FormControlLabel
                        key={student.id}
                        control={
                          <Checkbox
                            checked={formData.selected_students.includes(student.id)}
                            onChange={() => handleStudentToggle(student.id)}
                          />
                        }
                        label={`${student.first_name} ${student.last_name} (${student.parent_name})`}
                        sx={{ ml: 2 }}
                      />
                    ))}
                  </Box>
                ))}
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Message Content
              </Typography>
              
              <TextField
                label="Subject"
                fullWidth
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <TextField
                label="Message"
                multiline
                rows={8}
                fullWidth
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                placeholder="Type your message here..."
                sx={{ mb: 2 }}
              />
              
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
              
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" gutterBottom>
                    Recipients ({getSelectedStudents().length} parents):
                  </Typography>
                  <Box maxHeight={150} overflow="auto">
                    {getSelectedStudents().map((student) => (
                      <Typography key={student.id} variant="body2" color="text.secondary">
                        {student.parent_name} ({student.first_name} {student.last_name})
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
          disabled={sending || !formData.subject.trim() || !formData.message.trim()}
          startIcon={sending ? <CircularProgress size={20} /> : <SendIcon />}
        >
          {sending ? 'Sending...' : 'Send Message'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuickMessageParentsDialog;

