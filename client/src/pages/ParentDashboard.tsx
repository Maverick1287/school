import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  List,
  ListItem,
  ListItemText,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  People as PeopleIcon,
  Schedule as ScheduleIcon,
  Grade as GradeIcon,
  ExpandMore as ExpandMoreIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Child {
  id: number;
  first_name: string;
  last_name: string;
  student_id: string;
  grade_level: string;
  class_name: string;
  subject: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
}

const ParentDashboard: React.FC = () => {
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChildren();
  }, []);

  const fetchChildren = async () => {
    try {
      const response = await axios.get('/api/parent/children');
      setChildren(response.data);
    } catch (error) {
      console.error('Error fetching children:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDayColor = (day: string) => {
    const colors: { [key: string]: string } = {
      Monday: 'primary',
      Tuesday: 'secondary',
      Wednesday: 'success',
      Thursday: 'warning',
      Friday: 'error',
    };
    return colors[day] || 'default';
  };

  const groupChildrenByStudent = (children: Child[]) => {
    const grouped: { [key: string]: Child[] } = {};
    children.forEach(child => {
      const key = `${child.first_name} ${child.last_name}`;
      if (!grouped[key]) {
        grouped[key] = [];
      }
      grouped[key].push(child);
    });
    return grouped;
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  const groupedChildren = groupChildrenByStudent(children);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Parent Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <PeopleIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">My Children's Schedules</Typography>
              </Box>
              {Object.keys(groupedChildren).length === 0 ? (
                <Typography color="text.secondary">No children enrolled</Typography>
              ) : (
                <Box>
                  {Object.entries(groupedChildren).map(([childName, childClasses]) => (
                    <Accordion key={childName} sx={{ mb: 1 }}>
                      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography variant="h6">{childName}</Typography>
                        <Chip 
                          label={`${childClasses[0].grade_level} Grade`} 
                          color="primary" 
                          size="small" 
                          sx={{ ml: 2 }}
                        />
                      </AccordionSummary>
                      <AccordionDetails>
                        <List>
                          {childClasses.map((classItem, index) => (
                            <ListItem key={index} divider>
                              <ListItemText
                                primary={`${classItem.class_name} - ${classItem.subject}`}
                                secondary={`Room: ${classItem.class_name.includes('Room') ? classItem.class_name.split(' ').pop() : 'TBD'}`}
                              />
                              <Box display="flex" alignItems="center" gap={1}>
                                <Chip
                                  label={classItem.day_of_week}
                                  color={getDayColor(classItem.day_of_week) as any}
                                  size="small"
                                />
                                <Typography variant="body2">
                                  {classItem.start_time} - {classItem.end_time}
                                </Typography>
                              </Box>
                            </ListItem>
                          ))}
                        </List>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <ScheduleIcon color="secondary" sx={{ mr: 1 }} />
                <Typography variant="h6">Attendance Tracking</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Monitor your children's attendance and punctuality
              </Typography>
              <Button variant="outlined" size="small" href="/parent/attendance">
                View Attendance Records
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <GradeIcon color="info" sx={{ mr: 1 }} />
                <Typography variant="h6">Academic Progress</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                View grades and academic performance
              </Typography>
              <Button variant="outlined" size="small" href="/parent/grades">
                View Grades
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ParentDashboard;