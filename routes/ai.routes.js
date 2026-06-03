import express from 'express';
import { askAI } from '../controllers/aiController.js';

const router = express.Router();

// This creates the POST route at /ask
router.post('/ask', askAI);

export default router;