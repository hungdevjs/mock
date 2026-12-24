import { Router } from 'express';

import * as controllers from '../controllers/auth.controller.js';
import auth from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/login', controllers.login);

router.get('/me', auth, controllers.getMe);

export default router;
