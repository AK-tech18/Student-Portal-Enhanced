import { Router } from 'express';
import { AIController } from './ai.controller';
import { authenticate } from '../../common/middleware/auth.middleware';
import { validate } from '../../common/middleware/validation.middleware';
import { analyzePyqsSchema, chatSchema, studyPlanSchema } from './ai.schema';

const router = Router();
const controller = new AIController();

router.post(
  '/analyze-pyqs',
  authenticate,
  validate(analyzePyqsSchema),
  controller.analyzePyqs
);

router.post(
  '/chat',
  authenticate,
  validate(chatSchema),
  controller.chat
);

router.post(
  '/study-plan',
  authenticate,
  validate(studyPlanSchema),
  controller.generateStudyPlan
);

router.get(
  '/logs',
  authenticate,
  controller.getLogs
);

export default router;
