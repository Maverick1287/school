import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import ErrorBoundary from './components/ErrorBoundary';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import Classes from './pages/Classes';
import Assignments from './pages/Assignments';
import Attendance from './pages/Attendance';
import Grades from './pages/Grades';
import Gradebook from './pages/Gradebook';
import ReportCard from './pages/ReportCard';
import UpcomingAssignments from './pages/UpcomingAssignments';
import ScheduleManagement from './pages/ScheduleManagement';
import AdminDashboard from './pages/AdminDashboard';
import ScheduleBuilder from './pages/admin/ScheduleBuilder';
import ParentMessaging from './pages/ParentMessaging';
import TeacherMessaging from './pages/TeacherMessaging';
import Layout from './components/Layout';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles: string[] }> = ({ 
  children, 
  allowedRoles 
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route 
          path="/teacher/*" 
          element={
            <ProtectedRoute allowedRoles={['teacher', 'admin']}>
              <Routes>
                <Route path="/" element={<TeacherDashboard />} />
                <Route path="/classes" element={<Classes />} />
                <Route path="/assignments" element={<Assignments />} />
                <Route path="/gradebook" element={<Gradebook />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/schedule" element={<ScheduleManagement />} />
                <Route path="/messaging" element={<TeacherMessaging />} />
              </Routes>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/student/*" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <Routes>
                  <Route path="/" element={<StudentDashboard />} />
                  <Route path="/schedule" element={<StudentDashboard />} />
                  <Route path="/assignments" element={<UpcomingAssignments />} />
                  <Route path="/grades" element={<Grades />} />
                  <Route path="/report-card" element={<ReportCard />} />
              </Routes>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/parent/*" 
          element={
            <ProtectedRoute allowedRoles={['parent']}>
              <Routes>
                <Route path="/" element={<ParentDashboard />} />
                <Route path="/children" element={<ParentDashboard />} />
                <Route path="/messaging" element={<ParentMessaging />} />
              </Routes>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Routes>
                <Route path="/" element={<AdminDashboard />} />
                <Route path="/schedule-builder" element={<ScheduleBuilder />} />
              </Routes>
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
        </DataProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;