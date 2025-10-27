import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Badge,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Paper,
  Divider,
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Autocomplete,
} from '@mui/material';
import {
  Send as SendIcon,
  Message as MessageIcon,
  Person as PersonIcon,
  School as SchoolIcon,
  AccessTime as TimeIcon,
  CheckCircle as ReadIcon,
  Schedule as ScheduleIcon,
  Reply as ReplyIcon,
  Forward as ForwardIcon,
  Delete as DeleteIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  People as PeopleIcon,
  Announcement as AnnouncementIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

interface Message {
  id: number;
  subject: string;
  content: string;
  sender_name: string;
  sender_role: 'teacher' | 'parent';
  recipient_name: string;
  sent_at: string;
  read_at?: string;
  is_important: boolean;
  message_type: 'general' | 'academic' | 'behavior' | 'attendance' | 'event';
  child_name?: string;
  parent_name?: string;
  parent_email?: string;
}

interface Conversation {
  id: number;
  parent_name: string;
  parent_email: string;
  child_name: string;
  child_grade: string;
  last_message: string;
  last_message_time: string;
  unread_count: number;
  is_important: boolean;
  message_type: string;
}

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  student_id: string;
  grade_level: string;
  parent_name: string;
  parent_email: string;
  class_id?: number;
  class_name?: string;
}

interface Class {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  students: Student[];
}

const TeacherMessaging: React.FC = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openNewMessage, setOpenNewMessage] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [messageType, setMessageType] = useState('general');
  const [isImportant, setIsImportant] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [messagingMode, setMessagingMode] = useState<'class' | 'individual'>('class');

  const messageTemplates = [
    {
      type: 'academic',
      subject: 'Academic Progress Update',
      content: 'Hello,\n\nI wanted to update you on your child\'s academic progress. They have been showing great improvement in their studies.\n\nBest regards,',
    },
    {
      type: 'behavior',
      subject: 'Positive Behavior Recognition',
      content: 'Hello,\n\nI wanted to share that your child has been demonstrating excellent behavior in class. They are a positive role model for their peers.\n\nKeep up the great work!\n\nBest regards,',
    },
    {
      type: 'attendance',
      subject: 'Attendance Concern',
      content: 'Hello,\n\nI wanted to discuss your child\'s recent attendance. Please ensure they arrive on time for classes.\n\nPlease contact me if you have any questions.\n\nBest regards,',
    },
    {
      type: 'event',
      subject: 'Upcoming School Event',
      content: 'Hello,\n\nI wanted to inform you about an upcoming school event that your child is involved in. Please mark your calendar.\n\nBest regards,',
    },
  ];

  useEffect(() => {
    fetchConversations();
    fetchStudents();
    fetchClasses();
  }, []);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/teacher/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Error fetching conversations:', error);
      setError('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/teacher/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get('/api/teacher/classes/with-students');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const fetchMessages = async (conversationId: number) => {
    try {
      const response = await axios.get(`/api/teacher/conversations/${conversationId}/messages`);
      setMessages(response.data);
      
      // Mark messages as read
      await axios.put(`/api/teacher/conversations/${conversationId}/read`);
    } catch (error) {
      console.error('Error fetching messages:', error);
      setError('Failed to load messages');
    }
  };

  const handleConversationSelect = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    fetchMessages(conversation.id);
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      setSending(true);
      await axios.post('/api/teacher/messages', {
        conversation_id: selectedConversation.id,
        subject: newSubject || 'Message from Teacher',
        content: newMessage,
        message_type: messageType,
        is_important: isImportant
      });

      setNewMessage('');
      setNewSubject('');
      setMessageType('general');
      setIsImportant(false);
      fetchMessages(selectedConversation.id);
      fetchConversations(); // Refresh conversation list
    } catch (error) {
      console.error('Error sending message:', error);
      setError('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleStartNewConversation = async () => {
    if (!newMessage.trim()) return;

    try {
      setSending(true);
      
      if (messagingMode === 'class' && selectedClass) {
        // Send message to all students in the class
        await axios.post('/api/teacher/conversations/class', {
          class_id: selectedClass.id,
          subject: newSubject || 'Message from Teacher',
          content: newMessage,
          message_type: messageType,
          is_important: isImportant
        });
      } else if (messagingMode === 'individual' && selectedStudent) {
        // Send message to individual student
        await axios.post('/api/teacher/conversations', {
          student_id: selectedStudent.id,
          subject: newSubject || 'Message from Teacher',
          content: newMessage,
          message_type: messageType,
          is_important: isImportant
        });
      } else {
        setError('Please select a class or student');
        return;
      }

      setNewMessage('');
      setNewSubject('');
      setMessageType('general');
      setIsImportant(false);
      setOpenNewMessage(false);
      setSelectedStudent(null);
      setSelectedClass(null);
      fetchConversations();
    } catch (error) {
      console.error('Error starting conversation:', error);
      setError('Failed to start conversation');
    } finally {
      setSending(false);
    }
  };

  const handleTemplateSelect = (template: any) => {
    setMessageType(template.type);
    setNewSubject(template.subject);
    setNewMessage(template.content);
  };

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'academic': return 'primary';
      case 'behavior': return 'success';
      case 'attendance': return 'warning';
      case 'event': return 'info';
      default: return 'default';
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 168) { // 7 days
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const filteredConversations = conversations.filter(conv => 
    filterType === 'all' || conv.message_type === filterType
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Teacher-Parent Communication
        </Typography>
        <Box display="flex" gap={2}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Filter</InputLabel>
            <Select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              label="Filter"
            >
              <MenuItem value="all">All Messages</MenuItem>
              <MenuItem value="academic">Academic</MenuItem>
              <MenuItem value="behavior">Behavior</MenuItem>
              <MenuItem value="attendance">Attendance</MenuItem>
              <MenuItem value="event">Events</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="contained"
            startIcon={<MessageIcon />}
            onClick={() => setOpenNewMessage(true)}
          >
            New Message
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Conversations List */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Conversations ({filteredConversations.length})
              </Typography>
              <List>
                {filteredConversations.map((conversation) => (
                  <ListItem
                    key={conversation.id}
                    button
                    selected={selectedConversation?.id === conversation.id}
                    onClick={() => handleConversationSelect(conversation)}
                    sx={{ mb: 1, borderRadius: 1 }}
                  >
                    <ListItemAvatar>
                      <Avatar>
                        <PersonIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {conversation.parent_name}
                          </Typography>
                          {conversation.is_important && (
                            <StarIcon color="warning" fontSize="small" />
                          )}
                          {conversation.unread_count > 0 && (
                            <Badge badgeContent={conversation.unread_count} color="error" />
                          )}
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {conversation.child_name} • Grade {conversation.child_grade}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {conversation.last_message}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                            {formatTime(conversation.last_message_time)}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Messages Area */}
        <Grid item xs={12} md={8}>
          {selectedConversation ? (
            <Card sx={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1, overflow: 'auto' }}>
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Avatar>
                    <PersonIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6">
                      {selectedConversation.parent_name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedConversation.child_name} • Grade {selectedConversation.child_grade}
                    </Typography>
                  </Box>
                </Box>
                <Divider sx={{ mb: 2 }} />

                <Box sx={{ maxHeight: '400px', overflow: 'auto' }}>
                  {messages.map((message) => (
                    <Paper
                      key={message.id}
                      sx={{
                        p: 2,
                        mb: 2,
                        ml: message.sender_role === 'teacher' ? 4 : 0,
                        mr: message.sender_role === 'parent' ? 4 : 0,
                        backgroundColor: message.sender_role === 'teacher' ? 'primary.light' : 'grey.100',
                        color: message.sender_role === 'teacher' ? 'primary.contrastText' : 'text.primary',
                      }}
                    >
                      <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {message.sender_name}
                        </Typography>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Chip
                            label={message.message_type}
                            size="small"
                            color={getMessageTypeColor(message.message_type) as any}
                            variant="outlined"
                          />
                          <Typography variant="caption">
                            {formatTime(message.sent_at)}
                          </Typography>
                          {message.read_at && (
                            <ReadIcon fontSize="small" color="success" />
                          )}
                        </Box>
                      </Box>
                      <Typography variant="body2">
                        {message.content}
                      </Typography>
                    </Paper>
                  ))}
                </Box>
              </CardContent>

              {/* Message Input */}
              <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Box display="flex" gap={2} mb={2}>
                  <FormControl size="small" sx={{ minWidth: 120 }}>
                    <InputLabel>Type</InputLabel>
                    <Select
                      value={messageType}
                      onChange={(e) => setMessageType(e.target.value)}
                      label="Type"
                    >
                      <MenuItem value="general">General</MenuItem>
                      <MenuItem value="academic">Academic</MenuItem>
                      <MenuItem value="behavior">Behavior</MenuItem>
                      <MenuItem value="attendance">Attendance</MenuItem>
                      <MenuItem value="event">Event</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isImportant}
                        onChange={(e) => setIsImportant(e.target.checked)}
                      />
                    }
                    label="Important"
                  />
                </Box>
                <TextField
                  fullWidth
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  multiline
                  rows={2}
                  sx={{ mb: 1 }}
                />
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <TextField
                    placeholder="Subject (optional)"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    size="small"
                    sx={{ width: '200px' }}
                  />
                  <Button
                    variant="contained"
                    startIcon={<SendIcon />}
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || sending}
                  >
                    {sending ? 'Sending...' : 'Send'}
                  </Button>
                </Box>
              </Box>
            </Card>
          ) : (
            <Card sx={{ height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Box textAlign="center">
                <MessageIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Select a conversation to view messages
                </Typography>
              </Box>
            </Card>
          )}
        </Grid>
      </Grid>

      {/* New Message Dialog */}
      <Dialog open={openNewMessage} onClose={() => setOpenNewMessage(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Start New Conversation</DialogTitle>
        <DialogContent>
          <Grid container spacing={3}>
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
                        border: messageType === template.type ? 2 : 1,
                        borderColor: messageType === template.type ? 'primary.main' : 'divider',
                      }}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <CardContent sx={{ p: 2 }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {template.subject}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {template.content.substring(0, 100)}...
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Recipients
              </Typography>
              
              {/* Messaging Mode Selection */}
              <Box display="flex" gap={1} mb={2}>
                <Button
                  variant={messagingMode === 'class' ? 'contained' : 'outlined'}
                  onClick={() => setMessagingMode('class')}
                  startIcon={<SchoolIcon />}
                >
                  Message Class
                </Button>
                <Button
                  variant={messagingMode === 'individual' ? 'contained' : 'outlined'}
                  onClick={() => setMessagingMode('individual')}
                  startIcon={<PersonIcon />}
                >
                  Individual Student
                </Button>
              </Box>
              
              {/* Class Selection */}
              {messagingMode === 'class' && (
                <Autocomplete
                  options={classes}
                  getOptionLabel={(option) => `${option.name} - ${option.subject} (${option.students.length} students)`}
                  value={selectedClass}
                  onChange={(_, newValue) => setSelectedClass(newValue)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select Class"
                      placeholder="Search for a class..."
                    />
                  )}
                  sx={{ mb: 2 }}
                />
              )}
              
              {/* Individual Student Selection */}
              {messagingMode === 'individual' && (
                <Autocomplete
                  options={students}
                  getOptionLabel={(option) => `${option.first_name} ${option.last_name} (${option.student_id})`}
                  value={selectedStudent}
                  onChange={(_, newValue) => setSelectedStudent(newValue)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select Student"
                      placeholder="Search for a student..."
                    />
                  )}
                  sx={{ mb: 2 }}
                />
              )}
              
              <TextField
                fullWidth
                label="Subject"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                label="Message"
                multiline
                rows={4}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message to the parent(s)..."
              />
              
              <Box display="flex" gap={2} mt={2}>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <InputLabel>Type</InputLabel>
                  <Select
                    value={messageType}
                    onChange={(e) => setMessageType(e.target.value)}
                    label="Type"
                  >
                    <MenuItem value="general">General</MenuItem>
                    <MenuItem value="academic">Academic</MenuItem>
                    <MenuItem value="behavior">Behavior</MenuItem>
                    <MenuItem value="attendance">Attendance</MenuItem>
                    <MenuItem value="event">Event</MenuItem>
                  </Select>
                </FormControl>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isImportant}
                      onChange={(e) => setIsImportant(e.target.checked)}
                    />
                  }
                  label="Important"
                />
              </Box>
              
              {/* Recipient Preview */}
              {(selectedClass || selectedStudent) && (
                <Card variant="outlined" sx={{ mt: 2 }}>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Recipients:
                    </Typography>
                    {messagingMode === 'class' && selectedClass && (
                      <Typography variant="body2" color="text.secondary">
                        {selectedClass.students.length} parents from {selectedClass.name} class
                      </Typography>
                    )}
                    {messagingMode === 'individual' && selectedStudent && (
                      <Typography variant="body2" color="text.secondary">
                        {selectedStudent.parent_name} (parent of {selectedStudent.first_name} {selectedStudent.last_name})
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenNewMessage(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleStartNewConversation}
            disabled={(!selectedClass && !selectedStudent) || !newMessage.trim() || sending}
          >
            {sending ? 'Starting...' : 'Start Conversation'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TeacherMessaging;
