"use client";

export default function BalanceGauge({ intake, burned, goal }) {
  const net = intake - burned;
  const diff = burned - intake; // positive = burned more (beam tips right/down on burn side)
  const tilt = Math.max(-14, Math.min(14, diff / 25));

  const remaining = goal - net;
  const overGoal = remaining < 0;

  return (
    <div className="balance-wrap">
      <svg viewBox="0 0 380 170" width="100%" style={{ maxWidth: 380 }}>
        {/* stand */}
        <polygon points="190,150 172,150 190,110 208,150" fill="#2b3440" />
        <rect x="150" y="150" width="80" height="7" rx="3" fill="#2b3440" />

        <g transform={`rotate(${tilt} 190 110)`}>
          <rect x="40" y="106" width="300" height="6" rx="3" fill="#3a4553" />

          {/* left plate: eaten */}
          <line x1="60" y1="112" x2="60" y2="140" stroke="#3a4553" strokeWidth="3" />
          <ellipse cx="60" cy="142" rx="34" ry="9" fill="var(--red-dim, #3a2422)" stroke="#c1554a" strokeWidth="1.5" />
          <text x="60" y="146" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#c1554a" fontWeight="600">
            {Math.round(intake)}
          </text>

          {/* right plate: burned */}
          <line x1="320" y1="112" x2="320" y2="140" stroke="#3a4553" strokeWidth="3" />
          <ellipse cx="320" cy="142" rx="34" ry="9" fill="var(--green-dim, #1f3128)" stroke="#4c9a6a" strokeWidth="1.5" />
          <text x="320" y="146" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#4c9a6a" fontWeight="600">
            {Math.round(burned)}
          </text>
        </g>

        <circle cx="190" cy="110" r="5" fill="#e7a33e" />

        <text x="60" y="98" textAnchor="middle" fontSize="10" letterSpacing="0.05em" fill="#8e97a3">
          EATEN
        </text>
        <text x="320" y="98" textAnchor="middle" fontSize="10" letterSpacing="0.05em" fill="#8e97a3">
          BURNED
        </text>
      </svg>
      <div className="balance-caption">
        Net today: <strong style={{ color: overGoal ? "#c1554a" : "#4c9a6a" }}>{net >= 0 ? "+" : ""}{Math.round(net)} kcal</strong>
        {"  ·  "}
        {overGoal ? (
          <span>Over your goal by <strong>{Math.round(-remaining)} kcal</strong></span>
        ) : (
          <span><strong>{Math.round(remaining)} kcal</strong> left for the day</span>
        )}
      </div>
    </div>
  );
}
