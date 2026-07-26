import mongoose from 'mongoose';
import Activity from '../models/Activity.js';
import Leaderboard from '../models/Leaderboard.js';
import Team from '../models/Team.js';
import User from '../models/User.js';
import Workout from '../models/Workout.js';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      Leaderboard.deleteMany({}),
      Activity.deleteMany({}),
      Workout.deleteMany({}),
      User.deleteMany({}),
      Team.deleteMany({})
    ]);

    const [teamSummit, teamPulse] = await Team.create([
      {
        name: 'Summit Sprinters',
        city: 'Seattle',
        motto: 'Climb every challenge together'
      },
      {
        name: 'Pulse Riders',
        city: 'Austin',
        motto: 'Strong hearts, steady pace'
      }
    ]);

    const users = await User.create([
      {
        name: 'Ava Thompson',
        email: 'ava.thompson@octofit.dev',
        age: 29,
        heightCm: 168,
        weightKg: 62,
        fitnessLevel: 'advanced',
        team: teamSummit._id
      },
      {
        name: 'Liam Carter',
        email: 'liam.carter@octofit.dev',
        age: 34,
        heightCm: 182,
        weightKg: 81,
        fitnessLevel: 'intermediate',
        team: teamSummit._id
      },
      {
        name: 'Mia Rodriguez',
        email: 'mia.rodriguez@octofit.dev',
        age: 26,
        heightCm: 164,
        weightKg: 57,
        fitnessLevel: 'intermediate',
        team: teamPulse._id
      },
      {
        name: 'Noah Patel',
        email: 'noah.patel@octofit.dev',
        age: 31,
        heightCm: 176,
        weightKg: 74,
        fitnessLevel: 'beginner',
        team: teamPulse._id
      }
    ]);

    await Team.updateOne(
      { _id: teamSummit._id },
      { members: [users[0]._id, users[1]._id] }
    );
    await Team.updateOne(
      { _id: teamPulse._id },
      { members: [users[2]._id, users[3]._id] }
    );

    await Activity.create([
      {
        user: users[0]._id,
        type: 'run',
        durationMinutes: 48,
        distanceKm: 9.4,
        caloriesBurned: 520,
        pointsEarned: 96,
        occurredAt: new Date('2026-07-20T06:30:00Z')
      },
      {
        user: users[1]._id,
        type: 'strength',
        durationMinutes: 60,
        distanceKm: 0,
        caloriesBurned: 460,
        pointsEarned: 88,
        occurredAt: new Date('2026-07-21T18:00:00Z')
      },
      {
        user: users[2]._id,
        type: 'bike',
        durationMinutes: 55,
        distanceKm: 21.3,
        caloriesBurned: 610,
        pointsEarned: 102,
        occurredAt: new Date('2026-07-22T07:15:00Z')
      },
      {
        user: users[3]._id,
        type: 'yoga',
        durationMinutes: 40,
        distanceKm: 0,
        caloriesBurned: 210,
        pointsEarned: 52,
        occurredAt: new Date('2026-07-23T19:30:00Z')
      },
      {
        user: users[0]._id,
        type: 'hiit',
        durationMinutes: 30,
        distanceKm: 0,
        caloriesBurned: 390,
        pointsEarned: 79,
        occurredAt: new Date('2026-07-24T06:45:00Z')
      }
    ]);

    await Workout.create([
      {
        user: users[0]._id,
        title: 'Tempo Run + Core Stability',
        focusArea: 'cardio',
        intensity: 'high',
        scheduledFor: new Date('2026-07-27T06:30:00Z'),
        durationMinutes: 50,
        completed: false
      },
      {
        user: users[1]._id,
        title: 'Upper Body Strength Cycle',
        focusArea: 'strength',
        intensity: 'medium',
        scheduledFor: new Date('2026-07-27T17:30:00Z'),
        durationMinutes: 55,
        completed: false
      },
      {
        user: users[2]._id,
        title: 'Endurance Ride Intervals',
        focusArea: 'cardio',
        intensity: 'high',
        scheduledFor: new Date('2026-07-28T07:00:00Z'),
        durationMinutes: 65,
        completed: false
      },
      {
        user: users[3]._id,
        title: 'Mobility and Recovery Flow',
        focusArea: 'mobility',
        intensity: 'low',
        scheduledFor: new Date('2026-07-28T19:00:00Z'),
        durationMinutes: 35,
        completed: true
      }
    ]);

    await Leaderboard.create([
      {
        user: users[2]._id,
        team: teamPulse._id,
        period: 'weekly',
        points: 214,
        rank: 1
      },
      {
        user: users[0]._id,
        team: teamSummit._id,
        period: 'weekly',
        points: 201,
        rank: 2
      },
      {
        user: users[1]._id,
        team: teamSummit._id,
        period: 'weekly',
        points: 167,
        rank: 3
      },
      {
        user: users[3]._id,
        team: teamPulse._id,
        period: 'weekly',
        points: 119,
        rank: 4
      }
    ]);

    await Team.updateOne({ _id: teamSummit._id }, { totalPoints: 368 });
    await Team.updateOne({ _id: teamPulse._id }, { totalPoints: 333 });

    console.log('Database seeding complete with realistic sample records');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
