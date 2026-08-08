import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config';
import { initSchema } from './db';
import { serveUploads } from './middleware/upload';
import authRoutes from './routes/auth';
import contentRoutes from './routes/content';
import publicRoutes from './routes/public';
import admissionRoutes from './routes/admissions';
import userRoutes from './routes/users';
import mediaRoutes from './routes/media';
import seoRoutes from './routes/seo';
import analyticsRoutes from './routes/analytics';

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(config.nodeEnv === 'production' ? 'combined' : 'dev'));

serveUploads(app);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'vtiltc-api', time: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/admissions', admissionRoutes);
app.use('/api/users', userRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/seo', seoRoutes);
app.use('/api/analytics', analyticsRoutes);

// 404 for unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'API route not found.' });
});

// Central error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error.' });
});

async function start() {
  try {
    await initSchema();
    app.listen(config.port, () => {
      console.log(`🚀 VTILTC API running on http://localhost:${config.port}/api`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
}

start();
