import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { ThemeProvider } from './context/ThemeContext';
import { queryClient } from './lib/queryClient';
import { AuthLayout } from './routes/AuthLayout';
import { DashboardLayout } from './routes/DashboardLayout';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { PublicLayout } from './routes/PublicLayout';
import { PublicRoute } from './routes/PublicRoute';
import { NotFound } from './routes/NotFound';
import { lazy, useState, useEffect } from 'react';

const Login = lazy(() => import('./features/auth/components/Login').then(m => ({ default: m.Login })));
const Register = lazy(() => import('./features/auth/components/Register').then(m => ({ default: m.Register })));
const ForgotPassword = lazy(() => import('./features/auth/components/ForgotPassword').then(m => ({ default: m.ForgotPassword })));
const ResetPassword = lazy(() => import('./features/auth/components/ResetPassword').then(m => ({ default: m.ResetPassword })));
const VerifyEmail = lazy(() => import('./features/auth/components/VerifyEmail').then(m => ({ default: m.VerifyEmail })));

const DashboardHome = lazy(() => import('./features/dashboard/components/DashboardHome').then(m => ({ default: m.DashboardHome })));
const Subjects = lazy(() => import('./features/dashboard/components/Subjects').then(m => ({ default: m.Subjects })));
const AttendanceTracker = lazy(() => import('./features/dashboard/components/AttendanceTracker').then(m => ({ default: m.AttendanceTracker })));
const TimetablePage = lazy(() => import('./features/dashboard/components/TimetablePage').then(m => ({ default: m.TimetablePage })));
const SemesterHistory = lazy(() => import('./features/dashboard/components/SemesterHistory').then(m => ({ default: m.SemesterHistory })));
const StudentProfile = lazy(() => import('./features/dashboard/components/StudentProfile').then(m => ({ default: m.StudentProfile })));
const NotesPage = lazy(() => import('./features/dashboard/components/NotesPage').then(m => ({ default: m.NotesPage })));
const PYQPage = lazy(() => import('./features/dashboard/components/PYQPage').then(m => ({ default: m.PYQPage })));
const StudyMaterialPage = lazy(() => import('./features/dashboard/components/StudyMaterialPage').then(m => ({ default: m.StudyMaterialPage })));
const GlobalSearch = lazy(() => import('./features/dashboard/components/GlobalSearch').then(m => ({ default: m.GlobalSearch })));
const BookmarksPage = lazy(() => import('./features/dashboard/components/BookmarksPage').then(m => ({ default: m.BookmarksPage })));
const HistoryPage = lazy(() => import('./features/dashboard/components/HistoryPage').then(m => ({ default: m.HistoryPage })));
const AIPage = lazy(() => import('./features/dashboard/components/AIPage').then(m => ({ default: m.AIPage })));
const NotificationsPage = lazy(() => import('./features/dashboard/components/NotificationsPage').then(m => ({ default: m.NotificationsPage })));
const AdminPage = lazy(() => import('./features/dashboard/components/AdminPage').then(m => ({ default: m.AdminPage })));
const FacultyPage = lazy(() => import('./features/dashboard/components/FacultyPage').then(m => ({ default: m.FacultyPage })));

import { OfflinePage } from './routes/OfflinePage';
import { useAuthStore } from './store/useAuthStore';

// Helper component to redirect legacy /dashboard URLs to role-specific URLs
const DashboardRedirect = () => {
  const { user } = useAuthStore();
  const location = useLocation();
  
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }
  
  if (user.role === 'TEACHER') {
    return <Navigate to="/faculty/dashboard" replace />;
  } else if (user.role === 'ADMIN') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  
  // For students, map subpaths if they exist:
  const subpath = location.pathname.replace('/dashboard', '');
  const target = `/student${subpath || '/dashboard'}${location.search}`;
  return <Navigate to={target} replace />;
};

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOnline) {
    return <OfflinePage />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <BrowserRouter>
          <Routes>
            {/* Public Layout */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Navigate to="/auth/login" replace />} />
            </Route>

            {/* Auth Layout wrapped in PublicRoute */}
            <Route element={<PublicRoute />}>
              <Route path="/auth" element={<AuthLayout />}>
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="forgot-password" element={<ForgotPassword />} />
                <Route path="reset-password" element={<ResetPassword />} />
                <Route path="verify-email" element={<VerifyEmail />} />
              </Route>
            </Route>

            {/* Student Protected Routes */}
            <Route path="/student" element={<ProtectedRoute allowedRoles={['STUDENT']} />}>
              <Route element={<DashboardLayout />}>
                <Route index element={<Navigate to="/student/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardHome />} />
                <Route path="subjects" element={<Subjects />} />
                <Route path="attendance" element={<AttendanceTracker />} />
                <Route path="timetable" element={<TimetablePage />} />
                <Route path="semester" element={<SemesterHistory />} />
                <Route path="settings" element={<StudentProfile />} />
                <Route path="notes" element={<NotesPage />} />
                <Route path="pyqs" element={<PYQPage />} />
                <Route path="materials" element={<StudyMaterialPage />} />
                <Route path="search" element={<GlobalSearch />} />
                <Route path="bookmarks" element={<BookmarksPage />} />
                <Route path="history" element={<HistoryPage />} />
                <Route path="ai" element={<AIPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
              </Route>
            </Route>

            {/* Faculty Protected Routes */}
            <Route path="/faculty" element={<ProtectedRoute allowedRoles={['TEACHER']} />}>
              <Route element={<DashboardLayout />}>
                <Route index element={<Navigate to="/faculty/dashboard" replace />} />
                <Route path="dashboard" element={<FacultyPage />} />
                <Route path="search" element={<GlobalSearch />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="ai" element={<AIPage />} />
              </Route>
            </Route>

            {/* Admin Protected Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
              <Route element={<DashboardLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminPage />} />
                <Route path="search" element={<GlobalSearch />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="ai" element={<AIPage />} />
              </Route>
            </Route>

            {/* Catch-all legacy /dashboard redirects */}
            <Route path="/dashboard/*" element={<DashboardRedirect />} />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" richColors />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
