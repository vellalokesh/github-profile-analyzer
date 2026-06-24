import { Router } from 'express';
import profileRoutes from './profileRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    status: 'ok',
    message: 'GitHub Profile Analyzer API is running',
    timestamp: new Date().toISOString(),
  });
});

router.use('/profiles', profileRoutes);

export default router;
