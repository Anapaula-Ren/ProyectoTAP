using Backend.dapper;
using Backend.Repository.BloqueoHorarios;
using Backend.Repository.Citas;
using Backend.Repository.HorariosBase;
using Backend.Repository.Pacientes;
using Backend.Repository.Psicologas;
using Backend.services.BloqueosAgenda;
using Backend.services.Citas;
using Backend.services.HorariosBase;
using Backend.services.Pacientes;
using Backend.services.Psicologas;

Dapper.DefaultTypeMap.MatchNamesWithUnderscores = true;
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Implementaion de Dapper
builder.Services.AddSingleton<DapperContext>();
builder.Services.AddScoped<IDapperService, DapperService>();
//Repositorios y Servicios
builder.Services.AddScoped<IPacientesRepository,PacientesRepository>();
builder.Services.AddScoped<IPacientesService,PacientesService>();
builder.Services.AddScoped<IPsicologasRepository,PsicologasRepository>();
builder.Services.AddScoped<IPsicologasService,PsicologasService>();
builder.Services.AddScoped<IHorariosBaseRepository,HorariosBaseRepository>();
builder.Services.AddScoped<IHorariosBaseService,HorariosBaseService>();
builder.Services.AddScoped<IBloqueosAgendaRepository,BloqueosAgendaRepository>();
builder.Services.AddScoped<IBloqueosAgendaService,BloqueosAgendaService>();
builder.Services.AddScoped<ICitasRepository,CitasRepository>();
builder.Services.AddScoped<ICitasService,CitasService>();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddControllers();
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwaggerUI(options =>
    {
       options.SwaggerEndpoint("/openapi/v1.json","CitasPsicologaApi"); 
    });
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.UseSwaggerUI();
app.Run();