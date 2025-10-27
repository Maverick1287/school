import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Tabs, Tab, Button, Card, CardContent, FormControl,
  InputLabel, Select, MenuItem, CircularProgress, Alert, Snackbar
} from '@mui/material';
import {
  PlayArrow as GenerateIcon, Download as DownloadIcon
} from '@mui/icons-material';
import BellScheduleEditor from '../../components/admin/BellScheduleEditor';
import TeacherSubjectManager from '../../components/admin/TeacherSubjectManager';
import GradeRequirementsForm from '../../components/admin/GradeRequirementsForm';
import ScheduleGrid from '../../components/admin/ScheduleGrid';
import ConflictPanel from '../../components/admin/ConflictPanel';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};

const ScheduleBuilder: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [selectedGrade, setSelectedGrade] = useState(1);
  const [schedules, setSchedules] = useState([]);
  const [conflicts, setConflicts] = useState([]);
  const [periods, setPeriods] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  const SEMESTER = 'Fall 2025';
  const ACADEMIC_YEAR = '2025-2026';
  const GRADE_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  useEffect(() => {
    fetchScheduleData();
    fetchPeriods();
    fetchTeachers();
  }, [selectedGrade]);

  const fetchScheduleData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `/api/admin/schedule?grade_level=${selectedGrade}&semester=${SEMESTER}&academic_year=${ACADEMIC_YEAR}`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      const data = await response.json();
      if (data.success) {
        setSchedules(data.data);
      }
    } catch (error) {
      console.error('Error fetching schedules:', error);
    }
  };

  const fetchConflicts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `/api/admin/schedule/conflicts?grade_level=${selectedGrade}&semester=${SEMESTER}&academic_year=${ACADEMIC_YEAR}`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      const data = await response.json();
      if (data.success) {
        setConflicts(data.data);
      }
    } catch (error) {
      console.error('Error fetching conflicts:', error);
    }
  };

  const fetchPeriods = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/bell-schedules', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success && data.data.length > 0) {
        const defaultSchedule = data.data.find((s: any) => s.is_default) || data.data[0];
        setPeriods(defaultSchedule.periods || []);
      }
    } catch (error) {
      console.error('Error fetching periods:', error);
    }
  };

  const fetchTeachers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/teachers/subjects', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setTeachers(data.data);
      }
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleGenerateSchedule = async () => {
    if (!window.confirm(`Generate schedule for Grade ${selectedGrade}? This will replace any existing schedule.`)) {
      return;
    }

    setGenerating(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/schedule/generate', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          grade_level: selectedGrade,
          semester: SEMESTER,
          academic_year: ACADEMIC_YEAR
        })
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar('Schedule generated successfully!', 'success');
        fetchScheduleData();
        fetchConflicts();
      } else {
        showSnackbar(data.error || 'Error generating schedule', 'error');
      }
    } catch (error) {
      console.error('Error generating schedule:', error);
      showSnackbar('Error generating schedule', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteScheduleEntry = async (id: number) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/schedule/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar('Schedule entry deleted', 'success');
        fetchScheduleData();
        fetchConflicts();
      } else {
        showSnackbar(data.message || 'Error deleting entry', 'error');
      }
    } catch (error) {
      console.error('Error deleting schedule entry:', error);
      showSnackbar('Error deleting entry', 'error');
    }
  };

  const handleAddScheduleEntry = async (entry: any) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/schedule', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...entry,
          semester: SEMESTER,
          academic_year: ACADEMIC_YEAR
        })
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar('Schedule entry added', 'success');
        fetchScheduleData();
        fetchConflicts();
      } else {
        showSnackbar(data.message || 'Error adding entry', 'error');
      }
    } catch (error) {
      console.error('Error adding schedule entry:', error);
      showSnackbar('Error adding entry', 'error');
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Schedule Builder
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Build and manage school schedules for {SEMESTER} ({ACADEMIC_YEAR})
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="1. Bell Schedule" />
          <Tab label="2. Teachers" />
          <Tab label="3. Requirements" />
          <Tab label="4. Generate Schedule" />
          <Tab label="5. View Conflicts" />
        </Tabs>
      </Card>

      {/* Tab Panels */}
      <TabPanel value={tabValue} index={0}>
        <BellScheduleEditor />
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <TeacherSubjectManager />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <GradeRequirementsForm />
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Box>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Schedule Generation
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Select a grade level and generate the schedule automatically based on requirements and teacher assignments.
              </Typography>

              <Box display="flex" gap={2} alignItems="center" mb={2}>
                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Grade Level</InputLabel>
                  <Select
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(e.target.value as number)}
                    label="Grade Level"
                  >
                    {GRADE_LEVELS.map((grade) => (
                      <MenuItem key={grade} value={grade}>
                        Grade {grade}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Button
                  variant="contained"
                  startIcon={generating ? <CircularProgress size={20} color="inherit" /> : <GenerateIcon />}
                  onClick={handleGenerateSchedule}
                  disabled={generating}
                  size="large"
                >
                  {generating ? 'Generating...' : 'Generate Schedule'}
                </Button>
              </Box>

              {generating && (
                <Alert severity="info">
                  Generating schedule for Grade {selectedGrade}. This may take a moment...
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Schedule Grid */}
          {schedules.length > 0 ? (
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Schedule for Grade {selectedGrade}
                </Typography>
                <ScheduleGrid
                  gradeLevel={selectedGrade}
                  schedules={schedules}
                  periods={periods}
                  teachers={teachers}
                  onUpdate={fetchScheduleData}
                  onDelete={handleDeleteScheduleEntry}
                  onAdd={handleAddScheduleEntry}
                />
              </CardContent>
            </Card>
          ) : (
            <Alert severity="info">
              No schedule generated yet for Grade {selectedGrade}. Click "Generate Schedule" to create one.
            </Alert>
          )}
        </Box>
      </TabPanel>

      <TabPanel value={tabValue} index={4}>
        <Card>
          <CardContent>
            <ConflictPanel
              conflicts={conflicts}
              onRefresh={() => {
                fetchConflicts();
                fetchScheduleData();
              }}
            />
          </CardContent>
        </Card>
      </TabPanel>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ScheduleBuilder;

