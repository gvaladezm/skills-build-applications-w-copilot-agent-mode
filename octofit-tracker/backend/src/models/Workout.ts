import { Schema, model } from 'mongoose';

const workoutSchema = new Schema({
  name: { type: String, required: true },
  duration: { type: Number, required: true },
  caloriesBurned: { type: Number, required: true },
  date: { type: Date, default: () => new Date() },
}, { timestamps: true });

export interface WorkoutDocument {
  name: string;
  duration: number;
  caloriesBurned: number;
  date: Date;
}

export default model<WorkoutDocument>('Workout', workoutSchema);
