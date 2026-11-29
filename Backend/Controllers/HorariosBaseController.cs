using Backend.models.dtos.HorariosBase;
using Backend.services.HorariosBase;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HorariosBaseController : ControllerBase
    {
        private readonly IHorariosBaseService _horariosBaseService;

        public HorariosBaseController(
            IHorariosBaseService horariosBaseService)
        {
            _horariosBaseService = horariosBaseService;
        }

        [HttpGet("/ObtenerHorarioPorPsicologaId")]
        public async Task<IActionResult> GetByPsicologa(
            int psicologaId)
        {
            var result =
                await _horariosBaseService.GetByPsicologa(psicologaId);

            return Ok(result);
        }

        [HttpPost("/AgregarHorario")]
        public async Task<IActionResult> Create(
            CreateHorarioBaseDto dto)
        {
            var result =
                await _horariosBaseService.Create(dto);

            return Ok(new { success = result });
        }

        [HttpDelete("/EliminarHorario")]
        public async Task<IActionResult> Delete(
            int id)
        {
            var result =
                await _horariosBaseService.Delete(id);

            return Ok(new { success = result });
        }
    }
}