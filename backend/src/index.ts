import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import collegesRouter from './routes/colleges';
import compareRouter from './routes/compare';
import predictorRouter from './routes/predictor';

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '4000');

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

// Routes
app.use('/api/colleges', collegesRouter);
app.use('/api/compare', compareRouter);
app.use('/api/predict', predictorRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 College Hub API running on http://localhost:${PORT}`);
});
