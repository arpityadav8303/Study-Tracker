import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StatsDashboard from './components/StatsDashboard';
import GridContainer from './components/GridContainer';
import DayDetailModal from './components/DayDetailModal';
import SettingsPanel from './components/SettingsPanel';
import { getTodayString, calculateStreak, diffInDays } from './utils/dateHelpers';
import './App.css';

const LOCAL_STORAGE_KEY = 'dsa-streak-tracker-state';

export default function App() {
  const [startDate, setStartDate] = useState('');
  const [completedDates, setCompletedDates] = useState([]);
  const [notes, setNotes] = useState({});
  const [longestStreak, setLongestStreak] = useState(0);
  const [theme, setTheme] = useState('dark');
  
  // UI Controls
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [detailDate, setDetailDate] = useState(null);

  // 1. Initial Load from LocalStorage
  useEffect(() => {
    const savedState = localStorage.getItem(LOCAL_STORAGE_KEY);
    const savedTheme = localStorage.getItem('dsa-tracker-theme') || 'dark';
    
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setStartDate(parsed.startDate || getTodayString());
        setCompletedDates(parsed.completedDates || []);
        setNotes(parsed.notes || {});
        setLongestStreak(parsed.longestStreak || 0);
      } catch (e) {
        console.error('Failed to parse saved state, resetting', e);
        initializeDefaultState();
      }
    } else {
      initializeDefaultState();
    }
  }, []);

  const initializeDefaultState = () => {
    const today = getTodayString();
    setStartDate(today);
    setCompletedDates([]);
    setNotes({});
    setLongestStreak(0);
    saveToLocalStorage({
      startDate: today,
      completedDates: [],
      notes: {},
      longestStreak: 0
    });
  };

  // 2. Save Helper
  const saveToLocalStorage = (updatedFields) => {
    const currentState = {
      startDate: updatedFields.hasOwnProperty('startDate') ? updatedFields.startDate : startDate,
      completedDates: updatedFields.hasOwnProperty('completedDates') ? updatedFields.completedDates : completedDates,
      notes: updatedFields.hasOwnProperty('notes') ? updatedFields.notes : notes,
      longestStreak: updatedFields.hasOwnProperty('longestStreak') ? updatedFields.longestStreak : longestStreak
    };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(currentState));
  };

  // 3. Theme Handler
  const handleSetTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('dsa-tracker-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // 4. Toggle Completion for Today
  const handleToggleToday = (dateStr) => {
    let updated;
    if (completedDates.includes(dateStr)) {
      updated = completedDates.filter(d => d !== dateStr);
    } else {
      updated = [...completedDates, dateStr];
    }
    
    setCompletedDates(updated);

    // Calculate streaks to update longest streak immediately if needed
    const { currentStreak, longestStreak: historicalLongest } = calculateStreak(startDate, updated, 60);
    const newLongest = Math.max(longestStreak, currentStreak, historicalLongest);
    if (newLongest > longestStreak) {
      setLongestStreak(newLongest);
      saveToLocalStorage({ completedDates: updated, longestStreak: newLongest });
    } else {
      saveToLocalStorage({ completedDates: updated });
    }
  };

  // 5. Update/Save Notes for a day
  const handleSaveNotes = (dateStr, noteData) => {
    const updatedNotes = {
      ...notes,
      [dateStr]: noteData
    };
    setNotes(updatedNotes);
    saveToLocalStorage({ notes: updatedNotes });
  };

  // 6. Settings Actions
  const handleUpdateStartDate = (newStartDate) => {
    setStartDate(newStartDate);
    
    // Recalculate streaks immediately with the new start date
    const { currentStreak, longestStreak: historicalLongest } = calculateStreak(newStartDate, completedDates, 60);
    const newLongest = Math.max(longestStreak, currentStreak, historicalLongest);
    setLongestStreak(newLongest);

    saveToLocalStorage({ startDate: newStartDate, longestStreak: newLongest });
  };

  const handleResetAll = () => {
    initializeDefaultState();
  };

  const handleImportData = (imported) => {
    setStartDate(imported.startDate || getTodayString());
    setCompletedDates(imported.completedDates || []);
    setNotes(imported.notes || {});
    setLongestStreak(imported.longestStreak || 0);
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(imported));
  };

  const getExportData = () => {
    return {
      startDate,
      completedDates,
      notes,
      longestStreak
    };
  };

  // 7. Stats Calculation
  const { currentStreak, longestStreak: calculatedLongest } = calculateStreak(startDate, completedDates, 60);
  const activeLongest = Math.max(longestStreak, currentStreak, calculatedLongest);
  
  // Sync the computed longest streak if it's higher than the state
  useEffect(() => {
    if (activeLongest > longestStreak) {
      setLongestStreak(activeLongest);
      saveToLocalStorage({ longestStreak: activeLongest });
    }
  }, [activeLongest, longestStreak]);

  // Compute Current Day Index (0-based)
  const todayStr = getTodayString();
  const currentDayIndex = startDate ? diffInDays(startDate, todayStr) : -1;

  // Filter completed dates strictly to the 60-day cohort range for progress calculations
  const totalDays = 60;
  const cohortCompletedCount = startDate ? completedDates.filter(d => {
    const dayDiff = diffInDays(startDate, d);
    return dayDiff >= 0 && dayDiff < totalDays;
  }).length : 0;

  // Day info for Detail Modal
  const getDetailDayNumber = () => {
    if (!detailDate || !startDate) return null;
    return diffInDays(startDate, detailDate) + 1;
  };

  return (
    <div className="app-container">
      <div className="app-glow"></div>
      
      <div className="main-content-wrapper">
        <Header 
          theme={theme}
          setTheme={handleSetTheme}
          toggleSettings={() => setIsSettingsOpen(!isSettingsOpen)}
          currentDayIndex={currentDayIndex}
          totalDays={totalDays}
          startDate={startDate}
        />

        <main className="app-layout">
          <StatsDashboard 
            currentStreak={currentStreak}
            longestStreak={longestStreak}
            completedCount={cohortCompletedCount}
            totalDays={totalDays}
          />

          <GridContainer 
            startDate={startDate}
            completedDates={completedDates}
            notes={notes}
            onToggleToday={handleToggleToday}
            onOpenDetails={(date) => setDetailDate(date)}
            totalDays={totalDays}
          />
        </main>

        <footer className="main-footer">
          <p>DSA Streak Tracker • Consistency builds careers • Don't break the chain.</p>
        </footer>
      </div>

      {/* Slide-out Settings Panel */}
      <SettingsPanel 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        startDate={startDate}
        onUpdateStartDate={handleUpdateStartDate}
        onResetAll={handleResetAll}
        onImportData={handleImportData}
        exportData={getExportData}
      />

      {/* Day Details Modal */}
      <DayDetailModal 
        isOpen={!!detailDate}
        dateStr={detailDate}
        dayNumber={getDetailDayNumber()}
        initialNotes={detailDate ? notes[detailDate] : null}
        onSave={handleSaveNotes}
        onClose={() => setDetailDate(null)}
      />
    </div>
  );
}
