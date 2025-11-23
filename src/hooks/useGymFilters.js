import { useState, useMemo } from 'react';
import { filterByDay, filterByTime, filterByActivity } from '../services/gymDataService';

export const useGymFilters = (gyms) => {
  const [selectedDays, setSelectedDays] = useState([]);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGyms = useMemo(() => {
    let filtered = [...gyms];

    if (searchTerm) {
      filtered = filterByActivity(filtered, searchTerm);
    }

    if (selectedDays.length > 0) {
      filtered = filterByDay(filtered, selectedDays);
    }

    if (startTime || endTime) {
      filtered = filterByTime(filtered, startTime, endTime);
    }

    return filtered;
  }, [gyms, selectedDays, startTime, endTime, searchTerm]);

  const handleDaysChange = (newSelectedDays) => {
    setSelectedDays(newSelectedDays);
  };

  const handleTimeChange = (newStartTime, newEndTime) => {
    setStartTime(newStartTime);
    setEndTime(newEndTime);
  };

  const handleSearchChange = (newSearchTerm) => {
    setSearchTerm(newSearchTerm);
  };

  const clearFilters = () => {
    setSelectedDays([]);
    setStartTime('');
    setEndTime('');
    setSearchTerm('');
  };

  const hasActiveFilters = () => {
    return selectedDays.length > 0 || startTime || endTime || searchTerm;
  };

  return {
    filteredGyms,
    selectedDays,
    startTime,
    endTime,
    searchTerm,
    handleDaysChange,
    handleTimeChange,
    handleSearchChange,
    clearFilters,
    hasActiveFilters: hasActiveFilters(),
    resultCount: filteredGyms.length
  };
};