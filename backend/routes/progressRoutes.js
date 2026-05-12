import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getProgress, getStats, getAchievements } from '../controllers/progressController.js';

const router = express.Router();

router.get('/', protect, getProgress);
router.get('/stats', protect, getStats);
router.get('/achievements', protect, getAchievements);

export default router;
