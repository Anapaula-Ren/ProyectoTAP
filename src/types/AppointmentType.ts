export type AppointmentType = {
    id_cita: number;
    nombre_paciente: string;
    numero_telefono: string;
    email: string;
    edad: number;
    categoria: string;
    fecha_cita: string;
    hora_cita: string;
    id_paciente?: number; // necesario para editar la cita
    estado?: string;
    notas?: string;
}