"use client";

const KEYS = {
  profile: "desifit_profile",
  goals: "desifit_goals",
  weight: "desifit_weight_log",
  dayPrefix: "desifit_day_",
};

function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function getProfile() {
  if (typeof window === "undefined") return defaultProfile();
  return safeParse(localStorage.getItem(KEYS.profile), defaultProfile());
}

export function defaultProfile() {
  return { weightKg: 70, heightCm: 170, age: 28, gender: "male" };
}

export function saveProfile(profile) {
  localStorage.setItem(KEYS.profile, JSON.stringify(profile));
}

export function getGoals() {
  if (typeof window === "undefined") return defaultGoals();
  return safeParse(localStorage.getItem(KEYS.goals), defaultGoals());
}

export function defaultGoals() {
  return {
    type: "maintain", // lose | gain | maintain
    dailyCalorieGoal: 2000,
    targetWeightKg: 70,
    weeklyWorkoutGoal: 4,
  };
}

export function saveGoals(goals) {
  localStorage.setItem(KEYS.goals, JSON.stringify(goals));
}

export function getDay(dateKey) {
  if (typeof window === "undefined") return defaultDay();
  return safeParse(localStorage.getItem(KEYS.dayPrefix + dateKey), defaultDay());
}

export function defaultDay() {
  return { workouts: [], meals: [] };
}

export function saveDay(dateKey, dayData) {
  localStorage.setItem(KEYS.dayPrefix + dateKey, JSON.stringify(dayData));
}

export function getAllDayKeysForMonth(year, month) {
  // month: 0-indexed
  const keys = [];
  if (typeof window === "undefined") return keys;
  const prefix = `${KEYS.dayPrefix}${year}-${String(month + 1).padStart(2, "0")}`;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(prefix)) {
      keys.push(k.replace(KEYS.dayPrefix, ""));
    }
  }
  return keys.sort();
}

export function getWeightLog() {
  if (typeof window === "undefined") return {};
  return safeParse(localStorage.getItem(KEYS.weight), {});
}

export function saveWeightEntry(dateKey, weightKg) {
  const log = getWeightLog();
  log[dateKey] = weightKg;
  localStorage.setItem(KEYS.weight, JSON.stringify(log));
  return log;
}

export function deleteWeightEntry(dateKey) {
  const log = getWeightLog();
  delete log[dateKey];
  localStorage.setItem(KEYS.weight, JSON.stringify(log));
  return log;
}

export function exportAllData() {
  if (typeof window === "undefined") return {};
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith("desifit_")) {
      data[k] = safeParse(localStorage.getItem(k), null);
    }
  }
  return data;
}

export function importAllData(data) {
  Object.entries(data).forEach(([k, v]) => {
    if (k.startsWith("desifit_")) {
      localStorage.setItem(k, JSON.stringify(v));
    }
  });
}
