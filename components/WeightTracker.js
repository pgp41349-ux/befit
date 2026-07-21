"use client";

import { useState } from "react";

export default function WeightTracker({ dateKey, weightLog, onSave, onDelete }) {
  const [weight, setWeight] = useState(weightLog[dateKey] || "");

  const entries = Object.entries(weightLog)
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .slice(-30);

  function handleSave() {
    if (!weight) return;
    onSave(dateKey, Number(weight));
  }

  const chart = buildChartPoints(entries);

  return (
    <div>
      <div className="card">
        <div className="card-title">Log Weight for {dateKey}</div>
        <div className="field-row">
          <div className="field">
            <label>Weight (kg)</label>
            <input type="number" step="0.1" min="0" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </div>
        </div>
        <button className="btn" onClick={handleSave}>
          Save Weight
        </button>
      </div>

      <div className="card">
        <div className="card-title">
          Weight Trend
          <small>last {entries.length} entries</small>
        </div>
        {entries.length < 2 ? (
          <div className="empty-state">Log weight on at least two days to see your trend line.</div>
        ) : (
          <div className="weight-chart-wrap">
            <svg viewBox="0 0 600 180" width="100%" style={{ minWidth: 480 }}>
              <polyline points={chart.points} fill="none" stroke="var(--gold)" strokeWidth="2.5" />
              {chart.dots.map((d, i) => (
                <circle key={i} cx={d.x} cy={d.y} r="3.5" fill="#12161b" stroke="var(--gold)" strokeWidth="2" />
              ))}
              <text x="4" y="14" fontSize="10" fill="#8e97a3" fontFamily="IBM Plex Mono, monospace">
                {chart.max} kg
              </text>
              <text x="4" y="176" fontSize="10" fill="#8e97a3" fontFamily="IBM Plex Mono, monospace">
                {chart.min} kg
              </text>
            </svg>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title">History</div>
        {entries.length === 0 ? (
          <div className="empty-state">No weight entries yet.</div>
        ) : (
          <div className="log-list">
            {[...entries].reverse().map(([date, w]) => (
              <div className="log-item" key={date}>
                <div className="log-item-main">
                  <div className="log-item-name">{date}</div>
                </div>
                <div className="log-item-cal">{w} kg</div>
                <button className="icon-btn" onClick={() => onDelete(date)} aria-label="Delete entry">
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

function buildChartPoints(entries) {
  const values = entries.map(([, w]) => w);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const w = 600;
  const h = 180;
  const padding = 20;
  const step = (w - padding * 2) / (entries.length - 1 || 1);

  const dots = entries.map(([, weight], i) => {
    const x = padding + step * i;
    const y = h - padding - ((weight - min) / range) * (h - padding * 2);
    return { x, y };
  });

  return {
    points: dots.map((d) => `${d.x},${d.y}`).join(" "),
    dots,
    max,
    min,
  };
}
