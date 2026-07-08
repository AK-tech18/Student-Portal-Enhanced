import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import { useAuthStore } from '../store/useAuthStore';

// Realistic mock database for offline fallback
const defaultMockDashboard = {
  studentName: "Aditya Kaushal",
  rollNumber: "BE/10294/22",
  department: "Computer Science & Engineering",
  batch: "2022-2026",
  photoUrl: null,
  currentSemester: { id: "sem-6-uuid", name: "Semester 6" },
  cgpa: 9.14,
  sgpa: 9.32,
  overallAttendancePercentage: 81.25,
  todaysTimetable: [
    { id: "1", subjectName: "Data Structures & Algorithms", subjectCode: "CS301", time: "09:00 AM - 10:00 AM", room: "LHC-102", facultyName: "Dr. R. K. Sen" },
    { id: "2", subjectName: "Computer Networks", subjectCode: "CS302", time: "10:00 AM - 11:00 AM", room: "LHC-201", facultyName: "Prof. S. Dutta" },
    { id: "3", subjectName: "Database Systems Lab", subjectCode: "CS305P", time: "11:30 AM - 01:30 PM", room: "Lab-3", facultyName: "Ms. Anshu Jain" },
  ],
  recentNotes: [],
  recentPYQs: [],
  announcements: [
    { id: "1", title: "Midterm Timetable Released", content: "The midterm examinations will commence from July 10th. Check the notices tab for the full timetable.", createdAt: "2026-06-25T10:00:00.000Z" }
  ],
  academicGoals: []
};

const defaultMockProfile = {
  id: "mock-student-id",
  userId: "mock-user-id",
  rollNumber: "BE/10294/22",
  department: "Computer Science & Engineering",
  batch: "2022-2026",
  section: "Section A",
  semester: 6,
  university: "State Technical University",
  bio: "Passionate software engineer in training. Focused on Full Stack Web Development and Machine Learning systems.",
  photoUrl: null,
  user: {
    firstName: "Aditya",
    lastName: "Kaushal",
    email: "student@example.com"
  }
};

const defaultMockSubjects = [
  { id: "sub-1", code: "CS301", name: "Data Structures & Algorithms", credits: 4, facultyName: "Dr. R. K. Sen", attendance: { attended: 26, absent: 3, leaves: 1, total: 30, percentage: 86.67 } },
  { id: "sub-2", code: "CS302", name: "Computer Networks", credits: 4, facultyName: "Prof. S. Dutta", attendance: { attended: 22, absent: 7, leaves: 1, total: 30, percentage: 73.33 } },
  { id: "sub-3", code: "CS303", name: "Database Management Systems", credits: 3, facultyName: "Prof. P. Sharma", attendance: { attended: 18, absent: 2, leaves: 0, total: 20, percentage: 90.00 } },
  { id: "sub-4", code: "CS304", name: "Theory of Computation", credits: 4, facultyName: "Dr. Vinay Kumar", attendance: { attended: 24, absent: 6, leaves: 2, total: 32, percentage: 75.00 } },
  { id: "sub-5", code: "CS305P", name: "Database Systems Lab", credits: 1.5, facultyName: "Ms. Anshu Jain", attendance: { attended: 8, absent: 0, leaves: 0, total: 8, percentage: 100.00 } },
];

const defaultMockPerformance = {
  cgpa: 9.14,
  creditsEarned: 96,
  creditsRemaining: 34,
  semesterHistory: [
    { semesterId: "sem-1", semesterName: "Semester 1", sgpa: 8.80, cgpa: 8.80, credits: 18 },
    { semesterId: "sem-2", semesterName: "Semester 2", sgpa: 9.10, cgpa: 8.95, credits: 20 },
    { semesterId: "sem-3", semesterName: "Semester 3", sgpa: 8.90, cgpa: 8.93, credits: 18 },
    { semesterId: "sem-4", semesterName: "Semester 4", sgpa: 9.25, cgpa: 9.01, credits: 22 },
    { semesterId: "sem-5", semesterName: "Semester 5", sgpa: 9.50, cgpa: 9.14, credits: 18 },
  ]
};

const defaultMockWeeklyTimetable = [
  { id: "1", subjectName: "Data Structures & Algorithms", subjectCode: "CS301", time: "09:00 AM - 10:00 AM", room: "LHC-102", dayOfWeek: "MONDAY", facultyName: "Dr. R. K. Sen" },
  { id: "2", subjectName: "Computer Networks", subjectCode: "CS302", time: "10:00 AM - 11:00 AM", room: "LHC-201", dayOfWeek: "MONDAY", facultyName: "Prof. S. Dutta" },
  { id: "3", subjectName: "Theory of Computation", subjectCode: "CS304", time: "11:30 AM - 12:30 PM", room: "LHC-103", dayOfWeek: "MONDAY", facultyName: "Dr. Vinay Kumar" },
  { id: "4", subjectName: "Database Management Systems", subjectCode: "CS303", time: "09:00 AM - 10:00 AM", room: "LHC-105", dayOfWeek: "TUESDAY", facultyName: "Prof. P. Sharma" },
  { id: "5", subjectName: "Computer Networks", subjectCode: "CS302", time: "10:00 AM - 11:00 AM", room: "LHC-201", dayOfWeek: "TUESDAY", facultyName: "Prof. S. Dutta" },
  { id: "6", subjectName: "Theory of Computation", subjectCode: "CS304", time: "11:30 AM - 12:30 PM", room: "LHC-103", dayOfWeek: "TUESDAY", facultyName: "Dr. Vinay Kumar" },
  { id: "7", subjectName: "Data Structures & Algorithms", subjectCode: "CS301", time: "09:00 AM - 10:00 AM", room: "LHC-102", dayOfWeek: "WEDNESDAY", facultyName: "Dr. R. K. Sen" },
  { id: "8", subjectName: "Database Management Systems", subjectCode: "CS303", time: "10:00 AM - 11:00 AM", room: "LHC-105", dayOfWeek: "WEDNESDAY", facultyName: "Prof. P. Sharma" },
  { id: "9", subjectName: "Database Systems Lab", subjectCode: "CS305P", time: "11:30 AM - 01:30 PM", room: "Lab-3", dayOfWeek: "WEDNESDAY", facultyName: "Ms. Anshu Jain" },
  { id: "10", subjectName: "Computer Networks", subjectCode: "CS302", time: "09:00 AM - 10:00 AM", room: "LHC-201", dayOfWeek: "THURSDAY", facultyName: "Prof. S. Dutta" },
  { id: "11", subjectName: "Data Structures & Algorithms", subjectCode: "CS301", time: "10:00 AM - 11:00 AM", room: "LHC-102", dayOfWeek: "THURSDAY", facultyName: "Dr. R. K. Sen" },
  { id: "12", subjectName: "Database Management Systems", subjectCode: "CS303", time: "11:30 AM - 12:30 PM", room: "LHC-105", dayOfWeek: "THURSDAY", facultyName: "Prof. P. Sharma" },
  { id: "13", subjectName: "Theory of Computation", subjectCode: "CS304", time: "09:00 AM - 10:00 AM", room: "LHC-103", dayOfWeek: "FRIDAY", facultyName: "Dr. Vinay Kumar" },
];

export const useStudentDashboard = () => {
  const { user } = useAuthStore();
  return useQuery({
    queryKey: ['dashboard', user?.id],
    queryFn: async () => {
      try {
        const response = await api.get('/dashboard');
        const dbData = response.data.data.dashboard || response.data.data;
        
        // Normalize today's timetable
        const rawTimetable = dbData.todaysTimetable || [];
        const normalizedTimetable = rawTimetable.map((entry: any) => ({
          id: entry.id,
          subjectName: entry.subject?.name || entry.subjectName || '',
          subjectCode: entry.subject?.code || entry.subjectCode || '',
          time: entry.timeSlot || entry.time || '',
          room: entry.classroom || entry.room || '',
          facultyName: entry.facultyName || '',
        }));

        // Normalize recent notes
        const rawNotes = dbData.recentNotes || [];
        const normalizedNotes = rawNotes.map((note: any) => ({
          id: note.id,
          title: note.title,
          description: note.description,
          subject: note.subject?.name || note.subject || '',
          subjectCode: note.subject?.code || note.subjectCode || '',
          semester: note.semester?.name || note.semester || '',
          uploadedBy: note.uploadedBy ? (typeof note.uploadedBy === 'object' ? `${note.uploadedBy.firstName} ${note.uploadedBy.lastName}` : note.uploadedBy) : 'Uploader',
          fileType: note.fileType || 'PDF',
          downloads: note.downloads || 0,
        }));

        // Normalize recent PYQs
        const rawPYQs = dbData.recentPYQs || [];
        const normalizedPYQs = rawPYQs.map((pyq: any) => ({
          id: pyq.id,
          title: pyq.title,
          subject: pyq.subject?.name || pyq.subject || '',
          subjectCode: pyq.subject?.code || pyq.subjectCode || '',
          semester: pyq.semester?.name || pyq.semester || '',
          year: pyq.year,
          examType: pyq.examType || '',
        }));

        return {
          ...dbData,
          todaysTimetable: normalizedTimetable,
          recentNotes: normalizedNotes,
          recentPYQs: normalizedPYQs,
        };
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('Dashboard fetch offline: using local mock data.');
          const localProfile = JSON.parse(localStorage.getItem('mockProfile') || 'null');
          return {
            ...defaultMockDashboard,
            studentName: localProfile ? `${localProfile.user.firstName} ${localProfile.user.lastName}` : defaultMockDashboard.studentName,
            rollNumber: localProfile ? localProfile.rollNumber : defaultMockDashboard.rollNumber,
            department: localProfile ? localProfile.department : defaultMockDashboard.department,
          };
        }
        throw err;
      }
    },
    enabled: !!user,
  });
};

export const useStudentProfile = () => {
  const { user } = useAuthStore();
  return useQuery({
    queryKey: ['student-profile', user?.id],
    queryFn: async () => {
      try {
        // Find profile by user endpoint
        const response = await api.get(`/students/user/${user?.id}`);
        return response.data.data.profile || response.data.data;
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK' || err.response?.status === 404) {
          console.warn('Profile fetch offline or empty: using local mock storage.');
          const savedProfile = localStorage.getItem('mockProfile');
          if (savedProfile) {
            return JSON.parse(savedProfile);
          }
          const defaultProfile = {
            ...defaultMockProfile,
            user: {
              firstName: user?.firstName || 'Aditya',
              lastName: user?.lastName || 'Kaushal',
              email: user?.email || 'student@example.com',
            }
          };
          localStorage.setItem('mockProfile', JSON.stringify(defaultProfile));
          return defaultProfile;
        }
        throw err;
      }
    },
    enabled: !!user,
  });
};

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  return useMutation({
    mutationFn: async (updatedData: any) => {
      try {
        const response = await api.put(`/students/${updatedData.id}`, updatedData);
        return response.data.data.profile || response.data.data;
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('Profile update offline: editing mock profile locally.');
          localStorage.setItem('mockProfile', JSON.stringify(updatedData));
          return updatedData;
        }
        throw err;
      }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['student-profile', user?.id], data);
      queryClient.invalidateQueries({ queryKey: ['dashboard', user?.id] });
    }
  });
};

export const useStudentSubjects = (studentId?: string) => {
  return useQuery({
    queryKey: ['subjects', studentId],
    queryFn: async () => {
      if (!studentId) return [];
      try {
        const response = await api.get(`/enrollments/student/${studentId}/subjects`);
        const data = response.data.data;
        return Array.isArray(data) ? data : (data?.subjects || []);
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('Subjects fetch offline: using local mock subjects list.');
          return defaultMockSubjects;
        }
        throw err;
      }
    },
    enabled: !!studentId,
  });
};

export const useStudentPerformance = (studentId?: string) => {
  return useQuery({
    queryKey: ['performance', studentId],
    queryFn: async () => {
      if (!studentId) return defaultMockPerformance;
      try {
        const response = await api.get(`/semesters/student/${studentId}/performance`);
        return response.data.data;
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('Performance summary fetch offline: using local mock semester history.');
          return defaultMockPerformance;
        }
        throw err;
      }
    },
    enabled: !!studentId,
  });
};

export const useStudentTimetable = (semesterId?: string) => {
  return useQuery({
    queryKey: ['timetable', semesterId],
    queryFn: async () => {
      if (!semesterId) return defaultMockWeeklyTimetable;
      try {
        const response = await api.get(`/timetable/semester/${semesterId}`);
        const data = response.data.data;
        const entries = Array.isArray(data) ? data : (data?.entries || []);
        return entries.map((entry: any) => ({
          id: entry.id,
          subjectName: entry.subject?.name || entry.subjectName || '',
          subjectCode: entry.subject?.code || entry.subjectCode || '',
          time: entry.timeSlot || entry.time || '',
          room: entry.classroom || entry.room || '',
          dayOfWeek: entry.dayOfWeek,
          facultyName: entry.facultyName || ''
        }));
      } catch (err: any) {
        if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          console.warn('Timetable fetch offline: using weekly timetable mock schedules.');
          return defaultMockWeeklyTimetable;
        }
        throw err;
      }
    },
    enabled: !!semesterId,
  });
};

export const useStudentAttendanceLogs = (studentId?: string) => {
  return useQuery({
    queryKey: ['attendance-logs', studentId],
    queryFn: async () => {
      if (!studentId) return [];
      try {
        const response = await api.get(`/attendance/student/${studentId}`);
        const data = response.data.data;
        return Array.isArray(data) ? data : (data?.logs || []);
      } catch (err: any) {
        console.error('Failed to fetch attendance logs:', err);
        return [];
      }
    },
    enabled: !!studentId,
  });
};

const formatTimeAgo = (dateStr: string) => {
  const date = new Date(dateStr);
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} mins ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  return `${days} days ago`;
};

export const useNotifications = () => {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      try {
        const response = await api.get('/notifications');
        const notifications = response.data.data.notifications || [];
        return notifications.map((n: any) => ({
          id: n.id,
          title: n.title,
          message: n.message,
          category: (n.type?.toLowerCase() === 'academic' || n.type?.toLowerCase() === 'system' || n.type?.toLowerCase() === 'ai') ? n.type.toLowerCase() : 'system',
          read: n.isRead,
          time: n.createdAt ? formatTimeAgo(n.createdAt) : 'some time ago',
        }));
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
        return [];
      }
    }
  });
};

export const useMarkNotificationReadMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.put(`/notifications/${id}/read`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    }
  });
};

export const useMarkAllNotificationsReadMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await api.put('/notifications/mark-all-read');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    }
  });
};

export const useDeleteNotificationMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/notifications/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    }
  });
};
