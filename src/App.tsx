import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dumbbell, Timer, TrendingUp, Calendar, ChevronRight,
  CheckCircle2, Circle, Play, Pause, RotateCcw, Flame,
  ChevronLeft, Trophy, Zap, Clock, Heart, BarChart3,
  Waves, Footprints, Settings, X
} from 'lucide-react';
import type { Tab, WorkoutDay, Exercise } from './types';
import { useProgress } from './hooks/useProgress';
import program from './data/program';

// ─── Helpers ─────────────────────────────────────────────────────────
function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

function focusIcon(focus: WorkoutDay['focus']) {
  switch (focus) {
    case 'kettlebell': return <Dumbbell className="w-5 h-5" />;
    case 'rowing': return <Waves className="w-5 h-5" />;
    case 'running': return <Footprints className="w-5 h-5" />;
    case 'hybrid': return <Zap className="w-5 h-5" />;
    case 'rest': return <Heart className="w-5 h-5" />;
  }
}

function focusColor(focus: WorkoutDay['focus']) {
  switch (focus) {
    case 'kettlebell': return 'text-ember';
    case 'rowing': return 'text-ocean';
    case 'running': return 'text-forest';
    case 'hybrid': return 'text-yellow-400';
    case 'rest': return 'text-pink-400';
  }
}

function focusBg(focus: WorkoutDay['focus']) {
  switch (focus) {
    case 'kettlebell': return 'bg-ember/10 border-ember/20';
    case 'rowing': return 'bg-ocean/10 border-ocean/20';
    case 'running': return 'bg-forest/10 border-forest/20';
    case 'hybrid': return 'bg-yellow-400/10 border-yellow-400/20';
    case 'rest': return 'bg-pink-400/10 border-pink-400/20';
  }
}

function phaseLabel(phase: 1 | 2 | 3) {
  switch (phase) {
    case 1: return 'Foundation';
    case 2: return 'Build';
    case 3: return 'Peak';
  }
}

function phaseBadge(phase: 1 | 2 | 3) {
  switch (phase) {
    case 1: return 'bg-emerald-500/20 text-emerald-400';
    case 2: return 'bg-amber-500/20 text-amber-400';
    case 3: return 'bg-red-500/20 text-red-400';
  }
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// ─── Timer Component ─────────────────────────────────────────────────
function WorkoutTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

  return (
    <div className="flex items-center gap-3 bg-forge-light rounded-xl px-4 py-2">
      <Timer className="w-4 h-4 text-ember" />
      <span className={cn("font-mono text-lg tabular-nums", running && "text-ember animate-pulse-ring")}>
        {formatTime(seconds)}
      </span>
      <button onClick={() => setRunning(!running)} className="p-1.5 rounded-lg hover:bg-forge-lighter transition">
        {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>
      <button onClick={() => { setRunning(false); setSeconds(0); }} className="p-1.5 rounded-lg hover:bg-forge-lighter transition">
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
}

// ─── Rest Timer ──────────────────────────────────────────────────────
function RestTimer({ duration }: { duration: string }) {
  const totalSeconds = (() => {
    const match = duration.match(/(\d+)\s*s/);
    if (match) return parseInt(match[1]);
    const minMatch = duration.match(/(\d+)\s*min/);
    if (minMatch) return parseInt(minMatch[1]) * 60;
    return 60;
  })();

  const [remaining, setRemaining] = useState(totalSeconds);
  const [active, setActive] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (active && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining(r => {
          if (r <= 1) {
            setActive(false);
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active, remaining]);

  const reset = () => { setActive(false); setRemaining(totalSeconds); };

  return (
    <div className="flex items-center gap-2 mt-1">
      <button
        onClick={() => active ? setActive(false) : (remaining === 0 ? reset() : setActive(true))}
        className={cn(
          "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition",
          remaining === 0 ? "bg-forest/20 text-forest" :
          active ? "bg-ember/20 text-ember" : "bg-forge-lighter text-steel-light hover:bg-forge-lighter/80"
        )}
      >
        {remaining === 0 ? (
          <><CheckCircle2 className="w-3 h-3" /> Done</>
        ) : active ? (
          <><Pause className="w-3 h-3" /> {formatTime(remaining)}</>
        ) : (
          <><Play className="w-3 h-3" /> Rest {duration}</>
        )}
      </button>
      {(active || remaining < totalSeconds) && remaining > 0 && (
        <button onClick={reset} className="p-1 rounded hover:bg-forge-lighter transition">
          <RotateCcw className="w-3 h-3 text-steel" />
        </button>
      )}
    </div>
  );
}

// ─── Exercise Card ───────────────────────────────────────────────────
function ExerciseCard({ exercise, index, checked, onToggle }: {
  exercise: Exercise; index: number; checked: boolean; onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
      className={cn(
        "flex gap-3 p-3 rounded-xl border transition-all",
        checked ? "bg-forest/5 border-forest/20 opacity-70" : "bg-forge-light border-forge-lighter"
      )}
    >
      <button onClick={onToggle} className="mt-0.5 shrink-0">
        {checked
          ? <CheckCircle2 className="w-5 h-5 text-forest" />
          : <Circle className="w-5 h-5 text-forge-lighter" />
        }
      </button>
      <div className="flex-1 min-w-0">
        <div className={cn("font-medium text-sm", checked && "line-through text-steel")}>
          {exercise.name}
        </div>
        <div className="flex flex-wrap gap-2 mt-1">
          {exercise.sets && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-forge-lighter text-steel-light">
              {exercise.sets} sets
            </span>
          )}
          {exercise.reps && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-forge-lighter text-steel-light">
              {exercise.reps} reps
            </span>
          )}
          {exercise.duration && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-forge-lighter text-steel-light">
              <Clock className="w-3 h-3 inline mr-0.5" />{exercise.duration}
            </span>
          )}
          {exercise.distance && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-forge-lighter text-steel-light">
              {exercise.distance}
            </span>
          )}
        </div>
        {exercise.notes && (
          <p className="text-xs text-steel mt-1.5 leading-relaxed">{exercise.notes}</p>
        )}
        {exercise.rest && !checked && <RestTimer duration={exercise.rest} />}
      </div>
    </motion.div>
  );
}

// ─── Today Screen ────────────────────────────────────────────────────
function TodayScreen({ onSelectDay }: { onSelectDay: (day: number) => void }) {
  const { getCurrentDay, getCompletedCount, getStreak, getDayProgress } = useProgress();
  const currentDay = getCurrentDay();
  const workout = program.find(w => w.day === currentDay);
  const completed = getCompletedCount();
  const streak = getStreak();
  const todayDone = getDayProgress(currentDay).completed;
  const pct = Math.round((completed / 60) * 100);

  return (
    <div className="px-4 pb-24 pt-4 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="text-ember">Iron</span>forge
        </h1>
        <p className="text-steel text-sm mt-1">60-Day Summer Fitness Protocol</p>
      </div>

      {/* Progress Ring */}
      <div className="bg-forge-light rounded-2xl p-5 border border-forge-lighter mb-4">
        <div className="flex items-center gap-5">
          <div className="relative w-20 h-20 shrink-0">
            <svg viewBox="0 0 100 100" className="transform -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                className="text-forge-lighter" strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                className="text-ember" strokeWidth="8" strokeLinecap="round"
                strokeDasharray={`${pct * 2.64} 264`} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold">{pct}%</span>
            </div>
          </div>
          <div>
            <div className="text-sm text-steel">Day {currentDay} of 60</div>
            <div className="text-lg font-semibold">{completed} workouts done</div>
            <div className="flex items-center gap-3 mt-1">
              <span className="flex items-center gap-1 text-xs text-ember">
                <Flame className="w-3.5 h-3.5" />{streak} day streak
              </span>
              <span className={cn("text-xs px-2 py-0.5 rounded-full", phaseBadge(workout?.phase || 1))}>
                Phase {workout?.phase}: {phaseLabel(workout?.phase || 1)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Workout Card */}
      {workout && (
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectDay(currentDay)}
          className={cn(
            "w-full text-left rounded-2xl p-5 border mb-4 transition-all",
            todayDone ? "bg-forest/5 border-forest/30" : focusBg(workout.focus)
          )}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className={focusColor(workout.focus)}>{focusIcon(workout.focus)}</span>
              <span className="text-xs uppercase tracking-wider text-steel font-medium">
                {todayDone ? "Completed" : "Today's Workout"}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-steel" />
          </div>
          <h2 className="text-xl font-bold mb-1">{workout.name}</h2>
          <div className="flex items-center gap-3 text-sm text-steel">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> ~{workout.estimatedMinutes}min
            </span>
            <span className="capitalize">{workout.focus}</span>
          </div>
          {workout.coachNote && (
            <p className="text-xs text-steel mt-3 leading-relaxed border-t border-forge-lighter/50 pt-3">
              💬 {workout.coachNote}
            </p>
          )}
        </motion.button>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'KB Days', value: Object.keys(program.filter(w => ['kettlebell', 'hybrid'].includes(w.focus) && getDayProgress(w.day).completed)).length, icon: <Dumbbell className="w-4 h-4 text-ember" /> },
          { label: 'Row Days', value: Object.keys(program.filter(w => ['rowing', 'hybrid'].includes(w.focus) && getDayProgress(w.day).completed)).length, icon: <Waves className="w-4 h-4 text-ocean" /> },
          { label: 'Run Days', value: Object.keys(program.filter(w => ['running', 'hybrid'].includes(w.focus) && getDayProgress(w.day).completed)).length, icon: <Footprints className="w-4 h-4 text-forest" /> },
        ].map(stat => (
          <div key={stat.label} className="bg-forge-light rounded-xl p-3 border border-forge-lighter text-center">
            <div className="flex justify-center mb-1">{stat.icon}</div>
            <div className="text-lg font-bold">{stat.value}</div>
            <div className="text-xs text-steel">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Upcoming */}
      <h3 className="text-sm font-semibold text-steel uppercase tracking-wider mb-3">Coming Up</h3>
      <div className="space-y-2">
        {program.filter(w => w.day > currentDay && w.day <= currentDay + 3).map(workout => (
          <button
            key={workout.day}
            onClick={() => onSelectDay(workout.day)}
            className="w-full flex items-center gap-3 p-3 bg-forge-light rounded-xl border border-forge-lighter text-left hover:border-forge-lighter/80 transition"
          >
            <span className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold", focusBg(workout.focus), focusColor(workout.focus))}>
              {workout.day}
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{workout.name}</div>
              <div className="text-xs text-steel capitalize">{workout.focus} · ~{workout.estimatedMinutes}min</div>
            </div>
            <ChevronRight className="w-4 h-4 text-forge-lighter" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Program Screen ──────────────────────────────────────────────────
function ProgramScreen({ onSelectDay }: { onSelectDay: (day: number) => void }) {
  const { getDayProgress, getCurrentDay } = useProgress();
  const currentDay = getCurrentDay();
  const [phaseFilter, setPhaseFilter] = useState<1 | 2 | 3 | null>(null);
  const filtered = phaseFilter ? program.filter(w => w.phase === phaseFilter) : program;

  return (
    <div className="px-4 pb-24 pt-4 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">60-Day Program</h2>

      {/* Phase Filter */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {[null, 1, 2, 3].map(phase => (
          <button
            key={String(phase)}
            onClick={() => setPhaseFilter(phase as typeof phaseFilter)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition",
              phaseFilter === phase
                ? "bg-ember text-white"
                : "bg-forge-light text-steel-light hover:bg-forge-lighter"
            )}
          >
            {phase === null ? 'All' : `Phase ${phase}: ${phaseLabel(phase as 1|2|3)}`}
          </button>
        ))}
      </div>

      {/* Phase sections */}
      {[1, 2, 3].filter(p => !phaseFilter || phaseFilter === p).map(phase => (
        <div key={phase} className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className={cn("text-xs font-bold px-2.5 py-1 rounded-full", phaseBadge(phase as 1|2|3))}>
              Phase {phase}
            </span>
            <span className="text-sm text-steel">{phaseLabel(phase as 1|2|3)}</span>
            <span className="text-xs text-forge-lighter">
              Days {phase === 1 ? '1-21' : phase === 2 ? '22-42' : '43-60'}
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {filtered.filter(w => w.phase === phase).map(workout => {
              const done = getDayProgress(workout.day).completed;
              const isToday = workout.day === currentDay;
              return (
                <button
                  key={workout.day}
                  onClick={() => onSelectDay(workout.day)}
                  className={cn(
                    "relative aspect-square rounded-lg flex flex-col items-center justify-center text-xs transition border",
                    done ? "bg-forest/10 border-forest/30 text-forest" :
                    isToday ? "bg-ember/10 border-ember/30 text-ember ring-1 ring-ember/40" :
                    "bg-forge-light border-forge-lighter text-steel hover:border-forge-lighter/80"
                  )}
                >
                  <span className="font-bold">{workout.day}</span>
                  <span className={cn("mt-0.5", focusColor(workout.focus))}>{focusIcon(workout.focus)}</span>
                  {done && <CheckCircle2 className="absolute top-0.5 right-0.5 w-3 h-3 text-forest" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Workout Detail Screen ───────────────────────────────────────────
function WorkoutScreen({ day, onBack }: { day: number; onBack: () => void }) {
  const workout = program.find(w => w.day === day);
  const { getDayProgress, toggleExercise, completeDay, uncompleteDay } = useProgress();
  const dayProgress = getDayProgress(day);

  if (!workout) return null;

  const allExercises = [
    ...workout.warmup.map(e => ({ ...e, section: 'warmup' as const })),
    ...workout.exercises.map(e => ({ ...e, section: 'main' as const })),
    ...workout.cooldown.map(e => ({ ...e, section: 'cooldown' as const })),
  ];

  const completedCount = Object.values(dayProgress.exercisesCompleted).filter(Boolean).length;
  const totalCount = allExercises.length;

  return (
    <div className="pb-24 max-w-lg mx-auto">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-forge/95 backdrop-blur-sm border-b border-forge-lighter px-4 py-3">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-1 text-steel hover:text-steel-light transition">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm">Back</span>
          </button>
          <WorkoutTimer />
        </div>
      </div>

      <div className="px-4 pt-4">
        {/* Workout Header */}
        <div className={cn("rounded-2xl p-5 border mb-4", focusBg(workout.focus))}>
          <div className="flex items-center gap-2 mb-2">
            <span className={cn("text-xs font-bold px-2.5 py-1 rounded-full", phaseBadge(workout.phase))}>
              Phase {workout.phase}
            </span>
            <span className="text-xs text-steel">Day {workout.day}</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className={focusColor(workout.focus)}>{focusIcon(workout.focus)}</span>
            <h2 className="text-xl font-bold">{workout.name}</h2>
          </div>
          <div className="flex items-center gap-3 text-sm text-steel">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ~{workout.estimatedMinutes}min</span>
            <span className="capitalize">{workout.focus}</span>
            <span>{completedCount}/{totalCount} exercises</span>
          </div>
          {/* Progress bar */}
          <div className="mt-3 h-1.5 bg-forge-lighter rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-ember rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Coach Note */}
        {workout.coachNote && (
          <div className="bg-forge-light rounded-xl p-4 border border-forge-lighter mb-4">
            <p className="text-sm text-steel-light leading-relaxed">💬 {workout.coachNote}</p>
          </div>
        )}

        {/* Exercises by section */}
        {(['warmup', 'main', 'cooldown'] as const).map(section => {
          const sectionExercises = allExercises
            .map((e, i) => ({ ...e, globalIndex: i }))
            .filter(e => e.section === section);

          if (sectionExercises.length === 0) return null;

          return (
            <div key={section} className="mb-5">
              <h3 className="text-xs uppercase tracking-wider text-steel font-semibold mb-2 flex items-center gap-2">
                {section === 'warmup' && <><Flame className="w-3.5 h-3.5 text-amber-400" /> Warm Up</>}
                {section === 'main' && <><Zap className="w-3.5 h-3.5 text-ember" /> Workout</>}
                {section === 'cooldown' && <><Heart className="w-3.5 h-3.5 text-pink-400" /> Cool Down</>}
              </h3>
              <div className="space-y-2">
                {sectionExercises.map((exercise) => (
                  <ExerciseCard
                    key={exercise.globalIndex}
                    exercise={exercise}
                    index={exercise.globalIndex}
                    checked={!!dayProgress.exercisesCompleted[exercise.globalIndex]}
                    onToggle={() => toggleExercise(day, exercise.globalIndex)}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* Complete Day Button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => dayProgress.completed ? uncompleteDay(day) : completeDay(day)}
          className={cn(
            "w-full py-4 rounded-xl font-bold text-lg transition-all mb-4",
            dayProgress.completed
              ? "bg-forest/20 text-forest border border-forest/30"
              : "bg-ember text-white hover:bg-ember-dark"
          )}
        >
          {dayProgress.completed ? (
            <span className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-6 h-6" /> Day Complete!
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Trophy className="w-6 h-6" /> Complete Day {day}
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
}

// ─── Stats Screen ────────────────────────────────────────────────────
function StatsScreen() {
  const { getCompletedCount, getStreak, getDayProgress } = useProgress();
  const completed = getCompletedCount();
  const streak = getStreak();

  const phaseStats = [1, 2, 3].map(phase => {
    const phaseDays = program.filter(w => w.phase === phase);
    const done = phaseDays.filter(w => getDayProgress(w.day).completed).length;
    return { phase, total: phaseDays.length, done };
  });

  const focusStats = (['kettlebell', 'rowing', 'running', 'hybrid', 'rest'] as const).map(focus => {
    const focusDays = program.filter(w => w.focus === focus);
    const done = focusDays.filter(w => getDayProgress(w.day).completed).length;
    return { focus, total: focusDays.length, done };
  });

  const totalMinutes = program
    .filter(w => getDayProgress(w.day).completed)
    .reduce((sum, w) => sum + w.estimatedMinutes, 0);

  return (
    <div className="px-4 pb-24 pt-4 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-ember" /> Your Stats
      </h2>

      {/* Big Numbers */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { label: 'Workouts Done', value: completed, sub: `of 60`, icon: <Trophy className="w-5 h-5 text-amber-400" /> },
          { label: 'Current Streak', value: streak, sub: 'days', icon: <Flame className="w-5 h-5 text-ember" /> },
          { label: 'Est. Minutes', value: totalMinutes, sub: 'trained', icon: <Clock className="w-5 h-5 text-ocean" /> },
          { label: 'Completion', value: `${Math.round((completed / 60) * 100)}%`, sub: 'overall', icon: <TrendingUp className="w-5 h-5 text-forest" /> },
        ].map(stat => (
          <div key={stat.label} className="bg-forge-light rounded-xl p-4 border border-forge-lighter">
            <div className="flex items-center gap-2 mb-2">{stat.icon}<span className="text-xs text-steel">{stat.label}</span></div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-steel">{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Phase Progress */}
      <h3 className="text-sm font-semibold text-steel uppercase tracking-wider mb-3">Phase Progress</h3>
      <div className="space-y-3 mb-6">
        {phaseStats.map(({ phase, total, done }) => (
          <div key={phase} className="bg-forge-light rounded-xl p-4 border border-forge-lighter">
            <div className="flex items-center justify-between mb-2">
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full", phaseBadge(phase as 1|2|3))}>
                Phase {phase}: {phaseLabel(phase as 1|2|3)}
              </span>
              <span className="text-sm font-medium">{done}/{total}</span>
            </div>
            <div className="h-2 bg-forge-lighter rounded-full overflow-hidden">
              <motion.div
                className={cn("h-full rounded-full", phase === 1 ? "bg-emerald-500" : phase === 2 ? "bg-amber-500" : "bg-red-500")}
                initial={{ width: 0 }}
                animate={{ width: `${(done / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Focus Breakdown */}
      <h3 className="text-sm font-semibold text-steel uppercase tracking-wider mb-3">By Focus</h3>
      <div className="space-y-2 mb-6">
        {focusStats.map(({ focus, total, done }) => (
          <div key={focus} className="flex items-center gap-3 bg-forge-light rounded-xl p-3 border border-forge-lighter">
            <span className={focusColor(focus)}>{focusIcon(focus)}</span>
            <span className="text-sm font-medium capitalize flex-1">{focus}</span>
            <span className="text-sm text-steel">{done}/{total}</span>
            <div className="w-20 h-1.5 bg-forge-lighter rounded-full overflow-hidden">
              <div className="h-full bg-ember rounded-full" style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* 60-Day Heatmap */}
      <h3 className="text-sm font-semibold text-steel uppercase tracking-wider mb-3">60-Day Map</h3>
      <div className="bg-forge-light rounded-xl p-4 border border-forge-lighter">
        <div className="grid grid-cols-10 gap-1.5">
          {program.map(w => {
            const done = getDayProgress(w.day).completed;
            return (
              <div
                key={w.day}
                className={cn(
                  "aspect-square rounded-sm text-[9px] flex items-center justify-center font-medium",
                  done ? "bg-ember text-white" :
                  w.focus === 'rest' ? "bg-forge-lighter/50 text-steel" :
                  "bg-forge-lighter text-steel"
                )}
                title={`Day ${w.day}: ${w.name}`}
              >
                {w.day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Settings Panel ──────────────────────────────────────────────────
function SettingsPanel({ onClose, onProgressChange }: { onClose: () => void; onProgressChange: () => void }) {
  const { progress, resetProgress, setStartDate } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        exit={{ y: 300 }}
        onClick={e => e.stopPropagation()}
        className="bg-forge-light rounded-t-2xl w-full max-w-lg p-6 border-t border-forge-lighter"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold">Settings</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-forge-lighter transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-steel block mb-1">Program Start Date</label>
            <input
              type="date"
              value={progress.startDate}
              onChange={e => { setStartDate(e.target.value); onProgressChange(); }}
              className="w-full bg-forge rounded-lg border border-forge-lighter px-3 py-2 text-sm text-steel-light"
            />
          </div>

          <div className="pt-4 border-t border-forge-lighter">
            {confirmReset ? (
              <div className="space-y-2">
                <p className="text-sm text-flame">Are you sure? This will erase all progress.</p>
                <div className="flex gap-2">
                  <button onClick={() => { resetProgress(); onProgressChange(); onClose(); }} className="flex-1 py-2 bg-flame/20 text-flame rounded-lg text-sm font-medium">
                    Yes, Reset Everything
                  </button>
                  <button onClick={() => setConfirmReset(false)} className="flex-1 py-2 bg-forge-lighter text-steel-light rounded-lg text-sm font-medium">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button onClick={() => setConfirmReset(true)} className="w-full py-2 bg-forge rounded-lg text-sm text-flame border border-flame/20 hover:bg-flame/10 transition">
                Reset All Progress
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState<Tab>('today');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSelectDay = useCallback((day: number) => {
    setSelectedDay(day);
    setTab('workout');
  }, []);

  const handleBack = useCallback(() => {
    setSelectedDay(null);
    setTab('today');
  }, []);

  return (
    <div className="h-full flex flex-col bg-forge">
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {tab === 'workout' && selectedDay !== null ? (
            <motion.div key={`workout-${refreshKey}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <WorkoutScreen day={selectedDay} onBack={handleBack} />
            </motion.div>
          ) : tab === 'today' ? (
            <motion.div key={`today-${refreshKey}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <TodayScreen onSelectDay={handleSelectDay} />
            </motion.div>
          ) : tab === 'program' ? (
            <motion.div key={`program-${refreshKey}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProgramScreen onSelectDay={handleSelectDay} />
            </motion.div>
          ) : (
            <motion.div key={`stats-${refreshKey}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <StatsScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Tab Bar */}
      {!(tab === 'workout' && selectedDay !== null) && (
        <div className="fixed bottom-0 left-0 right-0 bg-forge/95 backdrop-blur-sm border-t border-forge-lighter">
          <div className="max-w-lg mx-auto flex">
            {([
              { id: 'today' as Tab, label: 'Today', icon: <Flame className="w-5 h-5" /> },
              { id: 'program' as Tab, label: 'Program', icon: <Calendar className="w-5 h-5" /> },
              { id: 'stats' as Tab, label: 'Stats', icon: <BarChart3 className="w-5 h-5" /> },
            ]).map(item => (
              <button
                key={item.id}
                onClick={() => { setTab(item.id); setSelectedDay(null); }}
                className={cn(
                  "flex-1 flex flex-col items-center gap-1 py-3 transition",
                  tab === item.id ? "text-ember" : "text-steel hover:text-steel-light"
                )}
              >
                {item.icon}
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            ))}
            <button
              onClick={() => setShowSettings(true)}
              className="flex-1 flex flex-col items-center gap-1 py-3 text-steel hover:text-steel-light transition"
            >
              <Settings className="w-5 h-5" />
              <span className="text-[10px] font-medium">Settings</span>
            </button>
          </div>
        </div>
      )}

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} onProgressChange={() => setRefreshKey(k => k + 1)} />}
      </AnimatePresence>
    </div>
  );
}
