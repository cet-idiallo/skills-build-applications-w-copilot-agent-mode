import mongoose, { InferSchemaType } from 'mongoose';

const workoutSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    focusArea: {
      type: String,
      enum: ['cardio', 'strength', 'mobility', 'recovery'],
      required: true
    },
    intensity: { type: String, enum: ['low', 'medium', 'high'], required: true },
    scheduledFor: { type: Date, required: true },
    durationMinutes: { type: Number, min: 10, required: true },
    completed: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export type WorkoutDocument = InferSchemaType<typeof workoutSchema>;

const Workout = mongoose.models.Workout || mongoose.model('Workout', workoutSchema);

export default Workout;
