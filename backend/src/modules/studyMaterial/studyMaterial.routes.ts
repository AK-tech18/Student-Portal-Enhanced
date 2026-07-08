import { Router } from 'express';
import { StudyMaterialController } from './studyMaterial.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { uploadMaterialSchema, updateMaterialSchema } from './studyMaterial.schema';

const router = Router();
const controller = new StudyMaterialController();

router.post(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(uploadMaterialSchema),
  controller.uploadMaterial
);

router.get(
  '/',
  authenticate,
  controller.getMaterials
);

router.get(
  '/:id',
  authenticate,
  controller.getMaterialById
);

router.put(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  validate(updateMaterialSchema),
  controller.updateMaterial
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.deleteMaterial
);

router.get(
  '/:id/download',
  authenticate,
  controller.downloadMaterial
);

export default router;
