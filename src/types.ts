export type ExerciseCategory = 'kettlebell' | 'rowing' | 'running';

export interface Exercise {
  name: string;
  category: ExerciseCategory;
  sets?: number;
  reps?: number | string;
  duration?: string;
  distance?: string;
  rest?: string;
  notes?: string;
}

export interface WorkoutDay {
  day: number;
  name: string;
  phase: 1 | 2 | 3;
  focus: 'kettlebell' | 'rowing' | 'running' | 'hybrid' | 'rest';
  warmup: Exercise[];
  exercises: Exercise[];
  cooldown: Exercise[];
  estimatedMinutes: number;
  coachNote?: string;
}

export type Tab = 'today' | 'program' | 'workout' | 'stats';

export interface DayProgress {
  completed: boolean;
  completedAt?: string;
  exercisesCompleted: Record<number, boolean>;
}

export interface UserProgress {
  startDate: string;
  days: Record<number, DayProgress>;
}
