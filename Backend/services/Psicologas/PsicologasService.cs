using Backend.dapper;
using Backend.models;
using Backend.models.dtos.Psicologas;
using Backend.Repository.Psicologas;

namespace Backend.services.Psicologas
{
    public class PsicologasService
        : IPsicologasService
    {
        private readonly IPsicologasRepository _psicologasRepository;

        public PsicologasService(
            IPsicologasRepository psicologasRepository)
        {
            _psicologasRepository = psicologasRepository;
        }

        public async Task<Psicologa?> GetById(
            int id)
        {
            var response =
                await _psicologasRepository.GetById(id);

            return response.Success
                ? response.Result as Psicologa
                : null;
        }

        public async Task<LoginPsicologaDto?> GetLogin(
            string email)
        {
            var response =
                await _psicologasRepository.GetLogin(email);

            return response.Success
                ? response.Result as LoginPsicologaDto
                : null;
        }

        public async Task<DapperResponse> Update(
            UpdatePsicologaDto dto)
        {
            return await _psicologasRepository.Update(dto);
        }
    }
}