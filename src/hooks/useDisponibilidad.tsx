import { useEffect, useState } from 'react'
import { API_URL, PSICOLOGA_ID } from '../config'

export type HorarioBase = {
  id: number
  diaSemana: number // 0 = domingo ... 6 = sábado
  horaInicio: string // "09:00:00"
  horaFin: string
  activo: boolean
}

export type Bloqueo = {
  id: number
  fechaInicio: string // "2026-12-24T09:00:00"
  fechaFin: string
  motivo: string | null
}

export const useDisponibilidad = () => {
  const [horarios, setHorarios] = useState<HorarioBase[]>([])
  const [bloqueos, setBloqueos] = useState<Bloqueo[]>([])

  useEffect(() => {
    const cargar = async () => {
      try {
        const [resH, resB] = await Promise.all([
          fetch(`${API_URL}/ObtenerHorarioPorPsicologaId?psicologaId=${PSICOLOGA_ID}`),
          fetch(`${API_URL}/ObtenerBloqueoPorPsicologaId?psicologaId=${PSICOLOGA_ID}`)
        ])
        if (resH.ok) setHorarios(await resH.json())
        if (resB.ok) setBloqueos(await resB.json())
      } catch (error) {
        console.error('Error al cargar disponibilidad:', error)
      }
    }
    void cargar()
  }, [])

  return { horarios, bloqueos }
}