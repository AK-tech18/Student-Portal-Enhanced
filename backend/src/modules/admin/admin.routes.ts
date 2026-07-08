import { Router } from 'express';
import { AdminController } from './admin.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';

const router = Router();
const controller = new AdminController();

router.get(
  '/analytics',
  authenticate,
  authorize(['ADMIN']),
  controller.getAnalytics
);

export default router;
