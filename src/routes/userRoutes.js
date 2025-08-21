// backend/src/routes/userRoutes.js
import express from 'express';
import { authenticate } from '../middleware/authMiddleware.js';
import { getProfile, getUsageStats } from '../controllers/userController.js';

const router = express.Router();
router.use(authenticate);

router.get('/profile', getProfile);
router.get('/stats', getUsageStats);

export default router;
