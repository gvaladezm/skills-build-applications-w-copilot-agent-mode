import Workout, { WorkoutDocument } from '../models/Workout';

export interface WorkoutInput {
  name: string;
  duration: number;
  caloriesBurned: number;
  date?: Date;
}

export const getAllWorkouts = async (): Promise<WorkoutDocument[]> => {
  return Workout.find().sort({ date: -1 }).exec();
};

export const getWorkoutById = async (id: string): Promise<WorkoutDocument | null> => {
  return Workout.findById(id).exec();
};

export const createWorkout = async (payload: WorkoutInput): Promise<WorkoutDocument> => {
  const workout = new Workout(payload);
  return workout.save();
};

export const deleteWorkout = async (id: string): Promise<WorkoutDocument | null> => {
  return Workout.findByIdAndDelete(id).exec();
};

export const updateWorkout = async (id: string, payload: Partial<WorkoutInput>): Promise<WorkoutDocument | null> => {
  return Workout.findByIdAndUpdate(id, payload, { new: true }).exec();
};
