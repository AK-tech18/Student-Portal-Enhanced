import { Router } from 'express';
import { AcademicGoalController } from './academicGoal.controller';
import { authenticate, authorize } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { createGoalSchema, updateGoalSchema } from './academicGoal.schema';

const router = Router();
const controller = new AcademicGoalController();

router.post(
  '/',
  authenticate,
  validate(createGoalSchema),
  controller.createGoal
);

router.get(
  '/',
  authenticate,
  authorize(['ADMIN', 'TEACHER']),
  controller.getAllGoals
);

router.get(
  '/:id',
  authenticate,
  controller.getGoalById
);

router.get(
  '/student/:studentId',
  authenticate,
  controller.getGoalsByStudent
);

router.put(
  '/:id',
  authenticate,
  validate(updateGoalSchema),
  controller.updateGoal
);

router.delete(
  '/:id',
  authenticate,
  controller.deleteGoal
);

export default router;
