import React from 'react';

export default function DayBox({ 
  dayNumber, 
  dateStr, 
  status, 
  isCompleted,
  hasNotes, 
  onToggle, 
  onOpenDetails 
}) {
  const formattedDate = new Date(dateStr + 'T00:00:00').toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric'
  });

  const handleBoxClick = (e) => {
    // Prevent event bubbling if clicking a specific action button inside
    if (e.target.closest('.box-notes-btn')) return;

    if (status === 'today') {
      onToggle(dateStr);
    } else if (status === 'completed') {
      onOpenDetails(dateStr);
    }
  };

  const handleNotesClick = (e) => {
    e.stopPropagation();
    onOpenDetails(dateStr);
  };

  // Select icon based on status and completion
  const renderStatusIcon = () => {
    if (status === 'completed' || (status === 'today' && isCompleted)) {
      return (
        <svg viewBox="0 0 24 24" className="status-icon-check" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      );
    }
    if (status === 'future') {
      return (
        <svg viewBox="0 0 24 24" className="status-icon-lock" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      );
    }
    if (status === 'missed') {
      return (
        <svg viewBox="0 0 24 24" className="status-icon-missed" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      );
    }
    // Today uncompleted
    return null;
  };

  return (
    <div 
      className={`day-box status-${status} ${isCompleted ? 'is-completed' : ''} ${hasNotes ? 'has-notes' : ''}`}
      onClick={handleBoxClick}
      title={`${formattedDate} - Day ${dayNumber} (${status === 'today' ? (isCompleted ? 'Today - Done' : 'Today - Pending') : status})`}
    >
      <div className="day-box-header">
        <span className="day-number">{dayNumber}</span>
        {status === 'today' && <span className="today-badge">TODAY</span>}
      </div>

      <div className="day-box-body">
        {renderStatusIcon()}
        {status === 'today' && !isCompleted && (
          <div className="today-action-hint">
            Check in
          </div>
        )}
      </div>

      <div className="day-box-footer">
        <span className="day-date">{formattedDate}</span>
        
        {/* Notes button: shown if notes exist, or on Today if today is completed */}
        {(hasNotes || (status === 'today' && isCompleted)) && (status === 'completed' || status === 'today') && (
          <button 
            className={`box-notes-btn ${hasNotes ? 'notes-exist' : ''}`} 
            onClick={handleNotesClick}
            title={hasNotes ? "Edit Notes" : "Add Notes"}
            aria-label="Notes"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
