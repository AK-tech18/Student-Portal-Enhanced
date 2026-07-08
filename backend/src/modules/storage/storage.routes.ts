import { Router } from 'express';
import multer from 'multer';
import { StorageController } from './storage.controller';
import { authenticate } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { deleteFileSchema, signedUrlSchema } from './storage.schema';

const router = Router();
const controller = new StorageController();
const upload = multer({
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

router.post(
  '/upload',
  authenticate,
  upload.single('file'),
  controller.uploadGenericFile
);

router.post(
  '/profile-picture',
  authenticate,
  upload.single('file'),
  controller.uploadProfilePicture
);

router.post(
  '/note/:noteId',
  authenticate,
  upload.single('file'),
  controller.uploadNoteFile
);

router.post(
  '/pyq/:pyqId',
  authenticate,
  upload.single('file'),
  controller.uploadPYQFile
);

router.post(
  '/study-material/:materialId',
  authenticate,
  upload.single('file'),
  controller.uploadStudyMaterialFile
);

router.delete(
  '/:key',
  authenticate,
  validate(deleteFileSchema),
  controller.deleteFile
);

router.get(
  '/signed-url/:key',
  authenticate,
  validate(signedUrlSchema),
  controller.getSignedUrl
);

export default router;
