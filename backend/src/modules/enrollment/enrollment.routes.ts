import { Router } from 'express';
import { EnrollmentController } from './enrollment.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { createEnrollmentSchema, updateEnrollmentSchema } from './enrollment.schema';

const router = Router();
const controller = new EnrollmentController();

router.post(
  '/',
  authenticate,
  validate(createEnrollmentSchema),
  controller.enrollStudent
);

router.get(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.getAllEnrollments
);

router.get(
  '/:id',
  authenticate,
  controller.getEnrollmentById
);

router.get(
  '/student/:studentId',
  authenticate,
  controller.getEnrollmentsByStudent
);

router.get(
  '/student/:studentId/subjects',
  authenticate,
  controller.getStudentSubjects
);

router.get(
  '/subject/:subjectId/students',
  authenticate,
  controller.getSubjectStudents
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateEnrollmentSchema),
  controller.updateEnrollment
);

router.delete(
  '/:id',
  authenticate,
  controller.cancelEnrollment
);

export default router;
