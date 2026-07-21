"use client";

import { useMemo, useState } from "react";
import { daysInMonth, shiftMonth } from "../lib/dateUtils";
import { getDay, getWeightLog } from "../lib/storage";
import { sumCalories } from "../lib/calc";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function HistoryView({ refreshKey }) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const data = useMemo(() => {
    const total = daysInMonth(year, month);
    const days = [];
    let totalIntake = 0;
    let totalBurned = 0;
    let workoutDays = 0;
    let loggedDays = 0;

    for (let d = 1; d <= total; d++) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const day = getDay(key);
      const intake = sumCalories(day.meals);
      const burned = sumCalories(day.workouts);
      if (day.meals.length || day.workouts.length) loggedDays++;
      if (day.workouts.length) workoutDays++;
      totalIntake += intake;
      totalBurned += burned;
      days.push({ day: d, key, intake, burned, net: intake - burned });
    }

    const weightLog = getWeightLog();
    const weightEntries = Object.entries(weightLog).filter(([k]) => k.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`));

    return { days, totalIntake, totalBurned, workoutDays, loggedDays, weightEntries };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, month, refreshKey]);

  const firstWeekday = new Date(year, month, 1).getDay();
  const leadingBlanks = Array.from({ length: firstWeekday });

  function nav(delta) {
    const next = shiftMonth(year, month, delta);
    setYear(next.year);
    setMonth(next.month);
  }

  function dayColor(entry) {
    if (entry.intake === 0 && entry.burned === 0) return "transparent";
    if (entry.burned > entry.intake) return "var(--green-dim)";
    return "var(--red-dim)";
  }

  function dayTextColor(entry) {
    if (entry.intake === 0 && entry.burned === 0) return "var(--text-muted)";
    if (entry.burned > entry.intake) return "var(--green)";
    return "var(--red)";
  }

  return (
    <div>
      <div className="card">
        <div className="card-title">
          <span className="month-nav">
            <button onClick={() => nav(-1)} aria-label="Previous month">‹</button>
            {MONTH_NAMES[month]} {year}
            <button onClick={() => nav(1)} aria-label="Next month">›</button>
          </span>
          <small>{data.loggedDays} days logged</small>
        </div>

        <div className="cal-grid">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={i} style={{ textAlign: "center", fontSize: 11, color: "var(--text-muted)" }}>
              {d}
            </div>
          ))}
          {leadingBlanks.map((_, i) => (
            <div key={`b${i}`} className="cal-day empty" />
          ))}
          {data.days.map((entry) => (
            <div
              key={entry.key}
              className="cal-day"
              style={{ background: dayColor(entry), borderColor: entry.intake || entry.burned ? "transparent" : "var(--border)" }}
              title={`${entry.key}: ${Math.round(entry.intake)} in / ${Math.round(entry.burned)} out`}
            >
              <span className="d-num">{entry.day}</span>
              {(entry.intake > 0 || entry.burned > 0) && (
                <span className="d-cal" style={{ color: dayTextColor(entry) }}>
                  {entry.net >= 0 ? "+" : ""}
                  {Math.round(entry.net)}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="cal-legend">
          <span><span className="legend-dot" style={{ background: "var(--red-dim)", border: "1px solid var(--red)" }} />Net surplus (ate more than burned)</span>
          <span><span className="legend-dot" style={{ background: "var(--green-dim)", border: "1px solid var(--green)" }} />Net deficit (burned more than ate)</span>
        </div>
      </div>

      <div className="grid-3">
        <div className="stat">
          <div className="stat-label">Avg Daily Intake</div>
          <div className="stat-value red">{data.loggedDays ? Math.round(data.totalIntake / data.loggedDays) : 0}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Avg Daily Burn</div>
          <div className="stat-value green">{data.loggedDays ? Math.round(data.totalBurned / data.loggedDays) : 0}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Workout Days</div>
          <div className="stat-value gold">{data.workoutDays}</div>
        </div>
      </div>

      {data.weightEntries.length > 0 && (
        <div className="card">
          <div className="card-title">Weight Entries This Month</div>
          <div className="log-list">
            {data.weightEntries
              .sort(([a], [b]) => (a > b ? 1 : -1))
              .map(([date, w]) => (
                <div className="log-item" key={date}>
                  <div className="log-item-main">
                    <div className="log-item-name">{date}</div>
                  </div>
                  <div className="log-item-cal">{w} kg</div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
