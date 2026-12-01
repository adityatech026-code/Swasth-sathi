import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import symptomsRoutes from './routes/symptoms.js';
import triageRoutes from './routes/triage.js';
import healthRecordsRoutes from './routes/healthRecords.js';
import progressRoutes from './routes/progress.js';
import discoveryRoutes from './routes/discovery.js';
import habitsRoutes from './routes/habits.js';
import authRoutes from './routes/auth.js';
import { getIntegrationStatus } from './adapters/integrations.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || '*'
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    service: 'Swasth Saathi Voice API',
    mode: 'demo',
    integrations: getIntegrationStatus()
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/symptoms', symptomsRoutes);
app.use('/api/triage', triageRoutes);
app.use('/api/health-records', healthRecordsRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api', discoveryRoutes);
app.use('/api/habits', habitsRoutes);
// Also mount POST /api/reminders directly as specified in API design
app.use('/api', habitsRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Swasth Saathi Voice backend listening on http://localhost:${PORT}`);
});
