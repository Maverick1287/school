import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, FormControl, InputLabel, Select, MenuItem, IconButton, Card,
  CardContent, Chip, Alert, Snackbar, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, FormControlLabel, Switch, Grid
} from '@mui/material';
import {
  Add as AddIcon, Delete as DeleteIcon, Edit as EditIcon,
  FileCopy as CopyIcon, AccessTime as TimeIcon
} from '@mui/icons-material';

interface Period {
  period_number: number;
  period_name: string;
  start_time: string;
  end_time: string;
  is_break: boolean;
  period_type: 'class' | 'lunch' | 'homeroom' | 'activity';
}

interface BellSchedule {
  id?: number;
  schedule_name: string;
  is_default: boolean;
  periods: Period[];
}

const BellScheduleEditor: React.FC = () => {
  const [schedules, setSchedules] = useState<BellSchedule[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<BellSchedule | null>(null);
  const [currentSchedule, setCurrentSchedule] = useState<BellSchedule>({
    schedule_name: '',
    is_default: false,
    periods: []
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  useEffect(() => {
    fetchBellSchedules();
  }, []);

  const fetchBellSchedules = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/admin/bell-schedules', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setSchedules(data.data);
      }
    } catch (error) {
      console.error('Error fetching bell schedules:', error);
      showSnackbar('Error fetching bell schedules', 'error');
    }
  };

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleOpenDialog = (schedule?: BellSchedule) => {
    if (schedule) {
      setEditingSchedule(schedule);
      setCurrentSchedule({ ...schedule });
    } else {
      setEditingSchedule(null);
      setCurrentSchedule({
        schedule_name: 'Default Schedule',
        is_default: false,
        periods: generateDefaultPeriods()
      });
    }
    setOpenDialog(true);
  };

  const generateDefaultPeriods = (): Period[] => {
    return [
      { period_number: 1, period_name: 'Period 1', start_time: '08:00', end_time: '08:50', is_break: false, period_type: 'class' },
      { period_number: 2, period_name: 'Period 2', start_time: '09:00', end_time: '09:50', is_break: false, period_type: 'class' },
      { period_number: 3, period_name: 'Period 3', start_time: '10:00', end_time: '10:50', is_break: false, period_type: 'class' },
      { period_number: 4, period_name: 'Lunch', start_time: '11:00', end_time: '11:40', is_break: true, period_type: 'lunch' },
      { period_number: 5, period_name: 'Period 5', start_time: '11:50', end_time: '12:40', is_break: false, period_type: 'class' },
      { period_number: 6, period_name: 'Period 6', start_time: '12:50', end_time: '13:40', is_break: false, period_type: 'class' },
      { period_number: 7, period_name: 'Period 7', start_time: '13:50', end_time: '14:40', is_break: false, period_type: 'class' },
      { period_number: 8, period_name: 'Homeroom', start_time: '14:50', end_time: '15:20', is_break: false, period_type: 'homeroom' }
    ];
  };

  const handleAddPeriod = () => {
    const newPeriod: Period = {
      period_number: currentSchedule.periods.length + 1,
      period_name: `Period ${currentSchedule.periods.length + 1}`,
      start_time: '08:00',
      end_time: '08:50',
      is_break: false,
      period_type: 'class'
    };
    setCurrentSchedule({
      ...currentSchedule,
      periods: [...currentSchedule.periods, newPeriod]
    });
  };

  const handleDeletePeriod = (index: number) => {
    const updatedPeriods = currentSchedule.periods.filter((_, i) => i !== index);
    // Renumber periods
    updatedPeriods.forEach((period, i) => {
      period.period_number = i + 1;
    });
    setCurrentSchedule({
      ...currentSchedule,
      periods: updatedPeriods
    });
  };

  const handlePeriodChange = (index: number, field: keyof Period, value: any) => {
    const updatedPeriods = [...currentSchedule.periods];
    updatedPeriods[index] = { ...updatedPeriods[index], [field]: value };
    setCurrentSchedule({
      ...currentSchedule,
      periods: updatedPeriods
    });
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = editingSchedule 
        ? `/api/admin/bell-schedules/${editingSchedule.id}`
        : '/api/admin/bell-schedules';
      const method = editingSchedule ? 'PUT' : 'POST';

      // Prepare the data in the format expected by the backend
      const requestData = {
        schedule_name: currentSchedule.schedule_name,
        is_default: currentSchedule.is_default,
        periods: currentSchedule.periods
      };

      console.log('Sending bell schedule data:', requestData);

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      if (data.success) {
        showSnackbar(data.message, 'success');
        fetchBellSchedules();
        setOpenDialog(false);
      } else {
        showSnackbar(data.message || 'Error saving bell schedule', 'error');
      }
    } catch (error) {
      console.error('Error saving bell schedule:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error saving bell schedule';
      showSnackbar(errorMessage, 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this bell schedule?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/bell-schedules/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar(data.message, 'success');
        fetchBellSchedules();
      } else {
        showSnackbar(data.message || 'Error deleting bell schedule', 'error');
      }
    } catch (error) {
      console.error('Error deleting bell schedule:', error);
      showSnackbar('Error deleting bell schedule', 'error');
    }
  };

  const handleCopy = async (id: number) => {
    const targetName = prompt('Enter name for copied schedule:');
    if (!targetName) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/bell-schedules/${id}/copy`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ target_name: targetName })
      });

      const data = await response.json();
      if (data.success) {
        showSnackbar(data.message, 'success');
        fetchBellSchedules();
      } else {
        showSnackbar(data.message || 'Error copying bell schedule', 'error');
      }
    } catch (error) {
      console.error('Error copying bell schedule:', error);
      showSnackbar('Error copying bell schedule', 'error');
    }
  };

  const getPeriodTypeColor = (type: string) => {
    switch (type) {
      case 'lunch': return 'success';
      case 'homeroom': return 'info';
      case 'activity': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight="bold">
          Bell Schedules
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Create Bell Schedule
        </Button>
      </Box>

      {schedules.length === 0 ? (
        <Alert severity="info">
          No bell schedules found. Create your first bell schedule to get started.
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {schedules.map((schedule) => (
            <Grid item xs={12} key={schedule.id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="h6">
                        {schedule.schedule_name}
                      </Typography>
                      {schedule.is_default && (
                        <Chip label="Default" color="primary" size="small" />
                      )}
                    </Box>
                    <Box>
                      <IconButton onClick={() => handleOpenDialog(schedule)} size="small">
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => handleCopy(schedule.id!)} size="small">
                        <CopyIcon />
                      </IconButton>
                      <IconButton onClick={() => handleDelete(schedule.id!)} size="small" color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>
                  
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Period</TableCell>
                          <TableCell>Name</TableCell>
                          <TableCell>Start Time</TableCell>
                          <TableCell>End Time</TableCell>
                          <TableCell>Type</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {schedule.periods.map((period) => (
                          <TableRow key={period.period_number}>
                            <TableCell>{period.period_number}</TableCell>
                            <TableCell>{period.period_name}</TableCell>
                            <TableCell>{period.start_time}</TableCell>
                            <TableCell>{period.end_time}</TableCell>
                            <TableCell>
                              <Chip 
                                label={period.period_type} 
                                size="small" 
                                color={getPeriodTypeColor(period.period_type)}
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Edit/Create Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingSchedule ? 'Edit Bell Schedule' : 'Create Bell Schedule'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Schedule Name"
              value={currentSchedule.schedule_name}
              onChange={(e) => setCurrentSchedule({ ...currentSchedule, schedule_name: e.target.value })}
              sx={{ mb: 2 }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={currentSchedule.is_default}
                  onChange={(e) => setCurrentSchedule({ ...currentSchedule, is_default: e.target.checked })}
                />
              }
              label="Set as default schedule"
              sx={{ mb: 3 }}
            />

            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">Periods</Typography>
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={handleAddPeriod}
              >
                Add Period
              </Button>
            </Box>

            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Start</TableCell>
                    <TableCell>End</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {currentSchedule.periods.map((period, index) => (
                    <TableRow key={index}>
                      <TableCell>{period.period_number}</TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          value={period.period_name}
                          onChange={(e) => handlePeriodChange(index, 'period_name', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="time"
                          value={period.start_time}
                          onChange={(e) => handlePeriodChange(index, 'start_time', e.target.value)}
                          InputLabelProps={{ shrink: true }}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          type="time"
                          value={period.end_time}
                          onChange={(e) => handlePeriodChange(index, 'end_time', e.target.value)}
                          InputLabelProps={{ shrink: true }}
                        />
                      </TableCell>
                      <TableCell>
                        <Select
                          size="small"
                          value={period.period_type}
                          onChange={(e) => handlePeriodChange(index, 'period_type', e.target.value)}
                        >
                          <MenuItem value="class">Class</MenuItem>
                          <MenuItem value="lunch">Lunch</MenuItem>
                          <MenuItem value="homeroom">Homeroom</MenuItem>
                          <MenuItem value="activity">Activity</MenuItem>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <IconButton size="small" onClick={() => handleDeletePeriod(index)} color="error">
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            Save Schedule
          </Button>
        </DialogActions>
      </Dialog>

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

export default BellScheduleEditor;

