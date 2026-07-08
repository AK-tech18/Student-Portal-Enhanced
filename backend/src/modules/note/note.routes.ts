import { Router } from 'express';
import { NoteController } from './note.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { uploadNoteSchema, updateNoteSchema } from './note.schema';

const router = Router();
const controller = new NoteController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(uploadNoteSchema),
  controller.uploadNote
);

router.get(
  '/',
  authenticate,
  controller.getNotes
);

router.get(
  '/:id',
  authenticate,
  controller.getNoteById
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateNoteSchema),
  controller.updateNote
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.deleteNote
);

router.get(
  '/:id/download',
  authenticate,
  controller.downloadNote
);

router.post(
  '/:id/bookmark',
  authenticate,
  controller.toggleBookmark
);

router.post(
  '/:id/like',
  authenticate,
  controller.toggleLike
);

export default router;
