import { Router } from 'express';
import { AuthController } from '../controllers/auth/AuthController';
import { authMiddleware } from '../middlewares/auth';

const router = Router();
const authController = new AuthController();

router.post('/login', authController.login.bind(authController));
router.post('/register', authController.register.bind(authController));
router.get('/me', authMiddleware, authController.me.bind(authController));

export { router as authRoutes };