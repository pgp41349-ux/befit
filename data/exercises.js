// MET (Metabolic Equivalent of Task) values sourced from the widely used
// Compendium of Physical Activities. Calories burned = MET x weight(kg) x duration(hours).
// logType: "duration" (minutes), "distance" (km, duration derived from pace),
// or "steps" (step count converted to an estimate).

export const EXERCISE_CATEGORIES = [
  "Strength Training",
  "Cardio Machines",
  "Running",
  "Swimming",
  "Walking & Steps",
  "Yoga & Flexibility",
  "Sports",
];

export const EXERCISES = [
  // Strength Training
  { id: "st-1", name: "Weight Lifting (light/moderate effort)", category: "Strength Training", met: 3.5, logType: "duration" },
  { id: "st-2", name: "Weight Lifting (vigorous effort)", category: "Strength Training", met: 6.0, logType: "duration" },
  { id: "st-3", name: "Bodyweight Circuit (push-ups, squats, etc.)", category: "Strength Training", met: 8.0, logType: "duration" },
  { id: "st-4", name: "Calisthenics (moderate)", category: "Strength Training", met: 3.8, logType: "duration" },
  { id: "st-5", name: "Powerlifting / Heavy Compound Lifts", category: "Strength Training", met: 6.0, logType: "duration" },
  { id: "st-6", name: "Kettlebell Training", category: "Strength Training", met: 9.8, logType: "duration" },
  { id: "st-7", name: "CrossFit Style WOD", category: "Strength Training", met: 8.0, logType: "duration" },

  // Cardio Machines
  { id: "cm-1", name: "Stationary Cycling (light)", category: "Cardio Machines", met: 5.5, logType: "duration" },
  { id: "cm-2", name: "Stationary Cycling (moderate)", category: "Cardio Machines", met: 6.8, logType: "duration" },
  { id: "cm-3", name: "Stationary Cycling (vigorous)", category: "Cardio Machines", met: 10.5, logType: "duration" },
  { id: "cm-4", name: "Elliptical Trainer", category: "Cardio Machines", met: 5.0, logType: "duration" },
  { id: "cm-5", name: "Rowing Machine (moderate)", category: "Cardio Machines", met: 7.0, logType: "duration" },
  { id: "cm-6", name: "Rowing Machine (vigorous)", category: "Cardio Machines", met: 8.5, logType: "duration" },
  { id: "cm-7", name: "Stair Climber", category: "Cardio Machines", met: 8.8, logType: "duration" },
  { id: "cm-8", name: "Outdoor Cycling (moderate)", category: "Cardio Machines", met: 8.0, logType: "duration" },

  // Running
  { id: "rn-1", name: "Jogging (general)", category: "Running", met: 7.0, logType: "duration" },
  { id: "rn-2", name: "Running - 5 km/h", category: "Running", met: 8.3, logType: "distance" },
  { id: "rn-3", name: "Running - 6 km/h", category: "Running", met: 9.0, logType: "distance" },
  { id: "rn-4", name: "Running - 8 km/h", category: "Running", met: 9.8, logType: "distance" },
  { id: "rn-5", name: "Running - 9.5 km/h", category: "Running", met: 10.5, logType: "distance" },
  { id: "rn-6", name: "Running - 11 km/h", category: "Running", met: 11.8, logType: "distance" },
  { id: "rn-7", name: "Running - 13 km/h", category: "Running", met: 12.8, logType: "distance" },
  { id: "rn-8", name: "Running - 16 km/h", category: "Running", met: 14.5, logType: "distance" },
  { id: "rn-9", name: "Sprinting (all-out)", category: "Running", met: 18.0, logType: "duration" },

  // Swimming
  { id: "sw-1", name: "Swimming - Leisurely", category: "Swimming", met: 6.0, logType: "duration" },
  { id: "sw-2", name: "Swimming - Freestyle (moderate)", category: "Swimming", met: 5.8, logType: "duration" },
  { id: "sw-3", name: "Swimming - Freestyle (vigorous)", category: "Swimming", met: 9.8, logType: "duration" },
  { id: "sw-4", name: "Swimming - Backstroke", category: "Swimming", met: 4.8, logType: "duration" },
  { id: "sw-5", name: "Swimming - Breaststroke", category: "Swimming", met: 10.3, logType: "duration" },
  { id: "sw-6", name: "Swimming - Butterfly", category: "Swimming", met: 13.8, logType: "duration" },
  { id: "sw-7", name: "Treading Water (moderate)", category: "Swimming", met: 3.5, logType: "duration" },
  { id: "sw-8", name: "Water Aerobics", category: "Swimming", met: 5.5, logType: "duration" },

  // Walking & Steps
  { id: "wk-1", name: "Walking - Slow (4 km/h)", category: "Walking & Steps", met: 3.0, logType: "duration" },
  { id: "wk-2", name: "Walking - Brisk (5.5 km/h)", category: "Walking & Steps", met: 3.8, logType: "duration" },
  { id: "wk-3", name: "Walking - Very Brisk (6.5 km/h)", category: "Walking & Steps", met: 5.0, logType: "duration" },
  { id: "wk-4", name: "Walking Uphill / Incline", category: "Walking & Steps", met: 6.0, logType: "duration" },
  { id: "wk-5", name: "Step Count (from phone/tracker)", category: "Walking & Steps", met: 3.5, logType: "steps" },

  // Yoga & Flexibility
  { id: "yg-1", name: "Yoga (Hatha, general)", category: "Yoga & Flexibility", met: 2.5, logType: "duration" },
  { id: "yg-2", name: "Power Yoga / Vinyasa", category: "Yoga & Flexibility", met: 4.0, logType: "duration" },
  { id: "yg-3", name: "Stretching / Mobility Work", category: "Yoga & Flexibility", met: 2.3, logType: "duration" },
  { id: "yg-4", name: "Pilates", category: "Yoga & Flexibility", met: 3.8, logType: "duration" },

  // Sports
  { id: "sp-1", name: "Cricket (batting/bowling)", category: "Sports", met: 5.0, logType: "duration" },
  { id: "sp-2", name: "Badminton", category: "Sports", met: 5.5, logType: "duration" },
  { id: "sp-3", name: "Football / Soccer", category: "Sports", met: 7.0, logType: "duration" },
  { id: "sp-4", name: "Basketball", category: "Sports", met: 6.5, logType: "duration" },
  { id: "sp-5", name: "Table Tennis", category: "Sports", met: 4.0, logType: "duration" },
  { id: "sp-6", name: "Skipping Rope", category: "Sports", met: 11.0, logType: "duration" },
];
