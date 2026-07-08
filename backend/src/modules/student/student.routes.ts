import { Router } from 'express';
import { StudentController } from './student.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { createStudentProfileSchema, updateStudentProfileSchema, uploadPhotoSchema } from './student.schema';

const router = Router();
const controller = new StudentController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(createStudentProfileSchema),
  controller.createProfile
);

router.get(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.getAllProfiles
);

router.get(
  '/:id',
  authenticate,
  controller.getProfileById
);

router.get(
  '/user/:userId',
  authenticate,
  controller.getProfileByUserId
);

router.put(
  '/:id',
  authenticate,
  validate(updateStudentProfileSchema),
  controller.updateProfile
);

router.put(
  '/:id/photo',
  authenticate,
  validate(uploadPhotoSchema),
  controller.uploadPhoto
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN']),
  controller.deleteProfile
);

export default router;
