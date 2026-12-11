import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import adminRoutes from './routes/admin.js';
import unifiedPassRoutes from './routes/unifiedPasses.js';
import stampDemoPass from './routes/demoPasses.js';
import { createLimiters } from './middleware/limits.js';

export function createApp() {
  const app = express();
  const limits = createLimiters();

  app.set('trust proxy', 1);            // behind Render's proxy: use the real client IP
  app.use(helmet());
  app.use(cors({
    origin: ['http://localhost:5173', 'https://mumbai-bookies.vercel.app'],
    credentials: true,
  }));
  app.use(express.json({ limit: '10kb' }));
  app.use('/api', limits.api);

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'active',
      service: 'Mumbai Bookies Archive & Admin API',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api', adminRoutes);
  app.post('/api/passes', limits.demo, stampDemoPass);
  app.use('/api/passes', limits.passes, unifiedPassRoutes);

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

  // Last in the chain: never send internal error text to the browser.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large' });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
    console.error('[error]', err);
    res.status(500).json({ error: 'Something went wrong' });
  });

  return app;
}
