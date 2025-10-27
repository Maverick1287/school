import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Grid,
  Chip,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material';
import {
  People as PeopleIcon,
  CheckCircle as PresentIcon,
  Cancel as AbsentIcon,
  Schedule as LateIcon,
  AccessTime as EarlyIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  student_id: string;
}

interface Class {
  id: number;
  name: string;
  subject: string;
}

interface AttendanceRecord {
  student_id: number;
  status: 'present' | 'absent' | 'late' | 'early';
  notes?: string;
}

interface QuickAttendanceDialogProps {
  open: boolean;
  onClose: () => void;
  onAttendanceRecorded: () => void;
}

const QuickAttendanceDialog: React.FC<QuickAttendanceDialogProps> = ({
  open,
  onClose,
  onAttendanceRecorded,
}) => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      fetchClasses();
      setSelectedDate(new Date().toISOString().split('T')[0]);
    }
  }, [open]);

  useEffect(() => {
    if (selectedClass) {
      fetchStudents();
    }
  }, [selectedClass]);

  const fetchClasses = async () => {
    try {
      const response = await axios.get('/api/teacher/classes');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
      setError('Failed to fetch classes');
    }
  };

  const fetchStudents = async () => {
    if (!selectedClass) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`/api/classes/${selectedClass}/students`);
      setStudents(response.data);
      
      // Initialize attendance records for all students
      const initialRecords: AttendanceRecord[] = response.data.map((student: Student) => ({
        student_id: student.id,
        status: 'present' as const,
        notes: '',
      }));
      setAttendanceRecords(initialRecords);
    } catch (error) {
      console.error('Error fetching students:', error);
      setError('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (studentId: number, status: 'present' | 'absent' | 'late' | 'early') => {
    setAttendanceRecords(prev => 
      prev.map(record => 
        record.student_id === studentId 
          ? { ...record, status }
          : record
      )
    );
  };

  const handleNotesChange = (studentId: number, notes: string) => {
    setAttendanceRecords(prev => 
      prev.map(record => 
        record.student_id === studentId 
          ? { ...record, notes }
          : record
      )
    );
  };

  const handleSaveAttendance = async () => {
    if (!selectedClass || attendanceRecords.length === 0) return;

    setSaving(true);
    setError(null);

    try {
      // Record attendance for each student
      const promises = attendanceRecords.map(record => 
        axios.post('/api/attendance', {
          studentId: record.student_id,
          classId: selectedClass,
          date: selectedDate,
          status: record.status,
          notes: record.notes || '',
        })
      );

      await Promise.all(promises);
      
      onAttendanceRecorded();
      onClose();
    } catch (error: any) {
      console.error('Error recording attendance:', error);
      setError(error.response?.data?.message || 'Failed to record attendance');
    } finally {
      setSaving(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'success';
      case 'absent': return 'error';
      case 'late': return 'warning';
      case 'early': return 'info';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present': return <PresentIcon />;
      case 'absent': return <AbsentIcon />;
      case 'late': return <LateIcon />;
      case 'early': return <EarlyIcon />;
      default: return <PresentIcon />;
    }
  };

  const getStatusCounts = () => {
    const counts = {
      present: 0,
      absent: 0,
      late: 0,
      early: 0,
    };
    
    attendanceRecords.forEach(record => {
      counts[record.status]++;
    });
    
    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <PeopleIcon />
          Quick Attendance Recording
        </Box>
      </DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Select Class</InputLabel>
              <Select
                value={selectedClass || ''}
                onChange={(e) => setSelectedClass(e.target.value as number)}
                label="Select Class"
              >
                {classes.map((cls) => (
                  <MenuItem key={cls.id} value={cls.id}>
                    {cls.name} - {cls.subject}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>

        {selectedClass && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Attendance Summary
            </Typography>
            <Box display="flex" gap={1} mb={2}>
              <Chip
                icon={<PresentIcon />}
                label={`Present: ${statusCounts.present}`}
                color="success"
                size="small"
              />
              <Chip
                icon={<AbsentIcon />}
                label={`Absent: ${statusCounts.absent}`}
                color="error"
                size="small"
              />
              <Chip
                icon={<LateIcon />}
                label={`Late: ${statusCounts.late}`}
                color="warning"
                size="small"
              />
              <Chip
                icon={<EarlyIcon />}
                label={`Early: ${statusCounts.early}`}
                color="info"
                size="small"
              />
            </Box>

            {loading ? (
              <Box display="flex" justifyContent="center" py={4}>
                <CircularProgress />
              </Box>
            ) : (
              <TableContainer component={Paper} elevation={1}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Student</TableCell>
                      <TableCell align="center">Status</TableCell>
                      <TableCell>Notes</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {students.map((student) => {
                      const record = attendanceRecords.find(r => r.student_id === student.id);
                      return (
                        <TableRow key={student.id}>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {student.first_name} {student.last_name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              ID: {student.student_id}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Box display="flex" gap={0.5}>
                              {['present', 'absent', 'late', 'early'].map((status) => (
                                <IconButton
                                  key={status}
                                  size="small"
                                  color={record?.status === status ? getStatusColor(status) as any : 'default'}
                                  onClick={() => handleStatusChange(student.id, status as any)}
                                  title={`Mark as ${status}`}
                                >
                                  {getStatusIcon(status)}
                                </IconButton>
                              ))}
                            </Box>
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              placeholder="Notes (optional)"
                              value={record?.notes || ''}
                              onChange={(e) => handleNotesChange(student.id, e.target.value)}
                              fullWidth
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>
          Cancel
        </Button>
        <Button
          onClick={handleSaveAttendance}
          variant="contained"
          disabled={saving || !selectedClass || students.length === 0}
          startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
        >
          {saving ? 'Recording...' : 'Record Attendance'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuickAttendanceDialog;
