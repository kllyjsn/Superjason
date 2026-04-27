import type { WorkoutDay, Exercise } from '../types';

// ─── Warmup Templates ───────────────────────────────────────────────
const kbWarmup: Exercise[] = [
  { name: 'Arm Circles', category: 'kettlebell', duration: '30s', notes: 'Forward & backward' },
  { name: 'Hip Circles', category: 'kettlebell', duration: '30s', notes: 'Each direction' },
  { name: 'Bodyweight Squats', category: 'kettlebell', sets: 1, reps: 10 },
  { name: 'KB Halos', category: 'kettlebell', sets: 1, reps: '8 each direction', notes: 'Light grip, controlled circles' },
];

const rowWarmup: Exercise[] = [
  { name: 'Dynamic Stretching', category: 'rowing', duration: '2min', notes: 'Leg swings, torso twists' },
  { name: 'Easy Row', category: 'rowing', duration: '3min', notes: 'Rate 18-20, focus on form' },
];

const runWarmup: Exercise[] = [
  { name: 'Walk', category: 'running', duration: '3min', notes: 'Brisk pace to loosen up' },
  { name: 'Dynamic Stretching', category: 'running', duration: '2min', notes: 'Leg swings, high knees, butt kicks' },
];

const cooldown: Exercise[] = [
  { name: 'Easy Movement', category: 'kettlebell', duration: '2min', notes: 'Walk or very easy row' },
  { name: 'Static Stretching', category: 'kettlebell', duration: '3min', notes: 'Hamstrings, quads, shoulders, hips' },
];

// ─── Phase 1: Foundation (Days 1-20) ────────────────────────────────
// Focus: Learn movements, build base, easy progression
// KB: 2-3 sets, 8-10 reps, 60-90s rest
// Row: Steady state, short intervals
// Run: Walk/run intervals

// ─── Phase 2: Build (Days 21-40) ────────────────────────────────────
// Focus: Increase volume, moderate intensity
// KB: 3-4 sets, 10-12 reps, 45-60s rest
// Row: Longer intervals, tempo pieces
// Run: Continuous runs, tempo work

// ─── Phase 3: Peak (Days 41-60) ─────────────────────────────────────
// Focus: High intensity, complexes, peak conditioning
// KB: 4-5 sets, complexes, 30-45s rest
// Row: Sprint intervals, 2K tests
// Run: Longer runs, fartlek, negative splits

const program: WorkoutDay[] = [
  // ═══════════════════════════════════════════════════════════════════
  // WEEK 1 — Getting Started
  // ═══════════════════════════════════════════════════════════════════
  {
    day: 1, name: 'KB Foundations', phase: 1, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'Kettlebell Deadlift', category: 'kettlebell', sets: 2, reps: 10, rest: '90s', notes: 'Hinge at hips, flat back, squeeze glutes at top' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 2, reps: 8, rest: '90s', notes: 'Hold KB at chest, elbows inside knees at bottom' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 3, reps: 10, rest: '90s', notes: 'Power from hips, not arms. Bell to chest height' },
      { name: 'KB Row (each arm)', category: 'kettlebell', sets: 2, reps: 8, rest: '60s', notes: 'Brace core, pull elbow to hip' },
      { name: 'KB Halo', category: 'kettlebell', sets: 2, reps: '8 each', rest: '60s', notes: 'Slow and controlled' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Welcome to Day 1! Focus on form over speed. The 16kg should feel challenging but manageable for every rep.',
  },
  {
    day: 2, name: 'Easy Row', phase: 1, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: 'Steady State Row', category: 'rowing', duration: '10min', notes: 'Rate 20-22 SPM. Focus: drive with legs, lean back, then arms' },
      { name: 'Rest', category: 'rowing', duration: '2min' },
      { name: 'Steady State Row', category: 'rowing', duration: '5min', notes: 'Same pace, focus on breathing rhythm' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'Rowing is 60% legs, 20% core, 20% arms. Focus on the drive sequence: legs → back → arms.',
  },
  {
    day: 3, name: 'Walk/Run Intro', phase: 1, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Run/Walk Intervals', category: 'running', sets: 8, reps: '1min run / 1min walk', notes: 'Easy conversational pace on run portions' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'No need to be fast. The goal is to build your running base gradually. If you can talk while running, you\'re at the right pace.',
  },
  {
    day: 4, name: 'KB Circuits Intro', phase: 1, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'Two-Hand Swing', category: 'kettlebell', reps: 10, notes: 'Circuit A — do all 3 exercises, rest, repeat' },
      { name: 'Goblet Squat', category: 'kettlebell', reps: 8 },
      { name: 'KB Row (each arm)', category: 'kettlebell', reps: 8 },
      { name: 'Rest between rounds', category: 'kettlebell', duration: '90s', notes: '× 3 rounds total' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'Your first circuit! Move from one exercise to the next with minimal rest, then take 90s between rounds.',
  },
  {
    day: 5, name: 'Row Intervals', phase: 1, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '500m Row', category: 'rowing', sets: 3, rest: '2min', notes: 'Moderate effort — about 70% of max' },
      { name: 'Easy Row', category: 'rowing', duration: '5min', notes: 'Cool down pace' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'Your first intervals! Aim for consistent split times across all 3 pieces.',
  },
  {
    day: 6, name: 'KB + Short Run', phase: 1, focus: 'hybrid',
    warmup: kbWarmup,
    exercises: [
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 3, reps: 12, rest: '60s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 2, reps: 10, rest: '60s' },
      { name: 'KB Deadlift', category: 'kettlebell', sets: 2, reps: 10, rest: '60s' },
      { name: 'Easy Run', category: 'running', duration: '8min', notes: 'Conversational pace — enjoy it!' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Hybrid day! The combination of KB work into a short run teaches your body to perform under fatigue.',
  },
  {
    day: 7, name: 'Rest Day', phase: 1, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '15-20min', notes: 'Walk, gentle stretching, foam rolling. Let your body adapt and grow stronger.' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: 'Rest is when you get stronger. Walk, stretch, hydrate. You earned this.',
  },

  // ═══════════════════════════════════════════════════════════════════
  // WEEK 2 — Building Confidence
  // ═══════════════════════════════════════════════════════════════════
  {
    day: 8, name: 'KB Strength+', phase: 1, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'Kettlebell Deadlift', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 4, reps: 12, rest: '60s' },
      { name: 'KB Row (each arm)', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'KB Goblet Reverse Lunge', category: 'kettlebell', sets: 2, reps: '8 each', rest: '60s', notes: 'New movement! Step back, knee kisses ground' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: 'Volume bump! We added a set to most exercises and introduced lunges. You\'re ready for this.',
  },
  {
    day: 9, name: 'Row Build', phase: 1, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: 'Steady State Row', category: 'rowing', duration: '12min', notes: 'Rate 22. Find your rhythm' },
      { name: 'Rest', category: 'rowing', duration: '2min' },
      { name: '250m Sprints', category: 'rowing', sets: 4, rest: '90s', notes: '80% effort. Quick, powerful strokes' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Mixing steady state with short sprints. The 250m pieces should feel hard but sustainable.',
  },
  {
    day: 10, name: 'Run/Walk Build', phase: 1, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Run/Walk Intervals', category: 'running', sets: 6, reps: '2min run / 1min walk', notes: 'Longer run segments now. Same easy pace.' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'You\'re doubling your run intervals from Day 3. Trust the process — your body is adapting fast.',
  },
  {
    day: 11, name: 'KB Power Circuit', phase: 1, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'Two-Hand Swing', category: 'kettlebell', reps: 12, notes: 'Circuit — 3 rounds, 90s rest between' },
      { name: 'Goblet Squat', category: 'kettlebell', reps: 10 },
      { name: 'KB Goblet Reverse Lunge', category: 'kettlebell', reps: '6 each' },
      { name: 'KB Floor Press (each arm)', category: 'kettlebell', reps: 8, notes: 'New! Lie on back, press KB straight up' },
      { name: 'Rest between rounds', category: 'kettlebell', duration: '90s', notes: '× 3 rounds total' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Adding the floor press for upper body pushing. Keep your elbow at 45° from your body.',
  },
  {
    day: 12, name: 'Row Challenge', phase: 1, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '500m Row', category: 'rowing', sets: 4, rest: '90s', notes: 'Try to hit consistent splits. Note your time!' },
      { name: 'Easy Row', category: 'rowing', duration: '3min' },
    ],
    cooldown,
    estimatedMinutes: 28,
    coachNote: 'One more 500m piece than last week. Write down your times — we\'ll compare later.',
  },
  {
    day: 13, name: 'KB + Run Combo', phase: 1, focus: 'hybrid',
    warmup: kbWarmup,
    exercises: [
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 3, reps: 15, rest: '60s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'KB Floor Press (each arm)', category: 'kettlebell', sets: 2, reps: 8, rest: '60s' },
      { name: 'Easy Run', category: 'running', duration: '10min', notes: 'A bit longer today — you\'ve got this' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: 'The swings-to-run transition is getting your heart and lungs stronger fast.',
  },
  {
    day: 14, name: 'Rest Day', phase: 1, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '20min', notes: 'Walk, mobility work, foam rolling. Reflect on 2 weeks of progress!' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: '2 weeks down! You\'re building a strong foundation. Rest up for week 3.',
  },

  // ═══════════════════════════════════════════════════════════════════
  // WEEK 3 — Stepping Up
  // ═══════════════════════════════════════════════════════════════════
  {
    day: 15, name: 'KB Full Body', phase: 1, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'Single-Arm Swing (each)', category: 'kettlebell', sets: 3, reps: 10, rest: '60s', notes: 'New! Grip tight, same hip drive' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 3, reps: 12, rest: '60s' },
      { name: 'KB Clean (each arm)', category: 'kettlebell', sets: 3, reps: 8, rest: '60s', notes: 'New! Pull from floor to rack position. Keep close to body' },
      { name: 'KB Row (each arm)', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'KB Goblet Reverse Lunge', category: 'kettlebell', sets: 3, reps: '8 each', rest: '60s' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: 'Single-arm swings and cleans — new skills that open up more exercises. The clean is your gateway to pressing.',
  },
  {
    day: 16, name: 'Row Endurance', phase: 1, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: 'Steady State Row', category: 'rowing', duration: '15min', notes: 'Rate 22-24. Push the duration — you can do this' },
      { name: 'Rest', category: 'rowing', duration: '2min' },
      { name: '250m Sprint', category: 'rowing', sets: 5, rest: '60s', notes: '85% effort' },
    ],
    cooldown,
    estimatedMinutes: 32,
    coachNote: '15 minutes steady — your longest yet. Settle into the rhythm early and let your legs do the work.',
  },
  {
    day: 17, name: 'Continuous Run', phase: 1, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Easy Run', category: 'running', duration: '12min', notes: 'Your first continuous run! Slow is fine — no walking breaks' },
      { name: 'Walk', category: 'running', duration: '2min' },
      { name: 'Easy Run', category: 'running', duration: '5min', notes: 'One more segment. You\'re a runner now.' },
    ],
    cooldown,
    estimatedMinutes: 28,
    coachNote: 'From walk/run intervals to a continuous 12-minute run. That\'s huge progress in just 17 days.',
  },
  {
    day: 18, name: 'KB EMOM', phase: 1, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'EMOM 12min (Every Minute On the Minute)', category: 'kettlebell', duration: '12min', notes: 'Alternate exercises each minute:' },
      { name: 'Odd minutes: Two-Hand Swing × 12', category: 'kettlebell', reps: 12, notes: 'Go at the top of each odd minute' },
      { name: 'Even minutes: Goblet Squat × 8', category: 'kettlebell', reps: 8, notes: 'Go at the top of each even minute' },
      { name: 'Rest', category: 'kettlebell', duration: '2min' },
      { name: 'KB Floor Press (each arm)', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'KB Clean (each arm)', category: 'kettlebell', sets: 3, reps: 8, rest: '60s' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'EMOM is a great format — it keeps you honest with rest and work. Finish your reps quickly and use remaining time to rest.',
  },
  {
    day: 19, name: 'Row + Run', phase: 1, focus: 'hybrid',
    warmup: rowWarmup,
    exercises: [
      { name: '500m Row', category: 'rowing', sets: 3, rest: '90s', notes: 'Strong effort' },
      { name: 'Rest / Transition', category: 'rowing', duration: '3min' },
      { name: 'Easy Run', category: 'running', duration: '10min', notes: 'Steady pace after the row work' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Row power into running endurance. Your cardiovascular system is getting seriously strong.',
  },
  {
    day: 20, name: 'Phase 1 Finisher', phase: 1, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Swing', category: 'kettlebell', sets: 4, reps: 15, rest: '60s', notes: 'You started at 3×10 — look at you now' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 3, reps: 12, rest: '60s' },
      { name: 'KB Clean (each arm)', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'KB Row (each arm)', category: 'kettlebell', sets: 3, reps: 12, rest: '60s' },
      { name: 'KB Floor Press (each arm)', category: 'kettlebell', sets: 3, reps: 10, rest: '60s' },
      { name: 'KB Goblet Reverse Lunge', category: 'kettlebell', sets: 3, reps: '10 each', rest: '60s' },
    ],
    cooldown,
    estimatedMinutes: 40,
    coachNote: 'Phase 1 complete! Look back at Day 1 — every number has gone up. You\'re ready for Phase 2.',
  },
  {
    day: 21, name: 'Rest & Reflect', phase: 1, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '20min', notes: 'Walk, stretch, hydrate. You\'ve completed Phase 1!' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: '🔥 Phase 1 COMPLETE! 3 weeks of building your foundation. Phase 2 turns up the intensity.',
  },

  // ═══════════════════════════════════════════════════════════════════
  // PHASE 2: BUILD (Days 22-42)
  // ═══════════════════════════════════════════════════════════════════

  // WEEK 4
  {
    day: 22, name: 'KB Clean & Press', phase: 2, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 3, reps: 6, rest: '60s', notes: 'New compound! Clean to rack, press overhead, lower with control' },
      { name: 'Single-Arm Swing (each)', category: 'kettlebell', sets: 4, reps: 12, rest: '45s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 4, reps: 12, rest: '45s' },
      { name: 'KB Row (each arm)', category: 'kettlebell', sets: 3, reps: 12, rest: '45s' },
      { name: 'KB Windmill (each side)', category: 'kettlebell', sets: 2, reps: 5, rest: '60s', notes: 'New! Light & slow — great for core & shoulder stability' },
    ],
    cooldown,
    estimatedMinutes: 38,
    coachNote: 'Phase 2 begins! The clean & press is the king of kettlebell exercises. Start light on windmills.',
  },
  {
    day: 23, name: 'Row Tempo', phase: 2, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '1000m Row', category: 'rowing', sets: 3, rest: '2min', notes: 'Moderate-hard effort. Find your 1K pace' },
      { name: '250m Sprint', category: 'rowing', sets: 4, rest: '45s', notes: '90% effort — short & explosive' },
    ],
    cooldown,
    estimatedMinutes: 32,
    coachNote: 'Your first 1K repeats! These build the engine. Sprint finishers build top-end power.',
  },
  {
    day: 24, name: 'Tempo Run', phase: 2, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Easy Run', category: 'running', duration: '5min', notes: 'Warm up the legs' },
      { name: 'Tempo Run', category: 'running', duration: '8min', notes: 'Comfortably hard — you can speak in short phrases but not full sentences' },
      { name: 'Easy Run', category: 'running', duration: '5min', notes: 'Cool down' },
    ],
    cooldown,
    estimatedMinutes: 28,
    coachNote: 'Your first tempo run! This is the pace that builds real fitness. It should feel "comfortably uncomfortable."',
  },
  {
    day: 25, name: 'KB Complex A', phase: 2, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Complex: Clean + Squat + Press (each arm)', category: 'kettlebell', sets: 4, reps: '5 of each', rest: '90s', notes: 'Don\'t put the bell down between moves! Clean → Front Squat → Press = 1 rep' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 3, reps: 20, rest: '45s' },
      { name: 'KB Floor Press (each arm)', category: 'kettlebell', sets: 3, reps: 12, rest: '45s' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: 'Your first complex! Holding the KB through multiple movements torches calories and builds grip.',
  },
  {
    day: 26, name: 'Row Pyramid', phase: 2, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '250m Row', category: 'rowing', rest: '45s', notes: 'Build up intensity...' },
      { name: '500m Row', category: 'rowing', rest: '90s' },
      { name: '750m Row', category: 'rowing', rest: '2min', notes: 'Peak of the pyramid' },
      { name: '500m Row', category: 'rowing', rest: '90s' },
      { name: '250m Row', category: 'rowing', rest: '45s', notes: 'Bring it home' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Pyramid training teaches pacing. The 750m should be your hardest piece — then you\'re coming back down.',
  },
  {
    day: 27, name: 'KB + Run Power', phase: 2, focus: 'hybrid',
    warmup: kbWarmup,
    exercises: [
      { name: 'Single-Arm Swing (each)', category: 'kettlebell', sets: 4, reps: 12, rest: '45s' },
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 3, reps: 8, rest: '60s' },
      { name: 'KB Goblet Reverse Lunge', category: 'kettlebell', sets: 3, reps: '10 each', rest: '45s' },
      { name: 'Run', category: 'running', duration: '12min', notes: 'Moderate pace — push a little today' },
    ],
    cooldown,
    estimatedMinutes: 38,
    coachNote: 'The KB work pre-fatigues you for the run — this is where real conditioning happens.',
  },
  {
    day: 28, name: 'Rest Day', phase: 2, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '20min', notes: 'Walk, mobility, foam roll. Celebrate — you\'re 4 weeks in!' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: '4 weeks complete. You\'re nearly halfway. The biggest changes are happening right now.',
  },

  // WEEK 5
  {
    day: 29, name: 'KB Strength Builder', phase: 2, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 4, reps: 8, rest: '60s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 4, reps: 12, rest: '45s' },
      { name: 'Single-Arm Swing (each)', category: 'kettlebell', sets: 4, reps: 15, rest: '45s' },
      { name: 'KB Bent-Over Row (each arm)', category: 'kettlebell', sets: 4, reps: 12, rest: '45s' },
      { name: 'KB Windmill (each side)', category: 'kettlebell', sets: 3, reps: 5, rest: '60s' },
      { name: 'Farmer Walk', category: 'kettlebell', sets: 3, duration: '30s', rest: '45s', notes: 'One hand — switch halfway' },
    ],
    cooldown,
    estimatedMinutes: 40,
    coachNote: 'Farmer walks build grip, core, and posture. Keep shoulders packed and walk tall.',
  },
  {
    day: 30, name: 'Row 2K Test', phase: 2, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: 'Easy Row', category: 'rowing', duration: '3min', notes: 'Final warm-up' },
      { name: '2000m Row — TEST', category: 'rowing', distance: '2000m', notes: 'Your first 2K! Start at a sustainable pace, push the last 500m. RECORD YOUR TIME!' },
      { name: 'Easy Row', category: 'rowing', duration: '3min', notes: 'Recover' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'The 2K test is the gold standard. Pace guide: row your first 500m slightly slower than your target, then build.',
  },
  {
    day: 31, name: '20-Minute Run', phase: 2, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Continuous Run', category: 'running', duration: '20min', notes: 'Your longest continuous run! Easy pace — you absolutely can do this' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'From 1-min run intervals to a 20-minute continuous run in one month. That\'s incredible progress.',
  },
  {
    day: 32, name: 'KB Complex B', phase: 2, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Complex: Swing + Clean + Press + Squat (each arm)', category: 'kettlebell', sets: 4, reps: '4 of each', rest: '90s', notes: 'Don\'t put the bell down! Swing → Clean → Press → Front Squat' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 4, reps: 20, rest: '30s', notes: 'Fast & powerful' },
      { name: 'KB Goblet Reverse Lunge', category: 'kettlebell', sets: 3, reps: '10 each', rest: '45s' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: 'This 4-move complex is savage. Control the weight, own every rep.',
  },
  {
    day: 33, name: 'Row Intervals', phase: 2, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '500m Row', category: 'rowing', sets: 5, rest: '90s', notes: 'Target: same pace or faster than Week 1. Consistency is key' },
      { name: 'Easy Row', category: 'rowing', duration: '3min' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Compare your 500m times to Day 5 and Day 12. You should see meaningful improvement.',
  },
  {
    day: 34, name: 'KB + Tempo Run', phase: 2, focus: 'hybrid',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 3, reps: 8, rest: '45s' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 3, reps: 20, rest: '45s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 3, reps: 12, rest: '45s' },
      { name: 'Tempo Run', category: 'running', duration: '10min', notes: 'Comfortably hard after the KB work — this builds mental toughness' },
    ],
    cooldown,
    estimatedMinutes: 38,
    coachNote: 'Running tempo after KB work is hard. That\'s the point. You\'re building real-world fitness.',
  },
  {
    day: 35, name: 'Rest Day', phase: 2, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '20min', notes: 'Walk, stretch, breathe. 5 weeks done!' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: 'Halfway mark this week! Your body has changed more than you realize.',
  },

  // WEEK 6
  {
    day: 36, name: 'KB High Volume', phase: 2, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'Single-Arm Swing (each)', category: 'kettlebell', sets: 5, reps: 15, rest: '30s' },
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 4, reps: 8, rest: '45s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 4, reps: 15, rest: '45s' },
      { name: 'KB Row (each arm)', category: 'kettlebell', sets: 4, reps: 12, rest: '45s' },
      { name: 'KB Floor Press (each arm)', category: 'kettlebell', sets: 3, reps: 12, rest: '45s' },
      { name: 'KB Windmill (each side)', category: 'kettlebell', sets: 3, reps: 6, rest: '45s' },
    ],
    cooldown,
    estimatedMinutes: 42,
    coachNote: 'Peak volume day. Shorter rests, more reps. You\'re built different now compared to Day 1.',
  },
  {
    day: 37, name: 'Row Power', phase: 2, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '1000m Row', category: 'rowing', sets: 4, rest: '90s', notes: 'Hard effort — aim for consistent splits' },
      { name: '100m Sprint', category: 'rowing', sets: 6, rest: '30s', notes: 'MAX effort. These are brutal and short!' },
    ],
    cooldown,
    estimatedMinutes: 32,
    coachNote: '100m sprints are all-out. Strap in tight, explode off the catch. 15-20 seconds of max effort.',
  },
  {
    day: 38, name: 'Fartlek Run', phase: 2, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Easy Run', category: 'running', duration: '5min' },
      { name: 'Fartlek Run', category: 'running', duration: '15min', notes: 'Every 3 minutes: 45 seconds at hard effort, then return to easy. 5 surges total' },
      { name: 'Easy Run', category: 'running', duration: '3min', notes: 'Cool down jog' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Fartlek ("speed play" in Swedish) builds speed naturally. The surges should feel like chasing a bus.',
  },
  {
    day: 39, name: 'KB EMOM Challenge', phase: 2, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'EMOM 16min', category: 'kettlebell', duration: '16min', notes: '4-exercise rotation:' },
      { name: 'Min 1: KB Swing × 15', category: 'kettlebell', reps: 15 },
      { name: 'Min 2: Goblet Squat × 10', category: 'kettlebell', reps: 10 },
      { name: 'Min 3: KB Clean & Press × 6 each', category: 'kettlebell', reps: '6 each' },
      { name: 'Min 4: KB Row × 10 each', category: 'kettlebell', reps: '10 each' },
      { name: 'Repeat 4 rounds', category: 'kettlebell', notes: 'Rest is whatever time remains in each minute' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: '16 minutes of focused work. The clock keeps you honest. Finish your reps and recover.',
  },
  {
    day: 40, name: 'Row + Long Run', phase: 2, focus: 'hybrid',
    warmup: rowWarmup,
    exercises: [
      { name: '500m Row', category: 'rowing', sets: 3, rest: '60s', notes: 'Strong but controlled' },
      { name: 'Transition', category: 'rowing', duration: '3min' },
      { name: 'Easy Run', category: 'running', duration: '15min', notes: 'Steady, comfortable pace' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: 'This combo is what real-world fitness looks like. You can row hard then run — that\'s athletic.',
  },
  {
    day: 41, name: 'Phase 2 Finisher', phase: 2, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Complex: Swing + Clean + Press + Squat', category: 'kettlebell', sets: 5, reps: '5 each move, each arm', rest: '90s', notes: 'Your best effort' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 5, reps: 20, rest: '30s', notes: '100 total swings!' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: '100 swings and 5 full complexes. Phase 2 is done. You\'re ready for the final push.',
  },
  {
    day: 42, name: 'Rest & Reload', phase: 2, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '20min', notes: 'Walk, stretch, reflect. Phase 2 complete!' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: '🔥 Phase 2 COMPLETE! 6 weeks. You\'re a different person now. Phase 3 is the finishing kick.',
  },

  // ═══════════════════════════════════════════════════════════════════
  // PHASE 3: PEAK (Days 43-60)
  // ═══════════════════════════════════════════════════════════════════

  // WEEK 7
  {
    day: 43, name: 'KB Power House', phase: 3, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Snatch (each arm)', category: 'kettlebell', sets: 4, reps: 8, rest: '60s', notes: 'New! Pull from hang to overhead in one move. Start light on reps' },
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 4, reps: 10, rest: '45s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 4, reps: 15, rest: '30s' },
      { name: 'KB Row (each arm)', category: 'kettlebell', sets: 4, reps: 12, rest: '30s' },
      { name: 'KB Windmill (each side)', category: 'kettlebell', sets: 3, reps: 6, rest: '45s' },
      { name: 'Farmer Walk', category: 'kettlebell', sets: 3, duration: '45s', rest: '30s' },
    ],
    cooldown,
    estimatedMinutes: 42,
    coachNote: 'Phase 3 — peak performance. The snatch is the most athletic KB move. Earn each rep.',
  },
  {
    day: 44, name: 'Row Sprint Day', phase: 2, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '500m Row', category: 'rowing', sets: 6, rest: '75s', notes: 'All-out effort. Beat your best 500m time!' },
      { name: '100m Sprint', category: 'rowing', sets: 4, rest: '30s', notes: 'MAX power' },
    ],
    cooldown,
    estimatedMinutes: 32,
    coachNote: '6 × 500m is a serious workout. Pace the first 2, then try to go faster each piece.',
  },
  {
    day: 45, name: '25-Minute Run', phase: 3, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Continuous Run', category: 'running', duration: '25min', notes: 'Steady pace. You\'ve built the engine — now use it' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: '25 minutes non-stop. You started with 1-minute run intervals. Let that sink in.',
  },
  {
    day: 46, name: 'KB Gauntlet', phase: 3, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Snatch (each arm)', category: 'kettlebell', reps: 8, notes: 'Circuit — 4 rounds, 60s rest between rounds' },
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', reps: 6 },
      { name: 'Goblet Squat', category: 'kettlebell', reps: 10 },
      { name: 'Single-Arm Swing (each)', category: 'kettlebell', reps: 12 },
      { name: 'KB Goblet Reverse Lunge', category: 'kettlebell', reps: '8 each' },
      { name: 'Rest between rounds', category: 'kettlebell', duration: '60s', notes: '× 4 rounds' },
    ],
    cooldown,
    estimatedMinutes: 38,
    coachNote: 'The Gauntlet — 5 exercises, 4 rounds, no rest between exercises. This is where champions are made.',
  },
  {
    day: 47, name: 'Row Pyramid+', phase: 3, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '250m Row', category: 'rowing', rest: '30s' },
      { name: '500m Row', category: 'rowing', rest: '60s' },
      { name: '1000m Row', category: 'rowing', rest: '90s', notes: 'Peak effort' },
      { name: '500m Row', category: 'rowing', rest: '60s' },
      { name: '250m Row', category: 'rowing', rest: '30s' },
      { name: '250m Sprint', category: 'rowing', notes: 'One final all-out piece!' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Extended pyramid with a sprint kicker at the end. Leave nothing in the tank on that last 250m.',
  },
  {
    day: 48, name: 'KB + Run Storm', phase: 3, focus: 'hybrid',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Snatch (each arm)', category: 'kettlebell', sets: 3, reps: 8, rest: '45s' },
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 3, reps: 8, rest: '45s' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 3, reps: 20, rest: '30s' },
      { name: 'Tempo Run', category: 'running', duration: '12min', notes: 'Push the pace after KB work. This is peak conditioning' },
    ],
    cooldown,
    estimatedMinutes: 40,
    coachNote: 'Snatches + presses into a 12min tempo run. If you can do this, you\'re summer-ready.',
  },
  {
    day: 49, name: 'Rest Day', phase: 3, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '20min', notes: 'Walk, mobilize, recover. 7 weeks down, less than 2 to go!' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: 'Rest well. The final stretch starts now.',
  },

  // WEEK 8
  {
    day: 50, name: 'KB Total Body Blitz', phase: 3, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Complex: Snatch + Press + Squat (each arm)', category: 'kettlebell', sets: 5, reps: '5 each move', rest: '75s', notes: 'The ultimate complex' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 5, reps: 25, rest: '30s', notes: '125 total swings!' },
      { name: 'KB Floor Press (each arm)', category: 'kettlebell', sets: 3, reps: 15, rest: '30s' },
      { name: 'Farmer Walk', category: 'kettlebell', sets: 3, duration: '60s', rest: '30s' },
    ],
    cooldown,
    estimatedMinutes: 42,
    coachNote: '125 swings and snatch complexes. This is the hardest KB day in the program. You CAN do this.',
  },
  {
    day: 51, name: '2K Row Retest', phase: 3, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: 'Easy Row', category: 'rowing', duration: '3min', notes: 'Final warm-up' },
      { name: '2000m Row — RETEST', category: 'rowing', distance: '2000m', notes: 'Beat your Day 30 time! Negative split: second 1000m faster than first' },
      { name: 'Easy Row', category: 'rowing', duration: '3min' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'Day 30 vs Day 51. Same test, stronger you. Aim to beat your time by 10+ seconds.',
  },
  {
    day: 52, name: '30-Minute Run', phase: 3, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Continuous Run', category: 'running', duration: '30min', notes: 'Your longest run! Negative split if possible — second half slightly faster' },
    ],
    cooldown,
    estimatedMinutes: 40,
    coachNote: '30 minutes of continuous running. You started this program doing 1-min intervals. Incredible.',
  },
  {
    day: 53, name: 'KB AMRAP', phase: 3, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: '20-Min AMRAP (As Many Rounds As Possible)', category: 'kettlebell', duration: '20min', notes: 'Complete as many rounds as possible in 20 minutes:' },
      { name: 'KB Snatch (each arm) × 5', category: 'kettlebell', reps: '5 each' },
      { name: 'Goblet Squat × 10', category: 'kettlebell', reps: 10 },
      { name: 'KB Clean & Press (each arm) × 5', category: 'kettlebell', reps: '5 each' },
      { name: 'Two-Hand Swing × 15', category: 'kettlebell', reps: 15 },
      { name: 'Record your total rounds!', category: 'kettlebell', notes: 'Pace yourself — 20 minutes is a long time to go hard' },
    ],
    cooldown,
    estimatedMinutes: 35,
    coachNote: 'The AMRAP tests everything: strength, endurance, mental toughness. Count your rounds — this is your benchmark.',
  },
  {
    day: 54, name: 'Row Descending Ladder', phase: 3, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: '1000m Row', category: 'rowing', rest: '90s' },
      { name: '750m Row', category: 'rowing', rest: '75s' },
      { name: '500m Row', category: 'rowing', rest: '60s' },
      { name: '250m Row', category: 'rowing', rest: '45s' },
      { name: '100m Sprint × 3', category: 'rowing', sets: 3, rest: '30s', notes: 'Empty the tank!' },
    ],
    cooldown,
    estimatedMinutes: 30,
    coachNote: 'Descending distances, decreasing rest. Each piece should be faster per 500m than the last.',
  },
  {
    day: 55, name: 'KB + Run Peak', phase: 3, focus: 'hybrid',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Complex: Clean + Press + Squat (each arm)', category: 'kettlebell', sets: 4, reps: '5 each move', rest: '60s' },
      { name: 'Single-Arm Swing (each)', category: 'kettlebell', sets: 4, reps: 15, rest: '30s' },
      { name: 'Fartlek Run', category: 'running', duration: '15min', notes: '3min easy / 1min hard × 3, then 3min easy. Leave it all out there' },
    ],
    cooldown,
    estimatedMinutes: 42,
    coachNote: 'The hardest hybrid day. Complexes + swings + fartlek. You are SUMMER READY after this.',
  },
  {
    day: 56, name: 'Rest Day', phase: 3, focus: 'rest',
    warmup: [],
    exercises: [
      { name: 'Active Recovery', category: 'kettlebell', duration: '20min', notes: 'Easy walk, deep stretching. Final week ahead!' },
    ],
    cooldown: [],
    estimatedMinutes: 20,
    coachNote: 'The final week is about celebrating your fitness. Rest up — you\'ve earned every day.',
  },

  // WEEK 9 (Final 4 days)
  {
    day: 57, name: 'KB Victory Lap', phase: 3, focus: 'kettlebell',
    warmup: kbWarmup,
    exercises: [
      { name: 'KB Snatch (each arm)', category: 'kettlebell', sets: 5, reps: 10, rest: '45s' },
      { name: 'KB Clean & Press (each arm)', category: 'kettlebell', sets: 4, reps: 10, rest: '45s' },
      { name: 'Goblet Squat', category: 'kettlebell', sets: 4, reps: 15, rest: '30s' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 5, reps: 25, rest: '30s', notes: '125 swings!' },
      { name: 'KB Windmill (each side)', category: 'kettlebell', sets: 3, reps: 8, rest: '30s' },
      { name: 'Farmer Walk', category: 'kettlebell', sets: 3, duration: '60s', rest: '30s' },
    ],
    cooldown,
    estimatedMinutes: 45,
    coachNote: 'Everything you\'ve learned in one session. Look at these numbers vs Day 1. You\'re a machine.',
  },
  {
    day: 58, name: 'Row Final Test', phase: 3, focus: 'rowing',
    warmup: rowWarmup,
    exercises: [
      { name: 'Easy Row', category: 'rowing', duration: '3min' },
      { name: '2000m Row — FINAL TEST', category: 'rowing', distance: '2000m', notes: 'PR attempt! Everything you\'ve built — lay it down on this piece' },
      { name: 'Easy Row', category: 'rowing', duration: '5min', notes: 'You did it. Cool down and be proud' },
    ],
    cooldown,
    estimatedMinutes: 25,
    coachNote: 'Your final 2K. Compare to Day 30 and Day 51. Three data points showing pure improvement.',
  },
  {
    day: 59, name: 'Final Run', phase: 3, focus: 'running',
    warmup: runWarmup,
    exercises: [
      { name: 'Continuous Run', category: 'running', duration: '30min', notes: 'Enjoy this run. You\'ve earned every step. Negative split if you feel strong!' },
    ],
    cooldown,
    estimatedMinutes: 40,
    coachNote: 'Your final long run. From 1-minute walk/run intervals to 30 minutes continuous. You did that.',
  },
  {
    day: 60, name: 'The Forge — Final Day', phase: 3, focus: 'hybrid',
    warmup: [...kbWarmup, ...rowWarmup.slice(1)],
    exercises: [
      { name: 'KB Complex: Snatch + Clean + Press + Squat (each arm)', category: 'kettlebell', sets: 3, reps: '5 each move', rest: '90s', notes: 'One last time — make it perfect' },
      { name: 'Two-Hand Swing', category: 'kettlebell', sets: 4, reps: 25, rest: '30s', notes: '100 swings' },
      { name: '500m Row', category: 'rowing', sets: 3, rest: '60s', notes: 'Hard effort — show the rower who\'s boss' },
      { name: 'Easy Run', category: 'running', duration: '10min', notes: 'Final cool-down run. Smile — you made it.' },
    ],
    cooldown: [
      ...cooldown,
      { name: 'Reflect', category: 'kettlebell', duration: '5min', notes: 'You committed to 60 days and you showed up. Summer-ready. Be proud.' },
    ],
    estimatedMinutes: 45,
    coachNote: '🔥 DAY 60. You forged yourself into something stronger. KB, rower, and running shoes — that\'s all it took. Welcome to summer.',
  },
];

export default program;
