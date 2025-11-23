export const DAYS_MAP = {
  1: 'Lunes',
  2: 'Martes', 
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
  7: 'Domingo'
};

export const loadGymData = async () => {
  try {
    const response = await fetch('/gimnasios_con_horarios.json');
    const data = await response.json();
    return processGymData(data);
  } catch (error) {
    console.error('Error loading gym data:', error);
    return [];
  }
};

const processGymData = (data) => {
  const gyms = [];
  
  Object.values(data).forEach(gym => {
    if (gym.horarios && gym.horarios.horarios) {
      const processedGym = {
        id: gym.id,
        nombre: gym.nombre,
        direccion: gym.direccion,
        latitud: gym.latitud,
        longitud: gym.longitud,
        review: gym.review,
        plan: gym.plan,
        distance: gym.distance,
        schedules: gym.horarios.horarios.map(horario => ({
          id: horario.horario_id,
          dia: horario.dia,
          diaTexto: DAYS_MAP[horario.dia],
          horaInicio: horario.horario_desde,
          horaFin: horario.horario_hasta,
          actividad: horario.actividad,
          showHoraHasta: horario.show_hora_hasta
        }))
      };
      gyms.push(processedGym);
    }
  });
  
  return gyms;
};

export const filterByDay = (gyms, selectedDays) => {
  if (!selectedDays || selectedDays.length === 0) return gyms;
  
  return gyms.map(gym => ({
    ...gym,
    schedules: gym.schedules.filter(schedule => selectedDays.includes(schedule.dia))
  })).filter(gym => gym.schedules.length > 0);
};

export const filterByTime = (gyms, startTime, endTime) => {
  if (!startTime && !endTime) return gyms;
  
  return gyms.map(gym => ({
    ...gym,
    schedules: gym.schedules.filter(schedule => {
      const scheduleStart = timeToMinutes(schedule.horaInicio);
      const scheduleEnd = timeToMinutes(schedule.horaFin);
      const filterStart = startTime ? timeToMinutes(startTime) : 0;
      const filterEnd = endTime ? timeToMinutes(endTime) : 1440; // 24 hours in minutes
      
      return (scheduleStart >= filterStart && scheduleStart <= filterEnd) ||
             (scheduleEnd >= filterStart && scheduleEnd <= filterEnd) ||
             (scheduleStart <= filterStart && scheduleEnd >= filterEnd);
    })
  })).filter(gym => gym.schedules.length > 0);
};

export const filterByActivity = (gyms, searchTerm) => {
  if (!searchTerm) return gyms;
  
  const lowerSearchTerm = searchTerm.toLowerCase();
  
  return gyms.map(gym => ({
    ...gym,
    schedules: gym.schedules.filter(schedule => 
      schedule.actividad.nombre.toLowerCase().includes(lowerSearchTerm) ||
      gym.nombre.toLowerCase().includes(lowerSearchTerm)
    )
  })).filter(gym => gym.schedules.length > 0);
};

const timeToMinutes = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
};

export const minutesToTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};