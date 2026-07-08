import { Router } from 'express';
import { UserController } from './user.controller';
import { authenticate } from '../../common/middleware/auth.middleware';

const router = Router();
const userController = new UserController();

// Profile endpoint (protected)
router.get('/profile', authenticate, userController.getProfile);

export default router;
