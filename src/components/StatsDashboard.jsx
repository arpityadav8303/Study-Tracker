import React from 'react';

export default function StatsDashboard({ 
  currentStreak, 
  longestStreak, 
  completedCount, 
  totalDays 
}) {
  const completionPercentage = Math.round((completedCount / totalDays) * 100) || 0;

  // Get motivational message based on current streak
  const getMotivationalMessage = (streak) => {
    if (streak === 0) return {
      text: "Every journey begins with a single step. Start your DSA practice today!",
      tag: "Ready, Set, Go! 🚀"
    };
    if (streak === 1) return {
      text: "You've taken the first step! Don't let the fire die out. Come back tomorrow!",
      tag: "Ignition Started ⚡"
    };
    if (streak < 5) return {
      text: "Nice job! You are starting to build a solid routine. Keep moving!",
      tag: "Building Momentum 🔥"
    };
    if (streak < 10) return {
      text: "Superb! Over a half-week streak. Consistency is your superpower.",
      tag: "Consistency Core 💪"
    };
    if (streak < 15) return {
      text: "Double digits! You're making serious progress. Your brain is adapting.",
      tag: "Habit Formed 🧠"
    };
    if (streak < 30) return {
      text: "Outstanding! You're past the halfway mark of a month. Don't break that chain!",
      tag: "Unstoppable Pace 🏃‍♂️"
    };
    if (streak < 45) return {
      text: "Halfway to the complete 60 days! Imagine how much better you are at DSA now.",
      tag: "Halfway Champion 🏆"
    };
    if (streak < 60) return {
      text: "Home stretch! You can see the finish line. Do not give up now!",
      tag: "Apex Predator 🌟"
    };
    return {
      text: "Unbelievable! You completed the full 60-day DSA streak challenge. Absolute Legend!",
      tag: "DSA Grandmaster 👑"
    };
  };

  const motivation = getMotivationalMessage(currentStreak);

  return (
    <div className="stats-dashboard">
      <div className="stats-grid">
        {/* Current Streak */}
        <div className="stat-card streak-card">
          <div className="stat-icon-wrapper">
            <svg viewBox="0 0 24 24" className="stat-icon flame" fill="currentColor">
              <path d="M17.687 9.582c-.895-1.527-2.277-2.735-3.69-3.79-.523-.39-1.077-.753-1.654-1.082l-.462-.262-.119.52c-.172.753-.335 1.542-.32 2.302l.006.21.157.14c.734.654 1.488 1.34 2.052 2.146.666.953.947 2.083.774 3.102-.132.784-.52 1.503-1.121 2.078-.71.678-1.7 1.053-2.71 1.026a3.86 3.86 0 0 1-2.909-1.42 6.012 6.012 0 0 1-1.126-3.414c-.053-.873.111-1.748.472-2.528.272-.589.65-1.128 1.109-1.583l.235-.233-.314-.105c-.689-.23-1.353-.021-1.921.43-1.258.997-2.029 2.502-2.112 4.133-.08 1.57.447 3.125 1.481 4.298 1.332 1.51 3.327 2.378 5.337 2.378.887 0 1.777-.168 2.628-.5 1.464-.57 2.71-1.572 3.52-2.825.864-1.336 1.254-2.915 1.1-4.498a7.87 7.87 0 0 0-1.015-3.654z" />
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-label">Current Streak</span>
            <div className="stat-value-group">
              <span className="stat-value">{currentStreak}</span>
              <span className="stat-unit">days</span>
            </div>
          </div>
        </div>

        {/* Longest Streak */}
        <div className="stat-card trophy-card">
          <div className="stat-icon-wrapper">
            <svg viewBox="0 0 24 24" className="stat-icon trophy" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
              <path d="M4 22h16"></path>
              <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"></path>
              <path d="M12 2a7.7 7.7 0 0 1 7.54 8H4.46A7.7 7.7 0 0 1 12 2z"></path>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-label">Longest Streak</span>
            <div className="stat-value-group">
              <span className="stat-value">{longestStreak}</span>
              <span className="stat-unit">days</span>
            </div>
          </div>
        </div>

        {/* Completion Progress */}
        <div className="stat-card progress-card">
          <div className="stat-icon-wrapper">
            <svg viewBox="0 0 24 24" className="stat-icon target" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="12" r="6"></circle>
              <circle cx="12" cy="12" r="2"></circle>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-label">Overall Progress</span>
            <div className="stat-value-group">
              <span className="stat-value">{completedCount}</span>
              <span className="stat-slash">/</span>
              <span className="stat-max">{totalDays}</span>
              <span className="stat-percentage">{completionPercentage}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar & Motivation */}
      <div className="progress-banner-card">
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${completionPercentage}%` }}>
            <span className="progress-glow"></span>
          </div>
        </div>
        <div className="motivation-container">
          <div className="motivation-badge">{motivation.tag}</div>
          <p className="motivation-text">"{motivation.text}"</p>
        </div>
      </div>
    </div>
  );
}
