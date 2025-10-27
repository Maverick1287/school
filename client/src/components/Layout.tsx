import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  People as PeopleIcon,
  Grade as GradeIcon,
  Schedule as ScheduleIcon,
  ExitToApp as LogoutIcon,
  Build as BuildIcon,
  AdminPanelSettings as AdminIcon,
  Message as MessageIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getMenuItems = () => {
    if (!user) return [];

    const baseItems = [
      { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    ];

    if (user.role === 'admin') {
      return [
        ...baseItems,
        { text: 'Admin Dashboard', icon: <AdminIcon />, path: '/admin' },
        { text: 'Schedule Builder', icon: <BuildIcon />, path: '/admin/schedule-builder' },
        { text: 'My Classes', icon: <SchoolIcon />, path: '/teacher/classes' },
        { text: 'Assignments', icon: <AssignmentIcon />, path: '/teacher/assignments' },
        { text: 'Gradebook', icon: <GradeIcon />, path: '/teacher/gradebook' },
        { text: 'Attendance', icon: <PeopleIcon />, path: '/teacher/attendance' },
        { text: 'Schedule Management', icon: <ScheduleIcon />, path: '/teacher/schedule' },
      ];
    }

    if (user.role === 'teacher') {
      return [
        ...baseItems,
        { text: 'My Classes', icon: <SchoolIcon />, path: '/teacher/classes' },
        { text: 'Assignments', icon: <AssignmentIcon />, path: '/teacher/assignments' },
        { text: 'Gradebook', icon: <GradeIcon />, path: '/teacher/gradebook' },
        { text: 'Attendance', icon: <PeopleIcon />, path: '/teacher/attendance' },
        { text: 'Schedule Management', icon: <ScheduleIcon />, path: '/teacher/schedule' },
        { text: 'Messaging', icon: <MessageIcon />, path: '/teacher/messaging' },
      ];
    }

    if (user.role === 'student') {
      return [
        ...baseItems,
        { text: 'My Schedule', icon: <ScheduleIcon />, path: '/student/schedule' },
        { text: 'My Grades', icon: <GradeIcon />, path: '/student/grades' },
        { text: 'Report Card', icon: <AssignmentIcon />, path: '/student/report-card' },
      ];
    }

    if (user.role === 'parent') {
      return [
        ...baseItems,
        { text: 'My Children', icon: <PeopleIcon />, path: '/parent/children' },
        { text: 'Messaging', icon: <MessageIcon />, path: '/parent/messaging' },
      ];
    }

    return baseItems;
  };

  const menuItems = getMenuItems();

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          School Management
        </Typography>
      </Toolbar>
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => {
              navigate(item.path);
              if (isMobile) {
                setMobileOpen(false);
              }
            }}
            selected={location.pathname === item.path}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
        <ListItem button onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Welcome, {user?.firstName} {user?.lastName}
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default Layout;