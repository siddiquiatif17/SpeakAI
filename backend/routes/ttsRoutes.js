import express from 'express';
import { generateSpeech } from '../controllers/ttsController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, generateSpeech);

export default router;
