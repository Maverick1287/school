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
  Tooltip,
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
  teacher_name?: string;
  teacher_subject?: string;
}

interface Conversation {
  id: number;
  teacher_name: string;
  teacher_subject: string;
  teacher_email: string;
  child_name: string;
  last_message: string;
  last_message_time: string;
  unread_count: number;
  is_important: boolean;
}

const ParentMessaging: React.FC = () => {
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
  const [selectedTeacher, setSelectedTeacher] = useState<Conversation | null>(null);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/parent/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Error fetching conversations:', error);
      setError('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (conversationId: number) => {
    try {
      const response = await axios.get(`/api/parent/conversations/${conversationId}/messages`);
      setMessages(response.data);
      
      // Mark messages as read
      await axios.put(`/api/parent/conversations/${conversationId}/read`);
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
      await axios.post('/api/parent/messages', {
        conversation_id: selectedConversation.id,
        subject: newSubject || 'Message from Parent',
        content: newMessage,
        message_type: 'general'
      });

      setNewMessage('');
      setNewSubject('');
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
    if (!selectedTeacher || !newMessage.trim()) return;

    try {
      setSending(true);
      await axios.post('/api/parent/conversations', {
        teacher_id: selectedTeacher.id,
        subject: newSubject || 'Message from Parent',
        content: newMessage,
        message_type: 'general'
      });

      setNewMessage('');
      setNewSubject('');
      setOpenNewMessage(false);
      setSelectedTeacher(null);
      fetchConversations();
    } catch (error) {
      console.error('Error starting conversation:', error);
      setError('Failed to start conversation');
    } finally {
      setSending(false);
    }
  };

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'academic': return 'primary';
      case 'behavior': return 'warning';
      case 'attendance': return 'error';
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
          Parent-Teacher Communication
        </Typography>
        <Button
          variant="contained"
          startIcon={<MessageIcon />}
          onClick={() => setOpenNewMessage(true)}
        >
          New Message
        </Button>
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
                Conversations
              </Typography>
              <List>
                {conversations.map((conversation) => (
                  <ListItem
                    key={conversation.id}
                    button
                    selected={selectedConversation?.id === conversation.id}
                    onClick={() => handleConversationSelect(conversation)}
                    sx={{ mb: 1, borderRadius: 1 }}
                  >
                    <ListItemAvatar>
                      <Avatar>
                        <SchoolIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {conversation.teacher_name}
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
                            {conversation.teacher_subject} • {conversation.child_name}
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
                    <SchoolIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6">
                      {selectedConversation.teacher_name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedConversation.teacher_subject} • {selectedConversation.child_name}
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
                        ml: message.sender_role === 'parent' ? 4 : 0,
                        mr: message.sender_role === 'teacher' ? 4 : 0,
                        backgroundColor: message.sender_role === 'parent' ? 'primary.light' : 'grey.100',
                        color: message.sender_role === 'parent' ? 'primary.contrastText' : 'text.primary',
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
      <Dialog open={openNewMessage} onClose={() => setOpenNewMessage(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Start New Conversation</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Subject"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            sx={{ mb: 2, mt: 1 }}
          />
          <TextField
            fullWidth
            label="Message"
            multiline
            rows={4}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message to the teacher..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenNewMessage(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleStartNewConversation}
            disabled={!newMessage.trim() || sending}
          >
            {sending ? 'Starting...' : 'Start Conversation'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ParentMessaging;

