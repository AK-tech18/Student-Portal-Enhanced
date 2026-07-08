import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes';
import userRoutes from '../modules/user/user.routes';
import studentRoutes from '../modules/student/student.routes';
import semesterRoutes from '../modules/semester/semester.routes';
import subjectRoutes from '../modules/subject/subject.routes';
import enrollmentRoutes from '../modules/enrollment/enrollment.routes';
import attendanceRoutes from '../modules/attendance/attendance.routes';
import academicGoalRoutes from '../modules/academicGoal/academicGoal.routes';
import noteRoutes from '../modules/note/note.routes';
import pyqRoutes from '../modules/pyq/pyq.routes';
import studyMaterialRoutes from '../modules/studyMaterial/studyMaterial.routes';
import announcementRoutes from '../modules/announcement/announcement.routes';
import timetableRoutes from '../modules/timetable/timetable.routes';
import dashboardRoutes from '../modules/dashboard/dashboard.routes';
import aiRoutes from '../modules/ai/ai.routes';
import storageRoutes from '../modules/storage/storage.routes';
import notificationRoutes from '../modules/notification/notification.routes';
import adminRoutes from '../modules/admin/admin.routes';

const router = Router();

// API Routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/students', studentRoutes);
router.use('/semesters', semesterRoutes);
router.use('/subjects', subjectRoutes);
router.use('/enrollments', enrollmentRoutes);
router.use('/attendance', attendanceRoutes);
router.use('/academic-goals', academicGoalRoutes);
router.use('/notes', noteRoutes);
router.use('/pyqs', pyqRoutes);
router.use('/study-materials', studyMaterialRoutes);
router.use('/announcements', announcementRoutes);
router.use('/timetable', timetableRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/ai', aiRoutes);
router.use('/storage', storageRoutes);
router.use('/notifications', notificationRoutes);
router.use('/admin', adminRoutes);

export default router;
