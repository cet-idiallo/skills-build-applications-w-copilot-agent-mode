import { Router } from 'express';
import Leaderboard from '../models/Leaderboard.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const leaderboard = await Leaderboard.find()
      .populate('user', 'name')
      .populate('team', 'name')
      .sort({ rank: 1 })
      .lean();

    res.json({
      resource: 'leaderboard',
      count: leaderboard.length,
      items: leaderboard
    });
  } catch (error) {
    console.error('Failed to fetch leaderboard:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

export default router;
