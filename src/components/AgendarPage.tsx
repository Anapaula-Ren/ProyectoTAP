import { useState, useContext } from 'react'
import Calendar from './Calendar'
import AppointmentForm from './AppointmentForm'
import { AppointmentContext } from '../context/AppointmentContext' // <-- Importamos el contexto

function AgendarPage() {
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  
  // Traemos las citas del contexto global
  const { citas } = useContext(AppointmentContext)

  const handleDateSelect = (f: string, h: string) => {
    setFecha(f)
    setHora(h)
  }

  return (
    <div className="container">
      {/* Le pasamos las citas al calendario */}
      <Calendar onDateSelect={handleDateSelect} citas={citas} />
      <AppointmentForm fechaCita={fecha} horaCita={hora} />
    </div>
  )
}

export default AgendarPage