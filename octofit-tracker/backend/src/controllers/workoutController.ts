import { Request, Response } from 'express';
import * as workoutService from '../services/workoutService';

export const listWorkouts = async (_req: Request, res: Response): Promise<void> => {
  const workouts = await workoutService.getAllWorkouts();
  res.json(workouts);
};

export const getWorkout = async (req: Request, res: Response): Promise<void> => {
  const workout = await workoutService.getWorkoutById(req.params.id);
  if (!workout) {
    res.status(404).json({ message: 'Workout not found' });
    return;
  }
  res.json(workout);
};

export const createWorkout = async (req: Request, res: Response): Promise<void> => {
  const created = await workoutService.createWorkout(req.body);
  res.status(201).json(created);
};

export const updateWorkout = async (req: Request, res: Response): Promise<void> => {
  const updated = await workoutService.updateWorkout(req.params.id, req.body);
  if (!updated) {
    res.status(404).json({ message: 'Workout not found' });
    return;
  }
  res.json(updated);
};

export const deleteWorkout = async (req: Request, res: Response): Promise<void> => {
  const deleted = await workoutService.deleteWorkout(req.params.id);
  if (!deleted) {
    res.status(404).json({ message: 'Workout not found' });
    return;
  }
  res.status(204).send();
};
