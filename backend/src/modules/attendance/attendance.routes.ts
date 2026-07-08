import { Router } from 'express';
import { AttendanceController } from './attendance.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { recordAttendanceSchema, updateAttendanceSchema } from './attendance.schema';

const router = Router();
const controller = new AttendanceController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(recordAttendanceSchema),
  controller.recordAttendance
);

router.get(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.getAllAttendanceRecords
);

router.get(
  '/:id',
  authenticate,
  controller.getAttendanceById
);

router.get(
  '/student/:studentId',
  authenticate,
  controller.getStudentAttendanceLogs
);

router.get(
  '/student/:studentId/subject/:subjectId',
  authenticate,
  controller.getStudentAttendanceHistory
);

router.get(
  '/student/:studentId/subject/:subjectId/analytics',
  authenticate,
  controller.getAttendanceAnalytics
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateAttendanceSchema),
  controller.updateAttendance
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.deleteAttendance
);

export default router;
