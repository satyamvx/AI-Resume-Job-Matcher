import express from 'express';
import cors from 'cors';
import fs from 'fs';

import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

import authRoutes from './routes/authRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';

import { errorHandler, notFound } from './middleware/errorMiddleware.js';

fs.mkdirSync('uploads', { recursive: true });

const app = express();

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
  })
);

app.use(express.json({ limit: '1mb' }));

app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.json({
    message: 'AI-Powered Resume & Job Matcher API is running'
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);

app.use('/api/resumes', resumeRoutes);

app.use('/api/jobs', jobRoutes);

app.use('/api/applications', applicationRoutes);

app.use(notFound);

app.use(errorHandler);

connectDatabase()
  .then(() =>
    app.listen(env.port, () =>
      console.log(`API running at http://localhost:${env.port}`)
    )
  )
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });