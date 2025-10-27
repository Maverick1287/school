import React, { useState } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, IconButton, Dialog, DialogTitle, DialogContent,
  DialogActions, Button, FormControl, InputLabel, Select, MenuItem, TextField,
  Tooltip
} from '@mui/material';
import {
  Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon
} from '@mui/icons-material';

interface ScheduleEntry {
  id?: number;
  grade_level: number;
  subject: string;
  teacher_id: number | null;
  teacher_name: string | null;
  classroom: string;
  day_of_week: string;
  period_number: number;
  period_type: string;
  is_fixed: boolean;
}

interface Teacher {
  id: number;
  first_name: string;
  last_name: string;
}

interface ScheduleGridProps {
  gradeLevel: number;
  schedules: ScheduleEntry[];
  periods: Array<{ period_number: number; period_name: string; period_type: string }>;
  teachers: Teacher[];
  onUpdate: () => void;
  onDelete: (id: number) => void;
  onAdd: (entry: Partial<ScheduleEntry>) => void;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const SUBJECTS = ['Math', 'English', 'Science', 'Social Studies', 'Computer Science', 'PE', 'Art', 'Music'];

const ScheduleGrid: React.FC<ScheduleGridProps> = ({
  gradeLevel,
  schedules,
  periods,
  teachers,
  onUpdate,
  onDelete,
  onAdd
}) => {
  const [editDialog, setEditDialog] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ScheduleEntry | null>(null);
  const [addDialog, setAddDialog] = useState(false);
  const [addingEntry, setAddingEntry] = useState<Partial<ScheduleEntry>>({
    grade_level: gradeLevel,
    subject: '',
    teacher_id: null,
    classroom: '',
    day_of_week: 'Monday',
    period_number: 1,
    period_type: 'class',
    is_fixed: false
  });

  const getScheduleForSlot = (day: string, period: number): ScheduleEntry | undefined => {
    return schedules.find(s => s.day_of_week === day && s.period_number === period);
  };

  const handleEditClick = (entry: ScheduleEntry) => {
    setEditingEntry({ ...entry });
    setEditDialog(true);
  };

  const handleAddClick = (day: string, period: number) => {
    setAddingEntry({
      grade_level: gradeLevel,
      subject: '',
      teacher_id: null,
      classroom: '',
      day_of_week: day,
      period_number: period,
      period_type: 'class',
      is_fixed: false
    });
    setAddDialog(true);
  };

  const handleSaveEdit = async () => {
    if (!editingEntry) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/schedule/${editingEntry.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          subject: editingEntry.subject,
          teacher_id: editingEntry.teacher_id,
          classroom: editingEntry.classroom,
          day_of_week: editingEntry.day_of_week,
          period_number: editingEntry.period_number
        })
      });

      const data = await response.json();
      if (data.success) {
        onUpdate();
        setEditDialog(false);
      } else {
        alert(data.message || 'Error updating schedule');
      }
    } catch (error) {
      console.error('Error updating schedule:', error);
      alert('Error updating schedule');
    }
  };

  const handleSaveAdd = () => {
    onAdd(addingEntry);
    setAddDialog(false);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this schedule entry?')) {
      return;
    }
    onDelete(id);
  };

  const getCellColor = (entry: ScheduleEntry | undefined) => {
    if (!entry) return 'transparent';
    if (entry.period_type === 'lunch') return '#c8e6c9';
    if (entry.period_type === 'homeroom') return '#bbdefb';
    if (entry.period_type === 'activity') return '#fff9c4';
    return '#e3f2fd';
  };

  const getCellBorderColor = (entry: ScheduleEntry | undefined) => {
    if (!entry) return '#e0e0e0';
    return '#1976d2';
  };

  return (
    <Box>
      <TableContainer component={Paper} sx={{ maxHeight: 600 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', minWidth: 100 }}>
                Period
              </TableCell>
              {DAYS.map((day) => (
                <TableCell key={day} sx={{ fontWeight: 'bold', minWidth: 150 }} align="center">
                  {day}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {periods.map((period) => (
              <TableRow key={period.period_number}>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>
                  <Box>
                    <Typography variant="body2">{period.period_name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Period {period.period_number}
                    </Typography>
                  </Box>
                </TableCell>
                {DAYS.map((day) => {
                  const entry = getScheduleForSlot(day, period.period_number);
                  return (
                    <TableCell
                      key={`${day}-${period.period_number}`}
                      sx={{
                        bgcolor: getCellColor(entry),
                        border: `2px solid ${getCellBorderColor(entry)}`,
                        cursor: entry ? 'pointer' : 'default',
                        '&:hover': {
                          opacity: 0.8
                        }
                      }}
                      onClick={() => entry && handleEditClick(entry)}
                    >
                      {entry ? (
                        <Box>
                          <Tooltip title={`${entry.subject} - ${entry.teacher_name || 'No teacher'} - Room ${entry.classroom}`}>
                            <Box>
                              <Typography variant="body2" fontWeight="bold" noWrap>
                                {entry.subject}
                              </Typography>
                              <Typography variant="caption" display="block" noWrap>
                                {entry.teacher_name || 'No teacher'}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" noWrap>
                                Room {entry.classroom}
                              </Typography>
                              {entry.is_fixed && (
                                <Chip label="Fixed" size="small" sx={{ mt: 0.5 }} />
                              )}
                            </Box>
                          </Tooltip>
                          {!entry.is_fixed && (
                            <Box display="flex" gap={0.5} mt={0.5}>
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditClick(entry);
                                }}
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(entry.id!);
                                }}
                                color="error"
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          )}
                        </Box>
                      ) : (
                        <Box textAlign="center">
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddClick(day, period.period_number);
                            }}
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Dialog */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Schedule Entry</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Subject</InputLabel>
              <Select
                value={editingEntry?.subject || ''}
                onChange={(e) => setEditingEntry(editingEntry ? { ...editingEntry, subject: e.target.value } : null)}
                label="Subject"
              >
                {SUBJECTS.map((subject) => (
                  <MenuItem key={subject} value={subject}>
                    {subject}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Teacher</InputLabel>
              <Select
                value={editingEntry?.teacher_id || ''}
                onChange={(e) => setEditingEntry(editingEntry ? { ...editingEntry, teacher_id: e.target.value as number } : null)}
                label="Teacher"
              >
                <MenuItem value="">
                  <em>No teacher</em>
                </MenuItem>
                {teachers.map((teacher) => (
                  <MenuItem key={teacher.id} value={teacher.id}>
                    {teacher.first_name} {teacher.last_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Classroom"
              value={editingEntry?.classroom || ''}
              onChange={(e) => setEditingEntry(editingEntry ? { ...editingEntry, classroom: e.target.value } : null)}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Dialog */}
      <Dialog open={addDialog} onClose={() => setAddDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Schedule Entry</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Subject</InputLabel>
              <Select
                value={addingEntry.subject || ''}
                onChange={(e) => setAddingEntry({ ...addingEntry, subject: e.target.value })}
                label="Subject"
              >
                {SUBJECTS.map((subject) => (
                  <MenuItem key={subject} value={subject}>
                    {subject}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Teacher</InputLabel>
              <Select
                value={addingEntry.teacher_id || ''}
                onChange={(e) => setAddingEntry({ ...addingEntry, teacher_id: e.target.value as number })}
                label="Teacher"
              >
                <MenuItem value="">
                  <em>No teacher</em>
                </MenuItem>
                {teachers.map((teacher) => (
                  <MenuItem key={teacher.id} value={teacher.id}>
                    {teacher.first_name} {teacher.last_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Classroom"
              value={addingEntry.classroom || ''}
              onChange={(e) => setAddingEntry({ ...addingEntry, classroom: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveAdd} variant="contained">
            Add Entry
          </Button>
        </DialogActions>
      </Dialog>

      {/* Legend */}
      <Box mt={2} display="flex" gap={2} flexWrap="wrap">
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ width: 20, height: 20, bgcolor: '#e3f2fd', border: '1px solid #1976d2' }} />
          <Typography variant="caption">Regular Class</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ width: 20, height: 20, bgcolor: '#c8e6c9', border: '1px solid #1976d2' }} />
          <Typography variant="caption">Lunch</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ width: 20, height: 20, bgcolor: '#bbdefb', border: '1px solid #1976d2' }} />
          <Typography variant="caption">Homeroom</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ width: 20, height: 20, bgcolor: '#fff9c4', border: '1px solid #1976d2' }} />
          <Typography variant="caption">Activity</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ScheduleGrid;


