import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Grid, Card, CardContent, Button, CircularProgress,
  Alert, Chip
} from '@mui/material';
import {
  CalendarMonth as CalendarIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
  Build as BuildIcon,
  Download as DownloadIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface DashboardStats {
  totalSchedules: number;
  totalConflicts: number;
  completionPercentage: number;
  gradesCovered: number;
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalSchedules: 0,
    totalConflicts: 0,
    completionPercentage: 0,
    gradesCovered: 0
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch schedules
      const scheduleRes = await fetch('/api/admin/schedule', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const scheduleData = await scheduleRes.json();
      
      // Fetch conflicts
      const conflictsRes = await fetch('/api/admin/schedule/conflicts', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const conflictsData = await conflictsRes.json();
      
      const schedules = scheduleData.data || [];
      const conflicts = conflictsData.data || [];
      
      // Calculate stats
      const grades = new Set(schedules.map((s: any) => s.grade_level));
      
      setStats({
        totalSchedules: schedules.length,
        totalConflicts: conflicts.length,
        completionPercentage: schedules.length > 0 ? Math.round((schedules.length / 350) * 100) : 0,
        gradesCovered: grades.size
      });
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Administrator Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage school schedules, teachers, and requirements
        </Typography>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Schedules
                  </Typography>
                  <Typography variant="h4" fontWeight="bold">
                    {loading ? <CircularProgress size={24} /> : stats.totalSchedules}
                  </Typography>
                </Box>
                <CalendarIcon color="primary" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Conflicts
                  </Typography>
                  <Typography variant="h4" fontWeight="bold" color={stats.totalConflicts > 0 ? 'error.main' : 'success.main'}>
                    {loading ? <CircularProgress size={24} /> : stats.totalConflicts}
                  </Typography>
                </Box>
                {stats.totalConflicts > 0 ? (
                  <WarningIcon color="error" sx={{ fontSize: 40 }} />
                ) : (
                  <CheckIcon color="success" sx={{ fontSize: 40 }} />
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Completion
                  </Typography>
                  <Typography variant="h4" fontWeight="bold">
                    {loading ? <CircularProgress size={24} /> : `${stats.completionPercentage}%`}
                  </Typography>
                </Box>
                <CheckIcon color="primary" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Grades Covered
                  </Typography>
                  <Typography variant="h4" fontWeight="bold">
                    {loading ? <CircularProgress size={24} /> : `${stats.gradesCovered}/12`}
                  </Typography>
                </Box>
                <CalendarIcon color="primary" sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Conflict Alert */}
      {!loading && stats.totalConflicts > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Typography variant="body1" fontWeight="bold" gutterBottom>
            {stats.totalConflicts} scheduling conflict{stats.totalConflicts > 1 ? 's' : ''} detected!
          </Typography>
          <Typography variant="body2">
            Please review and resolve conflicts in the Schedule Builder.
          </Typography>
        </Alert>
      )}

      {/* Quick Actions */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<BuildIcon />}
                onClick={() => navigate('/admin/schedule-builder')}
                sx={{ py: 2 }}
              >
                Schedule Builder
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<WarningIcon />}
                onClick={() => navigate('/admin/schedule-builder?tab=conflicts')}
                sx={{ py: 2 }}
              >
                View Conflicts
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<CalendarIcon />}
                onClick={() => navigate('/admin/schedule-builder?tab=bell-schedule')}
                sx={{ py: 2 }}
              >
                Bell Schedules
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<DownloadIcon />}
                sx={{ py: 2 }}
              >
                Export Schedules
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Getting Started Guide */}
      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Getting Started with Schedule Builder
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Follow these steps to build your school schedule:
          </Typography>
          <Box component="ol" sx={{ pl: 2 }}>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body2">
                <strong>Step 1: Bell Schedule Setup</strong> - Define period times, lunch, homeroom, and activities
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body2">
                <strong>Step 2: Teacher Configuration</strong> - Assign subjects and grade levels to teachers
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body2">
                <strong>Step 3: Grade Requirements</strong> - Define required classes per week for each grade
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body2">
                <strong>Step 4: Generate Schedule</strong> - Automatically generate schedules with manual adjustments
              </Typography>
            </Box>
            <Box component="li" sx={{ mb: 1 }}>
              <Typography variant="body2">
                <strong>Step 5: Review & Export</strong> - Validate, resolve conflicts, and export printable schedules
              </Typography>
            </Box>
          </Box>
          <Box mt={3}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<BuildIcon />}
              onClick={() => navigate('/admin/schedule-builder')}
            >
              Open Schedule Builder
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AdminDashboard;

