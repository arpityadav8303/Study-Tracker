/**
 * Date helpers for DSA Streak Tracker
 * Stores dates in YYYY-MM-DD local format to avoid timezone shifts.
 */

export function getTodayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T12:00:00');
  d.setDate(d.getDate() + days);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function diffInDays(dateStr1, dateStr2) {
  const d1 = new Date(dateStr1 + 'T12:00:00');
  const d2 = new Date(dateStr2 + 'T12:00:00');
  const diffTime = d2 - d1;
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

export function generateDateRange(startDateStr, totalDays) {
  const range = [];
  for (let i = 0; i < totalDays; i++) {
    range.push(addDays(startDateStr, i));
  }
  return range;
}

/**
 * Calculates current streak and longest streak from completed dates.
 * Filters completed dates to only those within the cohort (between startDate and startDate + totalDays - 1).
 */
export function calculateStreak(startDateStr, completedDates, totalDays = 60) {
  if (!startDateStr || !completedDates || completedDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const todayStr = getTodayString();
  const endDateStr = addDays(startDateStr, totalDays - 1);

  // Filter completed dates to be within the cohort range
  const cohortCompleted = completedDates.filter(d => {
    return d >= startDateStr && d <= endDateStr;
  });

  if (cohortCompleted.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  // Create a Set of completed dates for O(1) lookups
  const completedSet = new Set(cohortCompleted);

  // 1. Calculate Current Streak
  let currentStreak = 0;
  
  // The streak can be anchored today (if today is completed) or yesterday (if today is not completed but yesterday is).
  const yesterdayStr = addDays(todayStr, -1);
  
  let anchorDate = null;
  if (completedSet.has(todayStr)) {
    anchorDate = todayStr;
  } else if (completedSet.has(yesterdayStr)) {
    anchorDate = yesterdayStr;
  }

  if (anchorDate) {
    let checkDate = anchorDate;
    // Walk backward as long as the dates are completed and within the cohort
    while (completedSet.has(checkDate) && checkDate >= startDateStr) {
      currentStreak++;
      checkDate = addDays(checkDate, -1);
    }
  }

  // 2. Calculate Longest Streak in the cohort history
  // Sort all unique completed dates ascending
  const sortedDates = [...completedSet].sort();
  let longestStreak = 0;
  let tempStreak = 0;
  let prevDate = null;

  for (const dateStr of sortedDates) {
    if (prevDate === null) {
      tempStreak = 1;
    } else {
      const diff = diffInDays(prevDate, dateStr);
      if (diff === 1) {
        tempStreak++;
      } else if (diff > 1) {
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
        tempStreak = 1;
      }
    }
    prevDate = dateStr;
  }

  if (tempStreak > longestStreak) {
    longestStreak = tempStreak;
  }

  return { currentStreak, longestStreak };
}
