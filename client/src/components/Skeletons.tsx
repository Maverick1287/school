import React from 'react';
import {
  Card,
  CardContent,
  Skeleton,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

// Class Card Skeleton
export const ClassCardSkeleton: React.FC = () => (
  <Card>
    <CardContent>
      <Box display="flex" alignItems="center" mb={2}>
        <Skeleton variant="circular" width={24} height={24} sx={{ mr: 1 }} />
        <Skeleton variant="text" width="60%" height={32} />
      </Box>
      <Skeleton variant="text" width="80%" height={20} />
      <Skeleton variant="text" width="60%" height={20} />
      <Skeleton variant="text" width="40%" height={20} />
      <Box display="flex" gap={1} mt={2}>
        <Skeleton variant="rectangular" width={60} height={24} />
        <Skeleton variant="rectangular" width={60} height={24} />
      </Box>
      <Box display="flex" gap={1} mt={2}>
        <Skeleton variant="rectangular" width={80} height={32} />
        <Skeleton variant="rectangular" width={80} height={32} />
        <Skeleton variant="rectangular" width={80} height={32} />
      </Box>
    </CardContent>
  </Card>
);

// Assignment Table Skeleton
export const AssignmentTableSkeleton: React.FC = () => (
  <TableContainer component={Paper}>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Assignment</TableCell>
          <TableCell>Type</TableCell>
          <TableCell>Due Date</TableCell>
          <TableCell>Points</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {[...Array(5)].map((_, index) => (
          <TableRow key={index}>
            <TableCell>
              <Skeleton variant="text" width="80%" height={20} />
              <Skeleton variant="text" width="60%" height={16} />
            </TableCell>
            <TableCell>
              <Skeleton variant="rectangular" width={60} height={24} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" width="70%" height={20} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" width="50%" height={20} />
            </TableCell>
            <TableCell>
              <Skeleton variant="rectangular" width={80} height={24} />
            </TableCell>
            <TableCell>
              <Box display="flex" gap={1}>
                <Skeleton variant="rectangular" width={60} height={32} />
                <Skeleton variant="circular" width={32} height={32} />
              </Box>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

// Dashboard Stats Skeleton
export const DashboardStatsSkeleton: React.FC = () => (
  <Box display="flex" gap={2} mb={3}>
    {[...Array(4)].map((_, index) => (
      <Card key={index} sx={{ flex: 1 }}>
        <CardContent>
          <Skeleton variant="text" width="60%" height={24} />
          <Skeleton variant="text" width="40%" height={32} />
          <Skeleton variant="text" width="80%" height={16} />
        </CardContent>
      </Card>
    ))}
  </Box>
);

// Class Grid Skeleton
export const ClassGridSkeleton: React.FC = () => (
  <Box display="grid" gridTemplateColumns="repeat(auto-fill, minmax(300px, 1fr))" gap={3}>
    {[...Array(6)].map((_, index) => (
      <ClassCardSkeleton key={index} />
    ))}
  </Box>
);

// Attendance Table Skeleton
export const AttendanceTableSkeleton: React.FC = () => (
  <TableContainer component={Paper}>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Student</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Notes</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {[...Array(8)].map((_, index) => (
          <TableRow key={index}>
            <TableCell>
              <Skeleton variant="text" width="70%" height={20} />
            </TableCell>
            <TableCell>
              <Skeleton variant="rectangular" width={80} height={24} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" width="60%" height={20} />
            </TableCell>
            <TableCell>
              <Skeleton variant="rectangular" width={60} height={32} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

// Loading States
export const LoadingStates = {
  ClassCard: ClassCardSkeleton,
  AssignmentTable: AssignmentTableSkeleton,
  DashboardStats: DashboardStatsSkeleton,
  ClassGrid: ClassGridSkeleton,
  AttendanceTable: AttendanceTableSkeleton,
};


