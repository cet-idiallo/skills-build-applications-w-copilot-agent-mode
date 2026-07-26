import express from 'express';
import './config/database.js';
import usersRouter from './api/users.js';
import teamsRouter from './api/teams.js';
import activitiesRouter from './api/activities.js';
import leaderboardRouter from './api/leaderboard.js';
import workoutsRouter from './api/workouts.js';

const app = express();
const PORT = Number(process.env.PORT) || 8000;
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.use(express.json());
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    baseUrl: apiBaseUrl,
    mongodb: process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db'
  });
});

app.listen(PORT, () => {
  console.log(`OctoFit backend listening on port ${PORT}`);
});
