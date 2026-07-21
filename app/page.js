"use client";

import { useEffect, useRef, useState } from "react";
import Dashboard from "../components/Dashboard";
import WorkoutLog from "../components/WorkoutLog";
import FoodLog from "../components/FoodLog";
import GoalsPanel from "../components/GoalsPanel";
import WeightTracker from "../components/WeightTracker";
import HistoryView from "../components/HistoryView";
import { todayKey } from "../lib/dateUtils";
import {
  getDay,
  saveDay,
  getProfile,
  saveProfile,
  getGoals,
  saveGoals,
  getWeightLog,
  saveWeightEntry,
  deleteWeightEntry,
  exportAllData,
  importAllData,
  defaultDay,
} from "../lib/storage";

const TABS = ["Dashboard", "Workout", "Food", "Weight", "Goals", "History"];

export default function Page() {
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState("Dashboard");
  const [dateKey, setDateKey] = useState(todayKey());
  const [day, setDay] = useState(defaultDay());
  const [profile, setProfile] = useState(null);
  const [goals, setGoals] = useState(null);
  const [weightLog, setWeightLog] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setProfile(getProfile());
    setGoals(getGoals());
    setWeightLog(getWeightLog());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    setDay(getDay(dateKey));
  }, [dateKey, ready]);

  function persistDay(next) {
    setDay(next);
    saveDay(dateKey, next);
    setRefreshKey((k) => k + 1);
  }

  function addWorkout(entry) {
    persistDay({ ...day, workouts: [...day.workouts, entry] });
  }

  function removeWorkout(id) {
    persistDay({ ...day, workouts: day.workouts.filter((w) => w.id !== id) });
  }

  function addMeal(entry) {
    persistDay({ ...day, meals: [...day.meals, entry] });
  }

  function removeMeal(id) {
    persistDay({ ...day, meals: day.meals.filter((m) => m.id !== id) });
  }

  function handleSaveProfile(p) {
    setProfile(p);
    saveProfile(p);
  }

  function handleSaveGoals(g) {
    setGoals(g);
    saveGoals(g);
  }

  function handleSaveWeight(key, weight) {
    const log = saveWeightEntry(key, weight);
    setWeightLog({ ...log });
    setRefreshKey((k) => k + 1);
  }

  function handleDeleteWeight(key) {
    const log = deleteWeightEntry(key);
    setWeightLog({ ...log });
    setRefreshKey((k) => k + 1);
  }

  function handleExport() {
    const data = exportAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `desifit-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        importAllData(data);
        setProfile(getProfile());
        setGoals(getGoals());
        setWeightLog(getWeightLog());
        setDay(getDay(dateKey));
        setRefreshKey((k) => k + 1);
        alert("Backup restored successfully.");
      } catch {
        alert("Could not read that file. Make sure it's a DesiFit backup JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  const weeklyWorkoutCount = useWeeklyWorkoutCount(dateKey, refreshKey);

  if (!ready || !profile || !goals) {
    return (
      <div className="app-shell">
        <p className="helper-text">Loading your tracker…</p>
      </div>
    );
  }

  const latestWeight = getLatestWeight(weightLog, dateKey);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark">DF</div>
          <div>
            <div className="brand-name">DesiFit Log</div>
            <div className="brand-tag">Workouts &middot; Indian Diet &middot; Weight</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div className="date-picker">
            <input type="date" value={dateKey} onChange={(e) => setDateKey(e.target.value)} />
          </div>
          <button className="btn secondary" onClick={handleExport} title="Download a backup of all your data">
            Export
          </button>
          <button className="btn secondary" onClick={handleImportClick} title="Restore data from a backup file">
            Import
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" style={{ display: "none" }} onChange={handleImportFile} />
        </div>
      </header>

      <nav className="tab-nav">
        {TABS.map((t) => (
          <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </nav>

      {tab === "Dashboard" && (
        <Dashboard
          dateKey={dateKey}
          day={day}
          goals={goals}
          profile={profile}
          latestWeight={latestWeight}
          weeklyWorkoutCount={weeklyWorkoutCount}
        />
      )}
      {tab === "Workout" && <WorkoutLog day={day} profile={profile} onAdd={addWorkout} onRemove={removeWorkout} />}
      {tab === "Food" && <FoodLog day={day} onAdd={addMeal} onRemove={removeMeal} />}
      {tab === "Weight" && (
        <WeightTracker dateKey={dateKey} weightLog={weightLog} onSave={handleSaveWeight} onDelete={handleDeleteWeight} />
      )}
      {tab === "Goals" && <GoalsPanel profile={profile} goals={goals} onSaveProfile={handleSaveProfile} onSaveGoals={handleSaveGoals} />}
      {tab === "History" && <HistoryView refreshKey={refreshKey} />}

      <p className="footer-note">
        Calorie estimates use standard MET values and are approximate — they won't match a lab-measured number exactly.
        All data is stored privately in this browser. Use Export regularly to back it up or move to another device.
      </p>
    </div>
  );
}

function getLatestWeight(weightLog, beforeOrOnKey) {
  const keys = Object.keys(weightLog).filter((k) => k <= beforeOrOnKey).sort();
  if (keys.length === 0) return null;
  return weightLog[keys[keys.length - 1]];
}

function useWeeklyWorkoutCount(dateKey, refreshKey) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const base = new Date(dateKey + "T00:00:00");
    let c = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      const key = todayKey(d);
      const dayData = getDay(key);
      if (dayData.workouts.length > 0) c++;
    }
    setCount(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateKey, refreshKey]);
  return count;
}
