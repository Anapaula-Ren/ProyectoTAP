import { useEffect, useState } from 'react'
import type { AppointmentType } from '../types/AppointmentType'

export const useAppointments = () => {
  const [citas, setCitas] = useState<AppointmentType[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Asegúrate de que este sea el puerto correcto de tu Backend
  const API_URL = 'http://localhost:5199'

  const fetchCitas = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`${API_URL}/ObtenerCitas`)
      if (!response.ok) throw new Error('Error al cargar citas')
      
      const data = await response.json()
      
      // ¡MAGIA AQUÍ! Traducimos lo que devuelve .NET a lo que espera tu Tabla de React
      const citasTraducidas = data.map((cita: any) => ({
        id_cita: cita.id,
        nombre_paciente: cita.pacienteNombre || 'Paciente',
        numero_telefono: cita.pacienteTelefono || 'Sin teléfono',
        edad: 0, // El backend no guarda edad
        categoria: cita.motivoConsulta || 'General', // Usamos motivoConsulta
        fecha_cita: cita.fechaCita,
        hora_cita: cita.horaInicio ? cita.horaInicio.substring(0, 5) : '00:00'
      }))
      
      setCitas(citasTraducidas)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setIsLoading(false)
    }
  }

  const addCita = async (nuevaCita: Omit<AppointmentType, 'id_cita'>) => {
    try {
           // Crear al paciente
      const bodyPaciente = {
        nombreCompleto: nuevaCita.nombre_paciente,
        telefono: nuevaCita.numero_telefono,
        email: nuevaCita.email 
      
      }

      const resPaciente = await fetch(`${API_URL}/ObtenerOCrearPaciente`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPaciente)
      })
      
      const dataPaciente = await resPaciente.json()

// Buscamos el ID en las propiedades que devuelve .NET
const pacienteId = dataPaciente.result?.id 
             || dataPaciente.Result?.id 
             || dataPaciente.paciente?.id 
             || dataPaciente.result?.pacienteId;

// Si no lo encuentra, detenemos todo y avisamos
if (!pacienteId) {
    alert("Error: No se pudo registrar al paciente. Contacta al administrador.");
    console.error("Respuesta del backend:", dataPaciente);
    return false;
}

      // PASO 2: Crear la Cita
      // El backend pide la hora con segundos, así que la formateamos (ej. "09:00" -> "09:00:00")
      const horaFormateada = nuevaCita.hora_cita.length === 5 ? `${nuevaCita.hora_cita}:00` : nuevaCita.hora_cita

        const bodyCita = {
        psicologaId: 1, 
        pacienteId: pacienteId,
        fechaCita: nuevaCita.fecha_cita, 
        horaInicio: horaFormateada, 
        horaFin: horaFormateada, 
        estado: "Pendiente", 
        motivoConsulta: nuevaCita.categoria
        
      }

      const resCita = await fetch(`${API_URL}/CrearCita`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyCita)
      })
      
      const dataCita = await resCita.json()

      if (dataCita.success || dataCita.Success) {
        await fetchCitas() 
        return true
      }
      return false
    } catch (error) {
      console.error(error)
      return false
    }
  }

  const deleteCita = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/EliminarCita?id=${id}`, { method: 'DELETE' })
      const data = await response.json()
      
      if (response.ok && (data.success || data.Success)) {
        await fetchCitas()
        return true
      }
      return false
    } catch (error) {
      console.error(error)
      return false
    }
  }

  useEffect(() => {
    void fetchCitas()
  }, [])

  return { citas, isLoading, error, addCita, deleteCita }
}