using Backend.models.dtos.Psicologas;
using Backend.services.Psicologas;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PsicologasController : ControllerBase
    {
        private readonly IPsicologasService _psicologaService;

        public PsicologasController(
            IPsicologasService psicologasService)
        {
            _psicologaService = psicologasService;
        }

        [EnableRateLimiting("ReadPolicy")]
        [HttpGet("/ObtenerPsicologaPorId")]
        public async Task<IActionResult> GetById(
            int id)
        {
            var result =
                await _psicologaService.GetById(id);

            return Ok(result);
        }

        [EnableRateLimiting("ReadPolicy")]
        [HttpGet("/ObtenerLogin")]
        public async Task<IActionResult> GetLogin(
            string email)
        {
            var result =
                await _psicologaService.GetLogin(email);

            return Ok(result);
        }

        [EnableRateLimiting("WritePolicy")]
        [HttpPut("/ActualizarDatos")]
        public async Task<IActionResult> Update(
            UpdatePsicologaDto dto)
        {
            var result =
                await _psicologaService.Update(dto);

            return Ok(result);
        }
    }
}