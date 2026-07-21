"use client";

import BalanceGauge from "./BalanceGauge";
import { sumCalories } from "../lib/calc";
import { formatNiceDate } from "../lib/dateUtils";

export default function Dashboard({ dateKey, day, goals, profile, latestWeight, weeklyWorkoutCount }) {
  const intake = sumCalories(day.meals);
  const burned = sumCalories(day.workouts);
  const weightDiff = latestWeight != null && goals.targetWeightKg ? latestWeight - goals.targetWeightKg : null;
  const workoutProgress = Math.min(100, (weeklyWorkoutCount / (goals.weeklyWorkoutGoal || 1)) * 100);

  return (
    <div>
      <div className="stat-row">
        <div className="stat">
          <div className="stat-label">Calories Eaten</div>
          <div className="stat-value red">{Math.round(intake)}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Calories Burned</div>
          <div className="stat-value green">{Math.round(burned)}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Daily Goal</div>
          <div className="stat-value gold">{goals.dailyCalorieGoal}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Current Weight</div>
          <div className="stat-value">{latestWeight != null ? `${latestWeight} kg` : "—"}</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          Today's Balance
          <small>{formatNiceDate(dateKey)}</small>
        </div>
        <BalanceGauge intake={intake} burned={burned} goal={goals.dailyCalorieGoal} />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">This Week's Workouts</div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${workoutProgress}%`,
                background: workoutProgress >= 100 ? "var(--green)" : "var(--gold)",
              }}
            />
          </div>
          <p className="helper-text" style={{ marginTop: 8 }}>
            {weeklyWorkoutCount} of {goals.weeklyWorkoutGoal} sessions logged this week
          </p>
        </div>

        <div className="card">
          <div className="card-title">Weight vs Target</div>
          {latestWeight != null ? (
            <>
              <div className="stat-value" style={{ fontSize: 22 }}>
                {weightDiff > 0 ? `${weightDiff.toFixed(1)} kg to lose` : weightDiff < 0 ? `${Math.abs(weightDiff).toFixed(1)} kg to gain` : "At target!"}
              </div>
              <p className="helper-text" style={{ marginTop: 8 }}>
                Target: {goals.targetWeightKg} kg &middot; Current: {latestWeight} kg
              </p>
            </>
          ) : (
            <p className="helper-text">Log your weight to see progress toward your target.</p>
          )}
        </div>
      </div>
    </div>
  );
}
