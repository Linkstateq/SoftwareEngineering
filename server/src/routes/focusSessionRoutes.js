import { Router } from 'express';
import { body, param } from 'express-validator';
import * as controller from '../controllers/focusSessionController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';

const router = Router();
router.use(protect);
router.get('/', controller.list);
router.get('/task/:taskId', param('taskId').isMongoId(), validate, controller.forTask);
router.post('/', [body('task').isMongoId(), body('startedAt').isISO8601(), body('endedAt').isISO8601(), body('durationMinutes').isInt({ min: 1, max: 1440 }), body('note').optional().trim().isLength({ max: 500 })], validate, controller.create);
export default router;
