import React, { useState, useEffect } from 'react';
import { loadGymData } from './services/gymDataService';
import { useGymFilters } from './hooks/useGymFilters';
import FilterPanel from './components/FilterPanel';
import GymCard from './components/GymCard';
import './App.css';

function App() {
  const [gyms, setGyms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    filteredGyms,
    selectedDays,
    startTime,
    endTime,
    searchTerm,
    handleDaysChange,
    handleTimeChange,
    handleSearchChange,
    clearFilters,
    hasActiveFilters,
    resultCount
  } = useGymFilters(gyms);

  useEffect(() => {
    const fetchGymData = async () => {
      try {
        setLoading(true);
        const data = await loadGymData();
        setGyms(data);
      } catch (err) {
        setError('Error cargando los datos de gimnasios. Por favor, intenta de nuevo.');
        console.error('Error loading gym data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchGymData();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Cargando gimnasios...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏋️ Buscador de Gimnasios - Pase Libre</h1>
        <p>Encuentra gimnasios y actividades por día y horario</p>
      </header>

      <div className="app-content">
        <div className="filters-section">
          <FilterPanel
            selectedDays={selectedDays}
            onDaysChange={handleDaysChange}
            startTime={startTime}
            endTime={endTime}
            onTimeChange={handleTimeChange}
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            onClearFilters={clearFilters}
            resultCount={resultCount}
          />
        </div>

        <div className="results-section">
          {resultCount === 0 ? (
            <div className="no-results">
              <h3>No se encontraron resultados</h3>
              <p>
                {hasActiveFilters 
                  ? 'Intenta ajustar tus filtros para ver más gimnasios.'
                  : 'No hay gimnasios disponibles en este momento.'
                }
              </p>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="clear-filters-btn">
                  Limpiar filtros
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="results-header">
                <h2>
                  {resultCount} gimnasio{resultCount !== 1 ? 's' : ''} encontrado{resultCount !== 1 ? 's' : ''}
                </h2>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="clear-filters-small">
                    Limpiar filtros
                  </button>
                )}
              </div>
              <div className="gyms-grid">
                {filteredGyms.map(gym => (
                  <GymCard key={gym.id} gym={gym} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <footer className="app-footer">
        <p>Datos de Pase Libre Uruguay - {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
