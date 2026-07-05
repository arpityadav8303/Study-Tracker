import React, { useState, useEffect } from 'react';

export default function DayDetailModal({ 
  isOpen, 
  dateStr, 
  dayNumber, 
  initialNotes, 
  onSave, 
  onClose 
}) {
  const [problems, setProblems] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [rating, setRating] = useState(3);
  const [summary, setSummary] = useState('');

  // Sync state with initialNotes when modal opens
  useEffect(() => {
    if (initialNotes) {
      setProblems(initialNotes.problems || '');
      setDifficulty(initialNotes.difficulty || 'Medium');
      setRating(initialNotes.rating || 3);
      setSummary(initialNotes.summary || '');
    } else {
      setProblems('');
      setDifficulty('Medium');
      setRating(3);
      setSummary('');
    }
  }, [initialNotes, isOpen, dateStr]);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    onSave(dateStr, {
      problems,
      difficulty,
      rating: Number(rating),
      summary
    });
    onClose();
  };

  const formattedDate = new Date(dateStr + 'T00:00:00').toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <h2>Day {dayNumber} Practice Log</h2>
            <span className="modal-date">{formattedDate}</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSave} className="modal-form">
          {/* Problems Solved */}
          <div className="form-group">
            <label htmlFor="modal-problems">Problems Solved</label>
            <textarea
              id="modal-problems"
              rows="3"
              placeholder="e.g. LeetCode 1. Two Sum, LeetCode 15. 3Sum"
              value={problems}
              onChange={(e) => setProblems(e.target.value)}
            />
          </div>

          <div className="form-row">
            {/* Primary Difficulty */}
            <div className="form-group flex-1">
              <label htmlFor="modal-difficulty">Primary Difficulty</label>
              <select
                id="modal-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="custom-select"
              >
                <option value="Easy">🟢 Easy</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Hard">🔴 Hard</option>
              </select>
            </div>

            {/* Satisfaction Rating */}
            <div className="form-group flex-1">
              <label>Daily Confidence / Rating</label>
              <div className="rating-slider-container">
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="rating-slider"
                />
                <div className="rating-preview">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span 
                      key={i} 
                      className={`star ${i < rating ? 'star-filled' : 'star-empty'}`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="rating-number">({rating}/5)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Learnings / Summary */}
          <div className="form-group">
            <label htmlFor="modal-summary">Key Learnings & Notes</label>
            <textarea
              id="modal-summary"
              rows="4"
              placeholder="What algorithms or concepts did you learn or revise today? (e.g. sliding window, fast/slow pointers, dynamic programming...)"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          {/* Action Buttons */}
          <div className="modal-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
            >
              Save Log
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
