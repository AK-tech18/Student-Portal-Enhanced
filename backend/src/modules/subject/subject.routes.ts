import { Router } from 'express';
import { SubjectController } from './subject.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { createSubjectSchema, updateSubjectSchema } from './subject.schema';

const router = Router();
const controller = new SubjectController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(createSubjectSchema),
  controller.createSubject
);

router.get(
  '/',
  authenticate,
  controller.getAllSubjects
);

router.get(
  '/:id',
  authenticate,
  controller.getSubjectById
);

router.get(
  '/semester/:semesterId',
  authenticate,
  controller.getSubjectsBySemester
);

router.get(
  '/department/:department',
  authenticate,
  controller.getSubjectsByDepartment
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateSubjectSchema),
  controller.updateSubject
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN']),
  controller.deleteSubject
);

export default router;
