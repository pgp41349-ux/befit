// Calories = MET x weight(kg) x duration(hours)
export function caloriesFromDuration(met, weightKg, minutes) {
  return met * weightKg * (minutes / 60);
}

// For pace-based running entries logged by distance: derive an implied duration
// from the exercise name's pace where possible, otherwise fall back to a
// generic 10 km/h assumption.
const PACE_KMH = {
  "rn-2": 5,
  "rn-3": 6,
  "rn-4": 8,
  "rn-5": 9.5,
  "rn-6": 11,
  "rn-7": 13,
  "rn-8": 16,
};

export function caloriesFromDistance(exercise, weightKg, distanceKm) {
  const pace = PACE_KMH[exercise.id] || 9;
  const minutes = (distanceKm / pace) * 60;
  return caloriesFromDuration(exercise.met, weightKg, minutes);
}

// Rough estimate: an average adult burns ~0.0005 kcal per kg body weight per step.
export function caloriesFromSteps(weightKg, steps) {
  return steps * weightKg * 0.0005;
}

export function estimateCalories(exercise, weightKg, value) {
  if (exercise.logType === "distance") {
    return caloriesFromDistance(exercise, weightKg, value);
  }
  if (exercise.logType === "steps") {
    return caloriesFromSteps(weightKg, value);
  }
  return caloriesFromDuration(exercise.met, weightKg, value);
}

export function sumCalories(items) {
  return items.reduce((total, item) => total + (item.calories || 0), 0);
}

// Mifflin-St Jeor estimate for daily maintenance calories, used as a helpful
// reference point when the user sets a goal.
export function estimateMaintenanceCalories({ weightKg, heightCm, age, gender, activityFactor = 1.375 }) {
  const base =
    gender === "female"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age - 161
      : 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  return Math.round(base * activityFactor);
}
