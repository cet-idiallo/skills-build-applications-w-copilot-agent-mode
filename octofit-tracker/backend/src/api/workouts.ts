import { Router } from 'express';
import Workout from '../models/Workout.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const workouts = await Workout.find()
      .populate('user', 'name')
      .sort({ scheduledFor: 1 })
      .lean();

    res.json({
      resource: 'workouts',
      count: workouts.length,
      items: workouts
    });
  } catch (error) {
    console.error('Failed to fetch workouts:', error);
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
});

export default router;
