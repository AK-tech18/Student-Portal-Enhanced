import { Router } from 'express';
import { SemesterController } from './semester.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { createSemesterSchema, updateSemesterSchema } from './semester.schema';

const router = Router();
const controller = new SemesterController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(createSemesterSchema),
  controller.createSemester
);

router.get(
  '/',
  authenticate,
  controller.getAllSemesters
);

router.get(
  '/current',
  authenticate,
  controller.getCurrentSemester
);

router.get(
  '/student/:studentId/performance',
  authenticate,
  controller.getStudentPerformanceSummary
);

router.get(
  '/:id',
  authenticate,
  controller.getSemesterById
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateSemesterSchema),
  controller.updateSemester
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN']),
  controller.deleteSemester
);

export default router;
