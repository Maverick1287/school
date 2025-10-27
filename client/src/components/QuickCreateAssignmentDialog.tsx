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
  Autocomplete,
} from '@mui/material';
import {
  Assignment as AssignmentIcon,
  School as SchoolIcon,
  AccessTime as TimeIcon,
  Save as SaveIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Class {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
}

interface QuickCreateAssignmentDialogProps {
  open: boolean;
  onClose: () => void;
  onAssignmentCreated: () => void;
}

const QuickCreateAssignmentDialog: React.FC<QuickCreateAssignmentDialogProps> = ({
  open,
  onClose,
  onAssignmentCreated,
}) => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    due_date: '',
    due_time: '23:59',
    max_points: 100,
    assignment_type: 'homework',
    selected_classes: [] as number[],
    is_published: false,
  });

  useEffect(() => {
    if (open) {
      fetchClasses();
      // Set default due date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setFormData(prev => ({
        ...prev,
        due_date: tomorrow.toISOString().split('T')[0],
      }));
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

  const handleSave = async () => {
    if (!formData.title.trim()) {
      setError('Assignment title is required');
      return;
    }

    if (formData.selected_classes.length === 0) {
      setError('Please select at least one class');
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const assignmentData = {
        ...formData,
        due_date: `${formData.due_date}T${formData.due_time}:00`,
      };

      await axios.post('/api/teacher/assignments', assignmentData);
      
      onAssignmentCreated();
      onClose();
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        due_date: '',
        due_time: '23:59',
        max_points: 100,
        assignment_type: 'homework',
        selected_classes: [],
        is_published: false,
      });
    } catch (error) {
      console.error('Error creating assignment:', error);
      setError('Failed to create assignment');
    } finally {
      setSaving(false);
    }
  };

  const assignmentTypes = [
    { value: 'homework', label: 'Homework' },
    { value: 'quiz', label: 'Quiz' },
    { value: 'test', label: 'Test' },
    { value: 'project', label: 'Project' },
    { value: 'essay', label: 'Essay' },
    { value: 'lab', label: 'Lab Report' },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <AssignmentIcon color="primary" />
          <Typography variant="h6">Create Assignment</Typography>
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
            <Grid item xs={12}>
              <TextField
                label="Assignment Title"
                fullWidth
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter assignment title..."
                required
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                label="Description"
                multiline
                rows={3}
                fullWidth
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe the assignment requirements..."
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Assignment Type</InputLabel>
                <Select
                  value={formData.assignment_type}
                  onChange={(e) => handleInputChange('assignment_type', e.target.value)}
                  label="Assignment Type"
                >
                  {assignmentTypes.map((type) => (
                    <MenuItem key={type.value} value={type.value}>
                      {type.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Max Points"
                type="number"
                fullWidth
                value={formData.max_points}
                onChange={(e) => handleInputChange('max_points', parseInt(e.target.value))}
                inputProps={{ min: 1, max: 1000 }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Due Date"
                type="date"
                fullWidth
                value={formData.due_date}
                onChange={(e) => handleInputChange('due_date', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Due Time"
                type="time"
                fullWidth
                value={formData.due_time}
                onChange={(e) => handleInputChange('due_time', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Assign to Classes:
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={1}>
                {classes.map((classItem) => (
                  <Chip
                    key={classItem.id}
                    label={`${classItem.name} (${classItem.subject})`}
                    color={formData.selected_classes.includes(classItem.id) ? 'primary' : 'default'}
                    onClick={() => handleClassToggle(classItem.id)}
                    clickable
                    variant={formData.selected_classes.includes(classItem.id) ? 'filled' : 'outlined'}
                  />
                ))}
              </Box>
            </Grid>
            
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.is_published}
                    onChange={(e) => handleInputChange('is_published', e.target.checked)}
                  />
                }
                label="Publish immediately (visible to students)"
              />
            </Grid>
          </Grid>
        )}
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>
          Cancel
        </Button>
        <Button 
          variant="contained" 
          onClick={handleSave}
          disabled={saving || !formData.title.trim() || formData.selected_classes.length === 0}
          startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
        >
          {saving ? 'Creating...' : 'Create Assignment'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuickCreateAssignmentDialog;

