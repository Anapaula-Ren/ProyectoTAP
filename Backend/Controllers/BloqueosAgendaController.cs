using Backend.models.dtos.BloqueoAgenda;
using Backend.services.BloqueosAgenda;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BloqueosAgendaController : ControllerBase
    {
        private readonly IBloqueosAgendaService _bloqueosAgendaService;

        public BloqueosAgendaController(IBloqueosAgendaService bloqueosAgendaService)
        {
            _bloqueosAgendaService = bloqueosAgendaService;
        }

        [EnableRateLimiting("ReadPolicy")]
        [HttpGet("/ObtenerBloqueoPorPsicologaId")]
        public async Task<IActionResult> GetByPsicologa(
            int psicologaId)
        {
            var result =
                await _bloqueosAgendaService.GetByPsicologa(psicologaId);

            return Ok(result);
        }

        [EnableRateLimiting("WritePolicy")]
        [HttpPost("/CrearBloqueoAgenda")]
        public async Task<IActionResult> Create(
            CreateBloqueoAgendaDto dto)
        {
            var result =
                await _bloqueosAgendaService.Create(dto);

            return Ok(new { success = result });
        }

        [EnableRateLimiting("WritePolicy")]
        [HttpDelete("/EliminarBloqueoAgenda")]
        public async Task<IActionResult> Delete(int id)
        {
            var result =
                await _bloqueosAgendaService.Delete(id);

            return Ok(new { success = result });
        }
    }
}