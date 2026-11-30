import { useEffect, useState } from 'react'
import type { AppointmentType } from '../types/AppointmentType'
import { API_URL } from '../config'

export const useAppointments = () => {
  const [citas, setCitas] = useState<AppointmentType[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Asegúrate de que este sea el puerto correcto de tu Backend
  

  const fetchCitas = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`${API_URL}/ObtenerCitas`)
      if (!response.ok) throw new Error('Error al cargar citas')
      
      const data = await response.json()
      
      // TRADUCCIÓN: Adaptamos la respuesta del Backend a lo que espera tu Tabla
      const citasTraducidas = data.map((cita: any) => ({
        id_cita: cita.id,
        nombre_paciente: cita.pacienteNombre || 'Paciente',
        numero_telefono: cita.pacienteTelefono || 'Sin teléfono',
        email: cita.pacienteEmail || 'Sin correo', // Por si acaso
        edad: 0, // El backend no guarda edad
        categoria: cita.motivoConsulta || 'General', 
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
      // ==========================================
      // PASO 1: Crear al paciente
      // ==========================================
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
      
      let pacienteId = dataPaciente.result?.id 
                    || dataPaciente.Result?.id 
                    || dataPaciente.paciente?.id 
                    || dataPaciente.result?.pacienteId;

      // SI EL BACKEND NO DEVUELVE EL ID (porque el result viene en null)
      // Hacemos una trampa: consultamos la lista de pacientes y tomamos el último
      if (!pacienteId && (dataPaciente.success || dataPaciente.Success)) {
    const resLista = await fetch(`${API_URL}/ObtenerPacientes`)
    const lista = await resLista.json()

    const encontrado = lista.find(
      (p: { id: number; email: string; telefono: string }) =>
        p.email.trim().toLowerCase() === nuevaCita.email.trim().toLowerCase() &&
        p.telefono.trim() === nuevaCita.numero_telefono.trim()
    )
    pacienteId = encontrado?.id
}

      // Si de plano no encontramos nada, cancelamos la cita
      if (!pacienteId) {
        alert("Error: No se pudo registrar al paciente. Intenta de nuevo.");
        return false;
      }

      // ==========================================
      // PASO 2: Calcular la hora de fin (+50 min)
      // ==========================================
      // Formateamos la hora de inicio agregando los segundos ("10:00" -> "10:00:00")
      const horaFormateada = nuevaCita.hora_cita.length === 5 ? `${nuevaCita.hora_cita}:00` : nuevaCita.hora_cita

      // Usamos un objeto Date para sumar los minutos de duración
      const fechaInicio = new Date(`${nuevaCita.fecha_cita}T${horaFormateada}`)
      fechaInicio.setMinutes(fechaInicio.getMinutes() + 50) // Sumamos 50 min (ajusta si es necesario)

      // Extraemos la hora de fin en formato "HH:MM:SS"
      const horaFinFormateada = fechaInicio.toTimeString().split(' ')[0] 

      // ==========================================
      // PASO 3: Crear la Cita
      // ==========================================
      const bodyCita = {
        psicologaId: 1, 
        pacienteId: pacienteId,
        fechaCita: nuevaCita.fecha_cita, 
        horaInicio: horaFormateada, 
        horaFin: horaFinFormateada, // <-- Usamos la hora calculada
        estado: "Pendiente", 
        motivoConsulta: nuevaCita.categoria, 
        notasPsicologa: ""
      }

      const resCita = await fetch(`${API_URL}/CrearCita`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyCita)
      })
      
      const dataCita = await resCita.json()

      // Como tu compañero ahora devuelve el DapperResponse directo, validamos "success"
      if (dataCita.success || dataCita.Success) {
        await fetchCitas() 
        return true
      } else {
        // Si el backend rechaza por choque de horario (o cualquier error)
        const mensajeError = dataCita.innerException || dataCita.InnerException || "No se pudo agendar la cita."
        alert(`⚠️ ${mensajeError}`)
        return false
      }

    } catch (error) {
      console.error("Error de conexión:", error)
      alert("Ocurrió un error de conexión con el servidor.")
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