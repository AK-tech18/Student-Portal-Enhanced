import { Router } from 'express';
import { PYQController } from './pyq.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { uploadPYQSchema, updatePYQSchema } from './pyq.schema';

const router = Router();
const controller = new PYQController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(uploadPYQSchema),
  controller.uploadPYQ
);

router.get(
  '/',
  authenticate,
  controller.getPYQs
);

router.get(
  '/:id',
  authenticate,
  controller.getPYQById
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updatePYQSchema),
  controller.updatePYQ
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.deletePYQ
);

router.get(
  '/:id/download',
  authenticate,
  controller.downloadPYQ
);

export default router;
