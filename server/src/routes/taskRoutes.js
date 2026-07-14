import { Router } from 'express';
import { body, param, query } from 'express-validator';
import * as controller from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';

const router = Router();
router.use(protect);
const statuses = ['Backlog', 'To Do', 'In Progress', 'Blocked', 'Completed'];
const priorities = ['Low', 'Medium', 'High', 'Critical'];
const id = param('id').isMongoId().withMessage('Invalid task identifier');
const fields = [body('title').trim().notEmpty().withMessage('Task title is required').isLength({ max: 150 }), body('description').optional().trim().isLength({ max: 3000 }), body('project').optional({ values: 'falsy' }).isMongoId(), body('status').optional().isIn(statuses), body('priority').optional().isIn(priorities), body('dueDate').optional({ values: 'falsy' }).isISO8601(), body('tags').optional().isArray(), body('estimatedMinutes').optional().isInt({ min: 0 }), body('actualMinutes').optional().isInt({ min: 0 })];
const filters = [query('project').optional({ values: 'falsy' }).isMongoId(), query('status').optional({ values: 'falsy' }).isIn(statuses), query('priority').optional({ values: 'falsy' }).isIn(priorities), query('sort').optional({ values: 'falsy' }).isIn(['creationDate', 'dueDate', 'priority']), query('order').optional({ values: 'falsy' }).isIn(['asc', 'desc'])];
router.route('/').get(filters, validate, controller.list).post(fields, validate, controller.create);
router.patch('/:id/status', [id, body('status').isIn(statuses)], validate, controller.status);
router.patch('/:id/context', [id, body('referenceUrl').optional({ values: 'falsy' }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Reference URL must include http:// or https://')], validate, controller.context);
router.route('/:id').get(id, validate, controller.get).put([id, ...fields], validate, controller.update).delete(id, validate, controller.remove);
export default router;
