import React from 'react';
import DayBox from './DayBox';
import { getTodayString, addDays, generateDateRange } from '../utils/dateHelpers';

export default function GridContainer({ 
  startDate, 
  completedDates, 
  notes, 
  onToggleToday, 
  onOpenDetails, 
  totalDays = 60 
}) {
  const todayStr = getTodayString();
  const dateRange = startDate ? generateDateRange(startDate, totalDays) : [];

  const renderGridBoxes = () => {
    if (!startDate) {
      return (
        <div className="grid-placeholder">
          <p>Please configure a Start Date in Settings to initialize your 60-day grid.</p>
        </div>
      );
    }

    return dateRange.map((dateStr, index) => {
      const dayNumber = index + 1;
      const isCompleted = completedDates.includes(dateStr);
      const hasNotes = !!notes[dateStr];
      
      // Determine status
      let status = 'future';
      if (dateStr === todayStr) {
        status = 'today';
      } else if (dateStr < todayStr) {
        status = isCompleted ? 'completed' : 'missed';
      } else {
        status = 'future';
      }

      return (
        <DayBox
          key={dateStr}
          dayNumber={dayNumber}
          dateStr={dateStr}
          status={status}
          isCompleted={isCompleted}
          hasNotes={hasNotes}
          onToggle={onToggleToday}
          onOpenDetails={onOpenDetails}
        />
      );
    });
  };

  return (
    <div className="grid-section">
      <div className="grid-header-row">
        <h2 className="section-title">Consistency Chain</h2>
        
        {/* Legend */}
        <div className="grid-legend">
          <div className="legend-item">
            <span className="legend-indicator completed"></span>
            <span>Completed</span>
          </div>
          <div className="legend-item">
            <span className="legend-indicator today"></span>
            <span>Today</span>
          </div>
          <div className="legend-item">
            <span className="legend-indicator missed"></span>
            <span>Missed</span>
          </div>
          <div className="legend-item">
            <span className="legend-indicator future"></span>
            <span>Future</span>
          </div>
        </div>
      </div>

      <div className="days-grid">
        {renderGridBoxes()}
      </div>
    </div>
  );
}
