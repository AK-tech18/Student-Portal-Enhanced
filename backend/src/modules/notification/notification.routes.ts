import { Router } from 'express';
import { NotificationController } from './notification.controller';
import { authenticate } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { markReadSchema, deleteNotificationSchema } from './notification.schema';

const router = Router();
const controller = new NotificationController();

router.get('/', authenticate, controller.getNotifications);
router.get('/unread-count', authenticate, controller.getUnreadCount);
router.put('/mark-all-read', authenticate, controller.markAllRead);
router.put('/:id/read', authenticate, validate(markReadSchema), controller.markRead);
router.delete('/:id', authenticate, validate(deleteNotificationSchema), controller.deleteNotification);

export default router;
