import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import workoutRoutes from './routes/workoutRoutes';

const app = express();
const PORT = 8000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/octofit-tracker';

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'OctoFit Tracker backend is running.' });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', port: PORT, mongodb: '27017' });
});

app.use('/api/workouts', workoutRoutes);

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB at', MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Backend listening on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });
