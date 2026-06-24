import express from 'express';
import cors from 'cors';
import workoutRoutes from './routes/workoutRoutes';
import { connectDatabase } from './database';

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'OctoFit Tracker backend is running.' });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', port: PORT, mongodb: '27017' });
});

app.use('/api/workouts', workoutRoutes);

connectDatabase()
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Backend listening on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });
