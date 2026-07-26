import { Router } from 'express';
import User from '../models/User.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const users = await User.find().populate('team', 'name city').lean();

    res.json({
      resource: 'users',
      count: users.length,
      items: users
    });
  } catch (error) {
    console.error('Failed to fetch users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

export default router;
