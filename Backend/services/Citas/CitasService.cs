using Backend.dapper;
using Backend.models;
using Backend.models.dtos.Citas;
using Backend.Repository.Citas;

namespace Backend.services.Citas
{
    public class CitasService : ICitasService
    {
        private readonly ICitasRepository _citasRepository;

        public CitasService(
            ICitasRepository citasRepository)
        {
            _citasRepository = citasRepository;
        }

        public async Task<IReadOnlyList<Cita>> GetAll(
            int? psicologaId,
            DateOnly? fecha,
            string? estado,
            int? pacienteId)
        {
            DapperResponse response =
                await _citasRepository.GetAll(
                    psicologaId,
                    fecha,
                    estado,
                    pacienteId);

            if (!response.Success ||
                response.Result is not IEnumerable<Cita> citas)
            {
                return Array.Empty<Cita>();
            }

            return citas.ToList();
        }

        public async Task<Cita?> GetById(
            int id)
        {
            DapperResponse response =
                await _citasRepository.GetById(id);

            if (!response.Success)
            {
                return null;
            }

            return response.Result as Cita;
        }

        public async Task<DapperResponse> Create(
            CreateCitaDto dto)
        {
            return await _citasRepository.Create(dto);
        }

        public async Task<DapperResponse> Update(
            UpdateCitaDto dto)
        {
            return await _citasRepository.Update(dto);
        }

        public async Task<DapperResponse> UpdateEstado(
            UpdateEstadoCitaDto dto)
        {
            return await _citasRepository.UpdateEstado(dto);
        }

        public async Task<DapperResponse> Delete(
            int id)
        {
            return await _citasRepository.Delete(id);
        }
    }
}