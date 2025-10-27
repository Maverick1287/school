import React from 'react';
import {
  Box, Typography, Paper, Alert, List, ListItem, ListItemText, Chip, IconButton
} from '@mui/material';
import {
  Warning as WarningIcon, Error as ErrorIcon, Info as InfoIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';

interface Conflict {
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  entry?: any;
  entry1?: any;
  entry2?: any;
}

interface ConflictPanelProps {
  conflicts: Conflict[];
  onRefresh: () => void;
}

const ConflictPanel: React.FC<ConflictPanelProps> = ({ conflicts, onRefresh }) => {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <ErrorIcon color="error" />;
      case 'high':
        return <WarningIcon color="warning" />;
      case 'medium':
        return <InfoIcon color="info" />;
      default:
        return <InfoIcon color="action" />;
    }
  };

  const getSeverityColor = (severity: string): 'error' | 'warning' | 'info' | 'default' => {
    switch (severity) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      default:
        return 'default';
    }
  };

  const getConflictTypeLabel = (type: string) => {
    switch (type) {
      case 'teacher_double_booked':
        return 'Teacher Double-Booked';
      case 'classroom_double_booked':
        return 'Classroom Conflict';
      case 'no_classroom_available':
        return 'No Classroom Available';
      case 'assignment_error':
        return 'Assignment Error';
      default:
        return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
  };

  const criticalConflicts = conflicts.filter(c => c.severity === 'critical');
  const highConflicts = conflicts.filter(c => c.severity === 'high');
  const otherConflicts = conflicts.filter(c => c.severity !== 'critical' && c.severity !== 'high');

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold">
          Schedule Conflicts
        </Typography>
        <IconButton onClick={onRefresh} size="small">
          <RefreshIcon />
        </IconButton>
      </Box>

      {conflicts.length === 0 ? (
        <Alert severity="success" icon={<InfoIcon />}>
          <Typography variant="body1" fontWeight="bold">
            No conflicts detected!
          </Typography>
          <Typography variant="body2">
            Your schedule is valid and ready to use.
          </Typography>
        </Alert>
      ) : (
        <Box>
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body1" fontWeight="bold">
              {conflicts.length} conflict{conflicts.length > 1 ? 's' : ''} detected
            </Typography>
            <Typography variant="body2">
              {criticalConflicts.length} critical, {highConflicts.length} high priority
            </Typography>
          </Alert>

          {/* Critical Conflicts */}
          {criticalConflicts.length > 0 && (
            <Paper sx={{ mb: 2, p: 2, bgcolor: '#ffebee' }}>
              <Typography variant="subtitle1" fontWeight="bold" color="error" gutterBottom>
                Critical Conflicts ({criticalConflicts.length})
              </Typography>
              <List dense>
                {criticalConflicts.map((conflict, index) => (
                  <ListItem key={index} sx={{ alignItems: 'flex-start' }}>
                    <Box mr={1} mt={0.5}>
                      {getSeverityIcon(conflict.severity)}
                    </Box>
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="body2" fontWeight="bold">
                            {getConflictTypeLabel(conflict.type)}
                          </Typography>
                          <Chip
                            label={conflict.severity.toUpperCase()}
                            size="small"
                            color={getSeverityColor(conflict.severity)}
                          />
                        </Box>
                      }
                      secondary={
                        <Typography variant="body2" color="text.primary" sx={{ mt: 0.5 }}>
                          {conflict.description}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}

          {/* High Priority Conflicts */}
          {highConflicts.length > 0 && (
            <Paper sx={{ mb: 2, p: 2, bgcolor: '#fff8e1' }}>
              <Typography variant="subtitle1" fontWeight="bold" color="warning.main" gutterBottom>
                High Priority Conflicts ({highConflicts.length})
              </Typography>
              <List dense>
                {highConflicts.map((conflict, index) => (
                  <ListItem key={index} sx={{ alignItems: 'flex-start' }}>
                    <Box mr={1} mt={0.5}>
                      {getSeverityIcon(conflict.severity)}
                    </Box>
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="body2" fontWeight="bold">
                            {getConflictTypeLabel(conflict.type)}
                          </Typography>
                          <Chip
                            label={conflict.severity.toUpperCase()}
                            size="small"
                            color={getSeverityColor(conflict.severity)}
                          />
                        </Box>
                      }
                      secondary={
                        <Typography variant="body2" color="text.primary" sx={{ mt: 0.5 }}>
                          {conflict.description}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}

          {/* Other Conflicts */}
          {otherConflicts.length > 0 && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Other Issues ({otherConflicts.length})
              </Typography>
              <List dense>
                {otherConflicts.map((conflict, index) => (
                  <ListItem key={index} sx={{ alignItems: 'flex-start' }}>
                    <Box mr={1} mt={0.5}>
                      {getSeverityIcon(conflict.severity)}
                    </Box>
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="body2" fontWeight="bold">
                            {getConflictTypeLabel(conflict.type)}
                          </Typography>
                          <Chip
                            label={conflict.severity.toUpperCase()}
                            size="small"
                            color={getSeverityColor(conflict.severity)}
                          />
                        </Box>
                      }
                      secondary={
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {conflict.description}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}
        </Box>
      )}
    </Box>
  );
};

export default ConflictPanel;


