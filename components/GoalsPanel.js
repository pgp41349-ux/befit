"use client";

import { useState } from "react";
import { estimateMaintenanceCalories } from "../lib/calc";

export default function GoalsPanel({ profile, goals, onSaveProfile, onSaveGoals }) {
  const [p, setP] = useState(profile);
  const [g, setG] = useState(goals);

  const maintenance = estimateMaintenanceCalories(p);

  function updateProfile(field, value) {
    const next = { ...p, [field]: value };
    setP(next);
  }

  function updateGoal(field, value) {
    const next = { ...g, [field]: value };
    setG(next);
  }

  function applySuggested(delta) {
    updateGoal("dailyCalorieGoal", Math.max(1200, maintenance + delta));
  }

  return (
    <div>
      <div className="card">
        <div className="card-title">Your Profile</div>
        <p className="helper-text">Used to calculate calories burned and your estimated maintenance calories.</p>
        <div className="field-row">
          <div className="field">
            <label>Current Weight (kg)</label>
            <input type="number" step="0.1" value={p.weightKg} onChange={(e) => updateProfile("weightKg", Number(e.target.value))} />
          </div>
          <div className="field">
            <label>Height (cm)</label>
            <input type="number" value={p.heightCm} onChange={(e) => updateProfile("heightCm", Number(e.target.value))} />
          </div>
          <div className="field">
            <label>Age</label>
            <input type="number" value={p.age} onChange={(e) => updateProfile("age", Number(e.target.value))} />
          </div>
          <div className="field">
            <label>Gender</label>
            <select value={p.gender} onChange={(e) => updateProfile("gender", e.target.value)}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>
        <button className="btn secondary" onClick={() => onSaveProfile(p)}>
          Save Profile
        </button>
      </div>

      <div className="card">
        <div className="card-title">
          Fitness Goal
          <small>maintenance ≈ {maintenance} kcal/day</small>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Goal Type</label>
            <select value={g.type} onChange={(e) => updateGoal("type", e.target.value)}>
              <option value="lose">Lose Weight</option>
              <option value="maintain">Maintain Weight</option>
              <option value="gain">Gain Weight</option>
            </select>
          </div>
          <div className="field">
            <label>Target Weight (kg)</label>
            <input type="number" step="0.1" value={g.targetWeightKg} onChange={(e) => updateGoal("targetWeightKg", Number(e.target.value))} />
          </div>
          <div className="field">
            <label>Weekly Workout Goal (sessions)</label>
            <input type="number" value={g.weeklyWorkoutGoal} onChange={(e) => updateGoal("weeklyWorkoutGoal", Number(e.target.value))} />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Daily Calorie Goal</label>
            <input type="number" value={g.dailyCalorieGoal} onChange={(e) => updateGoal("dailyCalorieGoal", Number(e.target.value))} />
          </div>
        </div>

        <div className="field-row" style={{ marginBottom: 6 }}>
          <button className="btn secondary" onClick={() => applySuggested(-500)}>
            Suggest for Weight Loss (-500)
          </button>
          <button className="btn secondary" onClick={() => applySuggested(0)}>
            Suggest for Maintenance
          </button>
          <button className="btn secondary" onClick={() => applySuggested(300)}>
            Suggest for Weight Gain (+300)
          </button>
        </div>

        <button className="btn" onClick={() => onSaveGoals(g)}>
          Save Goal
        </button>
      </div>
    </div>
  );
}
