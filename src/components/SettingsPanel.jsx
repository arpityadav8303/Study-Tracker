import React, { useState, useRef } from 'react';

export default function SettingsPanel({ 
  isOpen, 
  onClose, 
  startDate, 
  onUpdateStartDate, 
  onResetAll, 
  onImportData, 
  exportData 
}) {
  const [tempStartDate, setTempStartDate] = useState(startDate || '');
  const [resetConfirm, setResetConfirm] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleStartDateChange = (e) => {
    e.preventDefault();
    if (tempStartDate) {
      onUpdateStartDate(tempStartDate);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(exportData(), null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dsa_streak_tracker_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleImportFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsedData = JSON.parse(event.target.result);
        
        // Simple validation of the imported structure
        if (parsedData.startDate && Array.isArray(parsedData.completedDates)) {
          if (window.confirm("Are you sure you want to import this file? It will replace all your current streak progress!")) {
            onImportData(parsedData);
            onClose();
          }
        } else {
          alert("Invalid file format. Make sure the JSON file contains 'startDate' and 'completedDates'.");
        }
      } catch (err) {
        alert("Failed to parse JSON file. Please make sure it is a valid backup JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset file input
  };

  const handleResetClick = () => {
    if (resetConfirm) {
      onResetAll();
      setResetConfirm(false);
      onClose();
    } else {
      setResetConfirm(true);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="settings-panel animate-slide-in" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings & Configuration</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close settings">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="settings-content">
          {/* Section: Cohort Configuration */}
          <div className="settings-section">
            <h3>📅 Cohort Timeline</h3>
            <p className="settings-description">
              Adjusting the start date will recalculate your Day indexes. Past completed boxes will remain checked but may shift in index position.
            </p>
            <form onSubmit={handleStartDateChange} className="settings-form">
              <div className="form-group">
                <label htmlFor="settings-start-date">Challenge Start Date</label>
                <input 
                  type="date" 
                  id="settings-start-date" 
                  value={tempStartDate}
                  onChange={(e) => setTempStartDate(e.target.value)}
                  className="date-input"
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={tempStartDate === startDate}
              >
                Apply New Start Date
              </button>
            </form>
          </div>

          {/* Section: Data Backup */}
          <div className="settings-section">
            <h3>💾 Data Backup & Portability</h3>
            <p className="settings-description">
              Since this app is entirely local, your data remains only in this browser's storage. Backup your streak periodically.
            </p>
            <div className="settings-buttons-row">
              <button className="btn btn-secondary flex-1" onClick={handleExport}>
                <svg viewBox="0 0 24 24" className="btn-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Export Backup
              </button>
              
              <button className="btn btn-secondary flex-1" onClick={handleImportClick}>
                <svg viewBox="0 0 24 24" className="btn-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                Import Backup
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImportFile} 
                style={{ display: 'none' }} 
                accept=".json"
              />
            </div>
          </div>

          {/* Section: Dangerous Zone */}
          <div className="settings-section dangerous-zone">
            <h3>⚠️ Danger Zone</h3>
            <p className="settings-description">
              Fully reset the application. This deletes all your completed dates, settings, logs, and longest streak metrics from browser memory. This cannot be undone!
            </p>
            {resetConfirm ? (
              <div className="reset-confirmation-card">
                <p>Are you absolutely sure you want to delete everything?</p>
                <div className="settings-buttons-row">
                  <button className="btn btn-danger" onClick={handleResetClick}>
                    Yes, Reset Everything
                  </button>
                  <button className="btn btn-secondary" onClick={() => setResetConfirm(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button className="btn btn-danger-outline" onClick={handleResetClick}>
                Reset All Progress
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
