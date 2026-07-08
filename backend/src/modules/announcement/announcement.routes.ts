import { Router } from 'express';
import { AnnouncementController } from './announcement.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { createAnnouncementSchema, updateAnnouncementSchema } from './announcement.schema';

const router = Router();
const controller = new AnnouncementController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(createAnnouncementSchema),
  controller.createAnnouncement
);

router.get(
  '/',
  authenticate,
  controller.getActiveAnnouncements
);

router.get(
  '/all',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.getAllAnnouncements
);

router.get(
  '/:id',
  authenticate,
  controller.getAnnouncementById
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateAnnouncementSchema),
  controller.updateAnnouncement
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.deleteAnnouncement
);

export default router;
