namespace Backend.models.dtos.Psicologas
{
    public class LoginPsicologaDto
    {
        public int Id { get; set; }

        public string NombreCompleto { get; set; } = string.Empty;

        public string EmailLogin { get; set; } = string.Empty;

        public string PasswordHash { get; set; } = string.Empty;
    }
}