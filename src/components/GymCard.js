import React from 'react';
import './GymCard.css';

const GymCard = ({ gym }) => {
  const generateGoogleMapsLink = (lat, lng) => {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  };

  const generatePaseLibreLink = (gymId) => {
    return `https://portal.paselibre.fit/private/gimnasio/${gymId}`;
  };

  const groupSchedulesByActivity = (schedules) => {
    const grouped = {};
    schedules.forEach(schedule => {
      const activityName = schedule.actividad.nombre;
      if (!grouped[activityName]) {
        grouped[activityName] = [];
      }
      grouped[activityName].push(schedule);
    });
    return grouped;
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }
    
    return stars;
  };

  const groupedActivities = groupSchedulesByActivity(gym.schedules);

  return (
    <div className="gym-card">
      <div className="gym-header">
        <h3 className="gym-name">{gym.nombre}</h3>
        <div className="gym-rating">
          {renderStars(gym.review)}
          <span className="rating-number">({gym.review})</span>
        </div>
      </div>
      
      <div className="gym-info">
        <p className="gym-address">
          <span className="icon">📍</span>
          {gym.direccion}
        </p>
        <p className="gym-plan">
          <span className="icon">🎯</span>
          Plan: {gym.plan}
        </p>
        {gym.distance && (
          <p className="gym-distance">
            <span className="icon">📏</span>
            {gym.distance.toFixed(1)} km
          </p>
        )}
      </div>

      <div className="activities-section">
        <h4>Actividades y Horarios</h4>
        {Object.entries(groupedActivities).map(([activityName, schedules]) => (
          <div key={activityName} className="activity-group">
            <h5 className="activity-name">{activityName}</h5>
            <div className="schedules-list">
              {schedules.map(schedule => (
                <div key={schedule.id} className="schedule-item">
                  <span className="day">{schedule.diaTexto}</span>
                  <span className="time">
                    {schedule.horaInicio}
                    {schedule.showHoraHasta && schedule.horaFin && 
                      ` - ${schedule.horaFin}`
                    }
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="gym-actions">
        <a 
          href={generateGoogleMapsLink(gym.latitud, gym.longitud)}
          target="_blank"
          rel="noopener noreferrer"
          className="action-btn maps-btn"
        >
          📍 Ver en Maps
        </a>
        <a 
          href={generatePaseLibreLink(gym.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="action-btn paselibre-btn"
        >
          🏃 Ver en Pase Libre
        </a>
      </div>
    </div>
  );
};

export default GymCard;