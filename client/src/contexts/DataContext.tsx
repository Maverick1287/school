import React, { createContext, useContext, useReducer, useEffect, useCallback, ReactNode } from 'react';
import axios from 'axios';

// Types
interface Class {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  room_number: string;
  section?: string;
  semester?: string;
  year?: number;
  capacity?: number;
  credits?: number;
  description?: string;
  schedules: ClassSchedule[];
}

interface ClassSchedule {
  day_of_week: string;
  start_time: string;
  end_time: string;
}

interface Assignment {
  id: number;
  class_id: number;
  name: string;
  description: string;
  due_date: string;
  max_points: number;
  assignment_type: string;
  points_earned?: number;
  feedback?: string;
}

interface Attendance {
  id: number;
  class_id: number;
  student_id: number;
  date: string;
  status: string;
  notes?: string;
}

interface Grade {
  id: number;
  assignment_id: number;
  student_id: number;
  points_earned: number;
  feedback?: string;
}

// State interface
interface DataState {
  classes: Class[];
  assignments: Assignment[];
  attendance: Attendance[];
  grades: Grade[];
  loading: {
    classes: boolean;
    assignments: boolean;
    attendance: boolean;
    grades: boolean;
  };
  error: string | null;
  lastUpdated: Date | null;
}

// Action types
type DataAction =
  | { type: 'SET_LOADING'; payload: { key: keyof DataState['loading']; value: boolean } }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_CLASSES'; payload: Class[] }
  | { type: 'ADD_CLASS'; payload: Class }
  | { type: 'UPDATE_CLASS'; payload: Class }
  | { type: 'DELETE_CLASS'; payload: number }
  | { type: 'SET_ASSIGNMENTS'; payload: Assignment[] }
  | { type: 'ADD_ASSIGNMENT'; payload: Assignment }
  | { type: 'UPDATE_ASSIGNMENT'; payload: Assignment }
  | { type: 'DELETE_ASSIGNMENT'; payload: number }
  | { type: 'SET_ATTENDANCE'; payload: Attendance[] }
  | { type: 'ADD_ATTENDANCE'; payload: Attendance }
  | { type: 'UPDATE_ATTENDANCE'; payload: Attendance }
  | { type: 'SET_GRADES'; payload: Grade[] }
  | { type: 'ADD_GRADE'; payload: Grade }
  | { type: 'UPDATE_GRADE'; payload: Grade }
  | { type: 'SET_LAST_UPDATED'; payload: Date };

// Initial state
const initialState: DataState = {
  classes: [],
  assignments: [],
  attendance: [],
  grades: [],
  loading: {
    classes: false,
    assignments: false,
    attendance: false,
    grades: false,
  },
  error: null,
  lastUpdated: null,
};

// Reducer
function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: {
          ...state.loading,
          [action.payload.key]: action.payload.value,
        },
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };

    case 'SET_CLASSES':
      return {
        ...state,
        classes: action.payload,
        loading: { ...state.loading, classes: false },
        error: null,
      };

    case 'ADD_CLASS':
      return {
        ...state,
        classes: [...state.classes, action.payload],
        error: null,
      };

    case 'UPDATE_CLASS':
      return {
        ...state,
        classes: state.classes.map(cls => 
          cls.id === action.payload.id ? action.payload : cls
        ),
        error: null,
      };

    case 'DELETE_CLASS':
      return {
        ...state,
        classes: state.classes.filter(cls => cls.id !== action.payload),
        error: null,
      };

    case 'SET_ASSIGNMENTS':
      return {
        ...state,
        assignments: action.payload,
        loading: { ...state.loading, assignments: false },
        error: null,
      };

    case 'ADD_ASSIGNMENT':
      return {
        ...state,
        assignments: [...state.assignments, action.payload],
        error: null,
      };

    case 'UPDATE_ASSIGNMENT':
      return {
        ...state,
        assignments: state.assignments.map(assignment => 
          assignment.id === action.payload.id ? action.payload : assignment
        ),
        error: null,
      };

    case 'DELETE_ASSIGNMENT':
      return {
        ...state,
        assignments: state.assignments.filter(assignment => assignment.id !== action.payload),
        error: null,
      };

    case 'SET_ATTENDANCE':
      return {
        ...state,
        attendance: action.payload,
        loading: { ...state.loading, attendance: false },
        error: null,
      };

    case 'ADD_ATTENDANCE':
      return {
        ...state,
        attendance: [...state.attendance, action.payload],
        error: null,
      };

    case 'UPDATE_ATTENDANCE':
      return {
        ...state,
        attendance: state.attendance.map(att => 
          att.id === action.payload.id ? action.payload : att
        ),
        error: null,
      };

    case 'SET_GRADES':
      return {
        ...state,
        grades: action.payload,
        loading: { ...state.loading, grades: false },
        error: null,
      };

    case 'ADD_GRADE':
      return {
        ...state,
        grades: [...state.grades, action.payload],
        error: null,
      };

    case 'UPDATE_GRADE':
      return {
        ...state,
        grades: state.grades.map(grade => 
          grade.id === action.payload.id ? action.payload : grade
        ),
        error: null,
      };

    case 'SET_LAST_UPDATED':
      return {
        ...state,
        lastUpdated: action.payload,
      };

    default:
      return state;
  }
}

// Context interface
interface DataContextType {
  state: DataState;
  
  // Classes
  fetchClasses: () => Promise<void>;
  createClass: (classData: Partial<Class>) => Promise<Class>;
  updateClass: (id: number, classData: Partial<Class>) => Promise<Class>;
  deleteClass: (id: number) => Promise<void>;
  
  // Assignments
  fetchAssignments: (classId: number) => Promise<void>;
  createAssignment: (classId: number, assignmentData: Partial<Assignment>) => Promise<Assignment>;
  updateAssignment: (id: number, assignmentData: Partial<Assignment>) => Promise<Assignment>;
  deleteAssignment: (id: number, classId?: number) => Promise<void>;
  
  // Attendance
  fetchAttendance: (classId: number, date?: string) => Promise<void>;
  recordAttendance: (attendanceData: Partial<Attendance>) => Promise<Attendance>;
  updateAttendance: (id: number, attendanceData: Partial<Attendance>) => Promise<Attendance>;
  
  // Grades
  fetchGrades: (studentId?: number) => Promise<void>;
  addGrade: (gradeData: Partial<Grade>) => Promise<Grade>;
  updateGrade: (id: number, gradeData: Partial<Grade>) => Promise<Grade>;
  
  // Utility
  clearError: () => void;
  getClassesByTeacher: () => Class[];
  getAssignmentsByClass: (classId: number) => Assignment[];
  getAttendanceByClass: (classId: number) => Attendance[];
  getGradesByStudent: (studentId: number) => Grade[];
}

// Create context
const DataContext = createContext<DataContextType | undefined>(undefined);

// Provider component
interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  // Utility functions
  const setLoading = (key: keyof DataState['loading'], value: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: { key, value } });
  };

  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const setLastUpdated = () => {
    dispatch({ type: 'SET_LAST_UPDATED', payload: new Date() });
  };

  // Classes
  const fetchClasses = useCallback(async () => {
    setLoading('classes', true);
    try {
      const response = await axios.get('/api/teacher/classes');
      dispatch({ type: 'SET_CLASSES', payload: response.data });
      setLastUpdated();
    } catch (error) {
      setError('Failed to fetch classes');
    } finally {
      setLoading('classes', false);
    }
  }, []);

  const createClass = async (classData: Partial<Class>): Promise<Class> => {
    // Create optimistic class with temporary ID
    const tempId = Date.now();
    const optimisticClass: Class = {
      id: tempId,
      name: classData.name || '',
      subject: classData.subject || '',
      grade_level: classData.grade_level || '',
      room_number: classData.room_number || '',
      section: classData.section,
      semester: classData.semester,
      year: classData.year,
      capacity: classData.capacity,
      credits: classData.credits,
      description: classData.description,
      schedules: [],
    };

    // Add optimistic update immediately
    dispatch({ type: 'ADD_CLASS', payload: optimisticClass });

    try {
      const response = await axios.post('/api/classes', classData);
      const newClass = response.data.class;
      
      // Replace optimistic class with real class
      dispatch({ type: 'DELETE_CLASS', payload: tempId });
      dispatch({ type: 'ADD_CLASS', payload: newClass });
      setLastUpdated();
      return newClass;
    } catch (error) {
      // Remove optimistic class on error
      dispatch({ type: 'DELETE_CLASS', payload: tempId });
      setError('Failed to create class');
      throw error;
    }
  };

  const updateClass = async (id: number, classData: Partial<Class>): Promise<Class> => {
    try {
      const response = await axios.put(`/api/classes/${id}`, classData);
      const updatedClass = response.data.class;
      dispatch({ type: 'UPDATE_CLASS', payload: updatedClass });
      setLastUpdated();
      return updatedClass;
    } catch (error) {
      setError('Failed to update class');
      throw error;
    }
  };

  const deleteClass = async (id: number) => {
    try {
      await axios.delete(`/api/classes/${id}`);
      dispatch({ type: 'DELETE_CLASS', payload: id });
      setLastUpdated();
    } catch (error) {
      setError('Failed to delete class');
      throw error;
    }
  };

  // Assignments
  const fetchAssignments = useCallback(async (classId: number) => {
    setLoading('assignments', true);
    try {
      const response = await axios.get(`/api/classes/${classId}/assignments`);
      dispatch({ type: 'SET_ASSIGNMENTS', payload: response.data });
      setLastUpdated();
    } catch (error) {
      setError('Failed to fetch assignments');
    } finally {
      setLoading('assignments', false);
    }
  }, []);

  const createAssignment = useCallback(async (classId: number, assignmentData: Partial<Assignment>): Promise<Assignment> => {
    // Create optimistic assignment with temporary ID
    const tempId = Date.now();
    const optimisticAssignment: Assignment = {
      id: tempId,
      class_id: classId,
      name: assignmentData.name || '',
      description: assignmentData.description || '',
      due_date: assignmentData.due_date || '',
      max_points: assignmentData.max_points || 100,
      assignment_type: assignmentData.assignment_type || 'homework',
    };

    // Add optimistic update immediately
    dispatch({ type: 'ADD_ASSIGNMENT', payload: optimisticAssignment });

    try {
      const response = await axios.post(`/api/classes/${classId}/assignments`, assignmentData);
      const newAssignment = { ...assignmentData, id: response.data.assignmentId, class_id: classId } as Assignment;
      
      // Replace optimistic assignment with real assignment
      dispatch({ type: 'DELETE_ASSIGNMENT', payload: tempId });
      dispatch({ type: 'ADD_ASSIGNMENT', payload: newAssignment });
      setLastUpdated();
      return newAssignment;
    } catch (error) {
      // Remove optimistic assignment on error
      dispatch({ type: 'DELETE_ASSIGNMENT', payload: tempId });
      setError('Failed to create assignment');
      throw error;
    }
  }, []);

  const updateAssignment = async (id: number, assignmentData: Partial<Assignment>): Promise<Assignment> => {
    try {
      const response = await axios.put(`/api/assignments/${id}`, assignmentData);
      const updatedAssignment = response.data.assignment;
      dispatch({ type: 'UPDATE_ASSIGNMENT', payload: updatedAssignment });
      setLastUpdated();
      return updatedAssignment;
    } catch (error) {
      setError('Failed to update assignment');
      throw error;
    }
  };

  const deleteAssignment = useCallback(async (id: number, classId?: number) => {
    try {
      // Try the new endpoint first, fallback to old endpoint
      const endpoint = classId ? `/api/classes/${classId}/assignments/${id}` : `/api/assignments/${id}`;
      await axios.delete(endpoint);
      dispatch({ type: 'DELETE_ASSIGNMENT', payload: id });
      setLastUpdated();
    } catch (error) {
      setError('Failed to delete assignment');
      throw error;
    }
  }, []);

  // Attendance
  const fetchAttendance = async (classId: number, date?: string) => {
    setLoading('attendance', true);
    try {
      const url = date 
        ? `/api/classes/${classId}/attendance?date=${date}`
        : `/api/classes/${classId}/attendance`;
      const response = await axios.get(url);
      dispatch({ type: 'SET_ATTENDANCE', payload: response.data });
      setLastUpdated();
    } catch (error) {
      setError('Failed to fetch attendance');
    }
  };

  const recordAttendance = async (attendanceData: Partial<Attendance>): Promise<Attendance> => {
    try {
      const response = await axios.post('/api/attendance', attendanceData);
      const newAttendance = response.data.attendance;
      dispatch({ type: 'ADD_ATTENDANCE', payload: newAttendance });
      setLastUpdated();
      return newAttendance;
    } catch (error) {
      setError('Failed to record attendance');
      throw error;
    }
  };

  const updateAttendance = async (id: number, attendanceData: Partial<Attendance>): Promise<Attendance> => {
    try {
      const response = await axios.put(`/api/attendance/${id}`, attendanceData);
      const updatedAttendance = response.data.attendance;
      dispatch({ type: 'UPDATE_ATTENDANCE', payload: updatedAttendance });
      setLastUpdated();
      return updatedAttendance;
    } catch (error) {
      setError('Failed to update attendance');
      throw error;
    }
  };

  // Grades
  const fetchGrades = async (studentId?: number) => {
    setLoading('grades', true);
    try {
      const url = studentId ? `/api/student/grades?studentId=${studentId}` : '/api/student/grades';
      const response = await axios.get(url);
      dispatch({ type: 'SET_GRADES', payload: response.data });
      setLastUpdated();
    } catch (error) {
      setError('Failed to fetch grades');
    }
  };

  const addGrade = async (gradeData: Partial<Grade>): Promise<Grade> => {
    try {
      const response = await axios.post('/api/grades', gradeData);
      const newGrade = response.data.grade;
      dispatch({ type: 'ADD_GRADE', payload: newGrade });
      setLastUpdated();
      return newGrade;
    } catch (error) {
      setError('Failed to add grade');
      throw error;
    }
  };

  const updateGrade = async (id: number, gradeData: Partial<Grade>): Promise<Grade> => {
    try {
      const response = await axios.put(`/api/grades/${id}`, gradeData);
      const updatedGrade = response.data.grade;
      dispatch({ type: 'UPDATE_GRADE', payload: updatedGrade });
      setLastUpdated();
      return updatedGrade;
    } catch (error) {
      setError('Failed to update grade');
      throw error;
    }
  };

  // Utility functions
  const clearError = () => {
    dispatch({ type: 'SET_ERROR', payload: null });
  };

  const getClassesByTeacher = (): Class[] => {
    return state.classes;
  };

  const getAssignmentsByClass = (classId: number): Assignment[] => {
    return state.assignments.filter(assignment => assignment.class_id === classId);
  };

  const getAttendanceByClass = (classId: number): Attendance[] => {
    return state.attendance.filter(att => att.class_id === classId);
  };

  const getGradesByStudent = (studentId: number): Grade[] => {
    return state.grades.filter(grade => grade.student_id === studentId);
  };

  const contextValue: DataContextType = {
    state,
    fetchClasses,
    createClass,
    updateClass,
    deleteClass,
    fetchAssignments,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    fetchAttendance,
    recordAttendance,
    updateAttendance,
    fetchGrades,
    addGrade,
    updateGrade,
    clearError,
    getClassesByTeacher,
    getAssignmentsByClass,
    getAttendanceByClass,
    getGradesByStudent,
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};

// Hook to use the context
export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export default DataContext;
