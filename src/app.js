import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    success: true,
    name: 'GitHub Profile Analyzer API',
    version: '1.0.0',
    docs: '/api/health',
    endpoints: {
      health: 'GET /api/health',
      analyze: 'POST /api/profiles/analyze/:username',
      list: 'GET /api/profiles',
      single: 'GET /api/profiles/:username',
      refresh: 'PUT /api/profiles/:username/refresh',
    },
  });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
