import express from 'express';
import cors from 'cors';

import json from './middlewares/json.middleware.js';
import errorHandler from './middlewares/errorHandler.middleware.js';
import router from './routes/index.js';
import envs from './configs/env.config.js';

const { PORT } = envs;

const app = express();
app.use(express.json());
app.use(cors());

app.use(json);

app.use('/api', router);

app.use(errorHandler);

app.listen(PORT, () => console.log(`server is running on port ${PORT}`));
