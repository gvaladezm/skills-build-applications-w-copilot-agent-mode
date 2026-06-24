import Workout from './models/Workout';
import { connectDatabase, disconnectDatabase } from './database';

const seedWorkouts = [
  {
    name: 'Morning Run',
    duration: 35,
    caloriesBurned: 320,
    date: new Date('2026-06-22T07:00:00.000Z'),
  },
  {
    name: 'Lunchtime HIIT',
    duration: 25,
    caloriesBurned: 280,
    date: new Date('2026-06-22T12:45:00.000Z'),
  },
  {
    name: 'Evening Yoga',
    duration: 45,
    caloriesBurned: 180,
    date: new Date('2026-06-22T18:30:00.000Z'),
  },
  {
    name: 'Strength Training',
    duration: 55,
    caloriesBurned: 400,
    date: new Date('2026-06-23T08:15:00.000Z'),
  },
];

async function runSeed() {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB for seeding.');

    await Workout.deleteMany({});
    console.log('Cleared existing workout records.');

    const created = await Workout.create(seedWorkouts);
    console.log(`Seeded ${created.length} workouts.`);
  } catch (error) {
    console.error('Failed to seed database:', error);
  } finally {
    await disconnectDatabase();
    console.log('Disconnected from MongoDB.');
  }
}

runSeed();
