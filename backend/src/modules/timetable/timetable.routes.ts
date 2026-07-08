import { Router } from 'express';
import { TimetableController } from './timetable.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { createTimetableEntrySchema, updateTimetableEntrySchema } from './timetable.schema';

const router = Router();
const controller = new TimetableController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(createTimetableEntrySchema),
  controller.createEntry
);

router.get(
  '/semester/:semesterId',
  authenticate,
  controller.getWeeklyTimetable
);

router.get(
  '/semester/:semesterId/day/:dayOfWeek',
  authenticate,
  controller.getDailyTimetable
);

router.get(
  '/:id',
  authenticate,
  controller.getEntryById
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateTimetableEntrySchema),
  controller.updateEntry
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN']),
  controller.deleteEntry
);

export default router;
