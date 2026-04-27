import { useState, useEffect, useCallback } from 'react';
import type { UserProgress, DayProgress } from '../types';

const STORAGE_KEY = 'ironforge-progress';

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore corrupt data */ }
  return { startDate: new Date().toISOString().split('T')[0], days: {} };
}

function saveProgress(progress: UserProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => { saveProgress(progress); }, [progress]);

  const getCurrentDay = useCallback((): number => {
    const start = new Date(progress.startDate);
    const now = new Date();
    const diffMs = now.getTime() - start.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return Math.min(Math.max(diffDays + 1, 1), 60);
  }, [progress.startDate]);

  const getDayProgress = useCallback((day: number): DayProgress => {
    return progress.days[day] || { completed: false, exercisesCompleted: {} };
  }, [progress]);

  const toggleExercise = useCallback((day: number, exerciseIndex: number) => {
    setProgress(prev => {
      const dayProgress = prev.days[day] || { completed: false, exercisesCompleted: {} };
      const newCompleted = { ...dayProgress.exercisesCompleted };
      newCompleted[exerciseIndex] = !newCompleted[exerciseIndex];
      return {
        ...prev,
        days: {
          ...prev.days,
          [day]: { ...dayProgress, exercisesCompleted: newCompleted },
        },
      };
    });
  }, []);

  const completeDay = useCallback((day: number) => {
    setProgress(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: {
          ...prev.days[day],
          completed: true,
          completedAt: new Date().toISOString(),
          exercisesCompleted: prev.days[day]?.exercisesCompleted || {},
        },
      },
    }));
  }, []);

  const uncompleteDay = useCallback((day: number) => {
    setProgress(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: {
          ...prev.days[day],
          completed: false,
          completedAt: undefined,
          exercisesCompleted: prev.days[day]?.exercisesCompleted || {},
        },
      },
    }));
  }, []);

  const getCompletedCount = useCallback((): number => {
    return Object.values(progress.days).filter(d => d.completed).length;
  }, [progress]);

  const getStreak = useCallback((): number => {
    let streak = 0;
    const today = getCurrentDay();
    for (let d = today; d >= 1; d--) {
      if (progress.days[d]?.completed) streak++;
      else break;
    }
    return streak;
  }, [progress, getCurrentDay]);

  const resetProgress = useCallback(() => {
    setProgress({ startDate: new Date().toISOString().split('T')[0], days: {} });
  }, []);

  const setStartDate = useCallback((date: string) => {
    setProgress(prev => ({ ...prev, startDate: date }));
  }, []);

  return {
    progress,
    getCurrentDay,
    getDayProgress,
    toggleExercise,
    completeDay,
    uncompleteDay,
    getCompletedCount,
    getStreak,
    resetProgress,
    setStartDate,
  };
}
