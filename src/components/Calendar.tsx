import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import type { AppointmentType } from '../types/AppointmentType'

type Props = {
  onDateSelect: (fecha: string, hora: string) => void;
  citas: AppointmentType[]; // Recibimos las citas desde el padre
}

function Calendar({ onDateSelect, citas }: Props) {
  
  const handleSelect = (info: any) => {
    const fecha = info.startStr.split('T')[0];
    const dateObj = new Date(info.startStr);
    const hora = String(dateObj.getHours()).padStart(2, '0') + ':' + String(dateObj.getMinutes()).padStart(2, '0');

    // VALIDACIÓN: Revisamos si ya existe una cita en esa fecha y hora
    const yaOcupada = citas.some(cita => 
        cita.fecha_cita === fecha && cita.hora_cita.substring(0, 5) === hora
    );

    if (yaOcupada) {
        alert("⚠️ Ese horario ya está ocupado. Por favor, elige otro.");
        return; // No hace nada más, no deja avanzar
    }

    // Si está libre, mandamos la fecha al formulario
    onDateSelect(fecha, hora);
  }

  // Convertimos las citas en bloques morados para el calendario
  const eventosOcupados = citas.map(cita => {
    // Calculamos la hora de fin sumando 50 min (igual que en el hook)
    const fechaInicio = new Date(`${cita.fecha_cita}T${cita.hora_cita}:00`)
    fechaInicio.setMinutes(fechaInicio.getMinutes() + 50)
    const fechaFinStr = fechaInicio.toISOString()

    return {
      title: 'Ocupado',
      start: `${cita.fecha_cita}T${cita.hora_cita}:00`,
      end: fechaFinStr,
      backgroundColor: '#a5d6a7', // Un verde suave para que se vea elegante
      borderColor: '#4caf50',
      textColor: '#1b5e20',
      display: 'block'
    }
  })

  return (
    <div className="calendar-section" style={{ padding: '20px', background: 'white', borderRadius: '8px' }}>
      <FullCalendar
        plugins={[timeGridPlugin, dayGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        slotMinTime="09:00:00"
        slotMaxTime="20:00:00"
        slotDuration="01:00:00"
        locale="es"
        selectable={true}
        select={handleSelect}
        events={eventosOcupados} // <-- AQUÍ PINTAMOS LAS CITAS
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay'
        }}
      />
    </div>
  )
}

export default Calendar