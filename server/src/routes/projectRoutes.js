import { Router } from 'express';
import { body, param } from 'express-validator';
import * as controller from '../controllers/projectController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';

const router = Router();
router.use(protect);
const id = param('id').isMongoId().withMessage('Invalid project identifier');
const fields = [body('name').trim().notEmpty().withMessage('Project name is required').isLength({ max: 100 }), body('description').optional().trim().isLength({ max: 1000 }), body('status').optional().isIn(['Active', 'Paused', 'Completed'])];
router.route('/').get(controller.list).post(fields, validate, controller.create);
router.route('/:id').get(id, validate, controller.get).put([id, ...fields], validate, controller.update).delete(id, validate, controller.remove);
export default router;
