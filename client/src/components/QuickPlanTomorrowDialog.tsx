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
  Card,
  CardContent,
  Grid,
  Checkbox,
  FormControlLabel,
  TextField,
} from '@mui/material';
import {
  Schedule as ScheduleIcon,
  School as SchoolIcon,
  AccessTime as TimeIcon,
  Room as RoomIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface TomorrowClass {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  room_number: string;
  start_time: string;
  end_time: string;
  student_count: number;
  lesson_plan?: string;
  materials_needed?: string[];
  preparation_complete: boolean;
}

interface QuickPlanTomorrowDialogProps {
  open: boolean;
  onClose: () => void;
  onPlanningComplete: () => void;
}

const QuickPlanTomorrowDialog: React.FC<QuickPlanTomorrowDialogProps> = ({
  open,
  onClose,
  onPlanningComplete,
}) => {
  const [classes, setClasses] = useState<TomorrowClass[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedClass, setSelectedClass] = useState<TomorrowClass | null>(null);
  const [lessonPlan, setLessonPlan] = useState('');
  const [materials, setMaterials] = useState<string[]>([]);
  const [newMaterial, setNewMaterial] = useState('');

  useEffect(() => {
    if (open) {
      fetchTomorrowClasses();
    }
  }, [open]);

  const fetchTomorrowClasses = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch tomorrow's classes
      const response = await axios.get('/api/teacher/classes/tomorrow');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching tomorrow classes:', error);
      setError('Failed to load tomorrow\'s schedule');
    } finally {
      setLoading(false);
    }
  };

  const handleClassSelect = (classItem: TomorrowClass) => {
    setSelectedClass(classItem);
    setLessonPlan(classItem.lesson_plan || '');
    setMaterials(classItem.materials_needed || []);
  };

  const handleAddMaterial = () => {
    if (newMaterial.trim()) {
      setMaterials([...materials, newMaterial.trim()]);
      setNewMaterial('');
    }
  };

  const handleRemoveMaterial = (index: number) => {
    setMaterials(materials.filter((_, i) => i !== index));
  };

  const handleSaveLessonPlan = async () => {
    if (!selectedClass) return;

    try {
      await axios.put(`/api/teacher/classes/${selectedClass.id}/lesson-plan`, {
        lesson_plan: lessonPlan,
        materials_needed: materials,
        preparation_complete: true,
      });

      // Update local state
      setClasses(classes.map(c => 
        c.id === selectedClass.id 
          ? { ...c, lesson_plan: lessonPlan, materials_needed: materials, preparation_complete: true }
          : c
      ));

      onPlanningComplete();
    } catch (error) {
      console.error('Error saving lesson plan:', error);
    }
  };

  const handleMarkComplete = async (classId: number) => {
    try {
      await axios.put(`/api/teacher/classes/${classId}/preparation`, {
        preparation_complete: true,
      });

      setClasses(classes.map(c => 
        c.id === classId 
          ? { ...c, preparation_complete: true }
          : c
      ));
    } catch (error) {
      console.error('Error marking preparation complete:', error);
    }
  };

  const getPreparationStatus = (classItem: TomorrowClass) => {
    if (classItem.preparation_complete) return { color: 'success', text: 'Ready' };
    if (classItem.lesson_plan) return { color: 'warning', text: 'In Progress' };
    return { color: 'error', text: 'Not Started' };
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <ScheduleIcon color="primary" />
          <Typography variant="h6">Plan Tomorrow's Classes</Typography>
          <Chip 
            label={`${classes.filter(c => c.preparation_complete).length}/${classes.length} ready`} 
            color="primary" 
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
        ) : (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Tomorrow's Schedule
              </Typography>
              <List>
                {classes.map((classItem) => {
                  const status = getPreparationStatus(classItem);
                  return (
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
                              label={status.text}
                              color={status.color as any}
                              size="small"
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              <TimeIcon sx={{ fontSize: 14, mr: 0.5 }} />
                              {classItem.start_time} - {classItem.end_time}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              <RoomIcon sx={{ fontSize: 14, mr: 0.5 }} />
                              Room {classItem.room_number} • {classItem.student_count} students
                            </Typography>
                          </Box>
                        }
                      />
                      <ListItemSecondaryAction>
                        <Box display="flex" gap={1}>
                          <Tooltip title="Plan Lesson">
                            <IconButton
                              onClick={() => handleClassSelect(classItem)}
                              color="primary"
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Mark Complete">
                            <IconButton
                              onClick={() => handleMarkComplete(classItem.id)}
                              color="success"
                              disabled={classItem.preparation_complete}
                            >
                              <CheckIcon />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </ListItemSecondaryAction>
                    </ListItem>
                  );
                })}
              </List>
            </Grid>
            
            <Grid item xs={12} md={6}>
              {selectedClass ? (
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Lesson Plan: {selectedClass.name}
                    </Typography>
                    
                    <TextField
                      label="Lesson Plan"
                      multiline
                      rows={4}
                      fullWidth
                      value={lessonPlan}
                      onChange={(e) => setLessonPlan(e.target.value)}
                      placeholder="Describe today's lesson objectives, activities, and key points..."
                      sx={{ mb: 2 }}
                    />
                    
                    <Typography variant="subtitle2" gutterBottom>
                      Materials Needed:
                    </Typography>
                    <Box display="flex" gap={1} mb={1}>
                      <TextField
                        size="small"
                        placeholder="Add material..."
                        value={newMaterial}
                        onChange={(e) => setNewMaterial(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddMaterial()}
                      />
                      <Button onClick={handleAddMaterial} variant="outlined" size="small">
                        Add
                      </Button>
                    </Box>
                    
                    <Box>
                      {materials.map((material, index) => (
                        <Chip
                          key={index}
                          label={material}
                          onDelete={() => handleRemoveMaterial(index)}
                          sx={{ mr: 1, mb: 1 }}
                        />
                      ))}
                    </Box>
                    
                    <Box display="flex" gap={1} mt={2}>
                      <Button 
                        variant="contained" 
                        onClick={handleSaveLessonPlan}
                        startIcon={<CheckIcon />}
                      >
                        Save Lesson Plan
                      </Button>
                      <Button onClick={() => setSelectedClass(null)}>
                        Cancel
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent>
                    <Box textAlign="center" py={3}>
                      <SchoolIcon color="disabled" sx={{ fontSize: 48, mb: 1 }} />
                      <Typography variant="h6" color="text.secondary">
                        Select a Class
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Click on a class to start planning your lesson
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              )}
            </Grid>
          </Grid>
        )}
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button 
          variant="contained" 
          onClick={() => window.location.href = '/teacher/classes'}
          startIcon={<ScheduleIcon />}
        >
          View Full Schedule
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuickPlanTomorrowDialog;

