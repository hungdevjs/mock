import { Router } from 'express';

import authRoutes from './auth.route.js';
import stockRoutes from './stock.route.js';

const router = Router();

router.use('/v1/auth', authRoutes);
router.use('/v1/stocks', stockRoutes);

export default router;
