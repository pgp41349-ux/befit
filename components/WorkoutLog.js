"use client";

import { useMemo, useState } from "react";
import { EXERCISES, EXERCISE_CATEGORIES } from "../data/exercises";
import { estimateCalories, sumCalories } from "../lib/calc";

const LOG_TYPE_LABEL = {
  duration: "Minutes",
  distance: "Distance (km)",
  steps: "Steps",
};

export default function WorkoutLog({ day, profile, onAdd, onRemove }) {
  const [category, setCategory] = useState(EXERCISE_CATEGORIES[0]);
  const exercisesInCategory = useMemo(() => EXERCISES.filter((e) => e.category === category), [category]);
  const [exerciseId, setExerciseId] = useState(exercisesInCategory[0]?.id || "");
  const [value, setValue] = useState(30);

  const exercise = EXERCISES.find((e) => e.id === exerciseId) || exercisesInCategory[0];

  function handleCategoryChange(cat) {
    setCategory(cat);
    const first = EXERCISES.find((e) => e.category === cat);
    setExerciseId(first?.id || "");
    setValue(first?.logType === "steps" ? 3000 : first?.logType === "distance" ? 3 : 30);
  }

  function handleAdd() {
    if (!exercise || !value) return;
    const calories = estimateCalories(exercise, profile.weightKg || 70, Number(value));
    onAdd({
      id: `${Date.now()}`,
      exerciseId: exercise.id,
      name: exercise.name,
      category: exercise.category,
      logType: exercise.logType,
      value: Number(value),
      calories,
    });
  }

  const totalBurned = sumCalories(day.workouts);

  return (
    <div>
      <div className="card">
        <div className="card-title">
          Log a Workout
          <small>weight used: {profile.weightKg || 70} kg</small>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Category</label>
            <select value={category} onChange={(e) => handleCategoryChange(e.target.value)}>
              {EXERCISE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="field" style={{ flex: 2 }}>
            <label>Exercise</label>
            <select value={exerciseId} onChange={(e) => setExerciseId(e.target.value)}>
              {exercisesInCategory.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>{LOG_TYPE_LABEL[exercise?.logType || "duration"]}</label>
            <input type="number" min="0" value={value} onChange={(e) => setValue(e.target.value)} />
          </div>
        </div>

        {exercise && value ? (
          <p className="helper-text">
            Estimated burn: <strong style={{ color: "var(--green)" }}>
              {Math.round(estimateCalories(exercise, profile.weightKg || 70, Number(value) || 0))} kcal
            </strong>
          </p>
        ) : null}

        <button className="btn" onClick={handleAdd}>
          Add to Today's Log
        </button>
      </div>

      <div className="card">
        <div className="card-title">
          Today's Workouts
          <small>{Math.round(totalBurned)} kcal burned</small>
        </div>
        {day.workouts.length === 0 ? (
          <div className="empty-state">No workouts logged yet today. Add one above.</div>
        ) : (
          <div className="log-list">
            {day.workouts.map((w) => (
              <div className="log-item" key={w.id}>
                <div className="log-item-main">
                  <div className="log-item-name">{w.name}</div>
                  <div className="log-item-meta">
                    {w.category} &middot; {w.value} {LOG_TYPE_LABEL[w.logType]?.toLowerCase().split(" ")[0]}
                  </div>
                </div>
                <div className="log-item-cal" style={{ color: "var(--green)" }}>
                  {Math.round(w.calories)} kcal
                </div>
                <button className="icon-btn" onClick={() => onRemove(w.id)} aria-label="Remove workout">
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
