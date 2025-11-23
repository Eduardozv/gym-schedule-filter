import React from 'react';
import { DAYS_MAP } from '../services/gymDataService';
import './FilterPanel.css';

const FilterPanel = ({ 
  selectedDays, 
  onDaysChange, 
  startTime, 
  endTime, 
  onTimeChange, 
  searchTerm, 
  onSearchChange,
  onClearFilters,
  resultCount 
}) => {
  const handleDayToggle = (day) => {
    const newSelectedDays = selectedDays.includes(day)
      ? selectedDays.filter(d => d !== day)
      : [...selectedDays, day];
    onDaysChange(newSelectedDays);
  };

  return (
    <div className="filter-panel">
      <div className="filter-section">
        <h3>Buscar</h3>
        <input
          type="text"
          placeholder="Buscar por gimnasio o actividad..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-section">
        <h3>Días de la semana</h3>
        <div className="day-filters">
          {Object.entries(DAYS_MAP).map(([dayNum, dayName]) => (
            <label key={dayNum} className="day-checkbox">
              <input
                type="checkbox"
                checked={selectedDays.includes(parseInt(dayNum))}
                onChange={() => handleDayToggle(parseInt(dayNum))}
              />
              <span className="checkmark"></span>
              {dayName}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Horario</h3>
        <div className="time-filters">
          <div className="time-input-group">
            <label>Desde:</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => onTimeChange(e.target.value, endTime)}
              className="time-input"
            />
          </div>
          <div className="time-input-group">
            <label>Hasta:</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => onTimeChange(startTime, e.target.value)}
              className="time-input"
            />
          </div>
        </div>
      </div>

      <div className="filter-actions">
        <button onClick={onClearFilters} className="clear-filters-btn">
          Limpiar filtros
        </button>
        <div className="result-count">
          {resultCount} resultado{resultCount !== 1 ? 's' : ''} encontrado{resultCount !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;