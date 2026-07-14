import { Router } from 'express';
import { body } from 'express-validator';
import * as controller from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';

const router = Router();
router.post('/register', [body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 80 }), body('email').isEmail().withMessage('A valid email is required').normalizeEmail(), body('password').isLength({ min: 8 }).withMessage('Password must contain at least 8 characters')], validate, controller.register);
router.post('/login', [body('email').isEmail().withMessage('A valid email is required').normalizeEmail(), body('password').notEmpty().withMessage('Password is required')], validate, controller.login);
router.get('/me', protect, controller.me);
export default router;
