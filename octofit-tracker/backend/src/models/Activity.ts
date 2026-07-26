import mongoose, { InferSchemaType } from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['run', 'bike', 'swim', 'strength', 'yoga', 'hiit'],
      required: true
    },
    durationMinutes: { type: Number, min: 5, required: true },
    distanceKm: { type: Number, min: 0, default: 0 },
    caloriesBurned: { type: Number, min: 0, required: true },
    pointsEarned: { type: Number, min: 0, required: true },
    occurredAt: { type: Date, required: true }
  },
  { timestamps: true }
);

export type ActivityDocument = InferSchemaType<typeof activitySchema>;

const Activity = mongoose.models.Activity || mongoose.model('Activity', activitySchema);

export default Activity;
